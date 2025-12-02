import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface Voucher {
  code: string;
  amount: number;
  isUsed: boolean;
  usedAt?: string;
  expiresAt: string;
  createdAt: string;
}

export interface Transaction {
  id: string;
  type: 'voucher_redeem' | 'voucher_sent' | 'voucher_received' | 'purchase';
  amount: number;
  description: string;
  date: string;
  relatedEmail?: string;
}

interface VoucherState {
  vouchers: Voucher[];
  transactions: Transaction[];
  redeemVoucher: (code: string) => { success: boolean; amount?: number; message: string };
  sendVoucher: (amount: number, recipientEmail: string) => { success: boolean; code?: string; message: string };
  addTransaction: (transaction: Omit<Transaction, 'id' | 'date'>) => void;
  getAvailableVouchers: () => Voucher[];
}

// Pre-defined voucher codes for demo
const predefinedVouchers: Voucher[] = [
  { code: 'WELCOME10', amount: 10, isUsed: false, expiresAt: '2025-12-31', createdAt: '2024-01-01' },
  { code: 'BEAUTY20', amount: 20, isUsed: false, expiresAt: '2025-12-31', createdAt: '2024-01-01' },
  { code: 'GLOW50', amount: 50, isUsed: false, expiresAt: '2025-12-31', createdAt: '2024-01-01' },
  { code: 'VIP100', amount: 100, isUsed: false, expiresAt: '2025-12-31', createdAt: '2024-01-01' },
];

export const useVouchers = create<VoucherState>()(
  persist(
    (set, get) => ({
      vouchers: predefinedVouchers,
      transactions: [],

      redeemVoucher: (code: string) => {
        const vouchers = get().vouchers;
        const voucher = vouchers.find(v => v.code.toUpperCase() === code.toUpperCase());
        
        if (!voucher) {
          return { success: false, message: 'Invalid voucher code' };
        }
        
        if (voucher.isUsed) {
          return { success: false, message: 'This voucher has already been used' };
        }
        
        if (new Date(voucher.expiresAt) < new Date()) {
          return { success: false, message: 'This voucher has expired' };
        }

        // Mark as used
        set({
          vouchers: vouchers.map(v => 
            v.code === voucher.code 
              ? { ...v, isUsed: true, usedAt: new Date().toISOString() }
              : v
          )
        });

        // Add transaction
        get().addTransaction({
          type: 'voucher_redeem',
          amount: voucher.amount,
          description: `Redeemed voucher ${voucher.code}`,
        });

        return { success: true, amount: voucher.amount, message: `Successfully redeemed $${voucher.amount}!` };
      },

      sendVoucher: (amount: number, recipientEmail: string) => {
        const code = `GIFT${Math.random().toString(36).substr(2, 6).toUpperCase()}`;
        const newVoucher: Voucher = {
          code,
          amount,
          isUsed: false,
          expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(), // 30 days
          createdAt: new Date().toISOString(),
        };

        set({ vouchers: [...get().vouchers, newVoucher] });

        get().addTransaction({
          type: 'voucher_sent',
          amount: -amount,
          description: `Sent voucher to ${recipientEmail}`,
          relatedEmail: recipientEmail,
        });

        return { success: true, code, message: `Voucher ${code} sent to ${recipientEmail}!` };
      },

      addTransaction: (transaction) => {
        const newTransaction: Transaction = {
          ...transaction,
          id: Math.random().toString(36).substr(2, 9),
          date: new Date().toISOString(),
        };
        set({ transactions: [newTransaction, ...get().transactions] });
      },

      getAvailableVouchers: () => {
        return get().vouchers.filter(v => !v.isUsed && new Date(v.expiresAt) > new Date());
      },
    }),
    {
      name: 'voucher-storage',
    }
  )
);
