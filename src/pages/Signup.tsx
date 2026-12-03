import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { AuthLayout } from '@/components/auth/AuthLayout';
import { useToast } from '@/hooks/use-toast';
import { Loader2, ArrowRight } from 'lucide-react';
import { z } from 'zod';
import { useTranslation } from 'react-i18next';

export default function Signup() {
  const { t } = useTranslation();
  const [firstNames, setFirstNames] = useState('');
  const [lastNames, setLastNames] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const navigate = useNavigate();
  const { toast } = useToast();

  const signupSchema = z.object({
    firstNames: z.string().trim().min(2, { message: t('auth.nameMin') }).max(100),
    lastNames: z.string().trim().min(2, { message: t('auth.nameMin') }).max(100),
    email: z.string().trim().email({ message: t('auth.invalidEmail') }),
    password: z.string().min(6, { message: t('auth.passwordMin') }),
    confirmPassword: z.string(),
  }).refine((data) => data.password === data.confirmPassword, {
    message: t('auth.passwordsDontMatch'),
    path: ["confirmPassword"],
  });

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});

    const result = signupSchema.safeParse({ firstNames, lastNames, email, password, confirmPassword });
    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      result.error.errors.forEach((err) => {
        const field = err.path[0] as string;
        fieldErrors[field] = err.message;
      });
      setErrors(fieldErrors);
      return;
    }

    setLoading(true);
    
    const { error } = await supabase.auth.signUp({
      email: email.trim(),
      password,
      options: {
        emailRedirectTo: window.location.origin,
        data: {
          first_names: firstNames.trim(),
          last_names: lastNames.trim(),
        },
      },
    });

    setLoading(false);

    if (error) {
      toast({
        title: t('auth.signupFailed'),
        description: error.message,
        variant: "destructive",
      });
    } else {
      toast({
        title: t('auth.accountCreated'),
        description: t('auth.checkEmail'),
      });
      navigate('/login');
    }
  };

  return (
    <AuthLayout>
      <div className="mb-8">
        <p className="mb-3 text-sm font-semibold text-primary">{t('sidebar.appName')}</p>
        <h1 className="text-3xl font-semibold leading-tight">{t('auth.createAccount')}</h1>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{t('auth.enterDetails')}</p>
      </div>
        <form onSubmit={handleSignup}>
          <div className="space-y-5">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="firstNames">{t('auth.firstNames')}</Label>
                <Input id="firstNames" type="text" placeholder="Juan Carlos" value={firstNames} onChange={(e) => setFirstNames(e.target.value)} disabled={loading} autoComplete="given-name" className="h-12" />
                {errors.firstNames && <p className="text-sm text-destructive">{errors.firstNames}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="lastNames">{t('auth.lastNames')}</Label>
                <Input id="lastNames" type="text" placeholder="Pérez López" value={lastNames} onChange={(e) => setLastNames(e.target.value)} disabled={loading} autoComplete="family-name" className="h-12" />
                {errors.lastNames && <p className="text-sm text-destructive">{errors.lastNames}</p>}
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">{t('auth.email')}</Label>
              <Input id="email" type="email" placeholder="tu@ejemplo.com" value={email} onChange={(e) => setEmail(e.target.value)} disabled={loading} autoComplete="email" className="h-12" />
              {errors.email && <p className="text-sm text-destructive">{errors.email}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">{t('auth.password')}</Label>
              <Input id="password" type="password" placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} disabled={loading} autoComplete="new-password" className="h-12" />
              {errors.password && <p className="text-sm text-destructive">{errors.password}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="confirmPassword">{t('auth.confirmPassword')}</Label>
              <Input id="confirmPassword" type="password" placeholder="••••••••" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} disabled={loading} autoComplete="new-password" className="h-12" />
              {errors.confirmPassword && <p className="text-sm text-destructive">{errors.confirmPassword}</p>}
            </div>
            <Button type="submit" size="lg" className="w-full justify-between" disabled={loading}>
              {t('auth.createAccount')}{loading ? <Loader2 className="animate-spin" /> : <ArrowRight />}
            </Button>
          </div>
            <p className="mt-7 border-t border-border pt-6 text-center text-sm text-muted-foreground">
              {t('auth.alreadyHaveAccount')}{' '}
              <Link to="/login" className="text-primary hover:underline font-medium">{t('auth.signInLink')}</Link>
            </p>
        </form>
    </AuthLayout>
  );
}
