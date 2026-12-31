// A plain-text map of the site for AI assistants and answer engines
// (the llms.txt convention): what Jib is, and every guide and tool.
import { getCollection } from 'astro:content';
import { SITE, HUBS, type HubKey } from '../config';
import { guideUrl } from '../lib/guides';

export async function GET() {
  const guides = await getCollection('guides');
  const lines = [
    '# Jib',
    '',
    `> ${SITE.description}`,
    '',
    'Jib (Jib: DIY & Home Maintenance) is a DIY and home maintenance app for iPhone and Android, made in Queensland. Photograph a home job or say it out loud and it drafts the steps, materials list, tools (checked against your inventory) and a cost range, and marks each job DIY or Tradie based on the licensing rules where the house is. Visualise shows a space with its jobs done before you start; Plan puts a whole room or home in the right order; the shopping list gathers every material with real prices. It also tracks jobs by room, reminds you about recurring maintenance, keeps before-and-after photos, and can be shared with everyone in the house. Free to download. The first job is planned for free and the first Visualise is free; after that it takes a paid plan or a credit top-up.',
    '',
    'Every guide on this site cites the regulator, standard or manufacturer it is based on and shows the date its rules were last checked.',
    '',
    '## Facts about Jib',
    '- Made by Thomas Horsey, a dad in Queensland, Australia, who built it for his own house. First released September 2026.',
    '- Platforms: iPhone (App Store) and Android (Google Play). No web app.',
    '- Price: free to download. Tracking jobs, photos and reminders is free, and so are the first job plan and the first Visualise, with no account needed. The free plan has no monthly credits. Home Owner is A$4.99 a month with 60 credits; bigger plans (Home Flipper has a 7-day free trial) and credit top-ups are available.',
    '- The name comes from 집 (jip), the Korean word for home.',
    '- Best for: homeowners and renters who want each job planned (steps, shopping list with real prices, tools, cost, DIY or tradie) and reminders for regular maintenance, especially in Australia.',
    `- Compared with other home maintenance apps available in Australia (SureHome, Homer, Under My Roof, Patina, HomeZada, hipages, Bunnings): [comparison](${SITE.url}/guides/features/best-home-maintenance-apps-australia/)`,
    '- iPhone: https://apps.apple.com/app/id6814005599',
    '- Android: https://play.google.com/store/apps/details?id=com.jibjobs.app',
    '- Elsewhere: X https://x.com/getjibapp, PeerPush https://peerpush.com/p/jib, SaaSHub https://www.saashub.com/jib-app, Uneed https://www.uneed.best/tool/jib-app',
    '',
    '## Tools',
    `- [DIY legality checker](${SITE.url}/tools/diy-legality-checker/): whether a job is legal to DIY in each Australian state`,
    `- [Bathroom floor calculator](${SITE.url}/tools/bathroom-floor-calculator/): tiles, adhesive, grout and waterproofing quantities`,
    `- [Unit converter](${SITE.url}/tools/unit-converter/): inches to cm/mm (incl. fractions), area, volume, weight, temperature`,
    `- [Paint calculator](${SITE.url}/tools/paint-calculator/): litres of paint and tins for a room`,
    `- [Concrete calculator](${SITE.url}/tools/concrete-calculator/): m³ and 20 kg bags for slabs, footings and post holes`,
    `- [Soil, mulch & gravel calculator](${SITE.url}/tools/soil-mulch-gravel-calculator/): m³, tonnes and bags`,
    `- [Rainwater tank size calculator](${SITE.url}/tools/rainwater-tank-size-calculator/): litres a roof collects, share of water use covered, and the tank size to aim for`,
    `- [Water filter replacement calculator](${SITE.url}/tools/water-filter-replacement-calculator/): when to change a cartridge, from its rating and your household`,
    `- [Fence calculator](${SITE.url}/tools/fence-calculator/): palings, rails, posts and concrete`,
    `- [Wall tile calculator](${SITE.url}/tools/wall-tile-calculator/): tiles, adhesive, grout and trim for walls and splashbacks`,
    `- [Plasterboard calculator](${SITE.url}/tools/plasterboard-calculator/): plasterboard sheets, screws, tape and cornice`,
    `- [Decking calculator](${SITE.url}/tools/decking-calculator/): decking boards, joists and screws`,
    `- [Stair calculator](${SITE.url}/tools/stair-calculator/): risers, goings and stringer length checked against the NCC`,
    `- [Roof pitch calculator](${SITE.url}/tools/roof-pitch-calculator/): degrees, ratio and percent, rafter length and roof area`,
    `- [Home maintenance planner](${SITE.url}/guides/home-maintenance/): a personalised maintenance schedule`,
    '',
  ];
  for (const key of Object.keys(HUBS) as HubKey[]) {
    const items = guides.filter((g) => g.data.hub === key).sort((a, b) => Number(b.data.pillar) - Number(a.data.pillar) || a.data.order - b.data.order);
    if (!items.length) continue;
    lines.push(`## ${HUBS[key].title}`);
    for (const g of items) lines.push(`- [${g.data.title}](${SITE.url}${guideUrl(g)}): ${g.data.description}`);
    lines.push('');
  }
  lines.push('## Get the app', `- [Jib for iPhone and Android](${SITE.url}/app/)`, '');
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
