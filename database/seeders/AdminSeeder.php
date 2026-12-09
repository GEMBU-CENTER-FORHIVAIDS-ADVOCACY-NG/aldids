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
        $admin = User::firstOrNew(['email' => $adminEmail]);

        if (! $admin->exists) {
            $admin->name = config('app.admin_name');
            $admin->password = config('app.admin_password_hash') ?: config('app.admin_password');
            $admin->is_admin = true;
            $admin->email_verified_at = now();
            $admin->remember_token = Str::random(10);
            $admin->save();

            return;
        }

        // Ensure the user is marked as admin even if it already exists.
        if (! $admin->is_admin) {
            $admin->update(['is_admin' => true]);
        }
    }
}
