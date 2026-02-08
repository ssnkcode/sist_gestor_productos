import { 
  type SubscriberConfig, 
  type SubscriberArgs
} from "@medusajs/medusa"

export default async function handleApplicationReady({ 
  container 
}: SubscriberArgs) {
  const regionService = container.resolve("regionService") as any
  
  const regions = await regionService.list()
  
  if (regions.length === 0) {
    await regionService.create({
      name: "Argentina",
      currency_code: "ars",
      countries: ["ar"]
    })
    console.log("✅ Región Argentina creada")
  }
}

export const config: SubscriberConfig = {
  event: "application.ready",
  context: {
    subscriberId: "region-seed"
  }
}