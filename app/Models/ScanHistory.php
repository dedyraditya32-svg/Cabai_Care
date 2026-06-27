<?php
namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ScanHistory extends Model
{
    protected $fillable = ['user_id', 'image_path', 'disease', 'severity', 'solution', 'is_correct', 'suggested_disease'];
}