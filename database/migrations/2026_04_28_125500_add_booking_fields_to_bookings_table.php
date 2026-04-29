<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('bookings', function (Blueprint $table) {
            if (!Schema::hasColumn('bookings', 'show_id')) {
                $table->foreignId('show_id')->nullable()->constrained('shows')->cascadeOnDelete();
            }
            if (!Schema::hasColumn('bookings', 'user_id')) {
                $table->foreignId('user_id')->nullable()->constrained('users')->cascadeOnDelete();
            }
            if (!Schema::hasColumn('bookings', 'tickets_count')) {
                $table->integer('tickets_count');
            }
            if (!Schema::hasColumn('bookings', 'qr_code')) {
                $table->string('qr_code')->nullable();
            }
            if (!Schema::hasColumn('bookings', 'is_checked_in')) {
                $table->boolean('is_checked_in')->default(false);
            }
            if (!Schema::hasColumn('bookings', 'payment_status')) {
                $table->string('payment_status')->default('pending');
            }
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('bookings', function (Blueprint $table) {
            if (Schema::hasColumn('bookings', 'show_id')) {
                $table->dropConstrainedForeignId('show_id');
            }
            foreach (['user_id', 'tickets_count', 'qr_code', 'is_checked_in', 'payment_status'] as $column) {
                if (Schema::hasColumn('bookings', $column)) {
                    $table->dropColumn($column);
                }
            }
        });
    }
};
