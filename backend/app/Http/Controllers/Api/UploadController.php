<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class UploadController extends Controller
{
    /** The admin panel sends each picture twice: full size, and a small copy for lists and phones. */
    public function store(Request $request): JsonResponse
    {
        $file = ['required', 'image', 'mimes:webp,jpg,jpeg,png', 'max:5120'];
        $request->validate(['image' => $file, 'small' => $file]);

        $name = Str::uuid().'.'.$request->file('image')->extension();
        $request->file('image')->storeAs('uploads', $name, 'public');
        $request->file('small')->storeAs('uploads/s', $name, 'public');

        return response()->json(['url' => "/storage/uploads/$name"], 201);
    }
}
