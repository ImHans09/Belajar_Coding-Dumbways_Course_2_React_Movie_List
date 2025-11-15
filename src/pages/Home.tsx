import { useEffect, useState } from "react";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { api } from "@/services/api";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { DialogTrigger } from "@radix-ui/react-dialog";
import type { Movie } from "@/models/movies";

export default function Home() {
  const [movies, setMovies] = useState<Movie[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await api.get('/movies')
        setMovies(response.data)
      } catch (error) {
        console.error('Failed fetch movies', error);
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])
  
  return (
    <div className="flex justify-center">
      <div className="max-w-7xl w-full flex flex-col py-6 px-4 gap-8">
        <h2 className="text-4xl md:text-5xl font-semibold">Movies</h2>
        {loading && (
          <div className="min-h-screen min-w-screen flex flex-col items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" className="size-10 text-slate-600">
              <path stroke-linecap="round" stroke-linejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0 3.181 3.183a8.25 8.25 0 0 0 13.803-3.7M4.031 9.865a8.25 8.25 0 0 1 13.803-3.7l3.181 3.182m0-4.991v4.99" />
            </svg>
            <span className="text-md text-slate-600">Loading</span>
          </div>
        )}
        <div className="flex flex-col md:flex-row gap-8 md:gap-3">
          <ul className="w-full grid md:grid-cols-2 gap-4">
            {movies.map(movie => 
              <div>
                <Dialog key={movie.Title}>
                  <Card className="shadow-none border border-slate-300">
                    <div className="flex flex-row items-center justify-between pr-7">
                      <CardHeader className="flex-1">
                        <CardTitle>
                          <DialogTrigger asChild>
                            <span onClick={() => setSelectedMovie(movie)} className="text-2xl md:text-3xl hover:underline text-slate-800 dark:text-slate-50 line-clamp-1 cursor-pointer">{movie.Title}</span>
                          </DialogTrigger>
                        </CardTitle>
                        <CardDescription className="text-lg md:text-xl text-slate-600 dark:text-slate-700">Duration: {movie.Runtime}</CardDescription>
                      </CardHeader>
                    </div>
                  </Card>
                  <DialogContent>
                    <DialogTitle className="line-clamp-2">{movie?.Title}</DialogTitle>
                    <DialogDescription>Duration: {movie?.Runtime}</DialogDescription>
                    <span>Year: {movie?.Year}</span>
                  </DialogContent>
                </Dialog>
              </div>
            )}
          </ul>
        </div>
      </div>
    </div>
  );
}