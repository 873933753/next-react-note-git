'use client'

import { useTransition } from 'react'
import { setUserLocale } from '@/i18n/service'
import { useLocale } from 'next-intl';


export default function LocaleSwitcher() {
  const [isPending, startTransition] = useTransition();
  const locale = useLocale();

  function onChange(locale) {
    startTransition(() => {
      setUserLocale(locale);
    });
  }

  return (
    <select
      className="bg-transparent"
      disabled={isPending}
      defaultValue={locale}
      onChange={e => onChange(e.target.value)}
    >
      <option className="bg-gray-600" value='en'>English</option>
      <option className="bg-gray-600" value='zh'>中文</option>
    </select>
  )
}