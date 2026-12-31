<?php

namespace App\Support;

// Works out the device, browser, system and country of a visit without an IP address. The country comes from the browser's time zone.
class Visitor
{
    private const ZONES = [
        'US' => ['America/New_York', 'America/Chicago', 'America/Denver', 'America/Los_Angeles', 'America/Phoenix', 'America/Anchorage', 'America/Detroit', 'America/Boise', 'America/Juneau', 'America/Adak', 'America/Nome', 'America/Sitka', 'America/Yakutat', 'America/Metlakatla', 'America/Menominee', 'Pacific/Honolulu', 'America/Puerto_Rico', 'US/'],
        'CA' => ['America/Toronto', 'America/Vancouver', 'America/Edmonton', 'America/Winnipeg', 'America/Halifax', 'America/Regina', 'America/St_Johns', 'America/Montreal', 'America/Moncton', 'America/Whitehorse', 'America/Yellowknife', 'America/Iqaluit', 'America/Glace_Bay', 'America/Goose_Bay', 'America/Swift_Current', 'America/Dawson_Creek', 'America/Inuvik', 'Canada/'],
        'GB' => ['Europe/London', 'Europe/Belfast'], 'IE' => ['Europe/Dublin'], 'AU' => ['Australia/'], 'NZ' => ['Pacific/Auckland'],
        'DE' => ['Europe/Berlin'], 'FR' => ['Europe/Paris'], 'ES' => ['Europe/Madrid', 'Atlantic/Canary'], 'IT' => ['Europe/Rome'], 'NL' => ['Europe/Amsterdam'], 'BE' => ['Europe/Brussels'],
        'CH' => ['Europe/Zurich'], 'AT' => ['Europe/Vienna'], 'SE' => ['Europe/Stockholm'], 'NO' => ['Europe/Oslo'], 'DK' => ['Europe/Copenhagen'], 'FI' => ['Europe/Helsinki'],
        'PL' => ['Europe/Warsaw'], 'PT' => ['Europe/Lisbon'], 'GR' => ['Europe/Athens'], 'RO' => ['Europe/Bucharest'], 'CZ' => ['Europe/Prague'], 'HU' => ['Europe/Budapest'],
        'UA' => ['Europe/Kyiv', 'Europe/Kiev'], 'TR' => ['Europe/Istanbul'], 'RU' => ['Europe/Moscow'], 'IL' => ['Asia/Jerusalem'], 'AE' => ['Asia/Dubai'], 'SA' => ['Asia/Riyadh'],
        'QA' => ['Asia/Qatar'], 'IN' => ['Asia/Kolkata', 'Asia/Calcutta'], 'BD' => ['Asia/Dhaka'], 'PK' => ['Asia/Karachi'], 'NP' => ['Asia/Kathmandu'], 'LK' => ['Asia/Colombo'],
        'SG' => ['Asia/Singapore'], 'MY' => ['Asia/Kuala_Lumpur'], 'PH' => ['Asia/Manila'], 'ID' => ['Asia/Jakarta'], 'TH' => ['Asia/Bangkok'], 'VN' => ['Asia/Ho_Chi_Minh', 'Asia/Saigon'],
        'JP' => ['Asia/Tokyo'], 'KR' => ['Asia/Seoul'], 'CN' => ['Asia/Shanghai'], 'HK' => ['Asia/Hong_Kong'], 'TW' => ['Asia/Taipei'],
        'ZA' => ['Africa/Johannesburg'], 'NG' => ['Africa/Lagos'], 'KE' => ['Africa/Nairobi'], 'EG' => ['Africa/Cairo'], 'MA' => ['Africa/Casablanca'],
        'BR' => ['America/Sao_Paulo'], 'MX' => ['America/Mexico_City', 'America/Tijuana', 'America/Monterrey'], 'AR' => ['America/Argentina/'], 'CO' => ['America/Bogota'], 'CL' => ['America/Santiago'], 'PE' => ['America/Lima'],
    ];

    public static function country(?string $tz, ?string $lang): ?string
    {
        $tz = (string) $tz;
        if (preg_match('#^America/(Indiana|Kentucky|North_Dakota)/#', $tz)) {
            return 'US';
        }
        foreach (self::ZONES as $code => $list) {
            foreach ($list as $z) {
                if ($tz === $z || (str_ends_with($z, '/') && str_starts_with($tz, $z))) {
                    return $code;
                }
            }
        }
        // Unknown time zone: the language setting, such as en-US, is the next best guess.
        return preg_match('/^[a-z]{2,3}-([A-Z]{2})$/', (string) $lang, $m) ? $m[1] : null;
    }

    public static function device(string $ua, int $width): string
    {
        if (preg_match('/iPad|Tablet|PlayBook|Silk|(Android(?!.*Mobile))/i', $ua)) {
            return 'Tablet';
        }

        return preg_match('/Mobi|iPhone|Android/i', $ua) || ($width && $width < 700) ? 'Mobile' : 'Desktop';
    }

    public static function browser(string $ua): string
    {
        foreach (['Edg/' => 'Edge', 'OPR/' => 'Opera', 'SamsungBrowser' => 'Samsung', 'Firefox/' => 'Firefox', 'FxiOS' => 'Firefox', 'CriOS' => 'Chrome', 'Chrome/' => 'Chrome', 'Safari/' => 'Safari'] as $k => $v) {
            if (str_contains($ua, $k)) {
                return $v;
            }
        }

        return 'Other';
    }

    public static function os(string $ua): string
    {
        foreach (['iPhone' => 'iOS', 'iPad' => 'iOS', 'Android' => 'Android', 'CrOS' => 'ChromeOS', 'Windows' => 'Windows', 'Macintosh' => 'macOS', 'Linux' => 'Linux'] as $k => $v) {
            if (str_contains($ua, $k)) {
                return $v;
            }
        }

        return 'Other';
    }

    public static function bot(string $ua): bool
    {
        return $ua === '' || (bool) preg_match('/bot|crawl|spider|slurp|headless|lighthouse|pagespeed|preview|facebookexternalhit|python|curl|wget|java\/|httpclient|monitor/i', $ua);
    }
}
