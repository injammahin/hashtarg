<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Http\Response;
use Illuminate\Support\Facades\Auth;
use Illuminate\Validation\Rules\Password;
use Illuminate\Validation\ValidationException;

/**
 * Sign-in for administrators. The session is kept in a cookie that scripts cannot read.
 * There is no public registration: every account in the users table is an administrator.
 */
class AuthController extends Controller
{
    public function login(Request $request): JsonResponse
    {
        $data = $request->validate(['email' => ['required', 'email'], 'password' => ['required', 'string'], 'keep' => ['boolean']]);

        $guard = Auth::guard('web')->setRememberDuration(60 * 24 * 30);
        if (! $guard->attempt(['email' => mb_strtolower($data['email']), 'password' => $data['password']], $data['keep'] ?? false)) {
            throw ValidationException::withMessages(['email' => 'The email address or password is incorrect.']);
        }
        $request->session()->regenerate();

        return response()->json($guard->user()->only('name', 'email'));
    }

    public function me(Request $request): JsonResponse
    {
        return response()->json($request->user()->only('name', 'email'));
    }

    public function logout(Request $request): Response
    {
        Auth::guard('web')->logout();
        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return response()->noContent();
    }

    /** Also signs out every other device, because their sessions belong to the old password. */
    public function password(Request $request): Response
    {
        $data = $request->validate([
            'current' => ['required', 'current_password:web'],
            'password' => ['required', 'confirmed', 'different:current', Password::min(8)],
        ], ['current.current_password' => 'The current password is incorrect.'], ['current' => 'current password', 'password' => 'new password']);
        $request->user()->forceFill(['password' => $data['password'], 'remember_token' => null])->save();

        return response()->noContent();
    }
}
