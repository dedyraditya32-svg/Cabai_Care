<?php

namespace App\Http\Controllers;

use App\Models\ScanHistory;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;

class ScannerController extends Controller
{
    public function index()
    {
        // Mengambil history jika user login, atau kosong jika tamu
        $history = auth::check() ? ScanHistory::where('user_id', auth::id())->latest()->get() : [];
        
        return Inertia::render('Dashboard/Index', [
            'history' => $history
        ]);
    }

    public function scan(Request $request)
    {
        $request->validate([
            'image' => 'required|image|max:5120', // Maks 5MB
        ]);

        $file = $request->file('image');
        $imagePath = $file->store('scans', 'public');

        // Kirim ke FastAPI
        try {
            $response = Http::attach(
                'file', file_get_contents($file), $file->getClientOriginalName()
            )->post(env('FASTAPI_URL', 'http://127.0.0.1:8000/predict'));

            if ($response->successful()) {
                $data = $response->json();

                // Simpan ke History
                $scanData = ScanHistory::create([
                    'user_id' => auth::id(), // null jika guest
                    'image_path' => '/storage/' . $imagePath,
                    'disease' => $data['disease'],
                    'severity' => $data['severity'],
                    'solution' => $data['solution'],
                ]);

                return back()->with([
                    'success' => true,
                    'result' => $scanData
                ]);
            }

            return back()->withErrors(['api' => 'Gagal mendapatkan analisis dari server AI.']);

        } catch (\Exception $e) {
            return back()->withErrors(['api' => 'Koneksi ke server AI terputus. Pastikan FastAPI berjalan.']);
        }
    }

    public function clearHistory()
    {
        if (Auth::check()) {
            ScanHistory::where('user_id', Auth::id())->delete();
        }
        return back()->with('success', 'Riwayat berhasil dihapus.');
    }

    public function feedback(Request $request, ScanHistory $scan)
    {
        $request->validate([
            'is_correct' => 'required|boolean',
            'suggested_disease' => 'nullable|string|max:255',
        ]);

        $scan->update([
            'is_correct' => $request->is_correct,
            'suggested_disease' => $request->is_correct ? null : $request->suggested_disease,
        ]);

        return back()->with([
            'success' => true,
            'result' => $scan
        ]);
    }
}