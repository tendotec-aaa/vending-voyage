import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { AuthLayout } from '@/components/auth/AuthLayout';
import { useToast } from '@/hooks/use-toast';
import { Loader2, ArrowRight, Eye, EyeOff } from 'lucide-react';
import { z } from 'zod';
import { useTranslation } from 'react-i18next';

export default function Login() {
  const { t } = useTranslation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const navigate = useNavigate();
  const { toast } = useToast();

  const loginSchema = z.object({
    email: z.string().trim().email({ message: t('auth.invalidEmail') }),
    password: z.string().min(6, { message: t('auth.passwordMin') }),
  });

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});

    const result = loginSchema.safeParse({ email, password });
    if (!result.success) {
      const fieldErrors: { email?: string; password?: string } = {};
      result.error.errors.forEach((err) => {
        if (err.path[0] === 'email') fieldErrors.email = err.message;
        if (err.path[0] === 'password') fieldErrors.password = err.message;
      });
      setErrors(fieldErrors);
      return;
    }

    setLoading(true);
    
    const { error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });

    setLoading(false);

    if (error) {
      toast({
        title: t('auth.loginFailed'),
        description: error.message,
        variant: "destructive",
      });
    } else {
      toast({
        title: t('auth.loginSuccess'),
        description: t('auth.loginSuccessDesc'),
      });
      navigate('/');
    }
  };

  return (
    <AuthLayout>
      <div className="mb-8">
        <p className="mb-3 text-sm font-semibold text-primary">{t('sidebar.appName')}</p>
        <h1 className="text-3xl font-semibold leading-tight">{t('auth.welcomeBack')}</h1>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{t('auth.enterCredentials')}</p>
      </div>
      <form onSubmit={handleLogin} className="space-y-5">
        <div className="space-y-2">
          <Label htmlFor="email">{t('auth.email')}</Label>
          <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} disabled={loading} autoComplete="email" className="h-12" aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-error" : undefined} />
          {errors.email && <p id="email-error" className="text-sm text-destructive">{errors.email}</p>}
        </div>
        <div className="space-y-2">
          <Label htmlFor="password">{t('auth.password')}</Label>
          <div className="relative">
            <Input id="password" type={showPassword ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value)} disabled={loading} autoComplete="current-password" className="h-12 pr-12" aria-invalid={!!errors.password} aria-describedby={errors.password ? "password-error" : undefined} />
            <Button type="button" variant="ghost" size="icon" className="absolute right-0.5 top-0.5 text-muted-foreground" onClick={() => setShowPassword(!showPassword)} aria-label={t(showPassword ? 'shell.hidePassword' : 'shell.showPassword')} title={t(showPassword ? 'shell.hidePassword' : 'shell.showPassword')}>
              {showPassword ? <EyeOff /> : <Eye />}
            </Button>
          </div>
          {errors.password && <p id="password-error" className="text-sm text-destructive">{errors.password}</p>}
        </div>
        <Button type="submit" size="lg" className="w-full justify-between" disabled={loading}>
          {t('auth.signIn')}{loading ? <Loader2 className="animate-spin" /> : <ArrowRight />}
        </Button>
      </form>
      <p className="mt-7 border-t border-border pt-6 text-center text-sm text-muted-foreground">
        {t('auth.noAccount')}{' '}<Link to="/signup" className="font-semibold text-primary underline-offset-4 hover:underline">{t('auth.signUp')}</Link>
      </p>
    </AuthLayout>
  );
}
