import React from 'react';
import { Phone, Mail } from 'lucide-react';

// Official WhatsApp SVG icon
const WhatsAppIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      fill="#25D366"
      d="M16 3C9.372 3 4 8.372 4 15c0 2.637.87 5.07 2.33 7.003L4 29l7.297-2.321A11.97 11.97 0 0016 27c6.627 0 12-5.373 12-12S22.627 3 16 3z"
    />
    <path
      fill="#fff"
      d="M21.755 19.773l-1.449-.697c-.192-.093-.418-.139-.639-.134a.9.9 0 00-.693.278l-.495.509a8.032 8.032 0 01-3.758-3.758l.51-.495a.9.9 0 00.28-.697c-.005-.223-.053-.45-.145-.643l-.683-1.465a.885.885 0 00-.787-.492h-1.03a.88.88 0 00-.875.877c0 3.25 2.627 7.247 7.246 7.247a.878.878 0 00.874-.875v-1.038a.878.878 0 00-.488-.779z"
    />
  </svg>
);

// Temporary Botim icon (blue chat bubble)
// const BotimIcon = (props: React.SVGProps<SVGSVGElement>) => (
//   <svg
//     viewBox="0 0 24 24"
//     fill="currentColor"
//     xmlns="http://www.w3.org/2000/svg"
//     {...props}
//   >
//     <path
//       d="M12 2C6.477 2 2 6.03 2 10.992c0 2.27.95 4.34 2.527 5.9L4 22l5.355-2.664c.84.236 1.74.364 2.645.364 5.523 0 10-4.03 10-8.992C22 6.03 17.523 2 12 2z"
//     />
//   </svg>
// );

export const LiveChat: React.FC = () => {
  const chatOptions = [
    {
      id: 'whatsapp',
      name: 'WhatsApp',
      icon: WhatsAppIcon,
      color: 'bg-green-500',
      href: 'https://wa.me/971585585101', // replace with official WhatsApp link
    },
    {
      id: 'call',
      name: 'Phone Call',
      icon: Phone,
      color: 'bg-purple-500',
      href: 'tel:+971585585101',
    },
    
    {
      id: 'email',
      name: 'Email',
      icon: Mail,
      color: 'bg-red-500',
      href: 'mailto:info@jawassongroup.com',
    },
  ];

  return (
    <>
      {/* Mobile: floating bar at bottom */}
      <div className="fixed bottom-0 left-0 w-full z-50 bg-white border-t border-gray-200 shadow-2xl py-2 px-2 flex-row justify-around items-center max-sm:flex hidden">
        {chatOptions.map((option) => {
          const Icon = option.icon;
          return (
            <a
              key={option.id}
              href={option.href}
              className="flex items-center gap-2 px-3 py-2 rounded-lg border border-gray-200 hover:bg-gray-50 transition w-full justify-center"
            >
              <div className={`p-2 rounded-full ${option.color}`}>
                <Icon className="w-5 h-5 text-white" aria-hidden="true" />
              </div>
              <span className="text-xs font-bold text-gray-800">
                {option.name}
              </span>
            </a>
          );
        })}
      </div>

      {/* Desktop: floating box at bottom right */}
      <div className="max-sm:hidden fixed bottom-6 right-6 z-50 w-[80px] bg-white rounded-2xl shadow-2xl p-2 border border-gray-200">
        <h4 className="font-semibold text-gray-900 text-[10px] mb-2">Live Support</h4>
        <div className="flex flex-col gap-2">
          {chatOptions.map((option) => {
            const Icon = option.icon;
            return (
              <a
                key={option.id}
                href={option.href}
                className="flex flex-col items-center text-center p-1 rounded-lg border border-gray-200 hover:bg-gray-50 transition"
              >
                <div className={`p-1.5 rounded-full ${option.color} mb-1`}>
                  <Icon className="w-4 h-4 text-white" aria-hidden="true" />
                </div>
                <span className="text-[8px] font-medium text-gray-800">
                  {option.name}
                </span>
              </a>
            );
          })}
        </div>
      </div>
    </>
  );
};
