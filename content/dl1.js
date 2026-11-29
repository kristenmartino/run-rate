// Delivering the value offering (dl1), Marketing lane. Phase 3b, AMA PCM Marketing Management domain. Main source
// OpenStax, Principles of Marketing (2023), chapters 17 and 18. Every lesson paragraph ends with its tier. No computed
// numbers. Nov 29 additions (Kristen): channel levels (dl1-1) and reverse logistics (dl1-3), from Wikipedia and Lumen
// pages opened Nov 29; their questions are mock: false.
'use strict';
const D = 'Draft', DIR = 'director', VP = 'vp';
const OS = 'https://openstax.org/books/principles-marketing/pages/';
module.exports = {
  deck: { id: 'dl1', lane: 'marketing', title: 'Delivering the value offering', prefix: 'dl1', qPrefix: 'DL1', cPrefix: 'DL1C' },
  sources: {
    dl1a: ['OpenStax, Principles of Marketing (2023), 17.1 The Use and Value of Marketing Channels', OS + '17-1-the-use-and-value-of-marketing-channels', 'Read'],
    dl1b: ['OpenStax, Principles of Marketing (2023), 17.2 Types of Marketing Channels', OS + '17-2-types-of-marketing-channels', 'Read'],
    dl1c: ['OpenStax, Principles of Marketing (2023), 17.3 Factors Influencing Channel Choice', OS + '17-3-factors-influencing-channel-choice', 'Read'],
    dl1d: ['OpenStax, Principles of Marketing (2023), 17.4 Managing the Distribution Channel', OS + '17-4-managing-the-distribution-channel', 'Read'],
    dl1e: ['OpenStax, Principles of Marketing (2023), 17.6 Logistics and Its Functions', OS + '17-6-logistics-and-its-functions', 'Read'],
    dl1f: ['OpenStax, Principles of Marketing (2023), 18.1 Retailing and the Role of Retailers in the Distribution Channel', OS + '18-1-retailing-and-the-role-of-retailers-in-the-distribution-channel', 'Read'],
    dl1g: ['OpenStax, Principles of Marketing (2023), 18.2 Major Types of Retailers', OS + '18-2-major-types-of-retailers', 'Read'],
    dl1h: ['OpenStax, Principles of Marketing (2023), 18.5 Wholesaling', OS + '18-5-wholesaling', 'Read'],
    dl1i: ['Wikipedia, Distribution (marketing), channel levels after Kotler, Keller and Burton', 'https://en.wikipedia.org/wiki/Distribution_(marketing)', 'Relayed'],
    dl1j: ['Lumen Learning, Principles of Marketing, Reading: Optimizing Channels (adapted from Burnett, Introducing Marketing)', 'https://courses.lumenlearning.com/clinton-marketing/wp-json/pressbooks/v2/chapters/4541', 'Read'],
    dl1k: ['Wikipedia, Reverse logistics', 'https://en.wikipedia.org/wiki/Reverse_logistics', 'Read'],
    dl1l: ['Lumen Learning, Retail Management, Describing Retailers and Channels', 'https://courses.lumenlearning.com/wm-retailmanagement/chapter/describing-retailers-and-channels/', 'Read']
  },
  lessons: [
    { id: 'dl1-1', title: 'Channels, channel length and intermediaries', status: D, levels: [DIR, VP], sources: ['dl1a', 'dl1b', 'dl1c', 'dl1i', 'dl1j'], links: [], body: [
      'A marketing channel is the system of people, organizations and activities that makes an offering available to buy, with ownership passing from one member to the next. A direct channel has no intermediaries; an indirect channel uses one or more. Consumer channels run from producer straight to consumer, through a retailer, or through a wholesaler and a retailer; business channels run direct to the business user or through an industrial distributor. (Read, OpenStax 17.1 and 17.2)',
      'Intermediaries differ by ownership. Agents and brokers act for the producer, never take ownership and earn a commission or fee. Distributors, wholesalers and retailers take ownership: wholesalers buy in bulk and break it down for retailers, and retailers sell small amounts to end users. (Read, OpenStax 17.1)',
      'Intermediaries add value by cutting the number of transactions between many producers and many buyers, by specializing in distribution, by passing market information back up the channel, and by fixing quantity and assortment mismatches between what producers make and what buyers want. Channel functions fall into transactional (buying, selling, bearing risk), logistical (handling, storing, transporting) and facilitating (financing, information). (Read, OpenStax 17.1)',
      'Complex, expensive products such as aircraft, or enterprise software that needs onboarding, tend to sell direct. In software, resellers and systems integrators play the intermediary role for segments the direct team cannot cover profitably. (Read, OpenStax 17.2 and 17.3 for the direct examples; Inferred for the software parallel)',
      'Channel length is often stated in levels, one level per intermediary between the producer and the final buyer. A zero-level channel is direct marketing, with no intermediary; a one-level channel has a single intermediary; a two-level channel has two, and the count goes on from there. Wikipedia credits the scheme to Kotler, Keller and Burton. (Relayed, Wikipedia, Distribution in marketing)',
      'Mapped onto the OpenStax consumer channels, producer to retailer to consumer is one-level and producer to wholesaler to retailer to consumer is two-level; a three-level channel adds a third intermediary, such as an agent or a jobber ahead of the wholesaler. Some texts count the parties instead, so the direct channel appears as a two-level channel; check which count a question uses. (Read, Lumen, Reading: Optimizing Channels, for the party count; Inferred for the mapping and the three-level example)'
    ] },
    { id: 'dl1-2', title: 'Channel systems and channel conflict', status: D, levels: [DIR, VP], sources: ['dl1b', 'dl1d'], links: [], body: [
      'In a conventional channel each member acts as a separate firm maximizing its own profit. A vertical marketing system (VMS) coordinates members as one customer-focused group, which reduces conflict. It comes in three types: corporate (one member owns the others), contractual (independent firms join by contract, as in franchising) and administered (no ownership, one powerful member coordinates the rest). (Read, OpenStax 17.2)',
      'A horizontal marketing system joins unrelated companies at the same level, such as two brands selling a co-branded line. A multichannel system uses several channels at once; an omnichannel system links them so buyers can buy, receive and return across channels in one seamless experience. (Read, OpenStax 17.2)',
      'Channel conflict is disagreement among channel members driven by a competitive mindset; one example is a member driving down costs at the customer\'s expense. Vertical conflict is between levels, such as a manufacturer and its retailers; disintermediation, where the manufacturer cuts out an intermediary and sells direct, is a common cause. Horizontal conflict is between members at the same level, such as two franchise locations undercutting each other. The book\'s remedy is collaboration, transparency and shared goals, supported by selecting, motivating and evaluating channel members. (Read, OpenStax 17.4)',
      'In software, vertical conflict shows up when the direct team competes with resellers for the same account; clear rules of engagement and deal registration are the usual fix. (Inferred)'
    ] },
    { id: 'dl1-3', title: 'Distribution intensity and logistics', status: D, levels: [DIR, VP], sources: ['dl1c', 'dl1e', 'dl1k', 'dl1l'], links: [], body: [
      'Intensive distribution sells through every possible outlet, for products buyers switch between easily, such as soft drinks. Selective distribution uses more than one outlet and fewer than all, such as appliances through dealers and a few large retailers. Exclusive distribution uses a small number of outlets to protect a luxury or scarce image, such as Rolex. (Read, OpenStax 17.3)',
      'Channel choice also depends on target market coverage, buyer requirements (information, convenience, variety, service before and after the sale), product factors and profitability. High unit value, perishability, bulk, customization and technical complexity all push toward shorter channels; standardized goods tend to use longer ones. (Read, OpenStax 17.3)',
      'Logistics is planning and controlling how materials and finished goods move from maker to final buyer. Its functions are warehousing, inventory management and transportation. Modes trade speed against cost: air is fast and very expensive, water is very slow and very cheap, trucking is moderate in speed and low in cost with high access. Third-party logistics providers (3PLs) bring expertise and save capital, at some loss of control. (Read, OpenStax 17.6)',
      'Reverse logistics moves goods back from where they ended up, to recover value or to dispose of them properly. The work covers returns, resale of returned or surplus stock, refurbishing and remanufacturing, reusable packaging such as pallets and kegs, and disposal. Online purchases come back at two to two and a half times the rate of store purchases, so a return policy is also a channel cost decision. (Read, Wikipedia, Reverse logistics)',
      'Lumen\'s Retail Management text calls this flow a reverse channel, from the user back to a beneficiary, mainly for recycling and repurposing. A B2B seller that leases hardware faces the same task when leases end: collect the units, refurbish them and resell or scrap them. (Read, Lumen Retail Management and Wikipedia, Reverse logistics, on leased equipment; Inferred for the B2B example)'
    ] },
    { id: 'dl1-4', title: 'Retailing, wholesaling and omnichannel', status: D, levels: [DIR, VP], sources: ['dl1f', 'dl1g', 'dl1h', 'dl1b'], links: [], body: [
      'Retailing is selling goods and services to final consumers. Retailers provide assortment, buy in bulk, hold inventory, offer convenience and services, and collect demand data they share with suppliers. Store types in OpenStax include specialty stores, department stores, supermarkets, superstores, convenience stores, category killers, discount stores, off-price retailers, factory outlets and warehouse clubs, which sell in bulk at discounted prices to members. Direct selling reaches the consumer outside a store. (Read, OpenStax 18.1 and 18.2)',
      'Non-store retailing includes vending, direct mail and catalogs, television home shopping, online retailing, telemarketing (more accepted in B2B) and direct selling. (Read, OpenStax 18.2)',
      'Wholesalers buy in bulk from producers and sell to retailers, linking the two. Merchant wholesalers, the most common kind, take ownership and split into full-service (general-merchandise and specialty) and limited-service types such as rack jobbers, cash-and-carry wholesalers, drop shippers and truck jobbers. Manufacturer\'s agents sell non-competing lines for several makers and never take possession. (Read, OpenStax 18.5)',
      'Omnichannel goes beyond selling in several places: buy online and pick up in store, or order at a kiosk for delivery, with one experience across channels. For a B2B seller the equivalent is letting a buyer start self-serve, add a sales rep, and buy through a marketplace without restarting. (Read, OpenStax 17.2 and 18.1; Inferred for the B2B parallel)'
    ] }
  ],
  questions: [
    { id: 'DL1-01', lesson: 'dl1-1', level: 'Remember', stem: 'Which intermediary represents the producer and never takes ownership of the goods?',
      options: ['An agent or broker', 'A wholesaler that buys in bulk', 'A distributor that holds stock', 'A retailer that sells to end users'], answer: 0,
      why: 'Agents and brokers earn a commission or fee and never take ownership.',
      whyNot: { 1: 'Wholesalers take ownership and break bulk.', 2: 'Distributors take ownership.', 3: 'Retailers take ownership and resell.' } },
    { id: 'DL1-02', lesson: 'dl1-1', level: 'Understand', stem: 'Why can adding a wholesaler lower the total work in a channel?',
      options: ['It removes the need for any retailer', 'It lets the producer charge a higher list price to every retailer', 'It cuts the number of transactions between producers and buyers', 'It shifts all ownership risk back to the manufacturer at each step'], answer: 2,
      why: 'One intermediary between many producers and many buyers replaces many direct transactions.',
      whyNot: { 0: 'Retailers still sell to consumers.', 1: 'Price is not the mechanism.', 3: 'Risk moves along with ownership, toward the buyer.' } },
    { id: 'DL1-03', lesson: 'dl1-1', level: 'Apply', stem: 'A maker of complex, expensive industrial equipment that needs installation picks a channel. What does OpenStax suggest?',
      options: ['A long channel through wholesalers and retailers', 'Intensive distribution through every outlet', 'A drop shipper that never touches the goods', 'A direct channel or a short one'], answer: 3,
      why: 'High unit value and technical complexity push toward direct or short channels.',
      whyNot: { 0: 'Long channels suit standardized, low-value goods.', 1: 'Intensive distribution suits easily switched products.', 2: 'A drop shipper does not solve installation and support.' } },
    { id: 'DL1-04', lesson: 'dl1-2', level: 'Remember', stem: 'In which type of vertical marketing system do independent firms join by contract?',
      options: ['A corporate VMS', 'A contractual VMS', 'An administered VMS', 'A horizontal marketing system'], answer: 1,
      why: 'Contractual VMS links independent firms by contract, as in franchising.',
      whyNot: { 0: 'In a corporate VMS one member owns the others.', 2: 'An administered VMS relies on one powerful member, without contracts or ownership.', 3: 'A horizontal system joins firms at the same level.' } },
    { id: 'DL1-05', lesson: 'dl1-2', level: 'Understand', stem: 'A manufacturer starts selling direct online, cutting out its distributors. What does OpenStax call this?',
      options: ['Horizontal conflict among distributors at one level', 'An administered vertical marketing system', 'Selective distribution through fewer outlets', 'Disintermediation, a source of vertical conflict'], answer: 3,
      why: 'Removing an intermediary is disintermediation, which causes conflict between channel levels.',
      whyNot: { 0: 'The conflict is between levels.', 1: 'Nothing here coordinates the channel as one group.', 2: 'Selective distribution chooses outlets; it does not remove a level.' } },
    { id: 'DL1-06', lesson: 'dl1-2', level: 'Analyze', stem: 'Two franchisees of the same hotel brand in one city cut prices to take each other\'s guests. What kind of conflict is it?',
      options: ['Horizontal conflict', 'Vertical conflict between the brand and its franchisees', 'Disintermediation by the hotel brand', 'An omnichannel pricing gap between booking sites'], answer: 0,
      why: 'Members at the same level competing with each other is horizontal conflict; this is the book\'s example.',
      whyNot: { 1: 'Vertical conflict is between levels.', 2: 'No intermediary is removed.', 3: 'The conflict is between two locations in the same channel.' } },
    { id: 'DL1-07', lesson: 'dl1-3', level: 'Remember', stem: 'Which distribution intensity suits a luxury brand that wants a scarce image?',
      options: ['Intensive distribution', 'Selective distribution', 'Exclusive distribution', 'Multichannel distribution'], answer: 2,
      why: 'Exclusive distribution uses few outlets to protect a luxury or hard-to-get image.',
      whyNot: { 0: 'Intensive puts the product everywhere.', 1: 'Selective uses more outlets than an exclusive brand wants.', 3: 'Multichannel describes how many channels a firm uses.' } },
    { id: 'DL1-08', lesson: 'dl1-3', level: 'Apply', stem: 'An appliance maker sells through its dealer network and two big-box chains only. Which intensity is this?',
      options: ['Intensive, because the product is widely sold', 'Selective, because it uses some outlets and not all', 'Exclusive, because each dealer is authorized by the maker', 'Direct, because the maker controls the dealers'], answer: 1,
      why: 'More than one outlet and fewer than all is selective; the book uses appliance makers as its example.',
      whyNot: { 0: 'Intensive means every possible outlet.', 2: 'Exclusive means a small set of outlets for a scarce image.', 3: 'Dealers and chains are intermediaries.' } },
    { id: 'DL1-09', lesson: 'dl1-3', level: 'Evaluate', stem: 'A firm must ship heavy, non-urgent goods across an ocean at the lowest cost. Which mode fits the trade-off?',
      options: ['Water carriers', 'Air carriers, for the speed advantage', 'Trucking, for its high accessibility', 'Rail, because it is the cheapest overall'], answer: 0,
      why: 'Water is very slow and very cheap and crosses large bodies of water.',
      whyNot: { 1: 'Air is fastest but very expensive.', 2: 'Trucks cannot cross an ocean.', 3: 'Rail is low cost but cannot cross an ocean, and water is cheaper.' } },
    { id: 'DL1-10', lesson: 'dl1-4', level: 'Remember', stem: 'What does OpenStax call a big-box retailer that dominates a single category?',
      options: ['A department store', 'A warehouse club', 'An off-price retailer', 'A category killer'], answer: 3,
      why: 'Category killers buy at volume in one category and can squeeze out specialty stores.',
      whyNot: { 0: 'Department stores carry many product lines.', 1: 'Warehouse clubs sell bulk goods to paid members.', 2: 'Off-price retailers sell overstock and closeouts.' } },
    { id: 'DL1-11', lesson: 'dl1-4', level: 'Understand', stem: 'What defines a drop shipper among limited-service wholesalers?',
      options: ['It stocks and maintains in-store displays', 'Its suppliers ship straight to the customer', 'It sells perishables from delivery trucks on a set route', 'It sells for cash with no delivery'], answer: 1,
      why: 'A drop shipper has the supplier ship directly, so the wholesaler never holds the goods.',
      whyNot: { 0: 'That is a rack jobber.', 2: 'That is a truck jobber.', 3: 'That is a cash-and-carry wholesaler.' } },
    { id: 'DL1-12', lesson: 'dl1-4', level: 'Apply', stem: 'A retailer sells in stores, online and through a marketplace, but returns must go back where bought. What is missing?',
      options: ['A second wholesaler to break bulk for the stores', 'Exclusive distribution to protect the brand image', 'Omnichannel integration across the channels', 'A corporate vertical marketing system with owned suppliers'], answer: 2,
      why: 'It is multichannel; omnichannel lets buyers buy, receive and return across channels seamlessly.',
      whyNot: { 0: 'Bulk breaking is not the gap.', 1: 'Intensity is not the issue.', 3: 'Owning suppliers does not join the customer-facing channels.' } },
    { id: 'DL1-13', lesson: 'dl1-1', level: 'Remember', mock: false, stem: 'In the usual channel-level count, what is a zero-level channel?',
      options: ['A channel with one retailer between maker and buyer', 'A direct channel with no intermediaries', 'A channel run by an agent who never takes title', 'A channel with no physical distribution at all'], answer: 1,
      why: 'Levels count intermediaries, so zero-level means direct marketing with none.',
      whyNot: { 0: 'One intermediary makes a one-level channel.', 2: 'An agent is still an intermediary, so the channel has at least one level.', 3: 'The count is of intermediaries; goods still move.' } },
    { id: 'DL1-14', lesson: 'dl1-1', level: 'Apply', mock: false, stem: 'A snack maker sells to a wholesaler, which sells to retailers, which sell to shoppers. How many levels does the channel have?',
      options: ['Zero-level, because the maker sets the price', 'One-level, because only retailers face shoppers', 'Three-level, counting maker, wholesaler and retailer', 'Two-level, one for each intermediary'], answer: 3,
      why: 'The wholesaler and the retailer are two intermediaries, so the channel is two-level.',
      whyNot: { 0: 'Zero-level means no intermediaries.', 1: 'The wholesaler is a second intermediary.', 2: 'Only intermediaries count; the maker is not a level.' } },
    { id: 'DL1-15', lesson: 'dl1-3', level: 'Understand', mock: false, stem: 'Which of these activities is part of reverse logistics?',
      options: ['Refurbishing returned units for resale', 'Choosing selective over intensive distribution', 'Shipping finished goods to regional warehouses', 'Breaking bulk for small retailers'], answer: 0,
      why: 'Reverse logistics recovers value from goods moving back from the buyer, for example by refurbishing returns.',
      whyNot: { 1: 'That is a distribution intensity decision.', 2: 'That is forward logistics toward the buyer.', 3: 'Breaking bulk is a forward wholesaling function.' } },
    { id: 'DL1-16', lesson: 'dl1-3', level: 'Evaluate', mock: false, stem: 'An online apparel brand sees returns far above its store rate. What does the reverse logistics view suggest?',
      options: ['Treat returns purely as a customer service cost and leave them to finance', 'Switch to exclusive distribution so fewer items come back', 'Plan collection, grading and resale or disposal to recover value', 'Add a wholesaler so its retailers absorb the returned stock'], answer: 2,
      why: 'Reverse logistics plans the backward flow to recover value or dispose of goods properly.',
      whyNot: { 0: 'Returns are a channel cost the firm can manage and partly recover.', 1: 'Distribution intensity does not address why online items come back.', 3: 'Adding a level moves the cost around and recovers nothing.' } }
  ],
  cards: [
    { id: 'DL1C-01', front: 'Direct vs indirect channel', back: 'Direct: no intermediaries. Indirect: one or more intermediaries.' },
    { id: 'DL1C-02', front: 'Agents and brokers', back: 'Act for the producer, never take ownership, earn a commission or fee.' },
    { id: 'DL1C-03', front: 'Three channel functions', back: 'Transactional, logistical, facilitating.' },
    { id: 'DL1C-04', front: 'Three types of VMS', back: 'Corporate (ownership), contractual (contract), administered (one powerful member).' },
    { id: 'DL1C-05', front: 'Vertical vs horizontal conflict', back: 'Between channel levels vs between members at the same level.' },
    { id: 'DL1C-06', front: 'Distribution intensity', back: 'Intensive (every outlet), selective (some), exclusive (few, for image).' },
    { id: 'DL1C-07', front: 'Logistics functions (OpenStax)', back: 'Warehousing, inventory management, transportation.' },
    { id: 'DL1C-08', front: 'Multichannel vs omnichannel', back: 'Several channels vs channels linked so buyers buy, receive and return seamlessly.' },
    { id: 'DL1C-09', front: 'Channel levels', back: 'Counted by intermediaries: zero-level (direct), one-level (one, often a retailer), two-level (wholesaler and retailer), three-level (three intermediaries).' },
    { id: 'DL1C-10', front: 'Reverse logistics', back: 'Moving goods back from the buyer to recover value or dispose of them properly: returns, resale, refurbishing, remanufacturing, reusable packaging, disposal.' }
  ]
};
