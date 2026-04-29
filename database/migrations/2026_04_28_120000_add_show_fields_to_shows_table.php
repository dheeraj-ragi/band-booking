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
        Schema::table('shows', function (Blueprint $table) {
            if (!Schema::hasColumn('shows', 'title')) {
                $table->string('title');
            }
            if (!Schema::hasColumn('shows', 'venue')) {
                $table->string('venue');
            }
            if (!Schema::hasColumn('shows', 'show_time')) {
                $table->dateTime('show_time');
            }
            if (!Schema::hasColumn('shows', 'max_seats')) {
                $table->integer('max_seats');
            }
            if (!Schema::hasColumn('shows', 'booked_seats')) {
                $table->integer('booked_seats')->default(0);
            }
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('shows', function (Blueprint $table) {
            $table->dropColumn(['title', 'venue', 'show_time', 'max_seats', 'booked_seats']);
        });
    }
};
