import { defineCollection, reference } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';
import { slugi } from './data/dyscypliny';

const sportowcy = defineCollection({
    loader: glob({pattern: '**/*.md', base: './src/content/sportowcy'}),
    schema: z.object({
        imie: z.string(),
        nazwisko: z.string(),
        dataUrodzenia: z.coerce.date(),
        dyscyplina: z.enum(slugi),
        krotkiOpis: z.string().max(200),
        
    }),
});

const osiagniecia = defineCollection({
    loader: glob({ pattern: '**/*.json', base: './src/content/osiagniecia' }),
    schema: z.object({
        sportowcy: z.array(reference('sportowcy')).min(1),
        dataZawodow: z.coerce.date().optional(),
        rok: z.number().int(),
        zawody: z.string(),
        miejsce: z.string(),
        konkurencja: z.string(),
        wynik: z.enum(['zloto', 'srebro', 'braz', 'top5', 'top10', 'zwyciestwo', 'inne' ]),
        zrodlo: z.url(),    
    })
    .refine((d) => !d.dataZawodow || d.dataZawodow.getUTCFullYear() === d.rok, {
        message: 'Pole rok nie zgadza się z polem dataZawodow',
    }),
})

export const collections = { sportowcy, osiagniecia };
