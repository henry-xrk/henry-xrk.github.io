import activation from "../assets/showdown/client-activation.jpg"
import villages from "../assets/showdown/village-delay-counts.jpg"
import zone from "../assets/showdown/zone-payment-success.jpg"

export type Chart = {
  src: string
  width: number
  height: number
  alt: string
}

export type ChartId = "zone" | "activation" | "villages"

export const charts: Record<ChartId, Chart> = {
  zone: {
    src: zone,
    width: 1600,
    height: 897,
    alt: "Tableau chart of payment success rate by zone: Sierra Nevada 81.03%, Default Cluster 78.64%, Manaure 77.01%, and Alta Guajira 72.25%, with a regional map. The lower rate marks a zone worth further investigation.",
  },
  activation: {
    src: activation,
    width: 1600,
    height: 897,
    alt: "Tableau pie chart for the full client set: 61.01% active and 38.99% inactive. This is a segment size, not a village count or a zone success rate.",
  },
  villages: {
    src: villages,
    width: 1600,
    height: 899,
    alt: "Tableau bar chart of client counts by village, split into delayed and on-time clients and sorted by the number of delayed clients. The longest bars are where follow-up staff would go.",
  },
}

export const zoneRates = [
  { zone: "Sierra Nevada", rate: 81.029, compared: true },
  { zone: "Default Cluster", rate: 78.639, compared: false },
  { zone: "Manaure", rate: 77.006, compared: false },
  { zone: "Alta Guajira", rate: 72.251, compared: true },
]
