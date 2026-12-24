/* Shared, editable profile content for the Scholar portfolio. */
window.PROFILE = {
  name: "Sazzad Hossain",
  location: "Buffalo, New York",
  emails: ["sh278@buffalo.edu", "sazzad.raju94@gmail.com"],
  profileImage: "public/assets/profile/profilpic.jpeg",
  affiliation: "Graduate Student in Geographical Information Science · University at Buffalo, SUNY",
  bio: "My research interests include urban and economic geography, immigrant settlement and neighborhood change, racial and socioeconomic inequality, community development, housing markets, and GIS and spatial analysis. I am interested in combining computational social science with geographic approaches to understand social and economic processes.",
  interests: [
    "Urban and economic geography",
    "Immigrant settlement and neighborhood change",
    "Racial and socioeconomic inequality",
    "Community development",
    "Housing markets",
    "GIS and spatial analysis",
    "Computational social science"
  ],
  education: [
    { school: "University at Buffalo, SUNY", degree: "Master’s, Geographical Information Science", date: "Expected May 2027" },
    { school: "Shahjalal University of Science and Technology, Bangladesh", degree: "Master’s, Geography and Environment", date: "January 2021" },
    { school: "Shahjalal University of Science and Technology, Bangladesh", degree: "BSc, Geography and Environment", date: "January 2019" }
  ],
  projects: [
    {
      slug: "buffalo-gentrification",
      title: "Identifying Spatial and Socioeconomic Drivers of Gentrification in Buffalo (2016–2024)",
      category: "Urban & Social Geography",
      preview: {
        src: "public/assets/research/buffalo-gentrification/gentrification-intensity.jpg",
        alt: "Original research map showing gentrification intensity across eligible Buffalo census tracts, 2016–2024."
      },
      details: {
        showcase: true,
        overview: "This project examines the spatial patterns and intensity of gentrification-related socioeconomic change across Buffalo census tracts between 2016 and 2024. Using GIS, a composite intensity index, and OLS regression, the study identifies economically eligible neighborhoods and explores the factors associated with neighborhood change.",
        academicContext: "GEO 479–559 · University at Buffalo",
        methods: [
          "GIS analysis: Spatial distribution of neighborhood change.",
          "Intensity index: Classification into low, medium, and high intensity.",
          "OLS regression: Associations between gentrification intensity and eight socioeconomic and spatial predictors."
        ],
        findings: [
          { value: "28", text: "Census tracts met the economic eligibility criteria." },
          { value: "Median household income", text: "Was the strongest statistically significant predictor in the model, with lower initial income associated with higher intensity." },
          { value: "257.5%", text: "Home-value increase in high-intensity tracts, compared with 133.0% in low-intensity tracts." },
          { value: "R² = 0.564", text: "Explaining approximately 56% of the variation in the intensity index within the analyzed tracts." }
        ],
        maps: [
          { src: "public/assets/research/buffalo-gentrification/eligible-tracts.jpg", title: "Economically Eligible Census Tracts", alt: "Map of Buffalo census tracts meeting the study’s economic eligibility criteria." },
          { src: "public/assets/research/buffalo-gentrification/gentrification-intensity.jpg", title: "Gentrification Intensity", alt: "Map of low, medium, and high gentrification intensity across eligible Buffalo census tracts." },
          { src: "public/assets/research/buffalo-gentrification/home-value-change.jpg", title: "Home-Value Change", alt: "Map of home-value change across Buffalo census tracts." },
          { src: "public/assets/research/buffalo-gentrification/population-density-change.jpg", title: "Population-Density Change", alt: "Map of population-density change across Buffalo census tracts." },
          { src: "public/assets/research/buffalo-gentrification/crime-change.jpg", title: "Crime Change", alt: "Map of crime change across Buffalo census tracts." }
        ],
        caution: "The analysis identifies neighborhood-level patterns and statistical associations, rather than direct evidence of displacement or causal effects."
      }
    },
    {
      slug: "buffalo-residential-vacancy",
      title: "Residential Vacant Land and Housing Values in Buffalo, New York",
      category: "Urban & Social Geography",
      preview: {
        src: "public/assets/research/buffalo-residential-2026/residential-vacant-parcel-distribution.jpg",
        alt: "Buffalo map showing the distribution of residential vacant land, with neighborhood labels for orientation."
      },
      details: {
        vacancyShowcase: true,
        subtitle: "CSE 503 | University at Buffalo",
        question: "How is residential vacant land distributed across Buffalo, and how does it relate to housing values?",
        overview: "This project explores the uneven geography of residential vacant land and assessed home values across Buffalo. Using property assessment records, Python, and GIS, the analysis highlights spatial differences in the city's residential landscape and examines the relationship between vacant land and housing values.",
        findings: [
          { title: "Residential Vacant Land", value: "About 15%", text: "of eligible residential parcels in the study were classified as vacant residential land. Its concentration varied considerably across Buffalo." },
          { title: "Uneven Housing Values", value: "", text: "Assessed single-family home values differed substantially across Buffalo, revealing geographic disparities in the residential property landscape." },
          { title: "Vacant Land and Housing Values", value: "", text: "Areas with higher concentrations of residential vacant land generally had lower assessed single-family home values. The analysis found a strong negative statistical association between the two measures." }
        ],
        maps: [
          { src: "public/assets/research/buffalo-residential-2026/residential-vacant-parcel-distribution.jpg", prompt: "Where Is Residential Vacant Land Concentrated?", title: "Residential Vacant Parcel Distribution", alt: "Map of residential vacant-land share across Buffalo, with neighborhood names for orientation.", caption: "Shading shows residential vacant-land share by census tract; neighborhood labels provide geographic orientation." },
          { src: "public/assets/research/buffalo-residential-2026/median-home-value-distribution.jpg", prompt: "How Do Housing Values Vary Across Buffalo?", title: "Median Home Value Distribution", alt: "Map of median assessed home values across Buffalo, with neighborhood names for orientation.", caption: "Shading shows median assessed home values by census tract; these are assessments, not sale prices." },
          { src: "public/assets/research/buffalo-residential-2026/single-family-home-value-distribution.jpg", prompt: "The Geography of Single-Family Home Values", title: "Single-Family Home Value Distribution", alt: "Map of median assessed single-family home values across Buffalo, with neighborhood names for orientation.", caption: "Shading shows median assessed single-family home values by census tract." }
        ],
        scatter: {
          src: "public/assets/research/buffalo-residential-2026/Figure_1.png",
          prompt: "How Are Vacant Land and Housing Values Related?",
          title: "Vacant-Land Percentage vs. Single-Family Home Value — Scatterplot",
          alt: "Scatterplot comparing residential vacant-land share and median assessed single-family home value for Buffalo census tracts.",
          caption: "Each point represents a census tract. Spearman's ρ ≈ −0.742, indicating a strong negative association. Neighborhood-level values are not inferred from tract results."
        },
        conclusion: "Buffalo's residential landscape is characterized by uneven concentrations of vacant land and differences in assessed housing values. The findings highlight a strong geographic relationship between these conditions, offering a starting point for understanding spatial inequalities across the city.",
        caveat: "The results describe statistical associations rather than causal relationships. Residential vacant land is an assessment classification, and assessed values are not market sale prices."
      }
    },
    {
      slug: "padma-accessibility",
      title: "The Padma Corridor as a Spatial Transformer: Measuring Regional Accessibility in Southern Bangladesh (2015–2025)",
      category: "GIS & Regional Development",
      preview: {
        src: "public/assets/research/padma-accessibility/accessibility-change.jpg",
        alt: "Original research map showing categories of modeled potential accessibility change in southern Bangladesh, 2015–2025."
      },
      details: {
        kicker: "REGIONAL GEOGRAPHY · GIS · SPATIAL MODELING",
        studyPeriod: "2015–2025",
        studyArea: "58 upazilas in southern Bangladesh",
        academicContext: "GEO 519 · University at Buffalo",
        overview: "This project compares modeled potential accessibility across southern Bangladesh in 2015 and 2025, before and after the Padma Bridge opened in 2022. The gravity-based measure combines local road density, population, nighttime lights, and estimated travel time.",
        background: "Historically, a Padma River ferry crossing constrained road access between Dhaka and southwest Bangladesh. The Padma Bridge opened a new fixed road connection in 2022. This study investigates how potential accessibility—the reachability of opportunities, accounting for both travel impedance and the attractiveness of places—changed across the region between 2015 and 2025. Rather than treating every destination as equally important, the model combines population, satellite-observed nighttime light intensity, local road density, and estimated travel time to compare 58 upazilas.",
        questions: [
          "How did the Padma Corridor reshape modeled potential accessibility in southern Bangladesh between 2015 and 2025, and which upazilas experienced the largest relative changes?"
        ],
        data: [
          "Upazila boundaries from HDX boundary data",
          "Population information from the Bangladesh Bureau of Statistics (2011 and 2022 sources)",
          "Road network and local road density data from the Bangladesh Roads and Highways Department",
          "VIIRS satellite nighttime-light imagery",
          "Estimated travel-time scenarios for the pre-bridge and later comparison periods"
        ],
        methodsHeading: "A modified gravity-based accessibility model",
        equation: "Aᵢ = RDᵢ × (Pᵢ⁰·⁵ × NTLᵢ⁰·⁵) × e⁻⁰·¹⁵Tᵢ",
        equationNote: "RD is local road density; P is scaled population; NTL is nighttime-light intensity; and T is estimated travel time. The model is inspired by Hansen’s potential-accessibility framework. Population and nighttime-light exponents are both 0.5, and exponential travel-time decay uses β = 0.15.",
        methods: [
          { title: "Establish regional spatial units", body: "Compile administrative upazila boundaries and road data alongside population information from the Bangladesh Bureau of Statistics." },
          { title: "Represent destination attractiveness", body: "Use population as a proxy for social and economic interaction potential and VIIRS nighttime-light intensity as a proxy for local activity." },
          { title: "Approximate travel friction", body: "Assume a uniform road speed of 60 km/h and a 4.5-hour ferry-crossing penalty for the pre-bridge setting, with exponential travel-time decay β = 0.15." },
          { title: "Compare 2015 and 2025 scenarios", body: "Calculate modeled accessibility using equal population and nighttime-light exponents of 0.5, then compare index scores and percentage changes across 58 upazilas." }
        ],
        tools: "ArcGIS Pro for GIS and network analysis; Google Earth Engine for satellite-based nighttime lights; and R for data management and model calculations.",
        findingsHeading: "Modeled accessibility gains varied widely",
        findings: [
          { label: "01 / CHANGE ACROSS REGIONS", title: "Gains across all 58", note: "The project report finds improved modeled potential accessibility in every study upazila, with substantial differences in magnitude." },
          { label: "02 / HIGHEST PERCENTAGE GAIN", title: "Sharsha: +1,248%", note: "Sharsha and Jhikargachha ranked highest by relative modeled accessibility increase, reflecting changes in travel impedance, connectivity, and opportunity proxies." },
          { label: "03 / EXISTING HUBS", title: "Strong before and after", note: "Khulna- and Jessore-area upazilas had relatively high accessibility in 2015 and remained prominent in the 2025 rankings." }
        ],
        resultsTables: [
          {
            title: "Largest reported percentage changes",
            caption: "2015–2025, as ranked in Table 3 of the project report.",
            headers: ["Upazila", "District", "Change in modeled accessibility"],
            rows: [
              ["Sharsha", "Jessore", "+1,248%"],
              ["Jhikargachha", "Jessore", "+1,187%"],
              ["Dacope", "Khulna", "+1,042%"],
              ["Sarankhola", "Bagerhat", "+1,035%"],
              ["Mongla", "Bagerhat", "+986%"]
            ],
            footnote: "Relative changes depend on each upazila’s initial index value. A large percentage gain does not necessarily indicate the highest absolute accessibility in 2025."
          },
          {
            title: "Established hubs: model scores before and after",
            caption: "Scores transcribed from the separate 2015 and 2025 ranking tables.",
            headers: ["Upazila", "2015 score", "2025 score"],
            rows: [
              ["Daulatpur", "1.309", "5.842"],
              ["Jessore", "1.143", "5.108"],
              ["Rupsa", "1.101", "5.421"]
            ],
            footnote: "These are model-derived index values, not travel times or monetary measures."
          }
        ],
        mapsHeading: "Maps from the research",
        maps: [
          { src: "public/assets/research/padma-accessibility/potential-2015.jpg", title: "Potential accessibility, 2015", alt: "Potential accessibility classification for 2015 across the study upazilas.", caption: "Pre-bridge period map of modeled regional accessibility." },
          { src: "public/assets/research/padma-accessibility/potential-2025.jpg", title: "Potential accessibility, 2025", alt: "Potential accessibility classification for 2025 across the study upazilas.", caption: "Later comparison using the 2025 model inputs." },
          { src: "public/assets/research/padma-accessibility/accessibility-by-time.jpg", title: "Accessibility by time", alt: "Map of regional accessibility classified by estimated travel time.", caption: "A geographic-accessibility comparison that does not directly weight destination opportunity." },
          { src: "public/assets/research/padma-accessibility/accessibility-change.jpg", title: "Potential accessibility change", alt: "Map of the spatial distribution of potential accessibility change between 2015 and 2025.", caption: "Geographic variation in relative change across study upazilas." },
          { src: "public/assets/research/padma-accessibility/nighttime-light-processing.jpg", title: "Nighttime-light data processing", alt: "Screenshot of nighttime-light imagery analysis in Google Earth Engine.", caption: "Workflow screenshot; nighttime light is a proxy for local activity, not a direct measure of household well-being or GDP." }
        ],
        discussionTitle: "What the model can—and cannot—show",
        discussion: "These maps represent a comparative accessibility model, not a causal impact evaluation of the Padma Bridge. Changes may also reflect population variation, road-network changes, nighttime-light intensity, and modeling assumptions.",
        limitations: [
          "Travel time was simplified: a uniform 60 km/h driving speed and a pre-bridge 4.5-hour ferry penalty were assumed rather than observed route-by-route travel times.",
          "The distance-decay parameter β = 0.15 was set rather than calibrated using observed trip behavior.",
          "Nighttime light measures illumination, not GDP directly. Population data drew on 2011 and 2022 sources, while the model scenarios are labeled 2015 and 2025.",
          "The analysis provides no isolated causal estimate. Modeled access gains do not prove that the bridge alone caused employment growth, migration, industrial development, or urban decentralization."
        ],
        conclusion: "The project offers an exploratory quantitative framework for geographic comparisons. Future work could incorporate observed travel times, sensitivity tests, improved temporal harmonization, and complementary socioeconomic outcomes."
      }
    },
    {
      slug: "padma-land-change",
      title: "Land Use/Land Cover Change Along the Padma Corridor, Bangladesh (2017–2025)",
      category: "Remote Sensing",
      preview: {
        src: "public/assets/research/padma-land-cover/conversion-rate.jpg",
        alt: "Map of vegetation-to-impervious conversion rates by upazila in the Padma Corridor study area."
      },
      details: {
        padmaShowcase: true,
        academicContext: "GEO 653 | University at Buffalo",
        overview: "This project examines land-cover change across 58 upazilas in southwestern Bangladesh using Sentinel-2 imagery and Google Earth Engine. It maps vegetation, water, and impervious surfaces in 2017, 2021, and 2025, and explores spatial relationships with nighttime lights and modeled accessibility.",
        methods: [
          "Remote sensing: Sentinel-2 imagery processed in Google Earth Engine.",
          "Machine learning: Random Forest and Support Vector Machine classification.",
          "GIS analysis: Land-cover change detection, vegetation-to-impervious transitions, and zonal statistics.",
          "Spatial comparison: VIIRS nighttime lights and modeled accessibility."
        ],
        findings: [
          { value: "90.9% accuracy", text: "Classification accuracy, with Cohen's κ ≈ 0.86, as reported in the original study." },
          { value: "31.17%", text: "Vegetation-to-impervious conversion in Batiaghata, the highest reported rate among the study units." },
          { value: "22.48%", text: "Vegetation-to-impervious conversion in Paikgachha, the second-highest reported rate." },
          { value: "Spatial variation", text: "Land-cover conversion patterns showed some overlap with nighttime-light intensity and modeled accessibility, without establishing causation." }
        ],
        mapGroups: [
          {
            title: "Land-Cover Classification",
            maps: [
              { src: "public/assets/research/padma-land-cover/lulc-2017.jpg", title: "Land-Cover Classification — 2017", alt: "Land-cover classification map of southwestern Bangladesh in 2017, showing water, vegetation, and impervious surfaces." },
              { src: "public/assets/research/padma-land-cover/lulc-2021.jpg", title: "Land-Cover Classification — 2021", alt: "Land-cover classification map of southwestern Bangladesh in 2021 with water, vegetation, and impervious surfaces." },
              { src: "public/assets/research/padma-land-cover/lulc-2025.jpg", title: "Land-Cover Classification — 2025", alt: "Land-cover classification map of southwestern Bangladesh in 2025 with water, vegetation, and impervious surfaces." }
            ]
          },
          {
            title: "Land-Cover Change",
            maps: [
              { src: "public/assets/research/padma-land-cover/conversion-areas.jpg", title: "Vegetation-to-Impervious Transitions", alt: "Map of locations where vegetation transitioned to impervious surfaces." },
              { src: "public/assets/research/padma-land-cover/conversion-rate.jpg", title: "Conversion Rates by Upazila", alt: "Map of vegetation-to-impervious conversion rates by upazila." }
            ]
          },
          {
            title: "Spatial Comparisons",
            maps: [
              { src: "public/assets/research/padma-land-cover/nighttime-lights.jpg", title: "Nighttime-Light Intensity", alt: "Map of VIIRS nighttime-light intensity in the study region." },
              { src: "public/assets/research/padma-land-cover/lulc-nightlights-comparison.jpg", title: "Land Cover and Nighttime Lights", alt: "Figure comparing land-cover patterns with nighttime-light indicators." },
              { src: "public/assets/research/padma-land-cover/lulc-accessibility-comparison.jpg", title: "Land Cover and Accessibility", alt: "Figure comparing land-cover patterns with modeled accessibility." },
              { src: "public/assets/research/padma-land-cover/accessibility-2025.jpg", title: "Potential Accessibility — 2025", alt: "Map of modeled potential accessibility in 2025 across the study region." },
              { src: "public/assets/research/padma-land-cover/accessibility-change.jpg", title: "Potential Accessibility Change", alt: "Map of modeled potential-accessibility change across the study region." }
            ]
          }
        ],
        caution: "The analysis identifies spatial patterns and associations, not a causal impact of the Padma Bridge."
      }
    },
    {
      slug: "tea-cultivators",
      title: "Socioeconomic Conditions of Small-Scale Tea Cultivators, Tetulia, Panchagarh, Bangladesh Undergraduate Thesis",
      category: "Urban & Social Geography",
      preview: {
        src: "public/assets/research/tetulia-tea/hero.jpg",
        alt: "Archival fieldwork photograph of tea cultivation in Tetulia, Panchagarh, Bangladesh."
      },
      details: {
        kicker: "HUMAN GEOGRAPHY · RURAL LIVELIHOODS · BANGLADESH",
        studyPeriod: "Historical undergraduate fieldwork · exact dates unverified",
        studyArea: "Tetulia Upazila, Panchagarh District, Bangladesh",
        academicContext: "Undergraduate field research",
        overview: "This field study examines small-scale tea growers in Tetulia and the socioeconomic conditions surrounding a changing agricultural landscape. It considers land use, household resources, credit, other work, market constraints, and growers’ reported livelihood outcomes.",
        background: "Tea cultivation was expanding in Tetulia, northern Bangladesh. The project asks how that agricultural transition intersected with land allocation, household resources, and economic security. The supplied historical study describes both opportunities and continuing vulnerabilities among growers. Its survey covers existing tea cultivators; it does not establish the causes of adoption or represent current conditions in the area.",
        questions: [
          "How did tea cultivation change the use of land previously devoted to other crops or left barren?",
          "What land, income, work, and credit resources did surveyed tea growers report?",
          "How did growers describe household needs, savings, market relationships, and practical constraints?"
        ],
        data: [
          "Historical field-survey responses from small-scale tea cultivators; raw records and sample denominator were not available for independent reanalysis",
          "Original study figures redrawn in the supplied portfolio materials",
          "Archival field photographs supplied with the project"
        ],
        methodsHeading: "A descriptive field study of agricultural transition",
        methods: [
          { title: "Study existing tea growers", body: "The source describes undergraduate field surveys with small-scale tea cultivators in Tetulia. Exact field dates, sampling frame, response rate, and completed sample size could not be verified from the supplied materials." },
          { title: "Document land-use change", body: "Survey responses were used to summarize the reported previous use of land converted to tea cultivation, including sugarcane, paddy, and barren land." },
          { title: "Describe household resources", body: "The study presents descriptive percentages for land ownership, additional occupations, loan access, and reported lending sources among respondents." },
          { title: "Relate cultivation to reported outcomes", body: "The source summarizes growers’ reported ability to meet family needs, savings after household expenses, other crop cultivation, and concerns about markets and farm support." }
        ],
        tools: "Field survey and descriptive summaries, as reported in the supplied project page. Underlying survey records were not available for independent reanalysis.",
        findingsHeading: "Land, resources, and livelihood security",
        findings: [
          { label: "LAND-USE TRANSITION", title: "Tea replaced existing uses", note: "Among surveyed tea plots, reported prior land use was 45% sugarcane, 38.5% paddy or rice, and 16.5% barren land. These figures describe respondents’ plots, not regional land-cover change." },
          { label: "HOUSEHOLD RESOURCES", title: "Growers reported varied resources", note: "The source reports 83.5% owned cultivated land and 63.5% had another occupation. Approximately 63% reported accessing a loan; the underlying sample size was not verified." },
          { label: "REPORTED LIVELIHOOD OUTCOMES", title: "Meeting needs did not guarantee savings", note: "82% reported tea cultivation met family needs, while 60.5% reported having no savings after household expenses. The source also reports 64% grew other crops. These are separate, self-reported measures." },
          { label: "CREDIT AND MARKETS", title: "Financial and buyer constraints persisted", note: "Among respondents reporting lending sources, NGOs were cited by 75.59%, private banks by 18.90%, and government banks by 5.51%. The source also describes concerns about buyer power, transport, processing, drainage, pests, and technical support." }
        ],
        mapsHeading: "Field photographs and reported survey figures",
        mapsIntro: "The supplied archive contains historical field photographs and redrawn descriptive figures rather than research maps. Survey figures are reproduced as reported and were not recalculated from raw records.",
        maps: [
          { src: "public/assets/research/tetulia-tea/landuse.png", title: "Previous land use among tea plots", alt: "Descriptive figure showing reported previous land use: sugarcane 45%, paddy or rice 38.5%, and barren land 16.5%.", caption: "Reported proportions total 100%; denominator and raw survey records were not independently verified." },
          { src: "public/assets/research/tetulia-tea/entry.png", title: "Reported land, occupation, and credit measures", alt: "Historical survey figure summarizing cultivated land ownership, other occupation, and loan access among tea growers.", caption: "Separate descriptive measures among existing growers; loan access is approximate in the source." },
          { src: "public/assets/research/tetulia-tea/outcomes.png", title: "Reported livelihood outcomes", alt: "Historical survey figure showing 82% reported family needs met, 60.5% no savings after expenses, and 64% grew other crops.", caption: "Separate self-reported responses; categories are not mutually exclusive." },
          { src: "public/assets/research/tetulia-tea/hero.jpg", title: "Tea cultivation landscape in Tetulia", alt: "Archival fieldwork photograph of a tea cultivation landscape in Tetulia, northern Bangladesh.", caption: "Historical field image supplied with the study; exact date has not been independently verified." },
          { src: "public/assets/research/tetulia-tea/photo_11.jpg", title: "Tea plots near rural buildings", alt: "Archival photograph of small-scale tea cultivation around rural buildings in Tetulia.", caption: "Field photograph from the project archive." },
          { src: "public/assets/research/tetulia-tea/photo_15.jpg", title: "Rows of tea plants and nearby trees", alt: "Archival photograph showing rows of tea plants and nearby trees in Tetulia.", caption: "Field photograph from the project archive." }
        ],
        discussionTitle: "What this historical study can and cannot establish",
        discussion: "The findings connect agricultural change with growers’ reported resources and livelihood experiences. They are descriptive accounts from existing cultivators, not estimates of causal effects or a comparison of households that did and did not adopt tea.",
        limitations: [
          "The completed survey sample size, exact field dates, sampling frame, and response rate are not verified in the supplied project materials.",
          "The survey concerns existing tea growers and includes no non-adopter comparison group; it cannot establish who could afford to enter tea cultivation or the causes of adoption.",
          "Underlying raw records and denominators were not available for independent reanalysis. Percentages are transcribed from the supplied project figures.",
          "Livelihood statements are self-reported and are not verified with longitudinal household panels, accounting records, or market-price series.",
          "The source does not measure women’s earnings or household bargaining power, independently test soil effects, or establish causal and distributional impacts.",
          "Photographs and survey findings are archival and should not be presented as evidence of current conditions in Tetulia."
        ],
        conclusion: "The project documents how growers described land conversion, household resources, and livelihood security during a historical period of tea expansion. It points to unequal access to resources as a human-geography question, while leaving adoption barriers and causal effects unresolved."
      }
    },
    {
      slug: "fishing-households",
      title: "Socioeconomic Conditions of Fishing Households, Hatiya, Noakhali, Bangladesh",
      category: "Urban & Social Geography",
      preview: {
        src: "public/assets/research/hatiya-fishing-delta-illustration.svg",
        alt: "Editorial illustration of river islands, a fishing boat, and coastal settlement; not a survey photograph or research map."
      },
      details: {
        kicker: "HUMAN GEOGRAPHY · FIELD RESEARCH · BANGLADESH",
        studyPeriod: "Approximately 2017–2018; exact year unverified",
        studyArea: "Fishing communities in Hatiya, Noakhali, Bangladesh",
        academicContext: "Undergraduate group fieldwork",
        overview: "An undergraduate field research experience among fishing households in Hatiya opened a question that continues to shape my work: why do people whose livelihoods depend on the same natural resources have unequal capacity to withstand economic and environmental uncertainty?",
        background: "This historical project records my participation in group field research with fishing households in Hatiya, Noakhali. Through field interviews, we gathered primary information about livelihoods, work, household circumstances, and economic challenges. The surviving record supports a reflection on the fieldwork and its research context, but not a reconstruction of the original survey analysis.",
        questions: [
          "How do fishing households describe their livelihoods, work, and economic challenges?",
          "What conditions may shape households’ capacity to remain secure when fishing work or access to resources is interrupted? The second question is a retrospective research lens, not a verified item from the historical questionnaire."
        ],
        data: [
          "Historical group fieldwork and interviews with fishing households in Hatiya, Noakhali; the original response records are unavailable.",
          "The surviving account documents primary information about livelihoods, work, household circumstances, and economic challenges."
        ],
        methodsHeading: "Field interviews and a carefully bounded retrospective account",
        methods: [
          { title: "Participate in group field research", body: "The documented contribution was interviewing fishing households during undergraduate group coursework. The surviving record does not establish sole authorship, independent survey design, or the full division of group responsibilities." },
          { title: "Record livelihood and socioeconomic topics", body: "Interviews gathered primary information about livelihoods, work, household circumstances, and economic challenges. The original questionnaire and response data have not been recovered." }
        ],
        findingsHeading: "What the surviving record supports",
        findings: [
          { label: "FIELDWORK", title: "Household interviews in Hatiya", note: "The project record confirms participation in group interviews about livelihoods, work, household circumstances, and economic challenges." },
          { label: "EMPIRICAL RESULTS", title: "Original analysis is unavailable", note: "The questionnaire, responses, sample size, descriptive results, and final report are not in the surviving materials. No survey statistics are reported here." }
        ],
        hideMaps: true,
        hideDiscussion: true,
        storyNavigation: [
          { label: "Fieldwork", target: "overview" },
          { label: "Approach", target: "methods" },
          { label: "Evidence", target: "findings" },
          { label: "Place & livelihood", target: "hatiya-setting" }
        ],
        storySections: [
          {
            id: "hatiya-setting", label: "02 / PLACE & LIVELIHOOD", title: "Hatiya’s fishing landscape",
            paragraphs: ["The wider Hatiya–Meghna estuary environment connects island settlements, fishing grounds, shoreline change, and seasonal risk. This describes the geographic setting; it does not claim that every cited location was a fieldwork site."],
            figure: {
              src: "https://upload.wikimedia.org/wikipedia/commons/9/9c/Hatiya_Island_4.jpg",
              fallbackSrc: "public/assets/research/hatiya-fishing-delta-illustration.svg",
              alt: "Fishing boats near a Hatiya riverbank photographed in 2015; documentary context, not an image from the undergraduate fieldwork.",
              attribution: "Hatiya Island 4 (2015), Aftab Hossain, Wikimedia Commons, CC BY-SA 4.0.",
              attributionHref: "https://commons.wikimedia.org/wiki/File:Hatiya_Island_4.jpg",
              licenseHref: "https://creativecommons.org/licenses/by-sa/4.0/"
            },
            cards: [
              { title: "Islands, rivers, and shifting shorelines", body: "Hatiya lies in the deltaic coastal region of Noakhali. Later research discusses erosion, cyclones, and salinity as pressures on livelihoods and settlement stability.", source: "Context: UNDP Bangladesh (2025) and a Hatiya climate-security study (2024)." },
              { title: "Fishing as work and household dependence", body: "Research on Nijhum Dwip within Hatiya Upazila describes different fishing roles, including boat-owning fishers, hired laborers, and fish-drying work, as well as efforts to find supplementary income.", source: "Context: Rahman et al. (2012).", href: "https://doi.org/10.3923/ajrd.2012.24.31", linkLabel: "Read the study ↗" },
              { title: "Assets and capacity to adapt", body: "A Hatiya-focused study discusses ownership of nets and boats, fishing experience, decision-making over sales, and food security as elements of community resilience.", source: "Context: Sharifuzzaman et al. (2018).", href: "https://doi.org/10.1007/s11852-018-0626-9", linkLabel: "Read the study ↗" }
            ]
          }
        ],
        heroFigure: {
          src: "public/assets/research/hatiya-fishing-delta-illustration.svg",
          alt: "Editorial illustration of river islands, a fishing boat, and coastal settlement; not a photograph or spatial survey map.",
          caption: "Original editorial illustration for this portfolio. It is not a fieldwork photograph or geographic survey map."
        }
      }
    },
    {
      slug: "lower-fungom-settlement-categories",
      title: "Predicting Settlement Categories in Lower Fungom",
      category: "GIS & Machine Learning",
      preview: {
        src: "public/assets/research/lower-fungom/rf_map1.pdf",
        type: "pdf",
        alt: "RF map for the Lower Fungom settlement categories research project."
      },
      destination: "#/experience",
      destinationLabel: "View Research Assistant experience"
    },
    {
      slug: "air-pollution-environmental-inequality",
      title: "Air Pollution and Environmental Inequality in New York",
      category: "Environmental Statistics",
      preview: {
        src: "public/assets/research/ny-pm25/map_pm25.png",
        alt: "Original statewide map of modeled ambient PM2.5 concentration by New York census tract in 2020."
      },
      details: {
        kicker: "ENVIRONMENTAL STATISTICS · SPATIAL ECONOMETRICS · PROVISIONAL RESEARCH",
        studyPeriod: "2020 PM2.5 · ACS 2018–2022",
        studyArea: "New York State · 5,208 retained census tracts",
        academicContext: "Provisional course research",
        overview: "This project examines how modeled fine-particle concentrations relate to income and racial composition across New York State—and how those patterns differ between statewide models and neighborhood clusters.",
        background: "Statewide averages can hide local patterns in environmental inequality. This study combines regression, spatial-dependence diagnostics, spatial regression alternatives, and bivariate Local Moran’s I to compare statewide associations with neighboring-context patterns. The analysis uses a 2020 ambient PM2.5 indicator, 2018–2022 American Community Survey characteristics, and 2020 census tract geography. It is cross-sectional and exploratory, rather than a time-series or causal design.",
        questions: [
          "How are tract-level modeled PM2.5 concentrations associated with income and racial composition statewide, after adjusting for included tract characteristics?",
          "Where do high focal-tract PM2.5 concentrations occur alongside lower-income or higher-POC neighboring contexts?"
        ],
        data: [
          "2020 annual ambient PM2.5 indicator distributed through EPA EJScreen 2024",
          "ACS 2018–2022 socioeconomic characteristics: median household income, people-of-color percentage, older-housing share, and population density",
          "2020 U.S. census tract geometries",
          "Queen-contiguity spatial weights matrix for neighborhood analyses"
        ],
        methodsHeading: "From tract-level associations to neighboring contexts",
        methods: [
          { title: "Build the analytical sample", body: "Align tract identifiers and modeled variables to establish a final analytical sample of 5,208 tracts. The supplied project account attributes the 203 exclusions from the initial 5,411-tract input to missing spatial or socioeconomic attributes." },
          { title: "Fit nested and joint OLS models", body: "Compare income-only, racial-composition-only, and jointly adjusted regressions, with population density and older-housing share as controls. Report HC3 heteroskedasticity-consistent uncertainty." },
          { title: "Diagnose spatial dependence", body: "Construct Queen-contiguity neighbors, calculate Global Moran’s I and residual diagnostics, and estimate spatial autoregressive lag (SAR) and spatial error (SEM) alternatives." },
          { title: "Locate neighboring-context patterns", body: "Run two bivariate Local Moran’s I tests: focal-tract PM2.5 versus neighboring median income, and focal-tract PM2.5 versus neighboring POC percentage. Use 999 permutations and Benjamini–Hochberg false-discovery-rate correction." },
          { title: "Compare overlaps carefully", body: "Identify the strict intersection of tracts meeting both BH-FDR-corrected neighboring-context classifications. Separately examine same-tract quartile overlaps; those are descriptive and are not significance-tested LISA clusters." }
        ],
        tools: "R and spatial statistics; OLS with HC3 uncertainty; Global Moran’s I; SAR and SEM; Queen contiguity; bivariate Local Moran’s I; and Benjamini–Hochberg false-discovery-rate correction.",
        summaryMetrics: [
          { label: "Retained census tracts", value: "5,208" },
          { label: "Mean tract PM2.5", value: "7.447 µg/m³", note: "Unweighted tract mean" },
          { label: "Global Moran’s I · PM2.5", value: "0.9945" }
        ],
        findingsHeading: "Statewide associations and local contexts",
        findings: [
          { label: "STATEWIDE · CONDITIONAL ASSOCIATION", title: "Higher income, slightly higher PM2.5 in joint OLS", note: "The joint OLS coefficient was +0.04284 µg/m³ per $10,000 higher median household income, holding included tract characteristics constant. The estimate does not resolve strong spatial autocorrelation." },
          { label: "RACIAL COMPOSITION · JOINT OLS", title: "+0.07942 µg/m³ per 10 percentage points POC", note: "This is the reported joint OLS coefficient for people-of-color share, conditional on the included variables. It is an association, not a causal effect." },
          { label: "SPATIAL DEPENDENCE", title: "OLS residual structure remains strong", note: "Joint OLS R² was 0.5041, while residual Moran’s I remained 0.8695. HC3 standard errors do not correct for spatial dependence." }
        ],
        modelFigure: {
          src: "public/assets/research/ny-pm25/income_poc_joint_coefficient_comparison.png",
          alt: "Original comparison of OLS, SAR, and SEM conditional coefficients for income and people-of-color percentage, with uncertainty intervals.",
          caption: "Archived Stage 6 comparison figure. SAR structural coefficients differ from SAR total impacts, and SEM fitting was unstable. Select the figure to open it full size."
        },
        resultsTables: [
          {
            title: "Comparing the reported estimates",
            caption: "Difference in modeled PM2.5 concentration (µg/m³) for the specified predictor increment.",
            headers: ["Model / estimate", "+$10,000 income", "+10 pp POC", "Interpretation"],
            rows: [
              ["Joint OLS coefficient", "+0.04284", "+0.07942", "HC3 uncertainty; spatial autocorrelation remains"],
              ["SAR direct impact", "+0.00747", "+0.01247", "Within-tract model impact"],
              ["SAR indirect impact", "+0.03737", "+0.06241", "Model-implied spatial feedback"],
              ["SAR total impact", "+0.04484", "+0.07488", "Direct plus indirect; conditional on SAR"],
              ["SEM coefficient (unstable)", "+0.00015", "+0.00049", "Non-significant; convergence warning"]
            ],
            footnote: "pp means percentage points. OLS and SEM coefficients and SAR impacts are different estimands. These estimates describe associations, not causal effects. The SEM fit did not converge reliably."
          }
        ],
        mapExplorer: [
          { label: "PM2.5", src: "public/assets/research/ny-pm25/map_pm25.png", alt: "Original map of tract-level modeled ambient PM2.5 in New York State, 2020.", caption: "PM2.5 concentration · modeled annual average, 2020 (µg/m³)" },
          { label: "Median income", src: "public/assets/research/ny-pm25/map_median_income.png", alt: "Original map of census tract median household income across New York State.", caption: "Median household income · ACS 2018–2022 (US dollars)" },
          { label: "Racial composition", src: "public/assets/research/ny-pm25/map_pct_poc.png", alt: "Original map of people-of-color share in New York State census tracts.", caption: "People of color · share of tract population (%)" },
          { label: "Population density", src: "public/assets/research/ny-pm25/map_pop_density.png", alt: "Original map of tract population density across New York State.", caption: "Population density · persons per square kilometer" }
        ],
        mapsHeading: "Unadjusted local-cluster maps",
        mapsIntro: "These original p < .005 bivariate local-cluster maps are shown alongside the separately BH-FDR-adjusted results below. They are exploratory and depend on the spatial weights and significance procedure.",
        maps: [
          { src: "public/assets/research/ny-pm25/map_income_cluster_p005.png", title: "PM2.5 and neighboring income · unadjusted p < .005", alt: "Bivariate Local Moran map of focal-tract PM2.5 and neighboring income, shown at an unadjusted p < .005 threshold.", caption: "Unadjusted local association; compare with the BH-FDR-adjusted version in the local patterns section." },
          { src: "public/assets/research/ny-pm25/map_poc_cluster_p005.png", title: "PM2.5 and neighboring POC · unadjusted p < .005", alt: "Bivariate Local Moran map of focal-tract PM2.5 and neighboring people-of-color share, shown at an unadjusted p < .005 threshold.", caption: "Unadjusted local association; compare with the BH-FDR-adjusted version in the local patterns section." }
        ],
        localPatterns: {
          title: "Where high-exposure contexts overlap",
          intro: "These classifications compare PM2.5 in each focal tract with socioeconomic characteristics of adjacent tracts—not necessarily the same tract or the people living in it.",
          metrics: [
            { label: "High PM2.5 · low neighboring income", value: "341", note: "tracts after BH-FDR adjustment" },
            { label: "High PM2.5 · high neighboring POC", value: "903", note: "tracts after BH-FDR adjustment" },
            { label: "Both neighboring-context patterns", value: "247", note: "tracts in the intersection" }
          ],
          maps: [
            { src: "public/assets/research/ny-pm25/map_income_cluster_BH.png", title: "PM2.5 × neighboring income", alt: "Bivariate Local Moran map: red High–Low clusters show high focal PM2.5 beside low-income neighbors in New York.", caption: "Red High–Low clusters; BH-FDR adjusted." },
            { src: "public/assets/research/ny-pm25/map_poc_cluster_BH.png", title: "PM2.5 × neighboring POC", alt: "Bivariate Local Moran map: orange High–High clusters show high focal PM2.5 beside neighbors with higher POC shares.", caption: "Orange High–High clusters; BH-FDR adjusted." }
          ],
          interpretation: "The 247-tract overlap is the intersection of two neighbor-based significant classifications. A separate descriptive same-tract quartile analysis found 339 tracts with high PM2.5, low income, and high POC. These are distinct quantities.",
          isolateNote: "Two tracts with no Queen-contiguous neighbors were excluded from LISA testing (n = 5,206), but retained in the main regression sample.",
          countyLabel: "Dual-criteria tracts by county",
          countyIntro: "Choose a county to view the raw number of retained tracts meeting both neighbor-based BH-FDR criteria. Counts are not county rates or estimates of affected people.",
          counties: [
            { name: "Bronx", count: 170, base: 337 },
            { name: "Kings", count: 30, base: 772 },
            { name: "Erie", count: 17, base: 252 },
            { name: "New York (Manhattan)", count: 15, base: 299, buttonLabel: "Manhattan" },
            { name: "Queens", count: 8, base: 676 },
            { name: "Westchester", count: 7, base: 235 }
          ]
        },
        discussionTitle: "Methodological limitations and analytical context",
        discussion: "This cross-sectional ecological analysis describes spatial associations between modeled ambient PM2.5 and tract-level socioeconomic characteristics. Global Moran’s I for PM2.5 was 0.9945, and joint OLS residual Moran’s I was 0.8695. The SEM fit produced convergence warnings, with λ ≈ 0.9988 near its feasible boundary; its non-significant coefficients do not disprove disparities, but indicate difficulty fitting this strong spatial structure. PM2.5 is modeled for geographic units rather than measured for individuals, and the unweighted tract mean does not represent population-weighted exposure or account for mobility, indoor exposure, or health outcomes. The analysis also compares 2020 pollution with 2018–2022 ACS estimates, and grouping diverse racial and ethnic populations into one people-of-color measure can obscure within-group differences. Local Moran classifications depend on Queen contiguity and the chosen significance procedure. Findings are exploratory and do not establish individual exposure or causal effects.",
        limitations: [
          "Strong spatial dependence complicates inference: Global Moran’s I for PM2.5 was 0.9945, and joint OLS residual Moran’s I was 0.8695. HC3 robust standard errors do not correct for spatial dependence.",
          "The SEM returned convergence warnings with λ ≈ 0.9988 near its feasible boundary. Its non-significant coefficients do not establish that disparities are absent; the fit may struggle to resolve the extreme spatial structure.",
          "The 5,208-tract sample was aligned from an initial 5,411-tract input. The supplied project account attributes 203 exclusions to missing spatial or socioeconomic attributes; the full raw-source download workflow was not independently reproduced here.",
          "Ambient PM2.5 is modeled for places, not measured for individuals. The study equally weights tracts and does not incorporate resident population weights, mobility, indoor exposure, or health outcomes. Ecological inference and area-unit effects remain concerns.",
          "The broad people-of-color percentage aggregates distinct racial and ethnic groups and can obscure intra-group disparities. Income estimates carry ACS uncertainty, and 2020 pollution is compared with 2018–2022 socioeconomic characteristics.",
          "Bivariate Local Moran tests a focal tract against its neighbors. BH-FDR was applied separately for income and POC; maps are exploratory and sensitive to weights, geography, and significance procedures. Two isolate tracts were not tested."
        ],
        conclusion: "This project uses spatial statistics to describe statewide associations and identify local contexts where environmental and socioeconomic patterns overlap. The results offer an exploratory basis for further environmental-justice and regional analysis, but do not establish causality, quantify discrimination, or identify individual exposure.",
        nextSteps: [
          "Verify the 203 excluded tracts and original source metadata.",
          "Test regional trend controls (for example, an NYC versus Upstate indicator) and alternative spatial weights such as K-nearest neighbors or distance bands to investigate SEM convergence.",
          "Resolve SEM convergence or deprioritize that fit; evaluate remaining SAR spatial autocorrelation.",
          "Compare unweighted tract means with population-weighted exposure estimates where defensible.",
          "Develop high-resolution New York City map insets to show dense urban clusters that are difficult to distinguish at statewide scale."
        ]
      }
    },
  ],
  projectCategories: [
    "Urban & Social Geography",
    "GIS & Regional Development",
    "Remote Sensing",
    "Environmental Statistics",
    "GIS & Machine Learning"
  ],
  experience: [
    {
      title: "Research Assistant",
      org: "Department of Geography, University at Buffalo — Dr. Ling Bian",
      date: "May 2026 – Present",
      description: "Contribute to collaborative research on settlement categories, geographic accessibility, and social interaction in Lower Fungom, Cameroon.",
      studyDetails: {
        heading: "Study area and previous studies",
        title: "Lower Fungom",
        country: "Cameroon",
        paragraphs: [
          "Lower Fungom is a geographically isolated, culturally diverse rural region in Menchum Division, Northwest Cameroon, on the northwestern edge of the Cameroonian Grassfields. Covering about 240 km², its rugged hills generally range from 600 to 1,000 meters. A tropical monsoon climate, forest–savanna vegetation, a long rainy season, limited transport infrastructure, and footpaths shape accessibility and interaction between settlements.",
          "The region comprises 13 traditionally independent village-chiefdoms. Linguistic classifications recognize eight languages, while residents traditionally associate each village with its own language. Widespread multilingualism is sustained through social relationships, mobility, marriage, and inter-village interaction.",
          "This setting supports research on how geographic accessibility, community identity, and social interaction relate across space. Its mountainous terrain and uneven connections between settlements make it valuable for examining how physical distance, environmental constraints, and human mobility shape language use and social relationships."
        ],
        papers: [
          { label: "What Is Your Primary Language?", href: "public/docs/research-assistant/What%20Is%20Your%20Primary%20Language.pdf" },
          { label: "Does Mobility Drive Language Use?", href: "public/docs/research-assistant/Does%20Mobility%20Drive%20Language%20Use.pdf" }
        ]
      }
    },
    {
      title: "GIS Assistant",
      org: "Department of Urban and Regional Planning, University at Buffalo",
      date: "May 2026 – August 2026",
      description: "Supported the Upper Broadway–Fillmore Neighborhood Transformation Project through spatial proximity and parcel analysis and map production for neighborhood planning.",
      projectDetails: {
        title: "Upper Broadway–Fillmore Neighborhood Transformation Project",
        intro: "I worked with spatial evidence to support planning discussions, producing maps about vacant-parcel ownership, recorded outreach responses, and home-repair assistance. These are complementary views of project information, not a verified household-level sequence or evaluation of program outcomes.",
        context: "The resident-centered initiative focuses on Buffalo’s East Side. The May 2026 project framework discusses long-standing disinvestment, aging housing, vacant property, and resident participation in neighborhood development. The wider planning agenda is collaborative; my role was GIS support, not setting the project’s planning agenda.",
        contributions: [
          { title: "Vacant-land ownership", body: "Mapped vacant parcels by owner-location, public-ownership, and commercial-ownership categories to make property patterns visible. Categories are transcribed from the supplied map and are not a current land-title verification." },
          { title: "Outreach geography", body: "Mapped recorded email-response statuses as an input to understanding outreach coverage. The generalized public preview does not expose address-level locations, and it is not a response-rate analysis." },
          { title: "Repair assistance", body: "Created spatial outputs showing recorded grant-allocation locations and summarized a separate repair ledger in aggregate. The generalized map conceals household locations; the map and workbook do not have a verified record-level join." }
        ],
        maps: [
          { src: "public/assets/experience/upper-broadway-fillmore/vacant-land-ownership.webp", title: "Vacant-land ownership", alt: "Thematic map of vacant land ownership categories across Upper Broadway–Fillmore, including five planning districts and MLK Park.", caption: "Original supplied ownership map. Categories include owner residence geography, public ownership, and commercial ownership; no owner names are shown." },
          { src: "public/assets/experience/upper-broadway-fillmore/email-generalized.webp", title: "Outreach response geography", alt: "Spatially generalized map preview of outreach response statuses across Upper Broadway–Fillmore; exact household locations are obscured.", caption: "Generalized from the supplied outreach map. Exact addresses and response-point locations are suppressed. Source status labels are retained because their definitions were not supplied." },
          { src: "public/assets/experience/upper-broadway-fillmore/grant-generalized.webp", title: "Home-repair grant allocations", alt: "Generalized map preview showing the broad setting of grant-allocated locations without exact recipient locations.", caption: "Generalized from the supplied grant map to protect personal information. Allocation does not independently confirm payment, completed repairs, or household outcomes." },
          { src: "public/assets/experience/upper-broadway-fillmore/project-planning-districts.png", title: "Project planning districts", alt: "Planning-context map showing the Upper Broadway–Fillmore project area and planning districts.", caption: "Project-context map excerpted from the UB Center for Urban Studies May 2026 introductory framework; this is not an individual GIS deliverable." }
        ],
        htmlMap: "public/urban-planning-map.html",
        publicMap: "https://suny-buffalo.maps.arcgis.com/apps/mapviewer/index.html?webmap=0e5718bb44904debad99f4beb0c0e677",
      }
    },
    {
      title: "Field Research Officer",
      org: "Center for Natural Resource Studies (CNRS), Bangladesh",
      date: "April 2023 – July 2024",
      description: "Conducted field visits and engaged with project stakeholders and local beneficiaries to monitor and evaluate a World Bank-funded resilience and livelihood project.",
      fieldProjectDetails: {
        title: "Resilience, Entrepreneurship and Livelihood Improvement (RELI) Project",
        tagline: "Strengthening rural livelihoods and building resilience to economic and climate-related shocks.",
        location: "Bangladesh",
        period: "2021–2026 (original project period)",
        agency: "Social Development Foundation (SDF)",
        funding: "World Bank and Government of Bangladesh",
        overview: "The Resilience, Entrepreneurship and Livelihood Improvement (RELI) Project is a large-scale, community-driven development initiative designed to improve the livelihoods of poor and extremely poor rural households across 3,200 villages in 20 districts of Bangladesh.",
        context: "Developed in response to the economic disruptions of COVID-19 and persistent climate-related vulnerabilities, the project integrates livelihood diversification, rural entrepreneurship, financial inclusion, youth employment, and women’s economic empowerment. Through community institutions, savings groups, microfinance, vocational training, and climate-resilient infrastructure, RELI seeks to strengthen household economic security and the capacity of rural communities to withstand future shocks.",
        conclusion: "The project demonstrates the importance of connecting economic opportunities with local institutions, social inclusion, and environmental resilience in addressing the multidimensional challenges of rural poverty.",
        sourceUrl: "https://projects.worldbank.org/en/projects-operations/project-detail/P175820?utm_source=chatgpt.com"
      }
    },
    { title: "Research Assistant", org: "Shahjalal University of Science and Technology", date: "July 2020 – June 2021", description: "Supported a SUST Research Centre-funded study on tropical cyclone vulnerability and mitigation capacity in coastal Bangladesh, including research coordination, questionnaire development, geospatial and statistical analyses, and report preparation." },
    { title: "Student Assistant", org: "Geography Department, University at Buffalo", date: "August 2025 – Present", description: "Assisted faculty with grading assignments and assessments, evaluating student coursework." },
    { title: "Assistant Teacher of Agricultural Studies", org: "Narsingdi Udayn College, Bangladesh", date: "February 2022 – March 2023", description: "Taught introductory Agricultural Studies courses, prepared instructional materials and examination questions, and evaluated student assessments." }
  ],
  skills: [
    { label: "GIS and spatial analysis", items: "ArcGIS Pro, ArcGIS Online, QGIS; spatial proximity, network, land parcel, census tract analysis, and spatial visualization" },
    { label: "Remote sensing", items: "Google Earth Engine; satellite image processing, supervised land-use/land-cover classification, change detection, and nighttime light analysis" },
    { label: "Programming and statistical analysis", items: "R, statistical analysis, geospatial data management, and visualization; Python (developing)" },
    { label: "Machine learning", items: "Random Forest, XGBoost, and Support Vector Machines for spatial prediction and classification" },
    { label: "Developing research interests", items: "Computational social science and agent-based modeling" }
  ],
  certificates: ["Esri: GIS Basics", "ArcGIS Pro Basics", "ArcGIS Online Basics", "Getting Started with Data Management", "Going Places with Spatial Analysis"],
  gisLabs: [
    { id: "01", slug: "cartography", title: "Cartography & Symbology", teaser: "Turn layered spatial data into legible, publication-ready maps.", tools: "ArcGIS Pro · Symbology · Layout · Legend · Scale bar", why: "Turn layered spatial data into legible, publication-ready maps.", application: "Construct a flood-related map for Caln Township, combining roads, parcels, streams, lakes, wetlands, and FEMA floodplains.", skills: ["Layer ordering, graduated symbology, and transparency", "Map frames, north arrows, legends, scale bars, and export", "Cartographic hierarchy and map readability"], image: "public/assets/gis-skills/skill-01.webp", alt: "Instructional course-slide example for cartography and symbology." },
    { id: "02", slug: "projections-digitizing", title: "Projections & Digitizing", teaser: "Align coordinate systems and convert source imagery into mapped features.", tools: "Define Projection · Project · Edit Vertices · Attribute Tables", why: "Align coordinate systems and convert source imagery into mapped features.", application: "Explore New York roads and Erie County projections, then digitize polygons from a scanned source map.", skills: ["Differentiate geographic from projected coordinate systems", "Assign or transform spatial references correctly", "Digitize polygons and edit vertices and attribute fields"], image: "public/assets/gis-skills/skill-02.webp", alt: "Instructional course-slide example for projections and digitizing." },
    { id: "03", slug: "vector-overlay", title: "Vector Overlay & Buffers", teaser: "Find where geographic features overlap, intersect, or fall within a specified distance.", tools: "Clip · Intersect · Union · Erase · Identity · Spatial Join · Buffer", why: "Find where geographic features overlap, intersect, or fall within a specified distance.", application: "Identify land within and beyond 200 meters of wetlands and assess overlay outcomes.", skills: ["Extract features with attribute and spatial criteria", "Perform overlay and attribute transfer", "Use proximity buffers to define analysis zones"], image: "public/assets/gis-skills/skill-03.webp", alt: "Instructional course-slide example for vector overlay and buffers." },
    { id: "04", slug: "raster-suitability", title: "Raster Suitability Analysis", teaser: "Combine continuous and categorical raster layers into comparative suitability surfaces.", tools: "Reclassify · Raster Calculator · Zonal Statistics · Cell Statistics", why: "Combine continuous and categorical raster layers into comparative suitability surfaces.", application: "Evaluate land use, soils, slope, and road-distance factors for a site-selection model.", skills: ["Normalize criteria using raster reclassification", "Combine weighted criteria through map algebra", "Derive and summarize raster-based suitability ranks"], image: "public/assets/gis-skills/skill-04.webp", alt: "Instructional course-slide example for raster suitability analysis." },
    { id: "05", slug: "modelbuilder", title: "ModelBuilder Automation", teaser: "Make multi-stage geoprocessing repeatable through a visual workflow.", tools: "ModelBuilder · Feature to Raster · Euclidean Distance · Raster Calculator", why: "Make multi-stage geoprocessing repeatable through a visual workflow.", application: "Translate a four-factor land-suitability model into reusable connected processing steps.", skills: ["Connect inputs, spatial tools, and derived outputs", "Automate raster conversion, proximity, and weighting", "Revise parameters and rerun a consistent workflow"], image: "public/assets/gis-skills/skill-05.webp", alt: "Instructional course-slide example for ModelBuilder automation." },
    { id: "06", slug: "hydrology-stream-networks", title: "Hydrology & Stream Networks", teaser: "Derive drainage pathways and ordered stream networks from digital elevation models.", tools: "Fill · Flow Direction · Flow Accumulation · Stream Order · Stream to Feature", why: "Derive drainage pathways and ordered stream networks from digital elevation models.", application: "Build a stream network using DEM-based flow direction, accumulation thresholds, and stream ordering.", skills: ["Fill elevation sinks to support continuous drainage", "Calculate flow direction and upslope contributing area", "Identify and convert stream rasters to vector networks"], image: "public/assets/gis-skills/skill-06.webp", alt: "Instructional course-slide example for hydrology and stream networks." },
    { id: "07", slug: "least-cost-paths-3d", title: "Least-Cost Paths & 3D", teaser: "Compare terrain-aware routes and visualize geographic features in three dimensions.", tools: "Slope · Least Cost Path · Scene · Generate Points Along Lines", why: "Compare terrain-aware routes and visualize geographic features in three dimensions.", application: "Model a hiking trail in Adirondack Park and explore elevated raster and building displays in a 3D scene.", skills: ["Develop movement-cost surfaces from terrain slope", "Trace least-cost routes between specified locations", "Inspect terrain and line or building layers in a 3D scene"], image: "public/assets/gis-skills/skill-07.webp", alt: "Instructional course-slide example for least-cost paths and 3D GIS." },
    { id: "08", slug: "logistic-regression-habitat", title: "Logistic Regression & Habitat", teaser: "Estimate spatial suitability probabilities from environmental predictors.", tools: "Generalized Linear Regression · Logistic Model · Raster Calculator", why: "Estimate spatial suitability probabilities from environmental predictors.", application: "Analyze modeled bear presence and absence using environmental variables to map habitat suitability.", skills: ["Fit a binary-response regression specification", "Read model coefficients, diagnostics, and a confusion matrix", "Apply fitted predictions to environmental raster surfaces"], image: "public/assets/gis-skills/skill-08.webp", alt: "Instructional course-slide example for logistic regression and habitat suitability." },
    { id: "09", slug: "network-analysis-service-areas", title: "Network Analysis & Service Areas", teaser: "Analyze movement along road networks rather than straight-line distance.", tools: "Network Analyst · Route · Closest Facility · Service Area", why: "Analyze movement along road networks rather than straight-line distance.", application: "Explore optimized errand routes, nearest restaurants, and reachable service areas using a Buffalo street network.", skills: ["Build and analyze a connected road network", "Find routes and closest facilities", "Delineate service areas using network travel costs"], image: "public/assets/gis-skills/skill-09.webp", alt: "Instructional course-slide example for network analysis and service areas." },
    { id: "10", slug: "experience-builder", title: "ArcGIS Experience Builder", teaser: "Create a public-facing web app for exploring and summarizing geographic data.", tools: "Experience Builder · Find by Attributes and Location · Aggregate Points · Search Widget", why: "Create a public-facing web app for exploring and summarizing geographic data.", application: "Built a Tonawanda tree-inventory web app; used point aggregation to compare tree densities and added a street-search widget.", skills: ["Connect a web map to an interactive application", "Filter tree records and aggregate points by block group", "Use map layers, legends, basemap galleries, and search for exploration"], image: "public/assets/gis-skills/skill-10.webp", alt: "Screenshot from the submitted student web GIS report showing an ArcGIS Experience Builder application.", appUrl: "https://experience.arcgis.com/experience/1655915c91734971af6a064345f44a69" }
  ],
  activity: {
    name: "NONGAR",
    affiliation: "Shahjalal University of Science and Technology, Bangladesh",
    motto: "Break the Barrier Through the Rhythm of Culture.",
    logo: "public/assets/activities/nongar/nongar-logo.jpg",
    established: "2003",
    roles: ["General Member", "Executive Committee Member", "Assistant General Secretary"],

    purpose: "Founded in 2003 with the motto “Break the Barrier Through the Rhythm of Culture,” NONGAR is a student-led organization that brings people together through music and artistic expression. Beyond organizing concerts and promoting rock music on campus, NONGAR has consistently used cultural activities to support humanitarian causes, creating shared spaces where creativity and social responsibility intersect.",
    roleDescription: "I initially joined NONGAR as a General Member, actively participating in the organization’s cultural initiatives. I later served as an Executive Committee Member and then as Assistant General Secretary, helping to coordinate our community outreach and cultural programs.",
    charity: {
      name: "NEPHROSIA Charity Concert",
      date: "November 2, 2019",
      amount: "BDT 215,852",
      description: "A defining moment in my time with NONGAR was the NEPHROSIA charity concert. We organized the event to support a fellow SUST student facing a medical crisis. Through collective effort, ticket sales, and community contributions, the organization raised BDT 215,852 and handed the funds over for the student’s medical treatment. This was an organization-wide effort that demonstrated the power of our student community coming together for a shared cause.",
      url: "https://www.sylhetview24.net/news/details/Sylhet/164282"
    },
    reflection: "Being part of NONGAR profoundly shaped my understanding of collective action, community participation, and the social value of cultural organizations. It demonstrated how shared cultural interests can bridge gaps, strengthen social connections, and rapidly mobilize support for individuals facing difficult circumstances. This experience remains a cornerstone of my personal development and informs my broader interest in how communities build social infrastructure and respond collectively to shared challenges.",
    photos: [
      { src: "public/assets/activities/nongar/n3-event.webp", alt: "Large NONGAR event gathering on an indoor stage; a Shahjalal University Photographers’ Association watermark is visible.", caption: "NEPHROSIA Charity Concert. Credit: Shahjalal University Photographers’ Association." },
      { src: "public/assets/activities/nongar/n2-stage.webp", alt: "NONGAR stage performance with musicians and the organization name displayed behind them.", caption: "Cultural expression and community engagement through NONGAR at SUST." },
      { src: "public/assets/activities/nongar/n1-group.webp", alt: "Members of NONGAR gathered in front of a campus event banner.", caption: "Members of NONGAR during a student-led cultural gathering." },
      { src: "public/assets/activities/nongar/n4-anchor.webp", alt: "Red anchor installation photographed at night, representing NONGAR’s Bengali name.", caption: "The red anchor represents NONGAR’s Bengali name, meaning anchor." },
      { src: "public/assets/activities/nongar/n5-music-school.jpg", alt: "Exterior wall and entrance with NONGAR Music School signage.", caption: "NONGAR Music School, SUST." },
      { src: "public/assets/activities/nongar/n6-concert-poster.jpg", alt: "NONGAR members posing with a concert poster during event preparation.", caption: "Members with a NONGAR concert poster." },
      { src: "public/assets/activities/nongar/n7-organizing-week.jpg", alt: "Three NONGAR members beneath an Organizing Week banner at SUST.", caption: "NONGAR members during Organizing Week at SUST." },
      { src: "public/assets/activities/nongar/n8-community-circle.jpg", alt: "NONGAR members seated in a large circle in a campus courtyard.", caption: "A campus gathering with NONGAR members seated together." }
    ],
  },
  cvPdf: "public/docs/Academic_CV.pdf"
};
