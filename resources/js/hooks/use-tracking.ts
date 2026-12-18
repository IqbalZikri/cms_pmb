import { usePage } from '@inertiajs/react';
import { useEffect } from 'react';

const post = (url: string, data: object) => {
    const body = JSON.stringify(data);
    try {
        // sendBeacon tetap terkirim walau tab ditutup
        if (
            navigator.sendBeacon(
                url,
                new Blob([body], { type: 'application/json' }),
            )
        )
            return;
    } catch {
        /* lanjut ke fetch */
    }
    fetch(url, {
        method: 'POST',
        body,
        keepalive: true,
        headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
        },
    }).catch(() => {});
};

const visitorId = () => {
    try {
        let id = localStorage.getItem('vid');
        if (!id) {
            id = crypto.randomUUID();
            localStorage.setItem('vid', id);
        }
        return id;
    } catch {
        return crypto.randomUUID();
    }
};

export function useTracking() {
    const { url } = usePage();

    // Kunjungan + durasi, dicatat ulang setiap pindah halaman
    useEffect(() => {
        const id = crypto.randomUUID();
        const visitor = visitorId();
        const path = url.split('?')[0];
        const ref = document.referrer;
        const referrer =
            ref && new URL(ref).host !== location.host ? ref : null;
        let detik = 0;

        const kirim = () =>
            post('/track/pageview', {
                id,
                visitor,
                path,
                referrer,
                duration: detik,
            });

        kirim();
        // hitung hanya saat tab benar-benar terlihat
        const tick = setInterval(() => {
            if (document.visibilityState === 'visible') detik++;
        }, 1000);
        const ping = setInterval(kirim, 15000);
        const onHide = () => document.visibilityState === 'hidden' && kirim();

        document.addEventListener('visibilitychange', onHide);
        window.addEventListener('pagehide', kirim);

        return () => {
            kirim(); // kirim durasi akhir halaman sebelumnya
            clearInterval(tick);
            clearInterval(ping);
            document.removeEventListener('visibilitychange', onHide);
            window.removeEventListener('pagehide', kirim);
        };
    }, [url]);

    // Klik pada elemen yang punya atribut data-track
    useEffect(() => {
        const onClick = (e: MouseEvent) => {
            const el = (e.target as HTMLElement).closest<HTMLElement>(
                '[data-track]',
            );
            if (el)
                post('/track/click', {
                    label: el.dataset.track,
                    path: location.pathname,
                });
        };
        document.addEventListener('click', onClick);
        return () => document.removeEventListener('click', onClick);
    }, []);
}
