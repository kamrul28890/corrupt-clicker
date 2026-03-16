(function () {
  const tiers = [
    {
      id: 1,
      name: 'The Footpath Philosopher',
      location: 'Outside a Gulshan tea stall, Dhaka',
      summary: 'Rahim starts with one lungi, no shoes, and a very committed sad face.',
      clickLabel: 'Beg',
      clickBaseCash: 1,
      clickBaseInfluence: 0,
      clickBaseSupport: 0,
      clickBaseFear: 0,
      clickBaseBlackMoney: 0,
      clickBaseConnections: 0,
      clickFlavors: [
        'Bhai, ekta taka diben?',
        'Khuda lagse.',
        'Amaar ma amar.',
        'Chacha, Allah-r waste.'
      ],
      goal: { totalCashEarned: 2000 },
      unlockText: 'The footpath is no longer enough. Rahim starts selling instead of pleading.',
      portraitAsset: 'assets/web/portraits/rahim_t1.png',
      businessIds: ['sympathetic_auntie', 'rickshaw_parking', 'beggar_network'],
      laundryIds: [],
      upgradeIds: ['less_torn_shirt', 'look_sadder', 'sad_stories', 'cute_kid'],
      peopleIds: []
    },
    {
      id: 2,
      name: 'The Street Entrepreneur',
      location: 'Motijheel footpath market',
      summary: 'Rahim now sells goods of uncertain origin and very certain confidence.',
      clickLabel: 'Hawk goods',
      clickBaseCash: 5,
      clickBaseInfluence: 0,
      clickBaseSupport: 0,
      clickBaseFear: 0,
      clickBaseBlackMoney: 0,
      clickBaseConnections: 0,
      clickFlavors: [
        'Niye jan, imported maal!',
        'Last price, bhai. Honest.',
        'Dubai sticker free on request.',
        'The product is original enough.'
      ],
      goal: { totalCashEarned: 15000 },
      unlockText: 'Street sales become storefront hustle. Rahim finally has an address.',
      portraitAsset: 'assets/web/portraits/rahim_t2.png',
      businessIds: ['pirated_dvds', 'fake_sunglasses', 'herbal_chaa', 'mobile_topup', 'agarbatti'],
      laundryIds: [],
      upgradeIds: ['less_squeaky_cart', 'yell_louder', 'hire_small_boy', 'dubai_stickers', 'traffic_sergeant'],
      peopleIds: []
    },
    {
      id: 3,
      name: 'The Micro-Businessman',
      location: 'A tin-roofed shop in Badda',
      summary: 'Rahim has a signboard, some cousins, and dangerous confidence.',
      clickLabel: 'Negotiate deals',
      clickBaseCash: 20,
      clickBaseInfluence: 1,
      clickBaseSupport: 0,
      clickBaseFear: 0,
      clickBaseBlackMoney: 0,
      clickBaseConnections: 0,
      clickFlavors: [
        'Amar price final. Okay, maybe not final.',
        'Business is about trust and loud talking.',
        'The invoice can be arranged later.',
        'We are a respected enterprise now.'
      ],
      goal: { totalCashEarned: 100000, influence: 50 },
      unlockText: 'The shop becomes a power base. Local politics starts to notice.',
      portraitAsset: 'assets/web/portraits/rahim_t3.png',
      businessIds: ['grocery_shop', 'phone_repair', 'tiffin_delivery', 'tuition_center', 'sand_brick'],
      laundryIds: [],
      upgradeIds: ['lock_cash_box', 'one_employee', 'two_employees', 'trade_license', 'generator', 'business_association'],
      peopleIds: []
    },
    {
      id: 4,
      name: 'The Mastaan',
      location: 'Mirpur market lanes',
      summary: 'Rahim stops selling goods and starts selling peace of mind.',
      clickLabel: 'Collect chanda',
      clickBaseCash: 100,
      clickBaseInfluence: 2,
      clickBaseSupport: -0.3,
      clickBaseFear: 2,
      clickBaseBlackMoney: 0,
      clickBaseConnections: 0,
      clickFlavors: [
        'Apnar shop bhalo ache? We want to keep it that way.',
        'Protection is a service. Payment is a habit.',
        'Everybody contributes to community order.',
        'The receipt is verbal today.'
      ],
      goal: { totalCashEarned: 500000, influence: 200, fear: 40 },
      unlockText: 'Rahim graduates from nuisance to neighborhood inevitability.',
      portraitAsset: '',
      businessIds: ['market_collection', 'bus_stand_toll', 'construction_syndicate', 'protection_racket'],
      laundryIds: [],
      upgradeIds: ['thicker_sunglasses', 'whisper_campaign', 'night_patrol', 'police_friends'],
      peopleIds: ['milon_bhai', 'sohel_pahelwan', 'cyber_cafe_emon', 'advocate_sabur']
    },
    {
      id: 5,
      name: 'The Party Cadre',
      location: 'Ward office stairs and rally grounds',
      summary: 'Rahim learns that local politics is just street power with flags, microphones, and better chairs.',
      clickLabel: 'Mobilize supporters',
      clickBaseCash: 260,
      clickBaseInfluence: 5,
      clickBaseSupport: 1.2,
      clickBaseFear: 0.8,
      clickBaseBlackMoney: 0,
      clickBaseConnections: 0,
      clickFlavors: [
        'The crowd is organic. The bus rental is not.',
        'Party discipline begins after lunch money is distributed.',
        'Every rally needs flags, slogans, and one man with a cash envelope.',
        'Ward politics is the same old extortion with nicer scarves.'
      ],
      goal: { totalCashEarned: 3000000, influence: 700, publicSupport: 140 },
      unlockText: 'Rahim stops pretending to orbit politics and starts billing from inside it.',
      portraitAsset: '',
      businessIds: ['poster_printing_press', 'rally_stage_contract', 'youth_wing_donations', 'ward_committee_office', 'relief_truck_cut'],
      laundryIds: [],
      upgradeIds: ['party_scarf', 'stage_microphone', 'ward_secretary_blessing', 'turnout_buses', 'channel_scroll'],
      peopleIds: ['councillor_nannu', 'student_leader_rubel', 'mosque_committee_habib', 'tv_panel_sharmeen']
    },
    {
      id: 6,
      name: 'The Union Boss',
      location: 'Thana power corridor, Dhaka',
      summary: 'Rahim now manages strikes, syndicates, and paperwork that definitely should not exist.',
      clickLabel: 'Broker strike deal',
      clickBaseCash: 600,
      clickBaseInfluence: 16,
      clickBaseSupport: -0.2,
      clickBaseFear: 3,
      clickBaseBlackMoney: 900,
      clickBaseConnections: 0.2,
      clickFlavors: [
        'The strike can end today if the envelope is heavy enough.',
        'Labor peace is available in several discreet payment plans.',
        'Rahim now resolves industrial disputes by causing better ones.',
        'Everyone wants stability. Rahim invoices accordingly.'
      ],
      goal: { totalCashEarned: 12000000, influence: 2200, publicSupport: 220, launderingPerSecond: 180000, cleanRatio: 0.55 },
      unlockText: 'Rahim discovers that official committees are simply better-dressed syndicates.',
      portraitAsset: '',
      businessIds: ['transport_workers_union', 'garment_subcontractor_board', 'market_trader_union', 'hospital_supplier_ring', 'tender_syndicate'],
      laundryIds: ['brick_kiln', 'poultry_farm', 'charity_school', 'real_estate_firm', 'clinic_foundation'],
      upgradeIds: ['biryani_budget', 'friendly_accountant', 'strike_whatsapp_groups', 'shell_ledgers', 'chairman_gift_hampers'],
      peopleIds: ['union_president_babul', 'auditor_mitu', 'retired_major_saeed', 'acc_clerk_rakib']
    },
    {
      id: 7,
      name: 'The Upazila Chairman',
      location: 'Upazila parishad compound and ward campaign trail',
      summary: 'Rahim enters formal office politics, where envelopes now travel with seals, files, and official signatures.',
      clickLabel: 'Canvass ward vote',
      clickBaseCash: 950,
      clickBaseInfluence: 24,
      clickBaseSupport: 1.8,
      clickBaseFear: 1.2,
      clickBaseBlackMoney: 1400,
      clickBaseConnections: 0.8,
      clickFlavors: [
        'Every promise now comes with tea, chairs, and a suspiciously full envelope.',
        'Rahim shakes hands like a statesman and counts favors like a syndicate boss.',
        'The rally chant is patriotic. The accounting behind it is not.',
        'Official politics turns out to be extortion with forms and stationery.'
      ],
      goal: { totalCashEarned: 40000000, influence: 5000, publicSupport: 340, connections: 80, electionWins: 1, officeHeld: true },
      unlockText: 'Rahim graduates from party muscle to elected office. The files now come to him.',
      portraitAsset: '',
      businessIds: ['campaign_donation_desk', 'polling_agent_network', 'upazila_engineering_office', 'khas_land_settlement', 'rural_road_tender_cell'],
      laundryIds: ['brick_kiln', 'poultry_farm', 'charity_school', 'real_estate_firm', 'clinic_foundation', 'rice_mill_group', 'ngo_foundation'],
      upgradeIds: ['campaign_booth_machine', 'ward_broker_list', 'polling_agents', 'uno_lunch_invite', 'chairman_seal'],
      peopleIds: ['election_officer_farhana', 'upazila_engineer_masud', 'land_office_biplob', 'chairman_auntie_shahana']
    },
    {
      id: 8,
      name: 'The District Heavy',
      location: 'District headquarters, contractor lounges, and press-club dinners',
      summary: 'Rahim graduates to district-scale development money, where every tender comes with a ribbon cutting and every scandal comes with a photographer.',
      clickLabel: 'Stage development visit',
      clickBaseCash: 1600,
      clickBaseInfluence: 38,
      clickBaseSupport: 1.4,
      clickBaseFear: 1.8,
      clickBaseBlackMoney: 2400,
      clickBaseConnections: 1.4,
      clickFlavors: [
        'Rahim points at a half-finished culvert like a man unveiling the future.',
        'Every district visit now includes tea, local reporters, and budgets that should never meet each other.',
        'The speech is about development. The real meeting happens after the microphones leave.',
        'Rahim smiles for the camera and invoices the contractor before sunset.'
      ],
      goal: { totalCashEarned: 130000000, influence: 11000, publicSupport: 420, connections: 190, mediaPressureMax: 55 },
      unlockText: 'Rahim leaves small-office politics behind and starts managing a district where the press is both threat and vendor.',
      portraitAsset: '',
      businessIds: ['district_roads_division', 'bridge_approach_package', 'river_dredging_invoice_ring', 'district_hospital_expansion', 'municipal_dumping_contract'],
      laundryIds: ['brick_kiln', 'poultry_farm', 'charity_school', 'real_estate_firm', 'clinic_foundation', 'rice_mill_group', 'ngo_foundation'],
      mediaActionIds: ['buy_front_page_silence', 'flood_timeline_relief', 'district_cable_spin', 'bury_story_with_scandal'],
      upgradeIds: ['press_club_iftar', 'friendly_columnist', 'development_brochures', 'late_night_panel_booking', 'printing_press_partnership'],
      peopleIds: ['editor_mahbub', 'cable_host_nipa', 'district_magistrate_rumi', 'contractor_selim']
    },
    {
      id: 9,
      name: 'The Divisional Godfather',
      location: 'Divisional circuit house, customs lounges, and guarded back rooms',
      summary: 'Rahim stops managing a district and starts managing everyone who can bury, delay, or redirect a regional crisis.',
      clickLabel: 'Broker regional fix',
      clickBaseCash: 2800,
      clickBaseInfluence: 60,
      clickBaseSupport: 0.8,
      clickBaseFear: 2.4,
      clickBaseBlackMoney: 4200,
      clickBaseConnections: 1.9,
      clickFlavors: [
        'One divisional file moves. Three envelopes disappear. Everybody calls it coordination.',
        'Rahim now treats customs, banks, and law like separate departments of the same negotiation.',
        'The public hears about development. The real guests arrive after the tea service.',
        'Regional power means the crisis starts in one city and the payment lands in another.'
      ],
      goal: { totalCashEarned: 450000000, influence: 22000, publicSupport: 520, connections: 320, institutionalPressureMax: 52 },
      unlockText: 'Rahim graduates to divisional power, where immunity costs more than expansion and every crisis has uniforms in it somewhere.',
      portraitAsset: '',
      businessIds: ['port_container_release_desk', 'customs_assessment_circle', 'power_plant_fuel_clearance', 'divisional_land_rezoning_board', 'special_economic_zone_front'],
      laundryIds: ['brick_kiln', 'poultry_farm', 'charity_school', 'real_estate_firm', 'clinic_foundation', 'rice_mill_group', 'ngo_foundation'],
      mediaActionIds: ['buy_front_page_silence', 'flood_timeline_relief', 'district_cable_spin', 'bury_story_with_scandal'],
      immunityActionIds: ['retired_general_dinner', 'bench_transfer_request', 'emergency_relief_spectacle', 'intelligence_file_burial'],
      upgradeIds: ['duty_free_hospitality', 'regional_press_retainer', 'bench_fixers_panel', 'crisis_relief_warehouse', 'division_coordination_cell'],
      peopleIds: ['retired_general_tariq', 'high_court_barrister_maliha', 'bank_director_hasan', 'intelligence_link_reza']
    },
    {
      id: 10,
      name: 'The Member of Parliament',
      location: 'National parliament back corridors and Gulshan dinner tables',
      summary: 'Rahim reaches parliament, where floor votes, committee seats, and diplomatic smiles all arrive with price tags.',
      clickLabel: 'Lobby the floor',
      clickBaseCash: 4200,
      clickBaseInfluence: 92,
      clickBaseSupport: 0.9,
      clickBaseFear: 1.7,
      clickBaseBlackMoney: 6200,
      clickBaseConnections: 2.8,
      clickFlavors: [
        'Rahim now counts floor votes the way he once counted stall fees.',
        'Every committee room smells like tea, paper, and a lie that will be very expensive by sunset.',
        'The speech is patriotic. The real discussion starts when the microphones leave the hallway.',
        'National leverage turns out to be local extortion with ties, protocol, and security passes.'
      ],
      goal: { totalCashEarned: 1100000000, influence: 42000, publicSupport: 650, connections: 480, electionWins: 2, coalitionStabilityMin: 58 },
      unlockText: 'Rahim enters parliament and learns that national leverage is just old corruption with better tailoring and far worse consequences.',
      portraitAsset: '',
      businessIds: ['parliamentary_question_trading', 'committee_amendment_desk', 'development_block_grant_exchange', 'energy_import_clearance_ring', 'foreign_aid_protocol_cell'],
      laundryIds: ['brick_kiln', 'poultry_farm', 'charity_school', 'real_estate_firm', 'clinic_foundation', 'rice_mill_group', 'ngo_foundation'],
      mediaActionIds: ['buy_front_page_silence', 'flood_timeline_relief', 'district_cable_spin', 'bury_story_with_scandal'],
      immunityActionIds: ['retired_general_dinner', 'bench_transfer_request', 'emergency_relief_spectacle', 'intelligence_file_burial'],
      coalitionActionIds: ['district_patronage_distribution', 'whip_vote_discipline', 'embassy_reassurance_circuit', 'committee_favor_swap'],
      committeeChoiceIds: ['budget_oversight_committee', 'foreign_affairs_committee', 'energy_and_infrastructure_committee'],
      upgradeIds: ['budget_subcommittee_seat', 'study_tour_budget', 'shadow_manifesto_cell', 'committee_fixers_desk', 'foreign_lobby_retainer'],
      peopleIds: ['parliamentary_whip_mokhles', 'embassy_attache_samira', 'diaspora_lobbyist_rafi', 'telecom_baron_iftekhar']
    },
    {
      id: 11,
      name: 'The Minister',
      location: 'Secretariat corridors, cabinet briefings, and quietly weaponized file rooms',
      summary: 'Rahim enters the cabinet and discovers that a ministry is just a national extortion machine with seals, summaries, and donor language.',
      clickLabel: 'Lean on the ministry',
      clickBaseCash: 6200,
      clickBaseInfluence: 130,
      clickBaseSupport: 0.85,
      clickBaseFear: 1.4,
      clickBaseBlackMoney: 9800,
      clickBaseConnections: 4.4,
      clickFlavors: [
        'Rahim no longer asks whether a file can move. He asks how many people should panic before lunch.',
        'Cabinet power turns signatures, summaries, and strategic delays into a national revenue stream.',
        'A ministry means Rahim now controls both the allocation and the explanation.',
        'The bureaucracy resists softly, obeys selectively, and invoices everybody.'
      ],
      goal: { totalCashEarned: 2400000000, influence: 72000, publicSupport: 860, connections: 760, electionWins: 2, coalitionStabilityMin: 64, ministryHeld: true, bureaucraticControlMin: 62 },
      unlockText: 'Rahim gets the ministry. The stakes are now national, procedural, and much better dressed than before.',
      portraitAsset: '',
      businessIds: ['national_grid_dispatch_cell', 'allocation_release_bureau', 'special_project_fast_track', 'state_media_ad_exchange', 'strategic_import_waiver_bureau'],
      laundryIds: ['brick_kiln', 'poultry_farm', 'charity_school', 'real_estate_firm', 'clinic_foundation', 'rice_mill_group', 'ngo_foundation'],
      mediaActionIds: ['buy_front_page_silence', 'flood_timeline_relief', 'district_cable_spin', 'bury_story_with_scandal'],
      immunityActionIds: ['retired_general_dinner', 'bench_transfer_request', 'emergency_relief_spectacle', 'intelligence_file_burial'],
      coalitionActionIds: ['district_patronage_distribution', 'whip_vote_discipline', 'embassy_reassurance_circuit', 'committee_favor_swap'],
      committeeChoiceIds: ['budget_oversight_committee', 'foreign_affairs_committee', 'energy_and_infrastructure_committee'],
      ministryChoiceIds: ['power_and_energy_ministry', 'local_government_ministry', 'relief_and_disaster_ministry', 'telecom_and_ict_ministry'],
      ministryActionIds: ['transfer_hostile_secretary', 'release_targeted_allocation', 'weaponize_state_media', 'freeze_procurement_probe'],
      upgradeIds: ['standing_order_rewrite', 'secretariat_guesthouse_suite', 'procurement_blacklist_leverage', 'off_budget_reallocation_cell', 'official_gazette_pipeline'],
      peopleIds: ['cabinet_secretary_jamal', 'joint_secretary_farzana', 'project_director_shaon', 'state_media_boss_nabila']
    },
    {
      id: 12,
      name: 'Prime Minister',
      location: 'Prime Minister\'s Office, state banquets, and rooms where history gets negotiated over tea',
      summary: 'Rahim reaches the top office and discovers that governing, looting, and writing the official memory of both now happen in the same building.',
      clickLabel: 'Issue directive',
      clickBaseCash: 8500,
      clickBaseInfluence: 175,
      clickBaseSupport: 1.1,
      clickBaseFear: 1.9,
      clickBaseBlackMoney: 13500,
      clickBaseConnections: 5.8,
      clickFlavors: [
        'Rahim signs a directive, scares three ministries, and calls it reform before lunch.',
        'At this level the speech is public, the order is private, and the invoice is buried in a supplement.',
        'The state now moves at Rahim\'s speed, which is impressive, profitable, and morally catastrophic.',
        'A prime ministerial smile now means half the cabinet is about to get richer and the other half more nervous.'
      ],
      goal: { totalCashEarned: 5000000000, influence: 110000, publicSupport: 980, connections: 950, electionWins: 3, coalitionStabilityMin: 60, bureaucraticControlMin: 58, legacyScoreMin: 48 },
      unlockText: 'Rahim reaches the top office. The only question left is what kind of country, dynasty, and memory he plans to leave behind.',
      portraitAsset: '',
      businessIds: ['cabinet_appointments_secretariat', 'national_surveillance_fusion_cell', 'mega_project_launch_authority', 'dynasty_trust_endowment', 'history_textbook_revision_board'],
      laundryIds: ['brick_kiln', 'poultry_farm', 'charity_school', 'real_estate_firm', 'clinic_foundation', 'rice_mill_group', 'ngo_foundation'],
      mediaActionIds: ['buy_front_page_silence', 'flood_timeline_relief', 'district_cable_spin', 'bury_story_with_scandal'],
      immunityActionIds: ['retired_general_dinner', 'bench_transfer_request', 'emergency_relief_spectacle', 'intelligence_file_burial'],
      coalitionActionIds: ['district_patronage_distribution', 'whip_vote_discipline', 'embassy_reassurance_circuit', 'committee_favor_swap'],
      committeeChoiceIds: ['budget_oversight_committee', 'foreign_affairs_committee', 'energy_and_infrastructure_committee'],
      ministryChoiceIds: ['power_and_energy_ministry', 'local_government_ministry', 'relief_and_disaster_ministry', 'telecom_and_ict_ministry'],
      ministryActionIds: ['transfer_hostile_secretary', 'release_targeted_allocation', 'weaponize_state_media', 'freeze_procurement_probe'],
      legacyActionIds: ['national_reconciliation_speech', 'commission_of_inquiry_theater', 'dynasty_entrenchment_drive', 'monument_and_memoir_push'],
      upgradeIds: ['cabinet_reshuffle_script', 'national_day_monument_drive', 'special_security_act', 'state_foundation_endowment', 'memoir_ghostwriting_cell'],
      peopleIds: ['principal_secretary_mahira', 'security_adviser_khaled', 'dynasty_strategist_sumaiya', 'chief_whip_hannan']
    }

  ];

  const businesses = {
    sympathetic_auntie: {
      id: 'sympathetic_auntie', tier: 1, name: 'Sympathetic Auntie',
      description: 'Feeds Rahim rice, lectures him about life, and still hands over pocket money.',
      baseCost: 50, costScale: 1.15, visualAsset: 'assets/web/icons/sympathetic_auntie.png',
      cashPerSecond: 2, influencePerSecond: 0, supportPerSecond: 0.08, heatPerSecond: 0
    },
    rickshaw_parking: {
      id: 'rickshaw_parking', tier: 1, name: 'Rickshaw Parking Spot',
      description: 'Rahim starts managing a patch of pavement for drivers.',
      baseCost: 200, costScale: 1.14, visualAsset: 'assets/web/icons/rickshaw_parking.png',
      cashPerSecond: 6, influencePerSecond: 0, supportPerSecond: 0.02, heatPerSecond: 0.18
    },
    beggar_network: {
      id: 'beggar_network', tier: 1, name: 'Beggar Network',
      description: 'Three other beggars now report to Rahim and contribute a respectful cut.',
      baseCost: 600, costScale: 1.15, visualAsset: 'assets/web/icons/beggar_network.png',
      cashPerSecond: 16, influencePerSecond: 0.05, supportPerSecond: 0.06, heatPerSecond: 0.24
    },
    pirated_dvds: {
      id: 'pirated_dvds', tier: 2, name: 'Pirated DVDs',
      description: 'The cover art is blurry, the dubbing is worse, the margins are excellent.',
      baseCost: 1500, costScale: 1.15, visualAsset: 'assets/web/icons/pirated_dvds.png',
      cashPerSecond: 12, influencePerSecond: 0, supportPerSecond: 0.03, heatPerSecond: 0.22
    },
    fake_sunglasses: {
      id: 'fake_sunglasses', tier: 2, name: 'Fake Sunglasses',
      description: 'Raybun, Guchi, and other premium misunderstandings.',
      baseCost: 2800, costScale: 1.14, visualAsset: 'assets/web/icons/fake_sunglasses.png',
      cashPerSecond: 20, influencePerSecond: 0, supportPerSecond: 0.04, heatPerSecond: 0.28
    },
    herbal_chaa: {
      id: 'herbal_chaa', tier: 2, name: 'Herbal Chaa Stall',
      description: 'Claims to cure 47 diseases and one lack of confidence.',
      baseCost: 4200, costScale: 1.14, visualAsset: 'assets/web/icons/herbal_chaa.png',
      cashPerSecond: 32, influencePerSecond: 0, supportPerSecond: 0.08, heatPerSecond: 0.18
    },
    mobile_topup: {
      id: 'mobile_topup', tier: 2, name: 'Mobile Top-Up Reselling',
      description: 'Every recharge runs through Rahim eventually.',
      baseCost: 6200, costScale: 1.13,
      cashPerSecond: 45, influencePerSecond: 0.04, supportPerSecond: 0.03, heatPerSecond: 0.16
    },
    agarbatti: {
      id: 'agarbatti', tier: 2, name: 'Unlicensed Agarbatti',
      description: 'The scent of ambition. Also smoke. Mostly smoke.',
      baseCost: 2200, costScale: 1.15,
      cashPerSecond: 18, influencePerSecond: 0, supportPerSecond: 0.05, heatPerSecond: 0.12
    },
    grocery_shop: {
      id: 'grocery_shop', tier: 3, name: 'Grocery Shop',
      description: 'A real storefront. Real shelves. Some of the products may even be real.',
      baseCost: 15000, costScale: 1.13,
      cashPerSecond: 75, influencePerSecond: 0.1, supportPerSecond: 0.08, heatPerSecond: 0.14
    },
    phone_repair: {
      id: 'phone_repair', tier: 3, name: 'Secondhand Phone Repair',
      description: 'Half repair shop, half spare-parts mystery box.',
      baseCost: 24000, costScale: 1.13,
      cashPerSecond: 130, influencePerSecond: 0.22, supportPerSecond: 0.04, heatPerSecond: 0.24
    },
    tiffin_delivery: {
      id: 'tiffin_delivery', tier: 3, name: 'Tiffin Delivery Service',
      description: 'Rahim does not know what is in every tiffin. That is somebody else\'s problem.',
      baseCost: 36000, costScale: 1.12,
      cashPerSecond: 175, influencePerSecond: 0.25, supportPerSecond: 0.11, heatPerSecond: 0.18
    },
    tuition_center: {
      id: 'tuition_center', tier: 3, name: 'Tuition Center',
      description: 'Rahim teaches whatever he half-remembers with incredible confidence.',
      baseCost: 52000, costScale: 1.12,
      cashPerSecond: 220, influencePerSecond: 0.6, supportPerSecond: 0.16, heatPerSecond: 0.1
    },
    sand_brick: {
      id: 'sand_brick', tier: 3, name: 'Sand and Brick Supply',
      description: 'Construction money flows in. Questions about sourcing flow away.',
      baseCost: 85000, costScale: 1.12,
      cashPerSecond: 400, influencePerSecond: 1.2, supportPerSecond: 0.02, heatPerSecond: 0.72
    },
    market_collection: {
      id: 'market_collection', tier: 4, name: 'Market Collection Route',
      description: 'A clipboard, a glare, and a weekly fee from every stall under a blue tarp.',
      baseCost: 120000, costScale: 1.14,
      cashPerSecond: 900, influencePerSecond: 0.8, supportPerSecond: -0.04, fearPerSecond: 0.2, heatPerSecond: 0.65
    },
    bus_stand_toll: {
      id: 'bus_stand_toll', tier: 4, name: 'Bus Stand Toll Booth',
      description: 'The booth is unofficial, the collection is not.',
      baseCost: 240000, costScale: 1.14,
      cashPerSecond: 1800, influencePerSecond: 1.2, supportPerSecond: -0.08, fearPerSecond: 0.45, heatPerSecond: 0.92
    },
    construction_syndicate: {
      id: 'construction_syndicate', tier: 4, name: 'Construction Syndicate',
      description: 'Every bag of cement now salutes Rahim before it reaches the site.',
      baseCost: 400000, costScale: 1.13,
      cashPerSecond: 3200, influencePerSecond: 1.8, supportPerSecond: -0.06, fearPerSecond: 0.72, heatPerSecond: 1.1
    },
    protection_racket: {
      id: 'protection_racket', tier: 4, name: 'Protection Racket',
      description: 'Shopkeepers pay to prevent a problem caused by the people collecting the payment.',
      baseCost: 680000, costScale: 1.13,
      cashPerSecond: 5400, influencePerSecond: 2.2, supportPerSecond: -0.12, fearPerSecond: 1.1, heatPerSecond: 1.4
    },
    poster_printing_press: {
      id: 'poster_printing_press', tier: 5, name: 'Poster Printing Press',
      description: 'Banners, flexes, smiling faces, and slogans all come out of the same back room.',
      baseCost: 900000, costScale: 1.13,
      cashPerSecond: 7200, influencePerSecond: 4.2, supportPerSecond: 0.45, fearPerSecond: 0.04, heatPerSecond: 0.88
    },
    rally_stage_contract: {
      id: 'rally_stage_contract', tier: 5, name: 'Rally Stage Contract',
      description: 'Every speech needs a platform, loudspeakers, and a quiet payment chain.',
      baseCost: 1500000, costScale: 1.13,
      cashPerSecond: 11200, influencePerSecond: 6.5, supportPerSecond: 0.3, fearPerSecond: 0.1, heatPerSecond: 1.05
    },
    youth_wing_donations: {
      id: 'youth_wing_donations', tier: 5, name: 'Youth Wing Donations',
      description: 'Collection envelopes move upward. So do ambitions, bruises, and rumors.',
      baseCost: 2300000, costScale: 1.13,
      cashPerSecond: 17000, influencePerSecond: 8.2, supportPerSecond: -0.05, fearPerSecond: 0.75, heatPerSecond: 1.18
    },
    ward_committee_office: {
      id: 'ward_committee_office', tier: 5, name: 'Ward Committee Office',
      description: 'Plastic chairs, a portrait on the wall, and access to small favors with large consequences.',
      baseCost: 3500000, costScale: 1.12,
      cashPerSecond: 26000, influencePerSecond: 11, supportPerSecond: 0.8, fearPerSecond: 0.25, heatPerSecond: 1.32
    },
    relief_truck_cut: {
      id: 'relief_truck_cut', tier: 5, name: 'Relief Truck Cut',
      description: 'The aid arrives publicly. The missing portion disappears privately.',
      baseCost: 5100000, costScale: 1.12,
      cashPerSecond: 39000, influencePerSecond: 13.5, supportPerSecond: -0.28, fearPerSecond: 1.05, heatPerSecond: 1.62
    },
    transport_workers_union: {
      id: 'transport_workers_union', tier: 6, name: 'Transport Workers Union',
      description: 'Every bus route and truck stand suddenly values smooth operations very highly.',
      baseCost: 2800000, costScale: 1.12,
      cashPerSecond: 52000, blackMoneyPerSecond: 24000, influencePerSecond: 16, supportPerSecond: -0.12, fearPerSecond: 0.8, heatPerSecond: 1.3
    },
    garment_subcontractor_board: {
      id: 'garment_subcontractor_board', tier: 6, name: 'Garment Subcontractor Board',
      description: 'Factory owners now discover that speed, silence, and envelopes are all billable services.',
      baseCost: 4300000, costScale: 1.12,
      cashPerSecond: 78000, blackMoneyPerSecond: 40000, influencePerSecond: 22, supportPerSecond: -0.1, fearPerSecond: 1.1, heatPerSecond: 1.42
    },
    market_trader_union: {
      id: 'market_trader_union', tier: 6, name: 'Market Trader Union',
      description: 'A hundred small merchants become one large negotiation once Rahim controls the committee keys.',
      baseCost: 6500000, costScale: 1.11,
      cashPerSecond: 112000, blackMoneyPerSecond: 56000, influencePerSecond: 26, supportPerSecond: 0.1, fearPerSecond: 0.6, heatPerSecond: 1.24
    },
    hospital_supplier_ring: {
      id: 'hospital_supplier_ring', tier: 6, name: 'Hospital Supplier Ring',
      description: 'Medical procurement becomes a test of faith, paperwork, and incredibly specific commissions.',
      baseCost: 9600000, costScale: 1.11,
      cashPerSecond: 158000, blackMoneyPerSecond: 92000, influencePerSecond: 31, supportPerSecond: -0.2, fearPerSecond: 1.3, heatPerSecond: 1.56
    },
    tender_syndicate: {
      id: 'tender_syndicate', tier: 6, name: 'Government Tender Syndicate',
      description: 'Every tender is technically open. It just somehow always arrives at the same friends.',
      baseCost: 14500000, costScale: 1.11,
      cashPerSecond: 225000, blackMoneyPerSecond: 150000, influencePerSecond: 42, supportPerSecond: -0.3, fearPerSecond: 1.8, heatPerSecond: 1.82
    },
    campaign_donation_desk: {
      id: 'campaign_donation_desk', tier: 7, name: 'Campaign Donation Desk',
      description: 'Local contractors and grateful businessmen discover sudden civic enthusiasm when Rahim starts counting donations properly.',
      baseCost: 19000000, costScale: 1.11,
      cashPerSecond: 320000, blackMoneyPerSecond: 180000, influencePerSecond: 42, supportPerSecond: 0.6, connectionsPerSecond: 0.4, heatPerSecond: 1.45
    },
    polling_agent_network: {
      id: 'polling_agent_network', tier: 7, name: 'Polling Agent Network',
      description: 'Tea, transport, pocket money, and one very long spreadsheet keep the booths loyal enough.',
      baseCost: 26500000, costScale: 1.11,
      cashPerSecond: 410000, blackMoneyPerSecond: 220000, influencePerSecond: 55, supportPerSecond: 0.75, fearPerSecond: 0.3, connectionsPerSecond: 0.5, heatPerSecond: 1.58
    },
    upazila_engineering_office: {
      id: 'upazila_engineering_office', tier: 7, name: 'Upazila Engineering Office',
      description: 'Road estimates, culvert files, and project variation orders become a private orchestra once Rahim gets the chair.',
      baseCost: 36000000, costScale: 1.1,
      cashPerSecond: 620000, blackMoneyPerSecond: 360000, influencePerSecond: 74, supportPerSecond: 0.12, connectionsPerSecond: 0.9, heatPerSecond: 1.95,
      unlock: { officeHeld: true }
    },
    khas_land_settlement: {
      id: 'khas_land_settlement', tier: 7, name: 'Khas Land Settlement Cell',
      description: 'Land records become philosophical documents once Rahim decides who counts as deserving.',
      baseCost: 52000000, costScale: 1.1,
      cashPerSecond: 830000, blackMoneyPerSecond: 490000, influencePerSecond: 92, supportPerSecond: -0.08, fearPerSecond: 0.55, connectionsPerSecond: 1.1, heatPerSecond: 2.12,
      unlock: { officeHeld: true }
    },
    rural_road_tender_cell: {
      id: 'rural_road_tender_cell', tier: 7, name: 'Rural Road Tender Cell',
      description: 'Every village road now somehow includes consultants, subcontracts, and loyal suppliers at each kilometer marker.',
      baseCost: 78000000, costScale: 1.1,
      cashPerSecond: 1180000, blackMoneyPerSecond: 720000, influencePerSecond: 128, supportPerSecond: 0.05, fearPerSecond: 0.4, connectionsPerSecond: 1.45, heatPerSecond: 2.45,
      unlock: { officeHeld: true }
    },
    district_roads_division: {
      id: 'district_roads_division', tier: 8, name: 'District Roads Division Package',
      description: 'Road maintenance becomes a convoy of estimates, subcontracts, and grateful suppliers who somehow all know Rahim.',
      baseCost: 115000000, costScale: 1.1,
      cashPerSecond: 1700000, blackMoneyPerSecond: 1050000, influencePerSecond: 170, supportPerSecond: 0.22, fearPerSecond: 0.2, connectionsPerSecond: 1.65, heatPerSecond: 2.8, mediaPressurePerSecond: 0.62,
      unlock: { officeHeld: true }
    },
    bridge_approach_package: {
      id: 'bridge_approach_package', tier: 8, name: 'Bridge Approach Package',
      description: 'A modest bridge approaches the budget like a tiger approaches a goat.',
      baseCost: 165000000, costScale: 1.1,
      cashPerSecond: 2400000, blackMoneyPerSecond: 1500000, influencePerSecond: 220, supportPerSecond: 0.12, fearPerSecond: 0.3, connectionsPerSecond: 1.95, heatPerSecond: 3.02, mediaPressurePerSecond: 0.82,
      unlock: { minConnections: 110, officeHeld: true }
    },
    river_dredging_invoice_ring: {
      id: 'river_dredging_invoice_ring', tier: 8, name: 'River Dredging Invoice Ring',
      description: 'The river moves a little. The invoices move magnificently.',
      baseCost: 235000000, costScale: 1.09,
      cashPerSecond: 3400000, blackMoneyPerSecond: 2200000, influencePerSecond: 280, supportPerSecond: -0.08, fearPerSecond: 0.4, connectionsPerSecond: 2.4, heatPerSecond: 3.28, mediaPressurePerSecond: 1.04,
      unlock: { minConnections: 125, officeHeld: true }
    },
    district_hospital_expansion: {
      id: 'district_hospital_expansion', tier: 8, name: 'District Hospital Expansion',
      description: 'Wards, machines, and contractor bills all expand together once Rahim starts helping the health committee.',
      baseCost: 340000000, costScale: 1.09,
      cashPerSecond: 4800000, blackMoneyPerSecond: 3200000, influencePerSecond: 350, supportPerSecond: 0.18, fearPerSecond: 0.35, connectionsPerSecond: 2.9, heatPerSecond: 3.52, mediaPressurePerSecond: 1.26,
      unlock: { minConnections: 145, officeHeld: true }
    },
    municipal_dumping_contract: {
      id: 'municipal_dumping_contract', tier: 8, name: 'Municipal Dumping Contract',
      description: 'Garbage removal is simple on paper and astonishingly profitable in every other format.',
      baseCost: 480000000, costScale: 1.09,
      cashPerSecond: 6900000, blackMoneyPerSecond: 4700000, influencePerSecond: 430, supportPerSecond: -0.16, fearPerSecond: 0.5, connectionsPerSecond: 3.4, heatPerSecond: 3.86, mediaPressurePerSecond: 1.48,
      unlock: { minConnections: 170, officeHeld: true }
    },
    port_container_release_desk: {
      id: 'port_container_release_desk', tier: 9, name: 'Port Container Release Desk',
      description: 'A stamped release slip now travels with fees, favors, and cousins who somehow own forklifts.',
      baseCost: 650000000, costScale: 1.09,
      cashPerSecond: 9200000, blackMoneyPerSecond: 6400000, influencePerSecond: 560, supportPerSecond: -0.05, fearPerSecond: 0.45, connectionsPerSecond: 4, heatPerSecond: 4.1, mediaPressurePerSecond: 1.22, institutionalPressurePerSecond: 0.82,
      unlock: { minConnections: 185, officeHeld: true }
    },
    customs_assessment_circle: {
      id: 'customs_assessment_circle', tier: 9, name: 'Customs Assessment Circle',
      description: 'Duty calculations become a collaborative art once Rahim starts helping the right desks remember their flexibility.',
      baseCost: 900000000, costScale: 1.09,
      cashPerSecond: 13500000, blackMoneyPerSecond: 9800000, influencePerSecond: 680, supportPerSecond: -0.12, fearPerSecond: 0.6, connectionsPerSecond: 4.6, heatPerSecond: 4.35, mediaPressurePerSecond: 1.36, institutionalPressurePerSecond: 1.08,
      unlock: { minConnections: 210, officeHeld: true }
    },
    power_plant_fuel_clearance: {
      id: 'power_plant_fuel_clearance', tier: 9, name: 'Power Plant Fuel Clearance',
      description: 'Fuel paperwork, emergency procurement, and supply urgency now all point to Rahim before they point to the plant.',
      baseCost: 1250000000, costScale: 1.09,
      cashPerSecond: 19000000, blackMoneyPerSecond: 14000000, influencePerSecond: 820, supportPerSecond: 0.18, fearPerSecond: 0.55, connectionsPerSecond: 5.2, heatPerSecond: 4.65, mediaPressurePerSecond: 1.18, institutionalPressurePerSecond: 1.32,
      unlock: { minConnections: 240, officeHeld: true }
    },
    divisional_land_rezoning_board: {
      id: 'divisional_land_rezoning_board', tier: 9, name: 'Divisional Land Rezoning Board',
      description: 'Maps, zoning notes, and acquisition memos all become negotiable documents once Rahim reaches divisional scale.',
      baseCost: 1700000000, costScale: 1.08,
      cashPerSecond: 27000000, blackMoneyPerSecond: 20000000, influencePerSecond: 980, supportPerSecond: -0.08, fearPerSecond: 0.7, connectionsPerSecond: 6.1, heatPerSecond: 4.92, mediaPressurePerSecond: 1.44, institutionalPressurePerSecond: 1.58,
      unlock: { minConnections: 270, officeHeld: true }
    },
    special_economic_zone_front: {
      id: 'special_economic_zone_front', tier: 9, name: 'Special Economic Zone Front',
      description: 'Foreign brochures, local fixers, and inland incentives all somehow pass through Rahim on the way to becoming policy.',
      baseCost: 2350000000, costScale: 1.08,
      cashPerSecond: 38000000, blackMoneyPerSecond: 28000000, influencePerSecond: 1180, supportPerSecond: 0.22, fearPerSecond: 0.62, connectionsPerSecond: 7.2, heatPerSecond: 5.3, mediaPressurePerSecond: 1.52, institutionalPressurePerSecond: 1.86,
      unlock: { minConnections: 300, officeHeld: true }
    },
    parliamentary_question_trading: {
      id: 'parliamentary_question_trading', tier: 10, name: 'Parliamentary Question Trading',
      description: 'Questions, adjournment notices, and righteous speeches now move according to who paid for the outrage package first.',
      baseCost: 3200000000, costScale: 1.08,
      cashPerSecond: 52000000, blackMoneyPerSecond: 38000000, influencePerSecond: 1420, supportPerSecond: -0.12, fearPerSecond: 0.7, connectionsPerSecond: 8.2, heatPerSecond: 5.6, mediaPressurePerSecond: 1.78, institutionalPressurePerSecond: 1.92, coalitionStabilityPerSecond: -0.18,
      unlock: { electionWins: 2 }
    },
    committee_amendment_desk: {
      id: 'committee_amendment_desk', tier: 10, name: 'Committee Amendment Desk',
      description: 'One comma in the right bill can make entire industries kneel politely in line behind Rahim.',
      baseCost: 4200000000, costScale: 1.08,
      cashPerSecond: 76000000, blackMoneyPerSecond: 54000000, influencePerSecond: 1640, supportPerSecond: 0.06, fearPerSecond: 0.65, connectionsPerSecond: 9.1, heatPerSecond: 5.8, mediaPressurePerSecond: 1.92, institutionalPressurePerSecond: 2.1, coalitionStabilityPerSecond: -0.24,
      unlock: { electionWins: 2, minConnections: 340 }
    },
    development_block_grant_exchange: {
      id: 'development_block_grant_exchange', tier: 10, name: 'Development Block Grant Exchange',
      description: 'Budget blocks, local allocations, and smiling district fixers now form one long national conveyor belt of gratitude.',
      baseCost: 5600000000, costScale: 1.08,
      cashPerSecond: 105000000, blackMoneyPerSecond: 78000000, influencePerSecond: 1860, supportPerSecond: 0.18, fearPerSecond: 0.72, connectionsPerSecond: 10.2, heatPerSecond: 6.1, mediaPressurePerSecond: 2.08, institutionalPressurePerSecond: 2.36, coalitionStabilityPerSecond: -0.28,
      unlock: { electionWins: 2, minConnections: 370 }
    },
    energy_import_clearance_ring: {
      id: 'energy_import_clearance_ring', tier: 10, name: 'Energy Import Clearance Ring',
      description: 'Fuel tenders, emergency import notes, and patriotic urgency all become profitable once parliament enters the chain.',
      baseCost: 7600000000, costScale: 1.08,
      cashPerSecond: 148000000, blackMoneyPerSecond: 110000000, influencePerSecond: 2140, supportPerSecond: -0.08, fearPerSecond: 0.82, connectionsPerSecond: 11.6, heatPerSecond: 6.4, mediaPressurePerSecond: 2.16, institutionalPressurePerSecond: 2.62, coalitionStabilityPerSecond: -0.34,
      unlock: { electionWins: 2, minConnections: 410 }
    },
    foreign_aid_protocol_cell: {
      id: 'foreign_aid_protocol_cell', tier: 10, name: 'Foreign Aid Protocol Cell',
      description: 'Delegations, memoranda, and development language now pass through Rahim before they become policy or procurement.',
      baseCost: 9800000000, costScale: 1.08,
      cashPerSecond: 205000000, blackMoneyPerSecond: 150000000, influencePerSecond: 2480, supportPerSecond: 0.22, fearPerSecond: 0.76, connectionsPerSecond: 13.2, heatPerSecond: 6.75, mediaPressurePerSecond: 2.32, institutionalPressurePerSecond: 2.88, coalitionStabilityPerSecond: -0.41,
      unlock: { electionWins: 2, minConnections: 450 }
    },
    national_grid_dispatch_cell: {
      id: 'national_grid_dispatch_cell', tier: 11, name: 'National Grid Dispatch Cell',
      description: 'Power dispatch, emergency shortages, and patriotic urgency all start sounding negotiable once Rahim controls the ministry desk.',
      baseCost: 12500000000, costScale: 1.08,
      cashPerSecond: 280000000, blackMoneyPerSecond: 210000000, influencePerSecond: 2850, supportPerSecond: -0.08, fearPerSecond: 0.84, connectionsPerSecond: 14.6, heatPerSecond: 7.02, mediaPressurePerSecond: 2.36, institutionalPressurePerSecond: 3.1, coalitionStabilityPerSecond: -0.18, bureaucraticControlPerSecond: 0.24,
      unlock: { ministryHeld: true }
    },
    allocation_release_bureau: {
      id: 'allocation_release_bureau', tier: 11, name: 'Allocation Release Bureau',
      description: 'District money now waits for signatures, reminders, and one very calibrated phone call from Rahim\'s office.',
      baseCost: 15800000000, costScale: 1.08,
      cashPerSecond: 390000000, blackMoneyPerSecond: 295000000, influencePerSecond: 3320, supportPerSecond: 0.14, fearPerSecond: 0.72, connectionsPerSecond: 15.8, heatPerSecond: 7.24, mediaPressurePerSecond: 2.54, institutionalPressurePerSecond: 3.42, coalitionStabilityPerSecond: -0.22, bureaucraticControlPerSecond: 0.34,
      unlock: { ministryHeld: true, minConnections: 520 }
    },
    special_project_fast_track: {
      id: 'special_project_fast_track', tier: 11, name: 'Special Project Fast-Track',
      description: 'A national project becomes a private conveyor belt once exceptions, waivers, and strategic urgency all report to Rahim.',
      baseCost: 20100000000, costScale: 1.08,
      cashPerSecond: 550000000, blackMoneyPerSecond: 415000000, influencePerSecond: 3880, supportPerSecond: 0.04, fearPerSecond: 0.86, connectionsPerSecond: 17.2, heatPerSecond: 7.56, mediaPressurePerSecond: 2.82, institutionalPressurePerSecond: 3.86, coalitionStabilityPerSecond: -0.28, bureaucraticControlPerSecond: 0.46,
      unlock: { ministryHeld: true, minConnections: 560, minCoalitionStability: 54 }
    },
    state_media_ad_exchange: {
      id: 'state_media_ad_exchange', tier: 11, name: 'State Media Ad Exchange',
      description: 'Public campaigns, patriotic messaging, and ministry ad buys become one integrated machine for buying calm and selling lies.',
      baseCost: 25600000000, costScale: 1.08,
      cashPerSecond: 760000000, blackMoneyPerSecond: 560000000, influencePerSecond: 4420, supportPerSecond: 0.28, fearPerSecond: 0.68, connectionsPerSecond: 18.9, heatPerSecond: 7.6, mediaPressurePerSecond: 1.72, institutionalPressurePerSecond: 3.34, coalitionStabilityPerSecond: -0.18, bureaucraticControlPerSecond: 0.72,
      unlock: { ministryHeld: true, minBureaucraticControl: 42 }
    },
    strategic_import_waiver_bureau: {
      id: 'strategic_import_waiver_bureau', tier: 11, name: 'Strategic Import Waiver Bureau',
      description: 'Waivers, emergency exemptions, and selective national urgency now produce impossible margins with perfectly serious letterheads.',
      baseCost: 32800000000, costScale: 1.08,
      cashPerSecond: 980000000, blackMoneyPerSecond: 760000000, influencePerSecond: 5180, supportPerSecond: -0.06, fearPerSecond: 0.95, connectionsPerSecond: 20.4, heatPerSecond: 8.25, mediaPressurePerSecond: 2.94, institutionalPressurePerSecond: 4.4, coalitionStabilityPerSecond: -0.34, bureaucraticControlPerSecond: 0.82,
      unlock: { ministryHeld: true, minConnections: 620, minBureaucraticControl: 58 }
    },
    cabinet_appointments_secretariat: {
      id: 'cabinet_appointments_secretariat', tier: 12, name: 'Cabinet Appointments Secretariat',
      description: 'Postings, promotions, and strategic humiliations now route through Rahim before they become official governance.',
      baseCost: 41200000000, costScale: 1.08,
      cashPerSecond: 1320000000, blackMoneyPerSecond: 980000000, influencePerSecond: 5840, supportPerSecond: 0.06, fearPerSecond: 0.86, connectionsPerSecond: 21.8, heatPerSecond: 8.48, mediaPressurePerSecond: 2.82, institutionalPressurePerSecond: 4.56, coalitionStabilityPerSecond: -0.14, bureaucraticControlPerSecond: 0.94, legacyScorePerSecond: 0.08,
      unlock: { electionWins: 3 }
    },
    national_surveillance_fusion_cell: {
      id: 'national_surveillance_fusion_cell', tier: 12, name: 'National Surveillance Fusion Cell',
      description: 'Phones, feeds, and patriotic pretexts now merge into a single room where Rahim can hear dissent before it can organize itself.',
      baseCost: 51600000000, costScale: 1.08,
      cashPerSecond: 1760000000, blackMoneyPerSecond: 1320000000, influencePerSecond: 6480, supportPerSecond: -0.12, fearPerSecond: 1.18, connectionsPerSecond: 23.2, heatPerSecond: 8.92, mediaPressurePerSecond: 3.18, institutionalPressurePerSecond: 4.88, coalitionStabilityPerSecond: -0.1, bureaucraticControlPerSecond: 1.08, legacyScorePerSecond: -0.12,
      unlock: { electionWins: 3, minBureaucraticControl: 62 }
    },
    mega_project_launch_authority: {
      id: 'mega_project_launch_authority', tier: 12, name: 'Mega-Project Launch Authority',
      description: 'At the top office, every highway, rail loop, and vanity terminal becomes one more ribbon-cutting funnel with Rahim\'s fingerprints all over it.',
      baseCost: 64800000000, costScale: 1.08,
      cashPerSecond: 2440000000, blackMoneyPerSecond: 1820000000, influencePerSecond: 7320, supportPerSecond: 0.18, fearPerSecond: 0.9, connectionsPerSecond: 24.9, heatPerSecond: 9.18, mediaPressurePerSecond: 3.24, institutionalPressurePerSecond: 5.16, coalitionStabilityPerSecond: -0.2, bureaucraticControlPerSecond: 1.02, legacyScorePerSecond: -0.04,
      unlock: { electionWins: 3, minCoalitionStability: 58 }
    },
    dynasty_trust_endowment: {
      id: 'dynasty_trust_endowment', tier: 12, name: 'Dynasty Trust Endowment',
      description: 'Scholarships, foundations, and patriotic charity dinners now exist to protect the family brand while money keeps learning new aliases.',
      baseCost: 80800000000, costScale: 1.08,
      cashPerSecond: 3080000000, blackMoneyPerSecond: 2240000000, influencePerSecond: 8240, supportPerSecond: 0.34, fearPerSecond: 0.62, connectionsPerSecond: 26.4, heatPerSecond: 8.94, mediaPressurePerSecond: 2.46, institutionalPressurePerSecond: 4.18, coalitionStabilityPerSecond: 0.06, bureaucraticControlPerSecond: 0.86, legacyScorePerSecond: 0.24,
      unlock: { electionWins: 3, minPublicSupport: 920 }
    },
    history_textbook_revision_board: {
      id: 'history_textbook_revision_board', tier: 12, name: 'History Textbook Revision Board',
      description: 'When Rahim controls the official memory, even yesterday begins to look like a pilot episode for his greatness.',
      baseCost: 101000000000, costScale: 1.08,
      cashPerSecond: 3820000000, blackMoneyPerSecond: 2680000000, influencePerSecond: 9240, supportPerSecond: 0.28, fearPerSecond: 0.98, connectionsPerSecond: 27.8, heatPerSecond: 9.36, mediaPressurePerSecond: 2.94, institutionalPressurePerSecond: 4.74, coalitionStabilityPerSecond: -0.06, bureaucraticControlPerSecond: 1.16, legacyScorePerSecond: 0.32,
      unlock: { electionWins: 3, minLegacyScore: 36 }
    }

  };

  const laundry = {
    brick_kiln: {
      id: 'brick_kiln', tier: 6, name: 'Brick Kiln',
      description: 'A smoky old front that eats dirty cash and produces suspiciously tidy books.',
      baseCost: 1200000, costScale: 1.12,
      cleanPerSecond: 18000, supportPerSecond: -0.02, heatPerSecond: 0.18
    },
    poultry_farm: {
      id: 'poultry_farm', tier: 6, name: 'Poultry Farm',
      description: 'Thousands of chickens. Perfect receipts. No further questions.',
      baseCost: 2600000, costScale: 1.11,
      cleanPerSecond: 36000, supportPerSecond: 0.08, heatPerSecond: 0.14
    },
    charity_school: {
      id: 'charity_school', tier: 6, name: 'Charity School',
      description: 'Educational, photogenic, and excellent for moving money into cleaner stories.',
      baseCost: 4300000, costScale: 1.11,
      cleanPerSecond: 60000, supportPerSecond: 0.32, heatPerSecond: 0.08
    },
    real_estate_firm: {
      id: 'real_estate_firm', tier: 6, name: 'Real Estate Firm',
      description: 'Plots, brochures, and very persuasive paperwork handle the rest.',
      baseCost: 7200000, costScale: 1.1,
      cleanPerSecond: 95000, supportPerSecond: 0.04, heatPerSecond: 0.28
    },
    clinic_foundation: {
      id: 'clinic_foundation', tier: 6, name: 'Clinic Foundation',
      description: 'A ribbon-cutting machine that launders money while smiling for cameras.',
      baseCost: 10800000, costScale: 1.1,
      cleanPerSecond: 145000, supportPerSecond: 0.38, heatPerSecond: 0.16
    },
    rice_mill_group: {
      id: 'rice_mill_group', tier: 7, name: 'Rice Mill Group',
      description: 'Grain in, money out, ledgers everywhere, and almost none of them honest.',
      baseCost: 15000000, costScale: 1.1,
      cleanPerSecond: 220000, supportPerSecond: 0.06, influencePerSecond: 0.12, heatPerSecond: 0.2
    },
    ngo_foundation: {
      id: 'ngo_foundation', tier: 7, name: 'NGO Foundation',
      description: 'Brochures, workshops, and donor reports become the final rinse for Rahim\'s dirtiest cash.',
      baseCost: 24000000, costScale: 1.09,
      cleanPerSecond: 320000, supportPerSecond: 0.42, influencePerSecond: 0.28, heatPerSecond: 0.12
    }
  };

  const people = {
    milon_bhai: {
      id: 'milon_bhai', tier: 4, name: 'Milon Bhai', cost: 60000,
      description: 'First henchman. Carries an umbrella like it is a constitutional argument.',
      effectSummary: 'Cash +8%, fear trickles upward.',
      effects: [{ type: 'globalCashMultiplier', value: 1.08 }, { type: 'fearPerSecondFlat', value: 0.25 }]
    },
    sohel_pahelwan: {
      id: 'sohel_pahelwan', tier: 4, name: 'Sohel Pahelwan', cost: 110000,
      description: 'Weightlifter, crowd mover, occasional wedding DJ.',
      effectSummary: 'Fear clicks stronger, heat slightly lower.',
      effects: [{ type: 'fearPerClickFlat', value: 1 }, { type: 'heatMultiplier', value: 0.95 }]
    },
    cyber_cafe_emon: {
      id: 'cyber_cafe_emon', tier: 4, name: 'Cyber Cafe Emon', cost: 150000,
      description: 'Knows passwords, rumors, and how to delete a post before an uncle sees it.',
      effectSummary: 'Influence grows faster, journalists appear less often.',
      effects: [{ type: 'influenceMultiplier', value: 1.12 }, { type: 'eventChanceMultiplier', target: 'journalist_snooping', value: 0.75 }]
    },
    advocate_sabur: {
      id: 'advocate_sabur', tier: 4, name: 'Advocate Sabur', cost: 210000,
      description: 'Not scary, but his files are. He bills by the panic attack.',
      effectSummary: 'Police pressure softer, bail cheaper.',
      effects: [{ type: 'eventChanceMultiplier', target: 'police_crackdown', value: 0.7 }, { type: 'bailDiscount', value: 0.7 }]
    },
    councillor_nannu: {
      id: 'councillor_nannu', tier: 5, name: 'Councillor Nannu', cost: 320000,
      description: 'Specialist in ribbon cuttings, photo ops, and saying yes without promising anything.',
      effectSummary: 'Support rises faster and rally contracts pay better.',
      effects: [{ type: 'supportMultiplier', value: 1.12 }, { type: 'businessMultiplier', target: 'rally_stage_contract', value: 1.5 }]
    },
    student_leader_rubel: {
      id: 'student_leader_rubel', tier: 5, name: 'Student Leader Rubel', cost: 470000,
      description: 'Turns tea-stall debates into marches before anybody remembers who started the argument.',
      effectSummary: 'Clicks add more influence and fear.',
      effects: [{ type: 'influencePerClickFlat', value: 2 }, { type: 'fearPerClickFlat', value: 1 }]
    },
    mosque_committee_habib: {
      id: 'mosque_committee_habib', tier: 5, name: 'Mosque Committee Habib', cost: 620000,
      description: 'Knows which donation drive needs a speech, a smile, or discreet arithmetic.',
      effectSummary: 'Support trickles upward and relief scandals are less likely.',
      effects: [{ type: 'supportPerSecondFlat', value: 0.45 }, { type: 'eventChanceMultiplier', target: 'relief_scandal', value: 0.7 }]
    },
    tv_panel_sharmeen: {
      id: 'tv_panel_sharmeen', tier: 5, name: 'TV Panel Sharmeen', cost: 840000,
      description: 'Can turn a bad week into a debate about something even more embarrassing for someone else.',
      effectSummary: 'Support improves and party-ticket drama softens.',
      effects: [{ type: 'supportMultiplier', value: 1.12 }, { type: 'eventChanceMultiplier', target: 'party_ticket_auction', value: 0.72 }]
    },
    union_president_babul: {
      id: 'union_president_babul', tier: 6, name: 'Union President Babul', cost: 1900000,
      description: 'Never starts a speech on time, never ends a collection round poor.',
      effectSummary: 'Dirty income rises and strikes look scarier.',
      effects: [{ type: 'blackMoneyMultiplier', value: 1.15 }, { type: 'fearMultiplier', value: 1.1 }]
    },
    auditor_mitu: {
      id: 'auditor_mitu', tier: 6, name: 'Auditor Mitu', cost: 2800000,
      description: 'Can reconcile any three numbers as long as the fourth one stays locked in a drawer.',
      effectSummary: 'Laundering improves and ACC pressure softens.',
      effects: [{ type: 'laundryMultiplier', value: 1.22 }, { type: 'accPressureMultiplier', value: 0.9 }]
    },
    retired_major_saeed: {
      id: 'retired_major_saeed', tier: 6, name: 'Retired Major Saeed', cost: 4100000,
      description: 'Still walks like a parade is happening. Very useful when vans start arriving.',
      effectSummary: 'RAB visits less often and heat runs cooler.',
      effects: [{ type: 'eventChanceMultiplier', target: 'rab_operation', value: 0.65 }, { type: 'heatMultiplier', value: 0.92 }]
    },
    acc_clerk_rakib: {
      id: 'acc_clerk_rakib', tier: 6, name: 'ACC Clerk Rakib', cost: 6300000,
      description: 'Knows whose file is moving, whose file is sleeping, and whose file needs tea money.',
      effectSummary: 'ACC events soften and tiny connections trickle in.',
      effects: [{ type: 'eventChanceMultiplier', target: 'acc_notice', value: 0.58 }, { type: 'connectionsPerSecondFlat', value: 0.18 }, { type: 'accPressureMultiplier', value: 0.88 }]
    },
    election_officer_farhana: {
      id: 'election_officer_farhana', tier: 7, name: 'Election Officer Farhana', cost: { cash: 8500000, connections: 12 },
      description: 'Knows which complaint matters, which report vanishes, and which form mysteriously moves faster after lunch.',
      effectSummary: 'Election actions hit harder and rival momentum softens.',
      effects: [{ type: 'campaignActionMultiplier', value: 1.18 }, { type: 'rivalCampaignMultiplier', value: 0.88 }]
    },
    upazila_engineer_masud: {
      id: 'upazila_engineer_masud', tier: 7, name: 'Upazila Engineer Masud', cost: { cash: 11000000 },
      description: 'Turns boring engineering files into very exciting invoices for the correct friends.',
      effectSummary: 'Road tenders pay better and connections climb faster.',
      effects: [{ type: 'businessMultiplier', target: 'rural_road_tender_cell', value: 1.45 }, { type: 'connectionsPerSecondFlat', value: 0.22 }],
      unlock: { officeHeld: true }
    },
    land_office_biplob: {
      id: 'land_office_biplob', tier: 7, name: 'Land Office Biplob', cost: { cash: 14000000, blackMoney: 1800000 },
      description: 'Plots change owners, maps change shape, and nobody can remember where the original survey file went.',
      effectSummary: 'Land capture improves and ACC pressure cools a little.',
      effects: [{ type: 'businessMultiplier', target: 'khas_land_settlement', value: 1.35 }, { type: 'accPressureMultiplier', value: 0.95 }],
      unlock: { officeHeld: true }
    },
    chairman_auntie_shahana: {
      id: 'chairman_auntie_shahana', tier: 7, name: 'Chairman Auntie Shahana', cost: { cash: 17500000, connections: 16 },
      description: 'Organizes women\'s groups, relief circles, and gossip with the efficiency of a ministry without the paperwork.',
      effectSummary: 'Support rises, cash rises, and blockades calm down sooner.',
      effects: [{ type: 'supportMultiplier', value: 1.08 }, { type: 'globalCashMultiplier', value: 1.08 }, { type: 'eventChanceMultiplier', target: 'opposition_blockade', value: 0.7 }],
      unlock: { minPublicSupport: 260 }
    },
    editor_mahbub: {
      id: 'editor_mahbub', tier: 8, name: 'Editor Mahbub', cost: { cash: 22000000, connections: 18 },
      description: 'Owns the district daily and treats editorial policy as a flexible subscription service.',
      effectSummary: 'Media pressure softens and exposes land less often.',
      effects: [{ type: 'mediaPressureMultiplier', value: 0.86 }, { type: 'eventChanceMultiplier', target: 'district_daily_expose', value: 0.62 }],
      unlock: { minConnections: 120 }
    },
    cable_host_nipa: {
      id: 'cable_host_nipa', tier: 8, name: 'Cable Host Nipa', cost: { cash: 18500000, connections: 14 },
      description: 'Can turn a contract scandal into a long debate about patriotism, weather, or youth values.',
      effectSummary: 'Support improves and talk-show disasters soften.',
      effects: [{ type: 'supportMultiplier', value: 1.08 }, { type: 'eventChanceMultiplier', target: 'talk_show_meltdown', value: 0.68 }],
      unlock: { minPublicSupport: 320 }
    },
    district_magistrate_rumi: {
      id: 'district_magistrate_rumi', tier: 8, name: 'District Magistrate Rumi', cost: { cash: 26000000, connections: 22 },
      description: 'Understands public order, permit timing, and exactly how fast a bad file can be slowed down without looking theatrical.',
      effectSummary: 'Connections rise faster and ACC pressure cools a little.',
      effects: [{ type: 'connectionsPerSecondFlat', value: 0.32 }, { type: 'accPressureMultiplier', value: 0.94 }],
      unlock: { minConnections: 135 }
    },
    contractor_selim: {
      id: 'contractor_selim', tier: 8, name: 'Contractor Selim', cost: { cash: 30000000, blackMoney: 4500000 },
      description: 'Can deliver gravel, bitumen, labor, and three layers of deniability before lunch.',
      effectSummary: 'Road and bridge projects pay much better.',
      effects: [{ type: 'businessMultiplier', target: 'district_roads_division', value: 1.35 }, { type: 'businessMultiplier', target: 'bridge_approach_package', value: 1.28 }],
      unlock: { officeHeld: true }
    },
    retired_general_tariq: {
      id: 'retired_general_tariq', tier: 9, name: 'Retired General Tariq', cost: { cash: 48000000, connections: 36 },
      description: 'Still receives invitations, still speaks softly, and still knows exactly which panic deserves a dinner table first.',
      effectSummary: 'Institutional pressure softens and military briefings land less often.',
      effects: [{ type: 'institutionalPressureMultiplier', value: 0.84 }, { type: 'eventChanceMultiplier', target: 'military_briefing', value: 0.58 }],
      unlock: { minConnections: 220 }
    },
    high_court_barrister_maliha: {
      id: 'high_court_barrister_maliha', tier: 9, name: 'High Court Barrister Maliha', cost: { cash: 56000000, connections: 30 },
      description: 'Does not promise miracles, only adjournments, filings, and judges who hear the right tone in the right room.',
      effectSummary: 'Immunity actions get cheaper and court freezes soften.',
      effects: [{ type: 'immunityActionMultiplier', value: 0.86 }, { type: 'eventChanceMultiplier', target: 'high_court_stay_order', value: 0.62 }],
      unlock: { minInfluence: 16000 }
    },
    bank_director_hasan: {
      id: 'bank_director_hasan', tier: 9, name: 'Bank Director Hasan', cost: { cash: 72000000, blackMoney: 8000000 },
      description: 'Understands compliance, liquidity, and how to make an uncomfortable branch manager forget his curiosity before lunch.',
      effectSummary: 'Regional customs money pays better and overall cash rises.',
      effects: [{ type: 'globalCashMultiplier', value: 1.12 }, { type: 'businessMultiplier', target: 'customs_assessment_circle', value: 1.24 }],
      unlock: { minConnections: 250 }
    },
    intelligence_link_reza: {
      id: 'intelligence_link_reza', tier: 9, name: 'Intelligence Link Reza', cost: { cash: 68000000, connections: 42 },
      description: 'Never says where the file came from, only where it should stop moving and how much that courtesy costs.',
      effectSummary: 'Connections scale harder and institutional panic cools down.',
      effects: [{ type: 'connectionsMultiplier', value: 1.14 }, { type: 'institutionalPressureMultiplier', value: 0.9 }, { type: 'eventChanceMultiplier', target: 'intelligence_file_leak', value: 0.64 }],
      unlock: { officeHeld: true }
    },
    parliamentary_whip_mokhles: {
      id: 'parliamentary_whip_mokhles', tier: 10, name: 'Parliamentary Whip Mokhles', cost: { cash: 105000000, connections: 46 },
      description: 'Counts loyalties, chairs, and grievances with the concentration of a bookmaker and the ethics of a bridge toll collector.',
      effectSummary: 'Coalition stability rises faster and revolts soften.',
      effects: [{ type: 'coalitionStabilityFlatPerSecond', value: 0.22 }, { type: 'eventChanceMultiplier', target: 'coalition_revolt', value: 0.58 }],
      unlock: { electionWins: 2 }
    },
    embassy_attache_samira: {
      id: 'embassy_attache_samira', tier: 10, name: 'Embassy Attache Samira', cost: { cash: 98000000, connections: 42 },
      description: 'Knows which dinner matters, which donor is nervous, and how to make concern sound constructive instead of catastrophic.',
      effectSummary: 'Foreign pressure cools and the media narrative softens a little.',
      effects: [{ type: 'institutionalPressureMultiplier', value: 0.92 }, { type: 'mediaPressureMultiplier', value: 0.94 }, { type: 'eventChanceMultiplier', target: 'foreign_donor_concern', value: 0.62 }],
      unlock: { electionWins: 2, minPublicSupport: 560 }
    },
    diaspora_lobbyist_rafi: {
      id: 'diaspora_lobbyist_rafi', tier: 10, name: 'Diaspora Lobbyist Rafi', cost: { cash: 128000000, connections: 50 },
      description: 'Turns overseas concern into investment lunches, panel invites, and just enough patriotic nostalgia to make money move again.',
      effectSummary: 'Connections scale harder and coalition actions get cheaper.',
      effects: [{ type: 'connectionsMultiplier', value: 1.12 }, { type: 'coalitionActionMultiplier', value: 0.9 }],
      unlock: { electionWins: 2, minConnections: 390 }
    },
    telecom_baron_iftekhar: {
      id: 'telecom_baron_iftekhar', tier: 10, name: 'Telecom Baron Iftekhar', cost: { cash: 165000000, blackMoney: 16000000 },
      description: 'Owns towers, data pipes, and the kind of silence that can make both a minister and a journalist reconsider their confidence.',
      effectSummary: 'National money rises and protocol deals pay much better.',
      effects: [{ type: 'globalCashMultiplier', value: 1.12 }, { type: 'businessMultiplier', target: 'foreign_aid_protocol_cell', value: 1.18 }],
      unlock: { electionWins: 2, minConnections: 430 }
    },
    cabinet_secretary_jamal: {
      id: 'cabinet_secretary_jamal', tier: 11, name: 'Cabinet Secretary Jamal', cost: { cash: 210000000, connections: 54 },
      description: 'Writes the meeting note, controls the file order, and understands exactly how to make a crisis arrive after the weekend instead of before it.',
      effectSummary: 'Bureaucratic control rises and secretary rebellions soften.',
      effects: [{ type: 'bureaucraticControlFlatPerSecond', value: 0.28 }, { type: 'institutionalPressureMultiplier', value: 0.9 }, { type: 'eventChanceMultiplier', target: 'secretary_resists_order', value: 0.58 }],
      unlock: { ministryHeld: true }
    },
    joint_secretary_farzana: {
      id: 'joint_secretary_farzana', tier: 11, name: 'Joint Secretary Farzana', cost: { cash: 245000000, connections: 58 },
      description: 'Can make an allocation file sprint, sleep, or vanish politely depending on which tea tray arrives first.',
      effectSummary: 'Allocation files pay better and ministry actions get cheaper.',
      effects: [{ type: 'businessMultiplier', target: 'allocation_release_bureau', value: 1.22 }, { type: 'ministryActionMultiplier', value: 0.9 }],
      unlock: { ministryHeld: true, minBureaucraticControl: 42 }
    },
    project_director_shaon: {
      id: 'project_director_shaon', tier: 11, name: 'Project Director Shaon', cost: { cash: 290000000, blackMoney: 28000000 },
      description: 'Knows how to split a giant project into smaller approvals, friendlier invoices, and much less survivable oversight.',
      effectSummary: 'Fast-track projects pay more and total revenue scales harder.',
      effects: [{ type: 'businessMultiplier', target: 'special_project_fast_track', value: 1.24 }, { type: 'globalCashMultiplier', value: 1.08 }],
      unlock: { ministryHeld: true }
    },
    state_media_boss_nabila: {
      id: 'state_media_boss_nabila', tier: 11, name: 'State Media Boss Nabila', cost: { cash: 260000000, connections: 62 },
      description: 'Can turn a ministry scandal into a patriotic documentary, a relief montage, or a technical issue before sunset.',
      effectSummary: 'Media pressure cools and ministry messaging pays better.',
      effects: [{ type: 'mediaPressureMultiplier', value: 0.9 }, { type: 'businessMultiplier', target: 'state_media_ad_exchange', value: 1.25 }, { type: 'eventChanceMultiplier', target: 'procurement_watchdog_report', value: 0.72 }],
      unlock: { ministryHeld: true, minPublicSupport: 720 }
    },
    principal_secretary_mahira: {
      id: 'principal_secretary_mahira', tier: 12, name: 'Principal Secretary Mahira', cost: { cash: 330000000, connections: 68 },
      description: 'Knows which file reaches the PMO, which one dies in note form, and which one can be delayed until the cameras leave.',
      effectSummary: 'Control rises, legacy improves, and cabinet whispers soften.',
      effects: [{ type: 'bureaucraticControlFlatPerSecond', value: 0.34 }, { type: 'legacyScoreFlatPerSecond', value: 0.08 }, { type: 'eventChanceMultiplier', target: 'cabinet_rebellion_whisper', value: 0.58 }],
      unlock: { electionWins: 3 }
    },
    security_adviser_khaled: {
      id: 'security_adviser_khaled', tier: 12, name: 'Security Adviser Khaled', cost: { cash: 380000000, connections: 72 },
      description: 'Specializes in stability, files without signatures, and making panic sound like policy discipline.',
      effectSummary: 'Coalition steadies and institutional pressure cools, at a small legacy cost.',
      effects: [{ type: 'coalitionStabilityFlatPerSecond', value: 0.16 }, { type: 'institutionalPressureMultiplier', value: 0.9 }, { type: 'legacyScoreFlatPerSecond', value: -0.06 }],
      unlock: { electionWins: 3, minBureaucraticControl: 60 }
    },
    dynasty_strategist_sumaiya: {
      id: 'dynasty_strategist_sumaiya', tier: 12, name: 'Dynasty Strategist Sumaiya', cost: { cash: 355000000, connections: 70 },
      description: 'Understands family branding, charity optics, and how to make history begin exactly where Rahim becomes flattering.',
      effectSummary: 'Legacy actions get cheaper and the dynasty story hardens faster.',
      effects: [{ type: 'legacyActionMultiplier', value: 0.88 }, { type: 'legacyScoreFlatPerSecond', value: 0.18 }],
      unlock: { electionWins: 3, minPublicSupport: 900 }
    },
    chief_whip_hannan: {
      id: 'chief_whip_hannan', tier: 12, name: 'Chief Whip Hannan', cost: { cash: 410000000, connections: 76 },
      description: 'Counts ministers, defectors, and bruised egos with the tender warmth of a man auditing livestock.',
      effectSummary: 'Cabinet appointments pay better and coalition maintenance gets cheaper.',
      effects: [{ type: 'businessMultiplier', target: 'cabinet_appointments_secretariat', value: 1.2 }, { type: 'coalitionActionMultiplier', value: 0.88 }],
      unlock: { electionWins: 3, minCoalitionStability: 60 }
    }

  };
  const upgrades = {
    less_torn_shirt: { id: 'less_torn_shirt', tier: 1, name: 'Slightly Less Torn Shirt', description: 'People trust a tragedy with presentation values.', cost: 100, effects: [{ type: 'globalCashMultiplier', value: 1.1 }] },
    look_sadder: { id: 'look_sadder', tier: 1, name: 'Learn to Look Sadder', description: 'A controlled lower lip tremble improves donations immediately.', cost: 180, effects: [{ type: 'clickMultiplier', value: 1.25 }] },
    sad_stories: { id: 'sad_stories', tier: 1, name: 'Memorize Three Sad Stories', description: 'Every passerby gets a custom-tailored emotional pitch.', cost: 550, effects: [{ type: 'clickMultiplier', value: 1.5 }], unlock: { minTotalCashEarned: 250 } },
    cute_kid: { id: 'cute_kid', tier: 1, name: 'Borrow a Cute Kid', description: 'Sympathy spikes. Ethical questions remain unsettled.', cost: 1200, effects: [{ type: 'globalCashMultiplier', value: 1.2 }, { type: 'supportPerSecondFlat', value: 0.1 }], unlock: { minTotalCashEarned: 700 } },
    less_squeaky_cart: { id: 'less_squeaky_cart', tier: 2, name: 'Cart with Less Squeaky Wheel', description: 'Customers hear the pitch before they hear the wheel.', cost: 2500, effects: [{ type: 'globalCashMultiplier', value: 1.15 }] },
    yell_louder: { id: 'yell_louder', tier: 2, name: 'Yell Louder', description: 'Volume is a business model when your product line is suspicious.', cost: 3600, effects: [{ type: 'clickMultiplier', value: 1.4 }], unlock: { minTotalCashEarned: 2500 } },
    hire_small_boy: { id: 'hire_small_boy', tier: 2, name: 'Hire a Small Boy to Yell for You', description: 'Delegation arrives early. Labor law compliance arrives never.', cost: 5200, effects: [{ type: 'globalCashMultiplier', value: 1.18 }], unlock: { minTotalCashEarned: 4500 } },
    dubai_stickers: { id: 'dubai_stickers', tier: 2, name: 'Imported from Dubai Stickers', description: 'Nothing says premium like a sticker with no questions attached.', cost: 7600, effects: [{ type: 'businessMultiplier', target: 'fake_sunglasses', value: 2 }], unlock: { businessOwned: 'fake_sunglasses' } },
    traffic_sergeant: { id: 'traffic_sergeant', tier: 2, name: 'Bribe the Traffic Sergeant', description: 'Street friction eases when the whistle blows in your favor.', cost: 9200, effects: [{ type: 'eventChanceMultiplier', target: 'vat_inspector', value: 0.65 }, { type: 'heatMultiplier', value: 0.9 }], unlock: { minTotalCashEarned: 6000 } },
    lock_cash_box: { id: 'lock_cash_box', tier: 3, name: 'Actually Lock the Cash Box', description: 'A small latch performs miracles against casual theft.', cost: 18000, effects: [{ type: 'heatMultiplier', value: 0.85 }] },
    one_employee: { id: 'one_employee', tier: 3, name: 'One Employee (Cousin)', description: 'He is underpaid, loyal, and available for weddings.', cost: 28000, effects: [{ type: 'globalCashMultiplier', value: 1.15 }], unlock: { businessOwned: 'grocery_shop' } },
    two_employees: { id: 'two_employees', tier: 3, name: 'Two More Cousins', description: 'Productivity increases. So does family drama.', cost: 45000, effects: [{ type: 'globalCashMultiplier', value: 1.25 }], unlock: { businessOwned: 'phone_repair' } },
    trade_license: { id: 'trade_license', tier: 3, name: 'Trade License', description: 'A piece of paper becomes a shield against petty harassment.', cost: 65000, effects: [{ type: 'eventChanceMultiplier', target: 'vat_inspector', value: 0.45 }, { type: 'heatMultiplier', value: 0.75 }], unlock: { minTotalCashEarned: 35000 } },
    generator: { id: 'generator', tier: 3, name: 'Generator', description: 'Power cuts stop being a problem and become a memory.', cost: 70000, effects: [{ type: 'blockEvent', target: 'power_cut' }], unlock: { businessOwned: 'grocery_shop' } },
    business_association: { id: 'business_association', tier: 3, name: 'Join the Business Association', description: 'The handshakes are fake. The introductions are useful.', cost: 90000, effects: [{ type: 'influenceMultiplier', value: 1.5 }, { type: 'influencePerClickFlat', value: 1 }], unlock: { minTotalCashEarned: 50000 } },
    thicker_sunglasses: { id: 'thicker_sunglasses', tier: 4, name: 'Thicker Sunglasses', description: 'A better glare does half the collection work for free.', cost: 150000, effects: [{ type: 'clickMultiplier', value: 1.35 }, { type: 'fearPerClickFlat', value: 1 }] },
    whisper_campaign: { id: 'whisper_campaign', tier: 4, name: 'Whisper Campaign', description: 'A rumor spreads farther than a punch and photographs better.', cost: 260000, effects: [{ type: 'fearMultiplier', value: 1.2 }], unlock: { minFear: 18 } },
    night_patrol: { id: 'night_patrol', tier: 4, name: 'Night Patrol', description: 'The lanes feel smaller when Rahim\'s boys are walking them.', cost: 380000, effects: [{ type: 'businessMultiplier', target: 'market_collection', value: 2 }], unlock: { businessOwned: 'market_collection' } },
    police_friends: { id: 'police_friends', tier: 4, name: 'Police Friends', description: 'A few phone calls and a few envelopes turn raids into rumors.', cost: 520000, effects: [{ type: 'eventChanceMultiplier', target: 'police_crackdown', value: 0.65 }, { type: 'heatMultiplier', value: 0.92 }], unlock: { minTotalCashEarned: 180000 } },
    party_scarf: { id: 'party_scarf', tier: 5, name: 'Party Scarf', description: 'One cheap scarf and suddenly Rahim looks ideological instead of merely suspicious.', cost: 420000, effects: [{ type: 'clickMultiplier', value: 1.18 }, { type: 'supportPerClickFlat', value: 0.6 }] },
    stage_microphone: { id: 'stage_microphone', tier: 5, name: 'Stage Microphone', description: 'Feedback screams. So do the speeches. Everybody leaves moved or mildly deaf.', cost: 690000, effects: [{ type: 'businessMultiplier', target: 'rally_stage_contract', value: 2 }], unlock: { businessOwned: 'rally_stage_contract' } },
    ward_secretary_blessing: { id: 'ward_secretary_blessing', tier: 5, name: 'Ward Secretary Blessing', description: 'Officially nothing changes. Unofficially every door gets easier to open.', cost: 980000, effects: [{ type: 'influenceMultiplier', value: 1.2 }, { type: 'supportMultiplier', value: 1.12 }], unlock: { minInfluence: 300 } },
    turnout_buses: { id: 'turnout_buses', tier: 5, name: 'Turnout Buses', description: 'Enthusiasm is strongest when it arrives in hired transport and matching caps.', cost: 1450000, effects: [{ type: 'businessMultiplier', target: 'poster_printing_press', value: 1.85 }, { type: 'supportPerClickFlat', value: 1 }], unlock: { minTotalCashEarned: 800000 } },
    channel_scroll: { id: 'channel_scroll', tier: 5, name: 'Friendly Channel Scroll', description: 'A helpful line at the bottom of the screen can make a scandal feel like weather.', cost: 1900000, effects: [{ type: 'eventChanceMultiplier', target: 'relief_scandal', value: 0.75 }, { type: 'heatMultiplier', value: 0.93 }], unlock: { minTotalCashEarned: 1200000 } },
    biryani_budget: { id: 'biryani_budget', tier: 6, name: 'Biryani Budget', description: 'A modest catering line item buys an immodest amount of political loyalty.', cost: 2400000, effects: [{ type: 'supportPerClickFlat', value: 1.2 }, { type: 'supportMultiplier', value: 1.08 }] },
    friendly_accountant: { id: 'friendly_accountant', tier: 6, name: 'Friendly Accountant', description: 'Balances every book, closes every loop, and invoices nobody officially.', cost: 3800000, effects: [{ type: 'laundryMultiplier', value: 1.18 }, { type: 'globalCashMultiplier', value: 1.06 }] },
    strike_whatsapp_groups: { id: 'strike_whatsapp_groups', tier: 6, name: 'Strike WhatsApp Groups', description: 'Labor unrest now scales with mobile data and poor spelling.', cost: 5600000, effects: [{ type: 'clickMultiplier', value: 1.25 }, { type: 'fearPerClickFlat', value: 2 }], unlock: { minFear: 45 } },
    shell_ledgers: { id: 'shell_ledgers', tier: 6, name: 'Shell Ledgers', description: 'One notebook for the auditors, another for the family, and a third for God.', cost: 8400000, effects: [{ type: 'accPressureMultiplier', value: 0.86 }, { type: 'blackMoneyMultiplier', value: 1.12 }], unlock: { minTotalCashEarned: 4500000 } },
    chairman_gift_hampers: { id: 'chairman_gift_hampers', tier: 6, name: 'Chairman Gift Hampers', description: 'Seasonal fruit baskets are the social lubricant of civic disaster.', cost: 12200000, effects: [{ type: 'eventChanceMultiplier', target: 'acc_notice', value: 0.72 }, { type: 'eventChanceMultiplier', target: 'leaked_ledger', value: 0.78 }, { type: 'heatMultiplier', value: 0.94 }], unlock: { minInfluence: 1400 } },
    campaign_booth_machine: { id: 'campaign_booth_machine', tier: 7, name: 'Campaign Booth Machine', description: 'A tidy booth, a stack of caps, and a generator make politics feel surprisingly professional.', cost: 5200000, effects: [{ type: 'clickMultiplier', value: 1.16 }, { type: 'supportPerClickFlat', value: 1.4 }] },
    ward_broker_list: { id: 'ward_broker_list', tier: 7, name: 'Ward Broker List', description: 'A notebook of which local fixer wants what, and how loudly they should be thanked.', cost: { cash: 7800000, connections: 6 }, effects: [{ type: 'connectionsMultiplier', value: 1.12 }, { type: 'connectionsPerClickFlat', value: 0.6 }], unlock: { minConnections: 8 } },
    polling_agents: { id: 'polling_agents', tier: 7, name: 'Polling Agents', description: 'Every booth gets a loyal pair of eyes and one cousin who never blinks.', cost: { cash: 9800000, connections: 10 }, effects: [{ type: 'campaignActionMultiplier', value: 1.16 }, { type: 'rivalCampaignMultiplier', value: 0.92 }] },
    uno_lunch_invite: { id: 'uno_lunch_invite', tier: 7, name: 'UNO Lunch Invite', description: 'A harmless lunch becomes a lifelong understanding that certain files should move gracefully.', cost: 12500000, effects: [{ type: 'accPressureMultiplier', value: 0.92 }, { type: 'connectionsPerSecondFlat', value: 0.24 }], unlock: { officeHeld: true } },
    chairman_seal: { id: 'chairman_seal', tier: 7, name: 'Chairman Seal', description: 'Once Rahim has the seal, every boring office desk becomes a licensing machine.', cost: { cash: 16800000, blackMoney: 2400000 }, effects: [{ type: 'globalCashMultiplier', value: 1.08 }, { type: 'businessMultiplier', target: 'upazila_engineering_office', value: 1.55 }, { type: 'connectionsMultiplier', value: 1.12 }], unlock: { officeHeld: true } },
    press_club_iftar: { id: 'press_club_iftar', tier: 8, name: 'Press-Club Iftar', description: 'A buffet, a few envelopes, and a lot of respectful silence can buy a peaceful news cycle.', cost: { cash: 21000000, connections: 10 }, effects: [{ type: 'mediaPressureMultiplier', value: 0.88 }, { type: 'eventChanceMultiplier', target: 'district_daily_expose', value: 0.78 }], unlock: { minConnections: 95 } },
    friendly_columnist: { id: 'friendly_columnist', tier: 8, name: 'Friendly Columnist', description: 'One helpful columnist can turn a scandal into a nuanced conversation about development challenges.', cost: { cash: 25500000, connections: 14 }, effects: [{ type: 'supportMultiplier', value: 1.08 }, { type: 'eventChanceMultiplier', target: 'talk_show_meltdown', value: 0.8 }], unlock: { minPublicSupport: 360 } },
    development_brochures: { id: 'development_brochures', tier: 8, name: 'Development Brochures', description: 'Glossy paper, ribbon-cutting photos, and carefully selected numbers make inflated contracts look visionary.', cost: { cash: 32000000, blackMoney: 3200000 }, effects: [{ type: 'businessMultiplier', target: 'district_roads_division', value: 1.3 }, { type: 'businessMultiplier', target: 'district_hospital_expansion', value: 1.22 }], unlock: { businessOwned: 'district_roads_division' } },
    late_night_panel_booking: { id: 'late_night_panel_booking', tier: 8, name: 'Late-Night Panel Booking', description: 'A cooperative host and a carefully stacked panel can drain attention out of a bad story before breakfast.', cost: { cash: 38500000, connections: 20 }, effects: [{ type: 'mediaPressureMultiplier', value: 0.9 }, { type: 'eventChanceMultiplier', target: 'journalist_drone_footage', value: 0.82 }], unlock: { minConnections: 150 } },
    printing_press_partnership: { id: 'printing_press_partnership', tier: 8, name: 'Printing Press Partnership', description: 'Owning the paper bill and the printing deadline makes story suppression much cheaper.', cost: { cash: 44000000, connections: 24 }, effects: [{ type: 'mediaActionMultiplier', value: 0.88 }, { type: 'globalCashMultiplier', value: 1.06 }], unlock: { businessOwned: 'bridge_approach_package' } },
    duty_free_hospitality: { id: 'duty_free_hospitality', tier: 9, name: 'Duty-Free Hospitality', description: 'Airport lounges, imported gifts, and suspiciously warm welcomes make customs desks surprisingly cooperative.', cost: { cash: 52000000, connections: 18 }, effects: [{ type: 'businessMultiplier', target: 'port_container_release_desk', value: 1.28 }, { type: 'institutionalPressureMultiplier', value: 0.94 }], unlock: { businessOwned: 'port_container_release_desk' } },
    regional_press_retainer: { id: 'regional_press_retainer', tier: 9, name: 'Regional Press Retainer', description: 'Keeping divisional anchors well-fed is cheaper than cleaning up a week of outraged headlines.', cost: { cash: 66000000, connections: 24 }, effects: [{ type: 'mediaPressureMultiplier', value: 0.9 }, { type: 'supportMultiplier', value: 1.06 }], unlock: { minPublicSupport: 450 } },
    bench_fixers_panel: { id: 'bench_fixers_panel', tier: 9, name: 'Bench Fixers Panel', description: 'A few advocates, a few assistants, and a very expensive understanding make panic filings less fatal.', cost: { cash: 84000000, connections: 30 }, effects: [{ type: 'immunityActionMultiplier', value: 0.88 }, { type: 'eventChanceMultiplier', target: 'high_court_stay_order', value: 0.72 }], unlock: { minConnections: 240 } },
    crisis_relief_warehouse: { id: 'crisis_relief_warehouse', tier: 9, name: 'Crisis Relief Warehouse', description: 'If unrest breaks out, it helps to already own the trucks, tarpaulins, and photographers who define compassion.', cost: { cash: 96000000, blackMoney: 10000000 }, effects: [{ type: 'supportMultiplier', value: 1.08 }, { type: 'eventChanceMultiplier', target: 'student_uprising_wave', value: 0.74 }], unlock: { minPublicSupport: 480 } },
    division_coordination_cell: { id: 'division_coordination_cell', tier: 9, name: 'Division Coordination Cell', description: 'A room full of telephones, aides, and tea can make a frightening regional memo arrive just a little softer.', cost: { cash: 120000000, connections: 38 }, effects: [{ type: 'institutionalPressureMultiplier', value: 0.86 }, { type: 'connectionsMultiplier', value: 1.1 }], unlock: { officeHeld: true } },
    budget_subcommittee_seat: { id: 'budget_subcommittee_seat', tier: 10, name: 'Budget Subcommittee Seat', description: 'Once Rahim gets a chair inside the budget room, every polite allocation starts sounding negotiable.', cost: { cash: 88000000, connections: 30 }, effects: [{ type: 'businessMultiplier', target: 'committee_amendment_desk', value: 1.24 }, { type: 'coalitionStabilityFlatPerSecond', value: 0.08 }], unlock: { electionWins: 2 } },
    study_tour_budget: { id: 'study_tour_budget', tier: 10, name: 'Study Tour Budget', description: 'Nothing calms a nervous ally like an overseas conference, a shopping itinerary, and zero useful minutes from the meetings.', cost: { cash: 118000000, blackMoney: 12000000 }, effects: [{ type: 'coalitionActionMultiplier', value: 0.9 }, { type: 'connectionsMultiplier', value: 1.08 }], unlock: { electionWins: 2, minConnections: 360 } },
    shadow_manifesto_cell: { id: 'shadow_manifesto_cell', tier: 10, name: 'Shadow Manifesto Cell', description: 'A clean talking-points team gives Rahim something to wave in public while the real work stays in sealed folders.', cost: { cash: 135000000, connections: 38 }, effects: [{ type: 'supportMultiplier', value: 1.06 }, { type: 'campaignActionMultiplier', value: 1.08 }], unlock: { electionWins: 2, minPublicSupport: 580 } },
    committee_fixers_desk: { id: 'committee_fixers_desk', tier: 10, name: 'Committee Fixers Desk', description: 'One small office full of aides, tea, and strategic delays can stop a bad report from sounding so urgent.', cost: { cash: 148000000, connections: 40 }, effects: [{ type: 'coalitionStabilityMultiplier', value: 0.88 }, { type: 'eventChanceMultiplier', target: 'committee_probe_leak', value: 0.68 }], unlock: { electionWins: 2, businessOwned: 'committee_amendment_desk' } },
    foreign_lobby_retainer: { id: 'foreign_lobby_retainer', tier: 10, name: 'Foreign Lobby Retainer', description: 'A retained lobby shop can turn a donor panic into a patient briefing and a delayed headline.', cost: { cash: 185000000, connections: 48 }, effects: [{ type: 'institutionalPressureMultiplier', value: 0.9 }, { type: 'mediaPressureMultiplier', value: 0.93 }, { type: 'businessMultiplier', target: 'foreign_aid_protocol_cell', value: 1.22 }], unlock: { electionWins: 2, minConnections: 420 } },
    standing_order_rewrite: { id: 'standing_order_rewrite', tier: 11, name: 'Standing Order Rewrite', description: 'When the rules no longer fit Rahim, the rules become a draft memo with a flexible appendix.', cost: { cash: 170000000, connections: 56 }, effects: [{ type: 'bureaucraticControlFlatPerSecond', value: 0.18 }, { type: 'coalitionStabilityFlatPerSecond', value: 0.06 }], unlock: { ministryHeld: true } },
    secretariat_guesthouse_suite: { id: 'secretariat_guesthouse_suite', tier: 11, name: 'Secretariat Guesthouse Suite', description: 'A discreet suite full of tea, files, and patience makes ministry deals shorter and much more expensive.', cost: { cash: 220000000, blackMoney: 18000000 }, effects: [{ type: 'ministryActionMultiplier', value: 0.88 }, { type: 'connectionsMultiplier', value: 1.08 }], unlock: { ministryHeld: true } },
    procurement_blacklist_leverage: { id: 'procurement_blacklist_leverage', tier: 11, name: 'Procurement Blacklist Leverage', description: 'A threatened blacklist can turn hesitant contractors into artists of gratitude almost instantly.', cost: { cash: 280000000, connections: 64 }, effects: [{ type: 'businessMultiplier', target: 'strategic_import_waiver_bureau', value: 1.24 }, { type: 'institutionalPressureMultiplier', value: 0.93 }], unlock: { ministryHeld: true, businessOwned: 'allocation_release_bureau' } },
    off_budget_reallocation_cell: { id: 'off_budget_reallocation_cell', tier: 11, name: 'Off-Budget Reallocation Cell', description: 'A side room, a revised note, and two trusted signatures can redirect astonishing amounts of money before breakfast.', cost: { cash: 340000000, blackMoney: 34000000 }, effects: [{ type: 'blackMoneyMultiplier', value: 1.12 }, { type: 'businessMultiplier', target: 'allocation_release_bureau', value: 1.18 }, { type: 'bureaucraticControlMultiplier', value: 1.08 }], unlock: { ministryHeld: true, minBureaucraticControl: 50 } },
    official_gazette_pipeline: { id: 'official_gazette_pipeline', tier: 11, name: 'Official Gazette Pipeline', description: 'Once Rahim controls the wording, a policy, appointment, or committee shuffle can become official faster than the objections can print.', cost: { cash: 410000000, connections: 72 }, effects: [{ type: 'globalCashMultiplier', value: 1.1 }, { type: 'ministryActionMultiplier', value: 0.86 }, { type: 'eventChanceMultiplier', target: 'donor_freeze_warning', value: 0.72 }], unlock: { ministryHeld: true, minConnections: 620 } },
    cabinet_reshuffle_script: { id: 'cabinet_reshuffle_script', tier: 12, name: 'Cabinet Reshuffle Script', description: 'In the top office, loyalty problems are often best expressed as new appointments and very long faces.', cost: { cash: 260000000, connections: 70 }, effects: [{ type: 'coalitionStabilityFlatPerSecond', value: 0.14 }, { type: 'bureaucraticControlFlatPerSecond', value: 0.1 }], unlock: { electionWins: 3 } },
    national_day_monument_drive: { id: 'national_day_monument_drive', tier: 12, name: 'National Day Monument Drive', description: 'Nothing says legacy like stone, speeches, and a camera angle carefully chosen to erase the budget discussion.', cost: { cash: 320000000, connections: 62 }, effects: [{ type: 'supportMultiplier', value: 1.06 }, { type: 'legacyScoreFlatPerSecond', value: 0.12 }], unlock: { electionWins: 3 } },
    special_security_act: { id: 'special_security_act', tier: 12, name: 'Special Security Act', description: 'A new law makes order easier, criticism rarer, and future biographers much harder to impress.', cost: { cash: 380000000, connections: 74 }, effects: [{ type: 'fearMultiplier', value: 1.08 }, { type: 'mediaPressureMultiplier', value: 0.94 }, { type: 'legacyScoreFlatPerSecond', value: -0.08 }], unlock: { electionWins: 3, minBureaucraticControl: 60 } },
    state_foundation_endowment: { id: 'state_foundation_endowment', tier: 12, name: 'State Foundation Endowment', description: 'Blend charity, patriotism, and dynastic insurance until the public can no longer tell which ribbon-cutting funds what.', cost: { cash: 460000000, blackMoney: 32000000 }, effects: [{ type: 'globalCashMultiplier', value: 1.08 }, { type: 'legacyScoreFlatPerSecond', value: 0.18 }], unlock: { electionWins: 3, minPublicSupport: 900 } },
    memoir_ghostwriting_cell: { id: 'memoir_ghostwriting_cell', tier: 12, name: 'Memoir Ghostwriting Cell', description: 'If history will judge Rahim, it can at least receive a well-edited draft first.', cost: { cash: 540000000, connections: 82 }, effects: [{ type: 'legacyActionMultiplier', value: 0.84 }, { type: 'legacyScoreFlatPerSecond', value: 0.14 }, { type: 'eventChanceMultiplier', target: 'history_judgment_documentary', value: 0.72 }], unlock: { electionWins: 3, minLegacyScore: 42 } }

  };
  const events = [
    {
      id: 'local_mastaan', tiers: [1], chancePerSecond: 0.0035, cooldownMs: 40000, minHeat: 8,
      title: 'Local mastaan wants his cut', body: 'A neighborhood bully strolls over and explains that your footpath now has a maintenance fee.',
      alert: 'A local mastaan starts circling your operation.', visualAsset: 'assets/web/events/local_mastaan.png',
      options: [
        { label: 'Pay Tk 100', cost: { cash: 100 }, effects: { heatDelta: -6 }, result: 'You pay for a quiet afternoon and an expensive lesson.' },
        { label: 'Refuse', effects: { cashLossPercent: 0.1, heatDelta: 8 }, result: 'He takes a cut anyway and everybody notices the scene.' }
      ]
    },
    {
      id: 'vat_inspector', tiers: [2, 3], chancePerSecond: 0.0028, cooldownMs: 55000, minHeat: 12,
      title: 'VAT inspector appears', body: 'Inspector Uddin is smiling at your stall in a way that suggests paperwork and pain.',
      alert: 'A VAT inspector starts counting things that were safer uncounted.', visualAsset: 'assets/web/events/vat_inspector.png',
      options: [
        { label: 'Pay Tk 500', cost: { cash: 500 }, effects: { heatDelta: -10 }, result: 'Inspector Uddin decides your books are spiritually compliant.' },
        { label: 'Run away', effects: { cashLossPercent: 0.12, pauseIncomeSeconds: 18, pauseIncomeMultiplier: 0.45, heatDelta: 5 }, result: 'You vanish for a while. Some stock vanishes too.' }
      ]
    },
    {
      id: 'power_cut', tiers: [3], chancePerSecond: 0.0026, cooldownMs: 45000, minHeat: 14,
      title: 'Power cut', body: 'The lights die, the fans stop, and your customers begin reconsidering every decision.',
      alert: 'A power cut hits at the exact worst moment.',
      options: [
        { label: 'Wait it out', effects: { pauseIncomeSeconds: 15, pauseIncomeMultiplier: 0.2, heatDelta: 2 }, result: 'Business slows to a crawl while everyone stares into the dark.' },
        { label: 'Buy emergency fuel', cost: { cash: 3000 }, effects: { heatDelta: -2 }, result: 'The generator coughs awake. Your wallet does not.' }
      ]
    },
    {
      id: 'competitor_fire', tiers: [3], chancePerSecond: 0.0018, cooldownMs: 65000, minHeat: 24,
      title: 'Competitor gets reckless', body: 'A rival sends a message in smoke and bad intentions. Your shop is suddenly very flammable.',
      alert: 'A competitor starts playing rough.', visualAsset: 'assets/web/events/competitor_rival.png',
      options: [
        { label: 'Pay for protection', cost: { cash: 4000 }, effects: { heatDelta: -12 }, result: 'Local muscle arrives, and the fire problem becomes somebody else\'s problem.' },
        { label: 'Take the hit', effects: { cashLossPercent: 0.18, pauseIncomeSeconds: 20, pauseIncomeMultiplier: 0.35, heatDelta: 10 }, result: 'You save cash immediately and lose a lot more by sunset.' }
      ]
    },
    {
      id: 'rival_mastaan_invasion', tiers: [4], chancePerSecond: 0.0026, cooldownMs: 50000, minFear: 18,
      title: 'Karim Group crosses into your lane', body: 'A rival crew is collecting from stalls that were definitely supposed to be yours.',
      alert: 'A rival mastaan group tests your boundaries.',
      options: [
        { label: 'Buy them off', cost: { cash: 120000 }, effects: { heatDelta: -8 }, result: 'Karim Group leaves smiling, which is the best kind of leaving.' },
        { label: 'Start a turf war', effects: { cashLossPercent: 0.08, fearDelta: 8, heatDelta: 12 }, result: 'You win the lane, lose some cash, and gain a reputation with terrible side effects.' }
      ]
    },
    {
      id: 'police_crackdown', tiers: [4], chancePerSecond: 0.0024, cooldownMs: 60000, minHeat: 28,
      title: 'Police crackdown', body: 'Officer Islam arrives with a notebook, a van, and selective energy.',
      alert: 'Police are suddenly interested in maintaining order.',
      options: [
        { label: 'Pay Tk 250K', cost: { cash: 250000 }, effects: { heatDelta: -12 }, result: 'Order is restored the traditional way.' },
        { label: 'Take the arrest', effects: { jailSeconds: 18, cashLossPercent: 0.08, heatDelta: -4 }, result: 'Rahim spends some time cooling off in a cell with disappointing tea.' }
      ]
    },
    {
      id: 'journalist_snooping', tiers: [4], chancePerSecond: 0.0023, cooldownMs: 55000, minFear: 30,
      title: 'Journalist starts asking questions', body: 'A reporter is connecting dots that were never meant to meet each other.',
      alert: 'A reporter is looking at Rahim far too carefully.',
      options: [
        { label: 'Bribe the reporter', cost: { cash: 300000 }, effects: { heatDelta: -4 }, result: 'The story dies quietly under a stack of envelopes and indignation.' },
        { label: 'Ignore it', effects: { supportDelta: -25, heatDelta: 8 }, result: 'The article lands, people gasp, and Rahim calls it foreign propaganda.' }
      ]
    },
    {
      id: 'rally_clash', tiers: [5], chancePerSecond: 0.0024, cooldownMs: 60000, minFear: 35,
      title: 'Rally clash breaks out', body: 'Half your people brought flags, the other half brought sticks, and now everyone is trending for the wrong reason.',
      alert: 'A rally is turning into a very expensive public-relations problem.',
      options: [
        { label: 'Pay hospital bills', cost: { cash: 450000 }, effects: { heatDelta: -10, supportDelta: -4 }, result: 'The photos calm down after a burst of charity and strategic apologies.' },
        { label: 'Blame rivals', effects: { fearDelta: 7, supportDelta: -12, heatDelta: 9 }, result: 'Your base cheers. Everybody else starts archiving screenshots.' }
      ]
    },
    {
      id: 'party_ticket_auction', tiers: [5], chancePerSecond: 0.0021, cooldownMs: 70000, minHeat: 22,
      title: 'Nomination season gets expensive', body: 'The party office insists that loyalty matters. The envelope on the table insists harder.',
      alert: 'A local ticket negotiation quietly becomes a cash furnace.',
      options: [
        { label: 'Pay for a better seat', cost: { cash: 650000 }, effects: { influenceDelta: 35, supportDelta: 10, heatDelta: 2 }, result: 'Rahim leaves with a handshake, a smile, and lighter pockets.' },
        { label: 'Accept the insult', effects: { influenceDelta: -25, supportDelta: -8, heatDelta: 4 }, result: 'You save cash and lose face in the same afternoon.' }
      ]
    },
    {
      id: 'relief_scandal', tiers: [5], chancePerSecond: 0.0023, cooldownMs: 65000, minHeat: 34,
      title: 'Relief truck inventory does not add up', body: 'A volunteer has noticed that twelve sacks on paper became eight sacks in reality and one new motorcycle in spirit.',
      alert: 'A relief scandal is picking up witnesses.',
      options: [
        { label: 'Pay to make it disappear', cost: { cash: 900000 }, effects: { heatDelta: -6, supportDelta: -5 }, result: 'The paperwork becomes mysterious and the witnesses become suddenly busy.' },
        { label: 'Deny everything', effects: { supportDelta: -30, heatDelta: 12, fearDelta: 4 }, result: 'Your loyalists repeat the line. The public repeats the screenshots.' }
      ]
    },
    {
      id: 'acc_notice', tiers: [6], chancePerSecond: 0.0022, cooldownMs: 70000, minAccPressure: 26,
      title: 'ACC notice lands on the desk', body: 'A polite notice arrives asking for records that definitely should not exist in one place.',
      alert: 'ACC paperwork is gathering around Rahim.',
      options: [
        { label: 'Pay top lawyer', cost: { cash: 1800000 }, effects: { accPressureDelta: -20, heatDelta: -4 }, result: 'The notice slows down after several urgent consultations and one large retainer.' },
        { label: 'Burn the files', effects: { blackMoneyLossPercent: 0.14, accPressureDelta: -8, heatDelta: 6 }, result: 'You lose evidence, leverage, and several very expensive notebooks.' }
      ]
    },
    {
      id: 'rab_operation', tiers: [6], chancePerSecond: 0.0018, cooldownMs: 85000, minAccPressure: 52,
      title: 'RAB operation before dawn', body: 'Blue lights flash, doors shake, and everyone suddenly remembers somebody else owns the ledgers.',
      alert: 'A RAB team is moving on one of Rahim\'s fronts.',
      options: [
        { label: 'Pay for a safe exit', cost: { cash: 2600000 }, effects: { accPressureDelta: -10, heatDelta: -8, blackMoneyLossPercent: 0.05 }, result: 'The operation ends with a few phone calls and a quietly repacked evidence bag.' },
        { label: 'Take the hit', effects: { jailSeconds: 30, blackMoneyLossPercent: 0.18, pauseLaundrySeconds: 24, pauseLaundryMultiplier: 0.2, heatDelta: 4 }, result: 'Rahim survives the morning, but the fronts spend days pretending everything is normal.' }
      ]
    },
    {
      id: 'ngo_report', tiers: [6], chancePerSecond: 0.002, cooldownMs: 75000, minHeat: 44,
      title: 'Foreign NGO report goes public', body: 'A glossy report discovers that labor peace, missing money, and public suffering may be connected after all.',
      alert: 'An NGO report is dragging Rahim into polite international concern.',
      options: [
        { label: 'Launch a PR drive', cost: { cash: 1200000 }, effects: { supportDelta: 8, heatDelta: -5, accPressureDelta: -4 }, result: 'Charity photos flood the timeline and the story becomes muddier than the truth.' },
        { label: 'Call it a conspiracy', effects: { supportDelta: -18, fearDelta: 4, accPressureDelta: 8 }, result: 'The loyalists clap. Everyone else bookmarks the report.' }
      ]
    },
    {
      id: 'leaked_ledger', tiers: [6], chancePerSecond: 0.0019, cooldownMs: 80000, minAccPressure: 64,
      title: 'Ledger leak spreads overnight', body: 'Someone with a phone camera and loose principles has uploaded pages that should never have left a drawer.',
      alert: 'A leaked ledger is making Rahim\'s life computationally unpleasant.',
      options: [
        { label: 'Buy the leak shut', cost: { cash: 3400000 }, effects: { accPressureDelta: -15, supportDelta: -6 }, result: 'The screenshots vanish, replaced by sincere denials and several fresh transfers.' },
        { label: 'Pretend it is fake', effects: { supportDelta: -24, heatDelta: 10, accPressureDelta: 12, blackMoneyLossPercent: 0.08 }, result: 'The denial is loud, the comments are louder, and the investigators suddenly look awake.' }
      ]
    }
,
    {
      id: 'ballot_box_dispute', tiers: [7], chancePerSecond: 0.0022, cooldownMs: 65000,
      title: 'Ballot-box dispute at a school center', body: 'Two agents, one teacher, and twelve angry men all suddenly discover procedural concerns at the same time.',
      alert: 'A polling-center dispute is threatening Rahim\'s vote count.',
      unlock: { campaignActive: true },
      options: [
        { label: 'Call the presiding officer', cost: { cash: 2200000, connections: 4 }, effects: { campaignSupportDelta: 6, rivalSupportDelta: -4, heatDelta: -2 }, result: 'The center calms down and several suspicious objections vanish politely.' },
        { label: 'Let the chaos spread', effects: { campaignSupportDelta: -3, rivalSupportDelta: 4, fearDelta: 4, heatDelta: 8 }, result: 'Your boys feel energized. The undecided voters do not.' }
      ]
    },
    {
      id: 'vote_buying_rumor', tiers: [7], chancePerSecond: 0.0019, cooldownMs: 70000,
      title: 'Vote-buying rumor floods the bazaar', body: 'The story is unfair only in the sense that the rumor is late and the prices are slightly wrong.',
      alert: 'A vote-buying rumor is cutting through the campaign trail.',
      unlock: { campaignActive: true },
      options: [
        { label: 'Outspend the rumor', cost: { blackMoney: 1800000 }, effects: { campaignSupportDelta: 10, heatDelta: 6 }, result: 'By sunset the rumor becomes reality, and reality becomes a decent margin.' },
        { label: 'Deny everything', effects: { campaignSupportDelta: -6, rivalSupportDelta: 3, supportDelta: -8 }, result: 'The denial sounds noble and lands like a confession.' }
      ]
    },
    {
      id: 'opposition_blockade', tiers: [7], chancePerSecond: 0.0021, cooldownMs: 75000, minHeat: 35,
      title: 'Opposition blockade outside the office', body: 'A rival chairman group arrives with drums, bamboo, and a rapidly improving camera angle.',
      alert: 'An opposition blockade is choking the office gate.',
      unlock: { officeHeld: true },
      options: [
        { label: 'Negotiate with envelopes', cost: { cash: 2600000, connections: 5 }, effects: { supportDelta: -3, heatDelta: -8 }, result: 'The blockade dissolves into tea and side payments by evening.' },
        { label: 'Unleash the cadres', effects: { fearDelta: 6, supportDelta: -16, heatDelta: 10 }, result: 'The gate clears. The clips circulate for days.' }
      ]
    },
    {
      id: 'audit_memo_chairman', tiers: [7], chancePerSecond: 0.0019, cooldownMs: 82000, minAccPressure: 38,
      title: 'Audit memo reaches the chairman\'s desk', body: 'A dry memo asks why three culverts cost like a bridge and why nobody can find the original estimate file.',
      alert: 'An audit memo is crawling toward Rahim\'s office.',
      unlock: { officeHeld: true },
      options: [
        { label: 'Bury it in paperwork', cost: { cash: 3200000, connections: 8 }, effects: { accPressureDelta: -14, heatDelta: -2 }, result: 'The memo disappears into clerical fog and strategic tea breaks.' },
        { label: 'Sacrifice one project', effects: { blackMoneyLossPercent: 0.1, supportDelta: -4, accPressureDelta: -8 }, result: 'One project dies, the memo quiets down, and everyone bills for the funeral.' }
      ]
    },
    {
      id: 'district_daily_expose', tiers: [8], chancePerSecond: 0.0021, cooldownMs: 82000, minMediaPressure: 24,
      title: 'District daily runs a neat little expose', body: 'The local paper has stitched together road packages, cousin-owned suppliers, and too many photos of Rahim smiling beside fresh concrete.',
      alert: 'A district newspaper has started publishing lines that should have stayed in whispers.',
      options: [
        { label: 'Buy the front page', cost: { cash: 6500000, connections: 8 }, effects: { mediaPressureDelta: -18, supportDelta: -4 }, result: 'The editor remembers the value of responsible journalism and a new car payment.' },
        { label: 'Call it propaganda', effects: { supportDelta: -20, heatDelta: 8, mediaPressureDelta: 6 }, result: 'The paper prints your denial right under the photos and enjoys the extra sales.' }
      ]
    },
    {
      id: 'talk_show_meltdown', tiers: [8], chancePerSecond: 0.0019, cooldownMs: 86000, minMediaPressure: 40,
      title: 'Cable talk show turns ugly', body: 'A district cable panel has discovered your contracts and also discovered that outrage is good for ratings.',
      alert: 'A local talk show is turning Rahim into a nightly segment.',
      options: [
        { label: 'Book the host properly', cost: { cash: 8500000, connections: 10 }, effects: { mediaPressureDelta: -16, supportDelta: -2 }, result: 'The next episode becomes a thoughtful discussion about development challenges instead.' },
        { label: 'Outshout the panel', effects: { fearDelta: 4, supportDelta: -16, heatDelta: 6, mediaPressureDelta: 8 }, result: 'Your loyalists cheer the performance. Everybody else clips it and sends it around.' }
      ]
    },
    {
      id: 'bridge_cost_report', tiers: [8], chancePerSecond: 0.0018, cooldownMs: 90000, minMediaPressure: 56,
      title: 'Bridge-cost report leaks', body: 'A tidy report now compares the bridge budget with the actual bridge and concludes that one of them is much larger than the other.',
      alert: 'A leaked bridge-cost report is embarrassing people with calculators.',
      options: [
        { label: 'Sacrifice a contractor', effects: { blackMoneyLossPercent: 0.07, mediaPressureDelta: -10, accPressureDelta: -4 }, result: 'One contractor disappears from the roster and the heat briefly lands somewhere else.' },
        { label: 'Bury the file', cost: { cash: 12000000, connections: 12 }, effects: { mediaPressureDelta: -14, heatDelta: 4 }, result: 'The file vanishes into a committee drawer after several urgent conversations.' }
      ]
    },
    {
      id: 'journalist_drone_footage', tiers: [8], chancePerSecond: 0.0015, cooldownMs: 94000, minMediaPressure: 72,
      title: 'Drone footage goes viral', body: 'A young reporter has flown a drone over one of your proudest projects and discovered that the camera angle is devastating.',
      alert: 'Drone footage is turning a district project into national gossip.',
      options: [
        { label: 'Jam the story', cost: { cash: 15000000, connections: 18 }, effects: { mediaPressureDelta: -20, supportDelta: -8, accPressureDelta: -4 }, result: 'The footage vanishes from a few feeds and reappears on far fewer screens.' },
        { label: 'Let it air', effects: { supportDelta: -28, heatDelta: 12, mediaPressureDelta: 10, accPressureDelta: 6, pauseIncomeSeconds: 24, pauseIncomeMultiplier: 0.8 }, result: 'The clip dominates the district for days and every rival suddenly remembers your number.' }
      ]
    },
    {
      id: 'military_briefing', tiers: [9], chancePerSecond: 0.0018, cooldownMs: 90000, minInstitutionalPressure: 24,
      title: 'Quiet military briefing requests clarification', body: 'A careful message arrives asking why a regional procurement trail now touches customs, fuel, land, and one suspiciously patriotic cousin-owned shell company.',
      alert: 'A military-linked briefing is circling Rahim\'s regional network.',
      options: [
        { label: 'Host a patriotic dinner', cost: { cash: 26000000, connections: 18 }, effects: { institutionalPressureDelta: -16, supportDelta: -4 }, result: 'The room leaves full, respected, and a little less curious than it arrived.' },
        { label: 'Act offended', effects: { supportDelta: -22, fearDelta: 5, institutionalPressureDelta: 8, mediaPressureDelta: 6 }, result: 'Your base enjoys the swagger. The grown-ups add notes to the file.' }
      ]
    },
    {
      id: 'high_court_stay_order', tiers: [9], chancePerSecond: 0.0017, cooldownMs: 98000, minInstitutionalPressure: 42,
      title: 'High Court stay order freezes a pet project', body: 'A stay order lands like a brick through the office window, and suddenly every contractor is calling about a project that was supposed to be untouchable.',
      alert: 'A High Court order is freezing one of Rahim\'s regional pipelines.',
      options: [
        { label: 'Move the bench quietly', cost: { cash: 34000000, connections: 24 }, effects: { institutionalPressureDelta: -18, accPressureDelta: -6 }, result: 'The matter becomes more procedural, less urgent, and much more expensive.' },
        { label: 'Delay the project', effects: { cashLossPercent: 0.06, supportDelta: -8, institutionalPressureDelta: -8 }, result: 'You lose money today and keep the judges from getting theatrical tomorrow.' }
      ]
    },
    {
      id: 'student_uprising_wave', tiers: [9], chancePerSecond: 0.0019, cooldownMs: 86000, minHeat: 58, minMediaPressure: 34,
      title: 'Student uprising wave spreads across the division', body: 'A protest that started over one scandal now has slogans, campus leaders, and better drone shots than your own media team.',
      alert: 'Regional protests are starting to coordinate against Rahim.',
      options: [
        { label: 'Flood the city with relief', cost: { cash: 28000000, blackMoney: 8000000 }, effects: { supportDelta: 10, mediaPressureDelta: -6, heatDelta: -8, institutionalPressureDelta: -6 }, result: 'Tarpaulins, rice sacks, and photographers appear everywhere before midnight.' },
        { label: 'Crack down hard', effects: { fearDelta: 9, supportDelta: -24, heatDelta: 12, institutionalPressureDelta: 10 }, result: 'The streets clear faster than the headlines do.' }
      ]
    },
    {
      id: 'intelligence_file_leak', tiers: [9], chancePerSecond: 0.0014, cooldownMs: 104000, minInstitutionalPressure: 62,
      title: 'Intelligence file leak starts moving in whispers', body: 'A summary of contacts, payments, and emergency calls is now circulating among people who do not laugh when Rahim jokes.',
      alert: 'An intelligence-style leak is making the regional phones ring in the wrong order.',
      options: [
        { label: 'Bury the file', cost: { blackMoney: 15000000, connections: 34 }, effects: { institutionalPressureDelta: -22, mediaPressureDelta: -4, accPressureDelta: -4 }, result: 'Copies disappear, meetings multiply, and the leak becomes strangely incomplete.' },
        { label: 'Let a rival burn instead', effects: { supportDelta: -16, fearDelta: 4, institutionalPressureDelta: -10, mediaPressureDelta: 8 }, result: 'A rival gets dragged into the story, but the district learns new ways to spell your name too.' }
      ]
    },
    {
      id: 'coalition_revolt', tiers: [10], chancePerSecond: 0.0018, cooldownMs: 108000, maxCoalitionStability: 42,
      title: 'Coalition partner threatens revolt', body: 'A minor ally with major ego has discovered that parliamentary arithmetic feels much better when accompanied by a fresh ministry and a very large development package.',
      alert: 'A coalition ally is suddenly counting votes out loud.',
      options: [
        { label: 'Buy them a ministry', cost: { cash: 90000000, blackMoney: 20000000 }, effects: { coalitionStabilityDelta: 18, institutionalPressureDelta: 4, mediaPressureDelta: -2 }, result: 'The ally leaves smiling, promoted, and instantly full of patriotic language again.' },
        { label: 'Threaten the defectors', effects: { fearDelta: 8, coalitionStabilityDelta: 8, mediaPressureDelta: 10, supportDelta: -18 }, result: 'The numbers survive for now, but everybody in the building starts carrying screenshots.' }
      ]
    },
    {
      id: 'opposition_walkout', tiers: [10], chancePerSecond: 0.0017, cooldownMs: 98000, minMediaPressure: 42,
      title: 'Opposition walkout turns the chamber theatrical', body: 'Half the opposition leaves the floor, the cameras adore it, and your own allies begin asking whether standing too close to Rahim is still mathematically wise.',
      alert: 'A parliamentary walkout is making your floor management look very fragile.',
      options: [
        { label: 'Book the talking heads', cost: { cash: 42000000, connections: 18 }, effects: { coalitionStabilityDelta: 8, mediaPressureDelta: -10, supportDelta: -4 }, result: 'By midnight the story is about procedure, not panic, which is already a victory.' },
        { label: 'Stall the session', effects: { cashLossPercent: 0.04, coalitionStabilityDelta: -8, institutionalPressureDelta: 6 }, result: 'You buy time, lose money, and teach the building that your numbers are softer than advertised.' }
      ]
    },
    {
      id: 'foreign_donor_concern', tiers: [10], chancePerSecond: 0.0016, cooldownMs: 112000, minInstitutionalPressure: 54,
      title: 'Foreign donor concern becomes a very expensive lunch', body: 'A development partner has become gently interested in procurement discipline, democratic norms, and whether Rahim should still be invited to sit near the flag pins.',
      alert: 'Foreign donor concern is arriving with menus and talking points.',
      options: [
        { label: 'Host a reassurance circuit', cost: { cash: 52000000, connections: 22 }, effects: { coalitionStabilityDelta: 12, institutionalPressureDelta: -12, mediaPressureDelta: -4 }, result: 'The lunches go long, the smiles return, and the communique suddenly sounds much less alarming.' },
        { label: 'Call it a conspiracy', effects: { supportDelta: 6, coalitionStabilityDelta: -12, mediaPressureDelta: 6, institutionalPressureDelta: 8 }, result: 'Your base loves the speech. The serious people start using shorter, colder sentences in the briefing notes.' }
      ]
    },
    {
      id: 'committee_probe_leak', tiers: [10], chancePerSecond: 0.0018, cooldownMs: 102000, maxCoalitionStability: 68, minInstitutionalPressure: 36,
      title: 'Committee probe draft leaks early', body: 'A draft report now circulates through members, journalists, and rivals who all suddenly sound very committed to oversight.',
      alert: 'A committee probe draft is moving faster than your people can collect it.',
      options: [
        { label: 'Bury the draft', cost: { blackMoney: 22000000, connections: 28 }, effects: { coalitionStabilityDelta: 10, institutionalPressureDelta: -10, accPressureDelta: -4 }, result: 'The draft becomes procedural, unfinished, and much more expensive for everyone in the room.' },
        { label: 'Burn a junior MP instead', effects: { supportDelta: -14, coalitionStabilityDelta: 4, mediaPressureDelta: 8 }, result: 'A junior member takes the public hit, and the chamber learns that loyalty has a very specific half-life.' }
      ]
    },
    {
      id: 'opposition_joint_program', tiers: [11], chancePerSecond: 0.0018, cooldownMs: 112000, maxCoalitionStability: 54,
      title: 'Opposition joint program starts pulling crowds', body: 'The opposition has found a slogan, a route, and enough cameras to make your coalition allies start recalculating their courage in public.',
      alert: 'An opposition joint program is making your ministry look politically expensive.',
      unlock: { ministryHeld: true },
      options: [
        { label: 'Release district allocations', cost: { cash: 120000000, blackMoney: 26000000 }, effects: { coalitionStabilityDelta: 14, bureaucraticControlDelta: 10, supportDelta: -4 }, result: 'District chairs calm down immediately once the money starts moving again.' },
        { label: 'Dare them to march', effects: { fearDelta: 6, mediaPressureDelta: 10, coalitionStabilityDelta: -12, institutionalPressureDelta: 8 }, result: 'The streets get louder, your base gets thrilled, and everybody serious starts using the word escalation.' }
      ]
    },
    {
      id: 'procurement_watchdog_report', tiers: [11], chancePerSecond: 0.0017, cooldownMs: 118000, minInstitutionalPressure: 48,
      title: 'Procurement watchdog report names your ministry', body: 'A watchdog report now connects your ministry to friendly bidders, abrupt waivers, and one special project whose budget multiplied like a miracle.',
      alert: 'A procurement watchdog report is naming Rahim\'s ministry directly.',
      unlock: { ministryHeld: true },
      options: [
        { label: 'Freeze the tender trail', cost: { cash: 95000000, connections: 28 }, effects: { institutionalPressureDelta: -12, bureaucraticControlDelta: 6, mediaPressureDelta: -4 }, result: 'The paper trail gets procedural, delayed, and dramatically less photogenic.' },
        { label: 'Blame the previous minister', effects: { supportDelta: -12, mediaPressureDelta: 8, coalitionStabilityDelta: -6, institutionalPressureDelta: -4 }, result: 'The story spreads, the blame blurs, and your allies quietly note what loyalty means in cabinet season.' }
      ]
    },
    {
      id: 'secretary_resists_order', tiers: [11], chancePerSecond: 0.0019, cooldownMs: 104000, minInstitutionalPressure: 28,
      title: 'A senior secretary resists your order', body: 'One veteran secretary has decided that the law, the circular, and the old file note all matter more than Rahim\'s preferred outcome.',
      alert: 'A senior secretary is slowing your ministry down on purpose.',
      unlock: { ministryHeld: true },
      options: [
        { label: 'Transfer the secretary', cost: { cash: 78000000, connections: 22 }, effects: { bureaucraticControlDelta: 12, institutionalPressureDelta: 6, coalitionStabilityDelta: 4 }, result: 'By evening the secretary is reassigned, the file is moving, and the building has remembered its posture again.' },
        { label: 'Back down publicly', effects: { bureaucraticControlDelta: -14, supportDelta: 4, institutionalPressureDelta: -6 }, result: 'The press praises restraint and every bureaucrat in the building immediately becomes much bolder.' }
      ]
    },
    {
      id: 'donor_freeze_warning', tiers: [11], chancePerSecond: 0.0016, cooldownMs: 120000, minInstitutionalPressure: 58, minMediaPressure: 34,
      title: 'Donor freeze warning lands at the ministry', body: 'A donor note now questions procurement discipline, reform sincerity, and whether your ministry should still be trusted with large development commitments.',
      alert: 'A donor freeze warning is circling Rahim\'s ministry.',
      unlock: { ministryHeld: true },
      options: [
        { label: 'Stage a reform showcase', cost: { cash: 135000000, connections: 30 }, effects: { institutionalPressureDelta: -14, mediaPressureDelta: -8, supportDelta: 5, bureaucraticControlDelta: -4 }, result: 'The showcase works just enough to calm the memo writers, even if your own officials now think you\'ve gone soft.' },
        { label: 'Raid the allocation pool', effects: { cashDelta: 55000000, blackMoneyDelta: 22000000, institutionalPressureDelta: 12, coalitionStabilityDelta: -10, bureaucraticControlDelta: 6 }, result: 'You buy time, feed allies, and teach the system that even donor panic can still be monetized.' }
      ]
    },
    {
      id: 'student_march_to_capital', tiers: [12], chancePerSecond: 0.0017, cooldownMs: 128000, minMediaPressure: 46, minInstitutionalPressure: 36,
      title: 'Student march reaches the capital', body: 'The students have found buses, slogans, drone operators, and just enough moral clarity to make the capital look nervous on live television.',
      alert: 'A student march is turning the capital into a referendum on Rahim\'s rule.',
      unlock: { electionWins: 3 },
      options: [
        { label: 'Announce reform dialogue', cost: { cash: 180000000, connections: 34 }, effects: { supportDelta: 8, mediaPressureDelta: -10, institutionalPressureDelta: -12, coalitionStabilityDelta: -4, legacyScoreDelta: 10 }, result: 'The cameras capture a softer Rahim, and the slogans briefly lose their sharpest edge.' },
        { label: 'Clear the avenue', effects: { fearDelta: 10, supportDelta: -22, mediaPressureDelta: 12, institutionalPressureDelta: 10, legacyScoreDelta: -12, bureaucraticControlDelta: 6 }, result: 'The road clears fast. The footage does not.' }
      ]
    },
    {
      id: 'cabinet_rebellion_whisper', tiers: [12], chancePerSecond: 0.0018, cooldownMs: 122000, maxCoalitionStability: 58,
      title: 'Cabinet rebellion starts in whispers', body: 'Three ministers, one donor envoy, and several deeply wounded egos have discovered that loyalty to Rahim might be negotiable again.',
      alert: 'Cabinet whispers are turning into arithmetic.',
      unlock: { electionWins: 3 },
      options: [
        { label: 'Reshuffle the cabinet', cost: { cash: 150000000, blackMoney: 34000000 }, effects: { coalitionStabilityDelta: 16, bureaucraticControlDelta: 8, legacyScoreDelta: -4 }, result: 'The rebellion dies in the same instant that several ministerial careers do.' },
        { label: 'Promise succession later', effects: { coalitionStabilityDelta: 8, supportDelta: -6, legacyScoreDelta: 4, bureaucraticControlDelta: -10 }, result: 'The room calms down, but the building smells weakness now.' }
      ]
    },
    {
      id: 'international_sanctions_talk', tiers: [12], chancePerSecond: 0.0015, cooldownMs: 134000, minInstitutionalPressure: 64, minMediaPressure: 40,
      title: 'International sanctions talk gets serious', body: 'The diplomatic chatter has moved from concern to mechanism, and several people with flags are suddenly asking detailed questions about Rahim\'s accounts and friends.',
      alert: 'Sanctions talk is no longer just gossip over lunch.',
      unlock: { electionWins: 3 },
      options: [
        { label: 'Launch reform roadshow', cost: { cash: 220000000, connections: 42 }, effects: { institutionalPressureDelta: -16, mediaPressureDelta: -10, supportDelta: 6, legacyScoreDelta: 12, bureaucraticControlDelta: -6 }, result: 'The world sees committee meetings, stern language, and just enough performative reform to postpone the uglier options.' },
        { label: 'Reroute the money and deny', effects: { cashDelta: 90000000, blackMoneyDelta: 45000000, mediaPressureDelta: 8, institutionalPressureDelta: 14, legacyScoreDelta: -14 }, result: 'The money survives. So does the file.' }
      ]
    },
    {
      id: 'history_judgment_documentary', tiers: [12], chancePerSecond: 0.0016, cooldownMs: 126000, minMediaPressure: 52,
      title: 'A documentary starts writing your judgment early', body: 'A glossy documentary now stitches together your rise, your bodies, your bridges, and your speeches into a narrative you did not commission.',
      alert: 'A documentary is turning Rahim\'s whole career into a public verdict.',
      unlock: { electionWins: 3 },
      options: [
        { label: 'Commission your own epic', cost: { cash: 160000000, connections: 28 }, effects: { mediaPressureDelta: -8, supportDelta: 5, legacyScoreDelta: 8 }, result: 'Your version of history premieres first, with swelling music and very selective memory.' },
        { label: 'Pull it off air', effects: { mediaPressureDelta: 10, institutionalPressureDelta: 8, bureaucraticControlDelta: 4, legacyScoreDelta: -16 }, result: 'The screening disappears and instantly becomes much more important than before.' }
      ]
    }

  ];

  const elections = {
    upazila_chairman: {
      id: 'upazila_chairman',
      tier: 7,
      name: 'Upazila Chairman Election',
      officeName: 'Upazila Chairman',
      officeRank: 1,
      rivalName: 'Chairman Kalam',
      summary: 'Rahim\'s first real office race. Money, turnout, and local fixers all matter now.',
      description: 'Win the chair before the campaign clock expires. Spend cash and connections to swing the race, and use quick canvassing clicks to grind out the final margin.',
      durationSeconds: 95,
      targetSupport: 58,
      startSupport: 34,
      startRivalSupport: 47,
      rivalDriftPerSecond: 0.28,
      passiveSupportPerSecond: 0.12,
      restartCooldownMs: 30000,
      unlockText: 'The chairman race is live. Files, forms, and fixers are officially part of the hustle.',
      rewards: { cashDelta: 2500000, influenceDelta: 240, supportDelta: 22, connectionsDelta: 18, blackMoneyDelta: 800000 },
      lossEffects: { supportDelta: -20, heatDelta: 8, connectionsDelta: -6 },
      actions: [
        {
          id: 'tea_stall_rally',
          label: 'Tea-Stall Rally',
          description: 'Chairs, tea, loudspeakers, and one microphone that keeps feeding back like ideology.',
          cost: { cash: 1800000 },
          effects: { campaignSupportDelta: 8, campaignMomentumDelta: 5, supportDelta: 2 }
        },
        {
          id: 'union_endorsement',
          label: 'Buy Union Endorsement',
          description: 'A respectable endorsement package involving speeches, transport, and discreet gratitude.',
          cost: { cash: 1300000, connections: 6 },
          effects: { campaignSupportDelta: 11, rivalSupportDelta: -2, influenceDelta: 6, campaignMomentumDelta: 6 }
        },
        {
          id: 'night_distribution',
          label: 'Night-Before Distribution',
          description: 'The neighborhood sleeps. Envelopes do not.',
          cost: { blackMoney: 2400000 },
          effects: { campaignSupportDelta: 15, heatDelta: 5, fearDelta: 2, campaignMomentumDelta: 4 }
        },
        {
          id: 'polling_day_agents',
          label: 'Deploy Polling Agents',
          description: 'Every booth gets transport money, lunch packets, and one person who definitely counts carefully.',
          cost: { cash: 2800000, connections: 10 },
          effects: { campaignSupportDelta: 9, rivalSupportDelta: -5, campaignMomentumDelta: 8 }
        }
      ]
    },
    member_of_parliament: {
      id: 'member_of_parliament',
      tier: 10,
      name: 'Member of Parliament Election',
      officeName: 'Member of Parliament',
      officeRank: 2,
      rivalName: 'Barrister Nadim',
      summary: 'Rahim now contests a national seat where local muscle, television narratives, and elite blessings all collide in public.',
      description: 'Win the parliamentary seat before the campaign clock expires. The race is pricier, the rival is polished, and every move echoes across the national chatter machine.',
      durationSeconds: 110,
      targetSupport: 61,
      startSupport: 33,
      startRivalSupport: 52,
      rivalDriftPerSecond: 0.34,
      passiveSupportPerSecond: 0.15,
      restartCooldownMs: 42000,
      unlockText: 'The parliamentary race is live. Rahim now needs floor math, embassy smiles, and enough buses to terrify traffic reports.',
      rewards: { cashDelta: 12000000, influenceDelta: 650, supportDelta: 26, connectionsDelta: 28, blackMoneyDelta: 3200000, coalitionStabilitySet: 64 },
      lossEffects: { supportDelta: -28, heatDelta: 12, connectionsDelta: -8, mediaPressureDelta: 6, institutionalPressureDelta: 6 },
      actions: [
        {
          id: 'alliance_broker_dinner',
          label: 'Alliance Broker Dinner',
          description: 'A quiet dinner with local brokers, district patrons, and one man who only counts chairs and resentment.',
          cost: { cash: 4800000, connections: 12 },
          effects: { campaignSupportDelta: 10, campaignMomentumDelta: 6, coalitionStabilityDelta: 4 }
        },
        {
          id: 'development_pledge_flood',
          label: 'Development Pledge Flood',
          description: 'Promise roads, schools, and clinics to several different groups with enough confidence that nobody notices the overlap until later.',
          cost: { cash: 6200000, blackMoney: 1400000 },
          effects: { campaignSupportDelta: 13, supportDelta: 4, heatDelta: 4, campaignMomentumDelta: 6 }
        },
        {
          id: 'diaspora_fundraiser',
          label: 'Diaspora Fundraiser',
          description: 'One tasteful hotel ballroom can turn nostalgia, concern, and ambition into serious campaign fuel.',
          cost: { cash: 3500000, connections: 16 },
          effects: { campaignSupportDelta: 8, rivalSupportDelta: -4, influenceDelta: 12, campaignMomentumDelta: 8 }
        },
        {
          id: 'floor_broker_sweep',
          label: 'Floor Broker Sweep',
          description: 'Every local broker gets travel money, reassurance, and one final reminder that Rahim rewards loyalty best after midnight.',
          cost: { blackMoney: 5200000, connections: 18 },
          effects: { campaignSupportDelta: 17, rivalSupportDelta: -6, mediaPressureDelta: 4, campaignMomentumDelta: 5 }
        }
      ]
    },
    prime_minister: {
      id: 'prime_minister',
      tier: 12,
      name: 'Prime Minister Power Struggle',
      officeName: 'Prime Minister',
      officeRank: 3,
      rivalName: 'Speaker Rahman',
      summary: 'Rahim now fights for the top job itself, where cabinet loyalty, foreign nerves, and coalition arithmetic all become one final public knife fight.',
      description: 'Win the top office before the campaign clock expires. This is the most expensive and visible race in the game, and the result defines whether Rahim is merely powerful or officially untouchable.',
      durationSeconds: 125,
      targetSupport: 64,
      startSupport: 38,
      startRivalSupport: 55,
      rivalDriftPerSecond: 0.38,
      passiveSupportPerSecond: 0.18,
      restartCooldownMs: 48000,
      unlockText: 'The top-office fight is live. Cabinet rooms, floor brokers, donor smiles, and convoy routes all now point toward one final chair.',
      rewards: { cashDelta: 25000000, influenceDelta: 900, supportDelta: 32, connectionsDelta: 36, blackMoneyDelta: 6000000, coalitionStabilitySet: 68, bureaucraticControlSet: 66, legacyScoreSet: 42 },
      lossEffects: { supportDelta: -36, heatDelta: 14, connectionsDelta: -10, mediaPressureDelta: 8, institutionalPressureDelta: 10, coalitionStabilityDelta: -12 },
      actions: [
        {
          id: 'coalition_courtship_summit',
          label: 'Coalition Courtship Summit',
          description: 'Gather the district bosses, ministerial hopefuls, and committee fixers in one impossible room until everyone remembers what they stand to lose without Rahim.',
          cost: { cash: 9500000, connections: 18 },
          effects: { campaignSupportDelta: 10, campaignMomentumDelta: 7, coalitionStabilityDelta: 4, legacyScoreDelta: 2 }
        },
        {
          id: 'district_chairman_airlift',
          label: 'District Chairman Airlift',
          description: 'Fly in the district chairmen, fix their hotel bills, and remind them that history rewards punctual loyalty.',
          cost: { cash: 12000000, blackMoney: 2600000 },
          effects: { campaignSupportDelta: 14, campaignMomentumDelta: 6, coalitionStabilityDelta: 6, mediaPressureDelta: 4 }
        },
        {
          id: 'donor_reassurance_photo_op',
          label: 'Donor Reassurance Photo Op',
          description: 'One tasteful handshake lineup can calm nervous foreigners and make the rival look prematurely provincial.',
          cost: { cash: 8800000, connections: 24 },
          effects: { campaignSupportDelta: 9, rivalSupportDelta: -4, institutionalPressureDelta: -6, campaignMomentumDelta: 6, legacyScoreDelta: 4 }
        },
        {
          id: 'night_of_long_calls',
          label: 'Night of Long Calls',
          description: 'Spend the night working the phones until loyalty, ambition, and mild panic all start speaking the same language.',
          cost: { blackMoney: 7800000, connections: 26 },
          effects: { campaignSupportDelta: 18, rivalSupportDelta: -6, bureaucraticControlDelta: 4, campaignMomentumDelta: 5, legacyScoreDelta: -4 }
        }
      ]
    }

  };

  const mediaActions = {
    buy_front_page_silence: {
      id: 'buy_front_page_silence', tier: 8, name: 'Buy Front-Page Silence',
      description: 'A publisher with bills, nephews, and ambition can rediscover the beauty of restraint.',
      baseCost: { cash: 6500000, connections: 12 }, costScale: 1.18,
      effectSummary: 'Big media-pressure drop, slight support hit.',
      effects: { mediaPressureDelta: -18, supportDelta: -3 }
    },
    flood_timeline_relief: {
      id: 'flood_timeline_relief', tier: 8, name: 'Flood Timeline With Relief Photos',
      description: 'Truck visits, handshakes, and carefully framed charity shots can smother an ugly story for a while.',
      baseCost: { cash: 4300000 }, costScale: 1.16,
      effectSummary: 'Medium pressure drop, support boost.',
      effects: { mediaPressureDelta: -10, supportDelta: 5 }
    },
    district_cable_spin: {
      id: 'district_cable_spin', tier: 8, name: 'District Cable Spin',
      description: 'A cooperative host and one very loud panel can redirect attention toward patriotism, weather, or youth values.',
      baseCost: { cash: 5200000, connections: 8 }, costScale: 1.17,
      effectSummary: 'Pressure drop and a little extra influence.',
      effects: { mediaPressureDelta: -13, influenceDelta: 22 }
    },
    bury_story_with_scandal: {
      id: 'bury_story_with_scandal', tier: 8, name: 'Bury Story With Fresh Scandal',
      description: 'If one headline is bad, the solution may be a noisier headline involving somebody else.',
      baseCost: { blackMoney: 4200000, connections: 10 }, costScale: 1.2,
      effectSummary: 'Big pressure drop, but heat rises.',
      effects: { mediaPressureDelta: -16, heatDelta: 6, fearDelta: 2 }
    }
  };

  const immunityActions = {
    retired_general_dinner: {
      id: 'retired_general_dinner', tier: 9, name: 'Retired General Dinner',
      description: 'A careful dinner with decorated men can lower the temperature in rooms Rahim is not supposed to enter directly.',
      baseCost: { cash: 18000000, connections: 20 }, costScale: 1.18,
      effectSummary: 'Large institutional-pressure drop, slight support hit.',
      effects: { institutionalPressureDelta: -14, supportDelta: -3 }
    },
    bench_transfer_request: {
      id: 'bench_transfer_request', tier: 9, name: 'Bench Transfer Request',
      description: 'An urgent procedural shuffle can turn a terrifying hearing into a manageable delay if enough people get called.',
      baseCost: { cash: 24000000, connections: 26 }, costScale: 1.19,
      effectSummary: 'Institutional pressure drops and ACC cools slightly.',
      effects: { institutionalPressureDelta: -12, accPressureDelta: -4 }
    },
    emergency_relief_spectacle: {
      id: 'emergency_relief_spectacle', tier: 9, name: 'Emergency Relief Spectacle',
      description: 'When the streets get angry, branded aid trucks and cameras can buy time faster than speeches can.',
      baseCost: { cash: 15000000, blackMoney: 6000000 }, costScale: 1.17,
      effectSummary: 'Pressure drops, media cools, and support recovers.',
      effects: { institutionalPressureDelta: -9, mediaPressureDelta: -8, supportDelta: 7 }
    },
    intelligence_file_burial: {
      id: 'intelligence_file_burial', tier: 9, name: 'Intelligence File Burial',
      description: 'A vanished folder, a transferred officer, and one very expensive misunderstanding can keep a regional scare from becoming doctrine.',
      baseCost: { blackMoney: 11000000, connections: 30 }, costScale: 1.21,
      effectSummary: 'Big pressure drop, but heat rises.',
      effects: { institutionalPressureDelta: -18, heatDelta: 4, fearDelta: 2 }
    }
  };

  const committeeChoices = {
    budget_oversight_committee: {
      id: 'budget_oversight_committee', tier: 10, name: 'Budget Oversight Committee',
      description: 'Control the committee that blesses, delays, and quietly fattens the national money hose.',
      cost: { cash: 55000000, connections: 18 },
      effectSummary: 'Best clean-cash scaling, but allies get greedier.',
      effects: [{ type: 'globalCashMultiplier', value: 1.16 }, { type: 'businessMultiplier', target: 'committee_amendment_desk', value: 1.22 }, { type: 'coalitionStabilityFlatPerSecond', value: -0.08 }],
      unlock: { electionWins: 2 }
    },
    foreign_affairs_committee: {
      id: 'foreign_affairs_committee', tier: 10, name: 'Foreign Affairs Committee',
      description: 'Choose donor briefings, embassy dinners, and the soft-power smiles that keep pressure from turning official.',
      cost: { cash: 58000000, connections: 20 },
      effectSummary: 'Best diplomatic cover and connection growth.',
      effects: [{ type: 'connectionsMultiplier', value: 1.12 }, { type: 'mediaPressureMultiplier', value: 0.92 }, { type: 'institutionalPressureMultiplier', value: 0.9 }],
      unlock: { electionWins: 2 }
    },
    energy_and_infrastructure_committee: {
      id: 'energy_and_infrastructure_committee', tier: 10, name: 'Energy and Infrastructure Committee',
      description: 'Own the committee where power plants, highways, and emergency imports turn into giant national invoices.',
      cost: { cash: 62000000, connections: 22 },
      effectSummary: 'Best dirty-money scaling and project upside.',
      effects: [{ type: 'businessMultiplier', target: 'energy_import_clearance_ring', value: 1.28 }, { type: 'businessMultiplier', target: 'development_block_grant_exchange', value: 1.24 }, { type: 'blackMoneyMultiplier', value: 1.1 }, { type: 'coalitionStabilityFlatPerSecond', value: -0.05 }],
      unlock: { electionWins: 2 }
    }
  };

  const coalitionActions = {
    district_patronage_distribution: {
      id: 'district_patronage_distribution', tier: 10, name: 'District Patronage Distribution',
      description: 'Send development favors, cash bundles, and tender whispers back down the chain until every restless ally remembers why they joined your side.',
      baseCost: { cash: 38000000, blackMoney: 9000000 }, costScale: 1.17,
      effectSummary: 'Strong coalition gain, slight public-cost smell.',
      effects: { coalitionStabilityDelta: 12, supportDelta: -2 }
    },
    whip_vote_discipline: {
      id: 'whip_vote_discipline', tier: 10, name: 'Whip Vote Discipline',
      description: 'A hard count, a few warnings, and one very educational evening can keep the floor obedient for another session.',
      baseCost: { cash: 46000000, connections: 20 }, costScale: 1.18,
      effectSummary: 'Big coalition gain, but the chamber feels rougher afterward.',
      effects: { coalitionStabilityDelta: 16, fearDelta: 3, mediaPressureDelta: 4 }
    },
    embassy_reassurance_circuit: {
      id: 'embassy_reassurance_circuit', tier: 10, name: 'Embassy Reassurance Circuit',
      description: 'A week of polite breakfasts, donor calls, and careful briefings can calm both allies and foreign observers at the same time.',
      baseCost: { cash: 52000000, connections: 24 }, costScale: 1.19,
      effectSummary: 'Coalition improves while institutional and media pressure cool down.',
      effects: { coalitionStabilityDelta: 10, institutionalPressureDelta: -8, mediaPressureDelta: -4 }
    },
    committee_favor_swap: {
      id: 'committee_favor_swap', tier: 10, name: 'Committee Favor Swap',
      description: 'Trade one future amendment, two chairmanship promises, and a carefully timed silence to keep today\'s numbers alive.',
      baseCost: { blackMoney: 15000000, connections: 26 }, costScale: 1.2,
      effectSummary: 'Strong coalition gain, but the building gets dirtier.',
      effects: { coalitionStabilityDelta: 14, heatDelta: 4, accPressureDelta: -2 }
    }
  };

  const ministryChoices = {
    power_and_energy_ministry: {
      id: 'power_and_energy_ministry', tier: 11, name: 'Power and Energy Ministry',
      description: 'Control imports, shortages, emergency notes, and all the patriotic urgency required to turn a power crisis into a fortune.',
      cost: { cash: 160000000, connections: 42 },
      effectSummary: 'Best dirty-money upside and stronger administrative grip.',
      effects: [{ type: 'businessMultiplier', target: 'national_grid_dispatch_cell', value: 1.18 }, { type: 'businessMultiplier', target: 'strategic_import_waiver_bureau', value: 1.18 }, { type: 'blackMoneyMultiplier', value: 1.08 }, { type: 'bureaucraticControlFlatPerSecond', value: 0.18 }],
      unlock: { electionWins: 2 }
    },
    local_government_ministry: {
      id: 'local_government_ministry', tier: 11, name: 'Local Government Ministry',
      description: 'Own the district allocation chain, chairmen, project lists, and the public language of development itself.',
      cost: { cash: 150000000, connections: 40 },
      effectSummary: 'Best coalition maintenance and broad allocation money.',
      effects: [{ type: 'globalCashMultiplier', value: 1.08 }, { type: 'coalitionStabilityFlatPerSecond', value: 0.12 }, { type: 'businessMultiplier', target: 'allocation_release_bureau', value: 1.18 }],
      unlock: { electionWins: 2 }
    },
    relief_and_disaster_ministry: {
      id: 'relief_and_disaster_ministry', tier: 11, name: 'Relief and Disaster Ministry',
      description: 'Relief stock, emergency committees, and televised compassion all become tools once the ministry answers to Rahim.',
      cost: { cash: 142000000, connections: 38 },
      effectSummary: 'Safest pressure management and steady public-cover gains.',
      effects: [{ type: 'supportMultiplier', value: 1.08 }, { type: 'mediaPressureMultiplier', value: 0.9 }, { type: 'institutionalPressureMultiplier', value: 0.92 }, { type: 'bureaucraticControlFlatPerSecond', value: 0.12 }],
      unlock: { electionWins: 2 }
    },
    telecom_and_ict_ministry: {
      id: 'telecom_and_ict_ministry', tier: 11, name: 'Telecom and ICT Ministry',
      description: 'Data pipes, official messaging, and digital cover stories now route through Rahim before they become policy or propaganda.',
      cost: { cash: 170000000, connections: 46 },
      effectSummary: 'Best action-cost efficiency and narrative control.',
      effects: [{ type: 'connectionsMultiplier', value: 1.1 }, { type: 'mediaActionMultiplier', value: 0.9 }, { type: 'ministryActionMultiplier', value: 0.88 }, { type: 'businessMultiplier', target: 'state_media_ad_exchange', value: 1.18 }],
      unlock: { electionWins: 2 }
    }
  };

  const ministryActions = {
    transfer_hostile_secretary: {
      id: 'transfer_hostile_secretary', tier: 11, name: 'Transfer Hostile Secretary',
      description: 'A hostile secretary can be moved to a harmless desk somewhere far from tenders, relevance, and your patience.',
      baseCost: { cash: 85000000, connections: 24 }, costScale: 1.18,
      effectSummary: 'Big bureaucratic-control gain, slight institutional backlash.',
      effects: { bureaucraticControlDelta: 12, institutionalPressureDelta: 4, coalitionStabilityDelta: 3 }
    },
    release_targeted_allocation: {
      id: 'release_targeted_allocation', tier: 11, name: 'Release Targeted Allocation',
      description: 'Push money toward restive allies, friendly districts, and chairs that keep making arithmetic problems in cabinet season.',
      baseCost: { cash: 110000000, blackMoney: 18000000 }, costScale: 1.17,
      effectSummary: 'Coalition and support rise, but pressure on the books worsens.',
      effects: { bureaucraticControlDelta: 8, coalitionStabilityDelta: 10, supportDelta: 6, accPressureDelta: 4 }
    },
    weaponize_state_media: {
      id: 'weaponize_state_media', tier: 11, name: 'Weaponize State Media',
      description: 'A coordinated burst of patriotic messaging can cool headlines, flatter loyalists, and confuse casual viewers for another news cycle.',
      baseCost: { cash: 94000000, connections: 22 }, costScale: 1.18,
      effectSummary: 'Media pressure drops and bureaucratic control firms up.',
      effects: { mediaPressureDelta: -14, supportDelta: 4, bureaucraticControlDelta: 5 }
    },
    freeze_procurement_probe: {
      id: 'freeze_procurement_probe', tier: 11, name: 'Freeze Procurement Probe',
      description: 'A well-placed pause, a redirected committee note, and one missing annexure can buy the ministry another quarter of silence.',
      baseCost: { blackMoney: 26000000, connections: 30 }, costScale: 1.2,
      effectSummary: 'Institutional pressure drops hard, but the story gets dirtier.',
      effects: { institutionalPressureDelta: -16, bureaucraticControlDelta: 9, mediaPressureDelta: 4 }
    }
  };

  const legacyActions = {
    national_reconciliation_speech: {
      id: 'national_reconciliation_speech', tier: 12, name: 'National Reconciliation Speech',
      description: 'A carefully staged speech about healing, unity, and sacrifice can buy Rahim a little grace, at least until the contracts resume tomorrow morning.',
      baseCost: { cash: 150000000, connections: 30 }, costScale: 1.16,
      effectSummary: 'Legacy rises, support improves, but fear drops and allies grumble.',
      effects: { legacyScoreDelta: 10, supportDelta: 8, fearDelta: -4, coalitionStabilityDelta: -3 }
    },
    commission_of_inquiry_theater: {
      id: 'commission_of_inquiry_theater', tier: 12, name: 'Commission of Inquiry Theater',
      description: 'Name a commission, appoint men with slow pens, and discover that justice can be highly compatible with the calendar.',
      baseCost: { cash: 175000000, connections: 34 }, costScale: 1.18,
      effectSummary: 'Legacy rises and pressure cools, but control slips slightly.',
      effects: { legacyScoreDelta: 12, institutionalPressureDelta: -12, mediaPressureDelta: -6, bureaucraticControlDelta: -4 }
    },
    dynasty_entrenchment_drive: {
      id: 'dynasty_entrenchment_drive', tier: 12, name: 'Dynasty Entrenchment Drive',
      description: 'Flood the state with loyal appointments, family branding, and whispered succession plans until tomorrow feels privately owned.',
      baseCost: { blackMoney: 42000000, connections: 28 }, costScale: 1.19,
      effectSummary: 'Power hardens fast, but history starts sharpening knives.',
      effects: { legacyScoreDelta: -14, influenceDelta: 120, coalitionStabilityDelta: 10, bureaucraticControlDelta: 8, supportDelta: -6 }
    },
    monument_and_memoir_push: {
      id: 'monument_and_memoir_push', tier: 12, name: 'Monument and Memoir Push',
      description: 'Build the statue, fund the memoir, polish the archive, and pray the editors remain just vain enough to cooperate.',
      baseCost: { cash: 240000000 }, costScale: 1.17,
      effectSummary: 'Strong legacy gain, slight media relief, and a softer public image.',
      effects: { legacyScoreDelta: 16, supportDelta: 6, mediaPressureDelta: -4 }
    }
  };

  const endingDefinitions = {
    state_builder: {
      id: 'state_builder',
      name: 'State Builder',
      summary: 'Rahim leaves office remembered as a ruthless operator who still managed to build enough roads, systems, and public rituals to complicate the verdict.',
      description: 'The country remembers him with clenched teeth, improved infrastructure, and arguments that last for generations.',
      conditions: { minLegacyScore: 72, maxInstitutionalPressure: 48, maxMediaPressure: 52, minPublicSupport: 900, minCoalitionStability: 60, minBureaucraticControl: 60 }
    },
    velvet_autocrat: {
      id: 'velvet_autocrat',
      name: 'Velvet Autocrat',
      summary: 'Rahim stabilizes the machine, dominates the bureaucracy, and leaves behind a quiet fear mistaken by many for order.',
      description: 'The state survives, dissent whispers, and history debates whether the calm was competence or intimidation with nicer curtains.',
      conditions: { minLegacyScore: 38, minBureaucraticControl: 72, minFear: 90, minCoalitionStability: 58 }
    },
    dynasty_machine: {
      id: 'dynasty_machine',
      name: 'Dynasty Machine',
      summary: 'Rahim turns the republic into a family enterprise with flags, foundations, and a fiscal appetite that never once learned shame.',
      description: 'The money survives, the relatives thrive, and the history books spend decades arguing whether the country ever truly belonged to itself again.',
      conditions: { maxLegacyScore: 37, minBlackMoney: 250000000, minConnections: 850, minBureaucraticControl: 64 }
    },
    collapse_and_exile: {
      id: 'collapse_and_exile',
      name: 'Collapse and Exile',
      summary: 'The machine finally tears loose from Rahim\'s hands, and the end comes in leaks, betrayals, airport rumors, and unfinished speeches.',
      description: 'Whatever he built outlives him only as evidence, cautionary tale, and a set of half-erased names in old offices.',
      fallback: true
    }
  };

  const tickerTemplates = [
    { tiers: [1], text: 'Local youth Rahim Mia described as entrepreneurial by auntie who keeps feeding him.' },
    { tiers: [1, 2], text: 'Experts say small business optimism is rising. Experts later identified as Rahim\'s friends.' },
    { tiers: [2], text: 'Imported goods flood local market. Nobody can identify the port.' },
    { tiers: [2, 3], text: 'Traffic police praise order in area after several discreet conversations.' },
    { tiers: [3], text: 'Rahim Enterprise opens second revenue stream and first serious notebook.' },
    { tiers: [3], text: 'Residents report Rahim now speaks in contracts, receipts, and implied threats.' },
    { tiers: [4], text: 'Market association denies extortion rumor and asks who told you that.' },
    { tiers: [4], text: 'Shopkeepers praise improved security while staring carefully at the ground.' },
    { tiers: [5], text: 'Ward office denies that attendance sheets and payment sheets are the same document.' },
    { tiers: [5], text: 'Rally turnout breaks records after a mysterious spike in transport spending.' },
    { tiers: [5], text: 'Party insiders praise Rahim\'s discipline and refuse to explain the envelopes.' },
    { tiers: [6], text: 'Union leaders praise stability after meeting businessmen carrying very thick files.' },
    { tiers: [6], text: 'Audit rumor denied by committee that definitely exists and definitely met today.' },
    { tiers: [6], text: 'Charity school opens with excellent cameras and deeply average attendance.' },
    { tiers: [7], text: 'Upazila campaign promises roads, jobs, and absolutely normal expenditure patterns.' },
    { tiers: [7], text: 'Returning officer says polling will be peaceful. Local tea stalls immediately disagree.' },
    { tiers: [7], text: 'Chairman\'s office announces relief list. Eligibility criteria remain spiritually flexible.' },
    { tiers: [8], text: 'District reporters praise transparency while repeatedly asking for the missing annexure.' },
    { tiers: [8], text: 'Bridge approach package hailed as visionary, over budget, and somehow ahead of payment schedule.' },
    { tiers: [8], text: 'Press-club dinner described as cordial, patriotic, and unusually well catered.' },
    { tiers: [9], text: 'Divisional officers deny unusual pressure while quietly canceling tomorrow\'s lunch plans.' },
    { tiers: [9], text: 'Customs assessment review described as routine by men who suddenly stopped answering their second phones.' },
    { tiers: [9], text: 'Regional crisis meeting ends with tea, denials, and one procurement file nobody can now locate.' },
    { tiers: [10], text: 'Parliamentary floor numbers described as stable by sources currently carrying three phones and no conscience.' },
    { tiers: [10], text: 'Committee chair denies favoritism while several billion taka quietly changes posture in the hallway.' },
    { tiers: [10], text: 'Diplomatic luncheon hailed as constructive, discreet, and mysteriously excellent for Rahim\'s coalition math.' },
    { tiers: [11], text: 'Cabinet sources praise administrative discipline as several secretaries suddenly discover new postings in unpleasant districts.' },
    { tiers: [11], text: 'Watchdog report delayed after a remarkable outbreak of missing annexures and patriotic scheduling conflicts.' },
    { tiers: [11], text: 'Ministry insiders call Rahim efficient, by which they appear to mean that the same four contractors now win everything.' },
    { tiers: [12], text: 'Prime ministerial aides deny dynasty talk while an alarming number of cousins suddenly become policy experts.' },
    { tiers: [12], text: 'Capital insiders praise Rahim\'s stability and quietly update their exit plans in the same afternoon.' },
    { tiers: [12], text: 'New monument unveiled to celebrate national achievement and one man\'s suspiciously familiar face.' },
    { tiers: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], text: 'Sources confirm progress is being made. Source remains Rahim Mia.' }
  ];

  const roadmap = [
    { id: 1, name: 'The Footpath Philosopher', phase: 'Survival hustle' },
    { id: 2, name: 'The Street Entrepreneur', phase: 'Street economy' },
    { id: 3, name: 'The Micro-Businessman', phase: 'First storefront' },
    { id: 4, name: 'The Mastaan', phase: 'Fear economy' },
    { id: 5, name: 'The Party Cadre', phase: 'Political entry' },
    { id: 6, name: 'The Union Boss', phase: 'Laundering unlocked' },
    { id: 7, name: 'The Upazila Chairman', phase: 'Election power' },
    { id: 8, name: 'The District Heavy', phase: 'Mega-project money' },
    { id: 9, name: 'The Divisional Godfather', phase: 'Regional capture' },
    { id: 10, name: 'The Member of Parliament', phase: 'National leverage' },
    { id: 11, name: 'The Minister', phase: 'State capture' },
    { id: 12, name: 'Prime Minister', phase: 'Endgame and legacy' }
  ];

  window.CorruptClickerData = {
    meta: { title: 'Bhai Saheb Prototype', version: '0.11.0' },
    tiers: tiers,
    businesses: businesses,
    laundry: laundry,
    people: people,
    upgrades: upgrades,
    events: events,
    elections: elections,
    mediaActions: mediaActions,
    immunityActions: immunityActions,
    committeeChoices: committeeChoices,
    coalitionActions: coalitionActions,
    ministryChoices: ministryChoices,
    ministryActions: ministryActions,
    legacyActions: legacyActions,
    endings: endingDefinitions,
    tickerTemplates: tickerTemplates,
    roadmap: roadmap
  };
})();
















