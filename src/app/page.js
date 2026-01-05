import LocaleSwitcher from '@/components/LocaleSwitcher';
import {useTranslations} from 'next-intl';

import {getTranslations} from 'next-intl/server';

export default async function Page() {
  // const t = useTranslations('Basic');
  const t = await getTranslations('Basic');
  return (
    <div className="note--empty-state">
      <LocaleSwitcher />
      {/* <LangSwitch /> */}
      <span className="note-text--empty-state">
        {/* Click a note on the left to view something! 🥺 */}
        {t('initText')}
      </span>
    </div>
  )
}