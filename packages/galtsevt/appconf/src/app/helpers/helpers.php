<?php

use Galtsevt\AppConf\app\Models\Setting;
use Illuminate\Support\Facades\Cache;
use Modules\Accessories\App\Models\AccessoriesProduct;

function settings(string $key, $group = 'main', $default = null)
{
    if (!$settings = Cache::get('admin_settings' . $group, null)) {
        $settings = Setting::getByGroup($group);
        Cache::put('admin_settings' . $group, $settings);
    }

    return $settings[$key] ?? $default;
}

function settingsImage(string $moduleClass, string $prefix)
{
    $images = settingsImages(moduleClass: $moduleClass);

    return $images[$prefix] ?? null;
}

function settingsImages(string $moduleClass)
{
    return Setting::image($moduleClass);
}
