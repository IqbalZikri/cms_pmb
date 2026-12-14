<?php

namespace App\Http\Controllers;

use App\Models\Faq;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Inertia\Inertia;

class FaqController extends Controller
{
    public function public()
    {
        return Inertia::render('public/faq', [
            'faqs' => Faq::aktif()->urut()->get(['id', 'kategori', 'pertanyaan', 'jawaban'])
        ]);
    }

    public function index()
    {
        return Inertia::render('admin/faq', [
            'faqs' => Faq::urut()->get(),
            'kategori' => Faq::KATEGORI,
        ]);
    }

    public function store(Request $request)
    {
        $data = $request->validate($this->rules());
        $data['urutan'] ??= (Faq::max('urutan') ?? 0) + 1;

        Faq::create($data);

        return back()->with('success', 'FAQ berhasil ditambahkan.');
    }

    public function update(Request $request, Faq $faq)
    {
        $data = $request->validate($this->rules());
        $data['urutan'] ??= $faq->urutan;

        $faq->update($data);

        return back()->with('success', 'FAQ berhasil diperbarui.');
    }

    public function toggle(Faq $faq)
    {
        $faq->update(['aktif' => !$faq->aktif]);

        return back();
    }

    public function destroy(Faq $faq)
    {
        $faq->delete();

        return back()->with('success', 'FAQ berhasil dihapus.');
    }

    private function rules(): array
    {
        return [
            'kategori' => ['required', Rule::in(Faq::KATEGORI)],
            'pertanyaan' => ['required', 'string', 'max:255'],
            'jawaban' => ['required', 'string'],
            'urutan' => ['nullable', 'integer', 'min:0'],
            'aktif' => ['boolean'],
        ];
    }
}
