<?php
use App\Http\Controllers\ScannerController;
use Illuminate\Support\Facades\Route;

Route::get('/', [ScannerController::class, 'index'])->name('dashboard');
Route::post('/scan', [ScannerController::class, 'scan'])->name('scan');
Route::post('/scan/{scan}/feedback', [ScannerController::class, 'feedback'])->name('scan.feedback');
Route::delete('/history', [ScannerController::class, 'clearHistory'])->name('history.clear');

require __DIR__.'/auth.php';