<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Auth\Events\Verified;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Config;

class EmailVerifyController extends Controller
{
    public function verify(Request $request)
    {
        $fronted_url = Config::get('app.frontend_url');
        $user = User::find($request->route('id'));

        if (!$user || !hash_equals(sha1($user->getEmailForVerification()), $request->route('hash'))) {

            $message = 'Cannot verify email';

            if ($request->expectsJson()) {
                [
                    'success' => false,
                    'message' => $message
                ];
            }
            return $this->redirectFrontend($fronted_url, 'invalid', $message);
        };



        if (!$request->hasValidSignature()) {

            $message = 'URL signature is not valid';

            if ($request->expectsJson()) {
                [
                    'success' => false,
                    'message' => $message
                ];
            }
            return $this->redirectFrontend($fronted_url, 'invalid', $message);
        }


        if ($user->hasVerifiedEmail()) {
            $message = 'Email already verified';

            if ($request->expectsJson()) {
                [
                    'success' => false,
                    'message' => $message
                ];
            }
            return $this->redirectFrontend($fronted_url, 'success', $message);
        }



        if ($user->markEmailVerified()) {
            event(new Verified(($user)));

            if ($request->expectsJson()) {
                $message =  "Email verified succefully";
                [
                    'success' => true,
                    'message' => $message
                ];
            }
        }



        return $this->redirectFrontend($fronted_url, 'success', 'Email verified succefully');
    }


    public function resend(Request $request)
    {
        $user = $request->user();

        if ($user->hasVerifiedEmail()) {
            return response()->json([
                'success' => false,
                'message' => "Email already verified"
            ], 422);
        }

        //invio notifica

        $user->sendEmailVerificationNotification();

        return response()->json([
            'success' => true,
            'message' => 'verification notification sent successfully'
        ]);
    }

    private function redirectFrontend(string $base, string $status, string $message)
    {
        $sep = str_contains($base, '?') ? '&' : '?';
        $url = url()->query("{$base}{$sep}status={$status}", ["message" => $message]);
        return redirect()->away($url);
    }
}
