import { SERVICES, OPTIONS, ServiceId } from "./pricing";

export interface QuoteState {
    service: ServiceId;
    web?: {
        tipo_proyecto: string;
        disponibilidad: string;
        funcionalidades: string[];
        mantenimiento: string;
    };
    app?: {
        plataforma: string;
        nivel: string;
        funcionalidades: string[];
        mantenimiento: string;
    };
    ia?: {
        tipo_agente: string;
        canales: string[];
        integraciones: string[];
        conocimiento: string;
        seguridad: boolean;
        operacion: string;
    };
    seo?: {
        tipo_sitio: string;
        competencia: string;
        contenido: string;
        linkbuilding: string;
        setup: string[];
    };
}

export interface QuoteLine {
    label: string;
    value: string; // "Included" or formatted price
}

export function formatCLP(val: number) {
    return new Intl.NumberFormat("es-CL", {
        style: "currency",
        currency: "CLP",
        maximumFractionDigits: 0,
    }).format(val);
}

export function calculateQuote(state: QuoteState) {
    const serviceConfig = SERVICES[state.service];
    const breakdownLines: QuoteLine[] = [
        { label: `${serviceConfig.label} (incluido)`, value: "" },
    ];
    let totalUnique = 0;
    let totalMonthly = 0;
    const monthlyLines: QuoteLine[] = [];

    if (state.service === "web" && state.web) {
        totalUnique = serviceConfig.basePrice;

        // Sums
        const tipo = OPTIONS.web.tipo_proyecto.find(o => o.id === state.web?.tipo_proyecto);
        if (tipo && tipo.price > 0) {
            totalUnique += tipo.price;
            breakdownLines.push({ label: tipo.label, value: `+${formatCLP(tipo.price)}` });
        }

        const disp = OPTIONS.web.disponibilidad.find(o => o.id === state.web?.disponibilidad);
        if (disp && disp.price > 0) {
            totalUnique += disp.price;
            breakdownLines.push({ label: disp.label, value: `+${formatCLP(disp.price)}` });
        }

        state.web.funcionalidades.forEach(id => {
            const opt = OPTIONS.web.funcionalidades.find(o => o.id === id);
            if (opt) {
                totalUnique += opt.price;
                breakdownLines.push({ label: opt.label, value: `+${formatCLP(opt.price)}` });
            }
        });

        // Monthly
        const mant = OPTIONS.web.mantenimiento.find(o => o.id === state.web?.mantenimiento);
        if (mant && mant.price > 0) {
            totalMonthly = mant.price;
            monthlyLines.push({ label: `Mantenimiento: ${mant.label}`, value: formatCLP(mant.price) });
        }
    }

    if (state.service === "app" && state.app) {
        let subtotal = serviceConfig.basePrice;

        const plat = OPTIONS.app.plataforma.find(o => o.id === state.app?.plataforma);
        if (plat && plat.price > 0) {
            subtotal += plat.price;
            breakdownLines.push({ label: `Plataforma: ${plat.label}`, value: `+${formatCLP(plat.price)}` });
        }

        state.app.funcionalidades.forEach(id => {
            const opt = OPTIONS.app.funcionalidades.find(o => o.id === id);
            if (opt) {
                subtotal += opt.price;
                breakdownLines.push({ label: opt.label, value: `+${formatCLP(opt.price)}` });
            }
        });

        const niv = OPTIONS.app.nivel.find(o => o.id === state.app?.nivel);
        const multiplier = niv?.multiplier || 1;
        totalUnique = subtotal * multiplier;

        if (multiplier !== 1) {
            breakdownLines.push({ label: `Nivel: ${niv?.label}`, value: `x${multiplier}` });
        }

        // Monthly
        const mant = OPTIONS.app.mantenimiento.find(o => o.id === state.app?.mantenimiento);
        if (mant && mant.price > 0) {
            totalMonthly = mant.price;
            monthlyLines.push({ label: `Mantenimiento: ${mant.label}`, value: formatCLP(mant.price) });
        }
    }

    if (state.service === "ia" && state.ia) {
        totalUnique = serviceConfig.basePrice;

        const tipo = OPTIONS.ia.tipo_agente.find(o => o.id === state.ia?.tipo_agente);
        if (tipo && tipo.price > 0) {
            totalUnique += tipo.price;
            breakdownLines.push({ label: tipo.label, value: `+${formatCLP(tipo.price)}` });
        }

        state.ia.canales.forEach(id => {
            const opt = OPTIONS.ia.canales.find(o => o.id === id);
            if (opt && opt.price > 0) {
                totalUnique += opt.price;
                breakdownLines.push({ label: `Canal: ${opt.label}`, value: `+${formatCLP(opt.price)}` });
            }
        });

        state.ia.integraciones.forEach(id => {
            const opt = OPTIONS.ia.integraciones.find(o => o.id === id);
            if (opt) {
                totalUnique += opt.price;
                breakdownLines.push({ label: `Integración: ${opt.label}`, value: `+${formatCLP(opt.price)}` });
            }
        });

        const kono = OPTIONS.ia.conocimiento.find(o => o.id === state.ia?.conocimiento);
        if (kono && kono.price > 0) {
            totalUnique += kono.price;
            breakdownLines.push({ label: `Conocimiento: ${kono.label}`, value: `+${formatCLP(kono.price)}` });
        }

        if (state.ia.seguridad) {
            const opt = OPTIONS.ia.seguridad[0];
            totalUnique += opt.price;
            breakdownLines.push({ label: opt.label, value: `+${formatCLP(opt.price)}` });
        }

        // Monthly
        const oper = OPTIONS.ia.operacion.find(o => o.id === state.ia?.operacion);
        if (oper && oper.price > 0) {
            totalMonthly = oper.price;
            monthlyLines.push({ label: `Operación: ${oper.label}`, value: formatCLP(oper.price) });
        }
    }

    if (state.service === "seo" && state.seo) {
        // Para SEO: totalUnique = sumas setup inicial
        totalUnique = 0;
        state.seo.setup.forEach(id => {
            const opt = OPTIONS.seo.setup.find(o => o.id === id);
            if (opt) {
                totalUnique += opt.price;
                breakdownLines.push({ label: `Setup: ${opt.label}`, value: `+${formatCLP(opt.price)}` });
            }
        });

        // Mensualidad = base + sumas mensuales
        totalMonthly = serviceConfig.basePrice;

        const tipo = OPTIONS.seo.tipo_sitio.find(o => o.id === state.seo?.tipo_sitio);
        if (tipo && tipo.price > 0) {
            totalMonthly += tipo.price;
            monthlyLines.push({ label: `Sitio: ${tipo.label}`, value: `+${formatCLP(tipo.price)}` });
        }

        const comp = OPTIONS.seo.competencia.find(o => o.id === state.seo?.competencia);
        if (comp && comp.price > 0) {
            totalMonthly += comp.price;
            monthlyLines.push({ label: `Competencia: ${comp.label}`, value: `+${formatCLP(comp.price)}` });
        }

        const cont = OPTIONS.seo.contenido.find(o => o.id === state.seo?.contenido);
        if (cont && cont.price > 0) {
            totalMonthly += cont.price;
            monthlyLines.push({ label: `Contenido: ${cont.label}`, value: `+${formatCLP(cont.price)}` });
        }

        const link = OPTIONS.seo.linkbuilding.find(o => o.id === state.seo?.linkbuilding);
        if (link && link.price > 0) {
            totalMonthly += link.price;
            monthlyLines.push({ label: `Linkbuilding: ${link.label}`, value: `+${formatCLP(link.price)}` });
        }
    }

    return {
        total: totalUnique,
        breakdownLines,
        monthly: totalMonthly > 0 ? {
            total: totalMonthly,
            lines: monthlyLines,
        } : undefined,
    };
}
