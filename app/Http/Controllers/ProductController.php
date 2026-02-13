<?php

namespace App\Http\Controllers;

use App\Models\Product;
use Illuminate\Http\Request;

class ProductController extends Controller
{
    public function store(Request $request)
    {
        // ✅ VALIDATION
        $request->validate([
            'name' => 'required|string|max:255',
            'price' => 'required|numeric',
            'category' => 'required|string|max:255',
            'stock' => 'required|integer',
            'image' => 'nullable|image|mimes:jpg,jpeg,png|max:2048'
        ]);

        $data = $request->only([
            'name',
            'price',
            'category',
            'stock'
        ]);

        // ✅ IMAGE UPLOAD
        if ($request->hasFile('image')) {
            $file = $request->file('image');
            $name = time() . '.' . $file->getClientOriginalExtension();
            $file->move(public_path('uploads'), $name);
            $data['image'] = $name;
        }

        Products::create($data);

        return response()->json([
            'success' => true,
            'message' => 'Product created successfully'
        ]);
    }
}
