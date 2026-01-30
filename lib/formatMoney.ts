export function formatCLP(val: number) {
    return new Intl.NumberFormat("es-CL", {
        style: "currency",
        currency: "CLP",
        maximumFractionDigits: 0,
    }).format(val);
}

export function formatUSD(val: number) {
    return new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    }).format(val);
}

export function convertCLPToUSD(clp: number, rate: number) {
    if (!rate || rate <= 0) return 0;
    return clp / rate;
}

export function formatMoney(val: number, currency: "CLP" | "USD", rate: number) {
    if (currency === "USD") {
        return formatUSD(convertCLPToUSD(val, rate));
    }
    return formatCLP(val);
}
