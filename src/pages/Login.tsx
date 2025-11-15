import React, { useState } from "react"
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { useAuth } from "@/hooks/useAuth";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const handleLogin = (event: React.FormEvent) => {
    event.preventDefault()

    if (email === 'admin@email.com' && password === '1234') {
      login('token_admin')
      navigate('/')
    } else {
      setErrorMsg('email or password is incorrect')
    }
  };

  return (
    <div className="-mt-10 min-h-screen flex items-center justify-center">
      <div className="max-w-7xl w-full flex flex-col items-center py-6 px-4 gap-8">
        <Card className="max-w-xl w-full flex flex-col gap-4">
          <CardHeader>
            <h2 className="text-2xl/relaxed md:text-3xl/relaxed text-center font-semibold">Login to your account</h2>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="w-full flex flex-col gap-2">
              <div className="flex flex-col gap-6">
                <div className="flex flex-col gap-1">
                  <Label htmlFor="email" className="text-md font-medium text-slate-600">Email</Label>
                  <Input 
                    id="email"
                    type="email"
                    placeholder="example@email.com"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    required
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <Label htmlFor="password" className="text-md font-medium text-slate-600">Passowrd</Label>
                  <Input 
                    id="password"
                    type="password"
                    placeholder="Input your password"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    required
                  />
                </div>
              </div>
              {errorMsg && (
                <p className="text-xs text-rose-600">{errorMsg}</p>
              )}
              <Button type="submit" className="mt-6 rounded-md bg-green-400 hover:bg-green-500">
                <span className="text-[16px]">Login</span>
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}