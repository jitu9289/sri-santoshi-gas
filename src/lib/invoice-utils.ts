export function numberToWords(num: number): string {
  if (num === 0) return "Zero"

  const ones = [
    "", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine",
    "Ten", "Eleven", "Twelve", "Thirteen", "Fourteen", "Fifteen", "Sixteen",
    "Seventeen", "Eighteen", "Nineteen",
  ]
  const tens = [
    "", "", "Twenty", "Thirty", "Forty", "Fifty", "Sixty", "Seventy", "Eighty", "Ninety",
  ]

  const convertLessThanThousand = (n: number): string => {
    if (n === 0) return ""
    if (n < 20) return ones[n]
    if (n < 100) return tens[Math.floor(n / 10)] + (n % 10 !== 0 ? " " + ones[n % 10] : "")
    return ones[Math.floor(n / 100)] + " Hundred" + (n % 100 !== 0 ? " " + convertLessThanThousand(n % 100) : "")
  }

  const convertLessThanCrore = (n: number): string => {
    if (n < 1000) return convertLessThanThousand(n)
    if (n < 100000) {
      const thousands = Math.floor(n / 1000)
      return convertLessThanThousand(thousands) + " Thousand" + (n % 1000 !== 0 ? " " + convertLessThanThousand(n % 1000) : "")
    }
    const lakhs = Math.floor(n / 100000)
    return convertLessThanThousand(lakhs) + " Lakh" + (n % 100000 !== 0 ? " " + convertLessThanThousand(n % 100000) : "")
  }

  const convertCrore = (n: number): string => {
    if (n < 10000000) return convertLessThanCrore(n)
    const crores = Math.floor(n / 10000000)
    return convertLessThanThousand(crores) + " Crore" + (n % 10000000 !== 0 ? " " + convertLessThanCrore(n % 10000000) : "")
  }

  const whole = Math.floor(num)
  const decimal = Math.round((num - whole) * 100)

  let result = convertCrore(whole)
  if (decimal > 0) {
    result += " and " + convertLessThanThousand(decimal) + " Paise"
  }
  return result + " Only"
}

export function calcItemAmount(qty: number, rate: number): number {
  return Math.round(qty * rate * 100) / 100
}

export function calcGst(amount: number, percent: number): number {
  return Math.round(amount * percent * 100) / 10000
}

export function calcGrandTotal(
  itemsTotal: number,
  cgst: number,
  sgst: number
): { grandTotal: number; roundOff: number } {
  const rawTotal = itemsTotal + cgst + sgst
  const rounded = Math.round(rawTotal)
  const roundOff = +(rounded - rawTotal).toFixed(2)
  return { grandTotal: rounded, roundOff }
}

export function getTodayDate(): string {
  return new Date().toISOString().split("T")[0]
}
