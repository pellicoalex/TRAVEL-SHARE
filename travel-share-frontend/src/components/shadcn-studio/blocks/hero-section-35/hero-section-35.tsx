import { ArrowUpRightIcon, CalendarDaysIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"

export type BlogData = {
  img: string
  date: string
  blogTitle: string
  description: string
  author: string
  badge: string
  authorLink: string
  blogLink: string
  categoryLink: string
}

const HeroSection = ({ blogdata }: { blogdata: BlogData[] }) => {
  return (
    <section className="bg-muted pt-24 pb-12 sm:pb-16 lg:pb-24">
      <div className="mx-auto flex h-full max-w-7xl flex-col gap-16 px-4 sm:px-6 lg:px-8">
        <div className="flex max-w-4xl flex-col items-center gap-4 self-center text-center">
          <Badge variant="outline" className="text-sm font-normal">
            Trusted by 1,000,000+ professionals
          </Badge>

          <h1 className="text-3xl leading-[1.29167] font-semibold text-balance sm:text-4xl lg:text-5xl">
            Build Better Products with Insights that Drive Real Impact.
          </h1>

          <p className="mx-auto max-w-2xl text-xl text-muted-foreground">
            Learn how to design, develop, launch, and grow digital products
            through practical knowledge and proven frameworks.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {blogdata.map((item, index) => (
            <Card
              key={`${item.author}-${index}`}
              className="group py-0 shadow-none"
            >
              <CardContent className="grid grid-cols-1 px-0 xl:grid-cols-2">
                <div className="p-6">
                  <div className="h-59.5 w-full overflow-hidden rounded-lg">
                    <img
                      src={item.img || "/placeholder.jpg"}
                      alt={item.blogTitle || item.author || "Blog image"}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      onError={(e) => {
                        e.currentTarget.onerror = null
                        e.currentTarget.src = "/placeholder.jpg"
                      }}
                    />
                  </div>
                </div>

                <div className="flex flex-col justify-center gap-3 p-6">
                  <div className="flex items-center gap-1.5 py-1">
                    <div className="flex grow items-center gap-1.5 text-muted-foreground">
                      <CalendarDaysIcon className="size-6" />
                      <p>{item.date}</p>
                    </div>

                    <a href={item.categoryLink || "#"}>
                      <Badge className="border-0 bg-primary/10 text-sm text-primary">
                        {item.badge}
                      </Badge>
                    </a>
                  </div>

                  <a href={item.blogLink || "#"}>
                    <h3 className="text-xl font-medium">{item.blogTitle}</h3>
                  </a>

                  <p className="text-muted-foreground">{item.description}</p>

                  <div className="flex w-full items-center justify-between gap-1 py-1">
                    <a
                      href={item.authorLink || "#"}
                      className="text-sm font-medium"
                    >
                      {item.author}
                    </a>

                    <Button
                      size="icon"
                      variant="outline"
                      className="group-hover:border-transparent group-hover:bg-primary! group-hover:text-primary-foreground hover:border-transparent hover:bg-primary! hover:text-primary-foreground"
                      render={<a href={item.blogLink || "#"} />}
                      nativeButton={false}
                    >
                      <ArrowUpRightIcon />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

export default HeroSection
