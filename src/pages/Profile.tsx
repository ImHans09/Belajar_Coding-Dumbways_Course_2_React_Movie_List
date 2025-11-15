import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useState } from "react";

export default function Profile() {
  const [name, setName] = useState('admin');
  const [email, setEmail] = useState('admin@email.com');
  const [password, setPassword] = useState('');
  const [repeatPassword, setRepeatPassword] = useState('');

  return (
    <div className="-mt-10 min-h-screen flex items-center justify-center">
      <div className="max-w-7xl w-full flex flex-col items-center py-6 px-4 gap-8">
        <Card className="max-w-xl w-full flex flex-col gap-4">
          <CardHeader>
            <h2 className="text-2xl/relaxed md:text-3xl/relaxed text-center font-semibold">Your profile</h2>
          </CardHeader>
          <CardContent>
            <form className="w-full flex flex-col gap-2">
              <div className="flex flex-col gap-6">
                <div className="flex flex-col gap-1">
                  <Label htmlFor="name" className="text-md font-medium text-slate-600">Name</Label>
                  <Input 
                    id="name"
                    type="text"
                    placeholder="Input your name"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    required
                  />
                </div>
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
                <div className="flex flex-col gap-1">
                  <Label htmlFor="repeatPassword" className="text-md font-medium text-slate-600">Repeat Passowrd</Label>
                  <Input 
                    id="repeatPassword"
                    type="password"
                    placeholder="Validate your password"
                    value={repeatPassword}
                    onChange={(event) => setRepeatPassword(event.target.value)}
                    required
                  />
                </div>
              </div>
              {/* {errorMsg && (
                <p className="text-xs text-rose-600">{errorMsg}</p>
              )} */}
              <Button type="submit" className="mt-6 rounded-md bg-green-400 hover:bg-green-500">
                <span className="text-[16px]">Save</span>
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}