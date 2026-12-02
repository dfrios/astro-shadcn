import type { FloatingWhatsAppProps } from '@digicroz/react-floating-whatsapp';

import { FloatingWhatsApp as FloatingWhatsAppBase } from '@digicroz/react-floating-whatsapp';

declare global {
  interface Window {
    dataLayer?: unknown[];
  }
}

type Props = Omit<FloatingWhatsAppProps, 'onSubmit'> & {
  onSubmit?: FloatingWhatsAppProps['onSubmit'];
};

export const FloatingWhatsApp = ({ onSubmit, ...props }: Props) => {
  const handleSubmit: NonNullable<FloatingWhatsAppProps['onSubmit']> = (event, formValue) => {
    window.dataLayer?.push({ event: 'whatsapp_form_submit', form_type: 'contact' });
    onSubmit?.(event, formValue);
  };

  return <FloatingWhatsAppBase {...props} onSubmit={handleSubmit} />;
};
