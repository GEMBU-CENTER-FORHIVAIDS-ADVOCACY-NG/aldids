<?php

namespace App\Traits;

use Illuminate\Support\Facades\Cache;

trait ClearsPortfolioCache
{
    /**
     * Clear the cached portfolio data.
     */
    protected function clearPortfolioCache(): void
    {
        Cache::forget('portfolio.home');
    }
}
