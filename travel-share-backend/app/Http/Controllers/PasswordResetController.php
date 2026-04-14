<?php

namespace App\Http\Controllers;

use App\Http\Requests\ForgotPasswordRequest;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Password;

class PasswordResetController extends Controller
{
    public function forgotPassword(ForgotPasswordRequest $request)
    {
        $data = $request->validate();
        $user = User::where('email', $data['email']->first());


        if (!$user || !$user->hasVerifiedEmail()) {
            return response()->json([
                'success' => true,
                'message' => "If the provided email andress exist you'll receive a password reset link"
            ]);
        }

        Password::sendResetLink([
            'email' => $data['email']
        ]);

        return response()->json([
            'success' => true,
            'message' => "If the provided email andress exist you'll receive a password reset link"
        ]);
    }
}
