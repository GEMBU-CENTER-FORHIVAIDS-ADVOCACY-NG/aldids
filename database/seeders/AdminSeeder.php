<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class AdminSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $adminEmail = config('app.admin_email');
        $adminPassword = config('app.admin_password');

        $admin = User::firstOrCreate(
            ['email' => $adminEmail],
            [
                'name' => config('app.admin_name'),
                'password' => $adminPassword,
                'is_admin' => true,
                'email_verified_at' => now(),
                'remember_token' => Str::random(10),
            ]
        );

        // Ensure the user is marked as admin even if it already exists
        if (! $admin->is_admin) {
            $admin->update(['is_admin' => true]);
        }
    }
}
