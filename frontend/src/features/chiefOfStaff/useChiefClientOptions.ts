import { useTranslation } from 'react-i18next';

export function useChiefClientOptions() {
  const { t } = useTranslation('chiefOfStaff');
  return [
    { value: 'CODEX_CLI', label: t('codex') },
    { value: 'QODER_CLI', label: t('qoder') },
    { value: 'QODER_CN_CLI', label: t('qoderCn') },
  ];
}
