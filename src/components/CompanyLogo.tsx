import React, { useEffect, useMemo, useState } from 'react';
import type { SierCompany } from '../types/company';

interface CompanyLogoProps {
  company: Pick<
    SierCompany,
    'id' | 'name' | 'shortName' | 'englishName' | 'officialUrl'
  >;
  size?: 'xs' | 'sm' | 'md' | 'lg';
}

const SIZE_CLASSES: Record<
  NonNullable<CompanyLogoProps['size']>,
  { box: string; img: string; text: string }
> = {
  xs: { box: 'h-5 w-5 rounded-[3px]', img: 'h-full w-full p-[2px]', text: 'text-[9px]' },
  sm: { box: 'h-6 w-6 rounded', img: 'h-full w-full p-[2.5px]', text: 'text-[10px]' },
  md: { box: 'h-7 w-7 rounded', img: 'h-full w-full p-[3px]', text: 'text-[11px]' },
  lg: { box: 'h-10 w-10 rounded-md', img: 'h-full w-full p-[4px]', text: 'text-sm' },
};

/**
 * Google S2 favicon で取得できない企業向けの検証済み公式ロゴ・アイコンURL
 */
const VERIFIED_LOGO_OVERRIDES: Record<string, string> = {
  'dentsu-digital': 'https://www.dentsudigital.co.jp/apple-touch-icon.png',
  'dl-techx': 'https://www.dl-techx.com/assets/img/icon-192.png',
  'jr-system': 'https://www.jrs.co.jp/assets/img/common/favicon/apple-touch-icon.png',
  mki: 'https://www.mki.co.jp/favicon.ico',
  'nic-group':
    'https://storage.googleapis.com/website1-prd1-wordpress-bkt/1/2023/02/favicon-1-150x150.png',
  'ntt-integration':
    'https://storage.googleapis.com/website1-prd1-wordpress-bkt/1/2023/02/favicon-1-150x150.png',
  'nttdata-sms':
    'https://www.nttdata-sms.co.jp/assets/img/common/apple-touch-icon-precomposed.png',
  'nttdata-ft':
    'https://www.nttdft.com/assets/img/common/apple-touch-icon-precomposed.png',
  'nx-infosys': 'https://www.nx-infosys.com/common/images/apple-touch-icon.png',
  obic: 'https://www.obic.co.jp/app-files/img/symbol/apple-touch-icon.png',
  'tt-systems':
    'https://www.ttsystems.com/application/themes/tts_2020/assets/common/img/header/logo.png',
  citycom: 'https://www.citycom.co.jp/image/logo.png',
  kel: 'https://www.kel.co.jp/assets/img/common/logo-kel.png',
  'nochu-info': 'https://www.nochu-info.co.jp/img/common/logo.svg',
  'toshiba-ds': 'https://icons.duckduckgo.com/ip3/www.global.toshiba.ico',
  denso: 'https://icons.duckduckgo.com/ip3/www.denso.com.ico',
  'hitachi-systems':
    'https://www.google.com/s2/favicons?domain=www.hitachi.co.jp&sz=64',
  'hitachi-social':
    'https://www.google.com/s2/favicons?domain=www.hitachi.co.jp&sz=64',
  'mufg-nicos':
    'https://www.google.com/s2/favicons?domain=cr.mufg.jp&sz=64',
  'sb-payment':
    'https://www.google.com/s2/favicons?domain=www.softbank.jp&sz=64',
  'nyk-bs':
    'https://www.google.com/s2/favicons?domain=www.nyk.com&sz=64',
};

function getHostnames(url: string): { fullHost: string | null; bareHost: string | null } {
  try {
    const fullHost = new URL(url).hostname;
    const bareHost = fullHost.replace(/^www\./, '');
    return {
      fullHost,
      bareHost: bareHost !== fullHost ? bareHost : null,
    };
  } catch {
    return { fullHost: null, bareHost: null };
  }
}

function getMonogram(
  company: Pick<SierCompany, 'name' | 'shortName' | 'englishName'>
): string {
  const short = company.shortName.trim();
  const asciiMatch = short.match(/^[A-Za-z0-9+]+/);
  if (asciiMatch) {
    return asciiMatch[0].slice(0, 2).toUpperCase();
  }
  return short.slice(0, 1) || company.name.slice(0, 1);
}

export const CompanyLogo: React.FC<CompanyLogoProps> = ({
  company,
  size = 'md',
}) => {
  const sources = useMemo(() => {
    const list: string[] = [];
    const override = VERIFIED_LOGO_OVERRIDES[company.id];
    if (override) list.push(override);

    const { fullHost, bareHost } = getHostnames(company.officialUrl);
    if (fullHost) {
      // www. を維持したホスト名の方がGoogle Favicon S2のヒット率が大幅に高い
      list.push(
        `https://www.google.com/s2/favicons?domain=${encodeURIComponent(fullHost)}&sz=64`
      );
      list.push(
        `https://icons.duckduckgo.com/ip3/${encodeURIComponent(fullHost)}.ico`
      );
    }
    if (bareHost) {
      list.push(
        `https://www.google.com/s2/favicons?domain=${encodeURIComponent(bareHost)}&sz=64`
      );
    }
    return [...new Set(list)];
  }, [company.id, company.officialUrl]);

  const [srcIndex, setSrcIndex] = useState(0);

  useEffect(() => {
    setSrcIndex(0);
  }, [company.id, company.officialUrl]);

  const monogram = useMemo(() => getMonogram(company), [company]);
  const s = SIZE_CLASSES[size];
  const currentSrc = sources[srcIndex];

  if (!currentSrc) {
    return (
      <span
        aria-hidden="true"
        className={`inline-flex shrink-0 items-center justify-center border border-[#DCE3EE] bg-[#EEF2F7] font-bold tracking-tight text-[#162B4D] select-none font-num ${s.box} ${s.text}`}
      >
        {monogram}
      </span>
    );
  }

  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center overflow-hidden border border-slate-200/90 bg-white select-none ${s.box}`}
    >
      <img
        src={currentSrc}
        alt=""
        loading="lazy"
        decoding="async"
        referrerPolicy="no-referrer"
        className={`object-contain ${s.img}`}
        onError={() => setSrcIndex((idx) => idx + 1)}
      />
    </span>
  );
};
