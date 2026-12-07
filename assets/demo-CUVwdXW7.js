var e=`// Demo adapted from the Looseleaf docs example (MIT, Copyright (c) 2026 Looseleaf contributors).
import { Card, CardContent } from "../ll-card/ll-card"
import { Carousel, CarouselContent, CarouselDots, CarouselItem, CarouselNext, CarouselPrevious } from "../ll-carousel/ll-carousel"

function Example() {
  return (
    <div className="mx-12 max-w-xs">
      <Carousel aria-label="Notes">
        <CarouselContent>
          {Array.from({ length: 7 }, (_, i) => (
            <CarouselItem key={i}>
              <Card>
                <CardContent className="grid aspect-square place-items-center font-script text-5xl">{i + 1}</CardContent>
              </Card>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
        <CarouselDots />
      </Carousel>
    </div>
  )
}

export default function Demo() {
  return (
    <div className="ll-scope min-w-[360px] rounded-xl p-6">
      <Example />
    </div>
  )
}
`;export{e as default};