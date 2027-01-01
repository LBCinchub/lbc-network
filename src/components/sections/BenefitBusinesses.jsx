import React from 'react';
import { PhoneCall, Wrench, ScanLine, Bot, Store, TrendingUp } from 'lucide-react';
import Reveal from './Reveal';

const benefits = [
  {
    icon: PhoneCall,
    title: 'You never miss a call',
    description:
      'LBC AI answers your business line around the clock. It greets every caller with your business name, knows your hours, services and prices, and takes complete messages — so a customer who calls after closing still reaches a business that answers.',
  },
  {
    icon: Wrench,
    title: 'LBC Auto AI for repair shops',
    description:
      'Your customers talk to an assistant that answers with your shop\'s own prices — not generic guesses. It builds estimates and invoices, and every shop\'s customers and data stay private to that shop.',
  },
  {
    icon: ScanLine,
    title: 'Scanning that explains the fix',
    description:
      'The LBC scanner reads the vehicle and explains the fault — and what fixes it — in plain words, so the diagnosis makes sense to the mechanic and the customer alike.',
  },
  {
    icon: Bot,
    title: 'Your own AI agent',
    description:
      'LBC AI gives your business an agent with your business\'s knowledge that works for you in the app and on Telegram — answering questions, drafting, and handling the routine work.',
  },
  {
    icon: Store,
    title: 'Sell on the marketplace',
    description:
      'List your own goods and services on the LBC Hub marketplace and put them in front of the LBC community — your storefront and your listings, alongside the businesses already selling there.',
  },
  {
    icon: TrendingUp,
    title: 'We help your business grow',
    description:
      'We look at what\'s really happening in your business, fix what\'s holding it back, and move it forward — more customers, more revenue.',
  },
];

export default function BenefitBusinesses() {
  return (
    <section className="relative z-10 py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.2em] text-[#2E9BFF]/80 mb-3">For Businesses</p>
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-3">
            How LBC <span className="text-gradient-brand">benefits your business</span>
          </h2>
          <p className="text-white/45 max-w-2xl mb-10">
            LBC is working tools, live today — an AI that answers your phone, runs your
            shop's front desk, reads your customers' cars, works as your own agent, gives
            you a storefront on the marketplace, and people who help your business grow.
            Here is what that means for a business, in plain terms.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {benefits.map((b) => {
              const Icon = b.icon;
              return (
                <div
                  key={b.title}
                  className="p-5 rounded-2xl border border-white/10 bg-white/[0.02] hover:bg-white/[0.04] hover:border-white/20 transition-colors flex flex-col"
                >
                  <span className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5 text-white/70" />
                  </span>
                  <h3 className="text-base font-semibold text-white">{b.title}</h3>
                  <p className="text-sm text-white/55 mt-3 leading-relaxed flex-1">{b.description}</p>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
