import {ProjectCard} from "./ProjectCard.js";

export function generateCardContent() {

		// project CARA Metadata System (the live demo is the public CARA Dashboard, which reads this database; the admin site needs a staff login)
		const projectCara = new ProjectCard("CARA Metadata System", "Extracts questionnaire metadata from PDFs into the PostgreSQL database that the CARA Dashboard reads.", ["R", "Shiny", "PostgreSQL", "Supabase"], "https://github.com/vcu-cara/MATR-PDF-to-DB", "https://daniellecoates.shinyapps.io/CARA_Dashboard/");
		const projectCardCara = projectCara.createCardElement();
		document.querySelector(".grid-container").appendChild(projectCardCara);

		// project Glioma Predictor
		const projectGlioma = new ProjectCard("Glioma Grade Predictor", "Classifies glioma grade from clinical and molecular data.", ["R", "Shiny", "Plotly"], "https://github.com/marjoriekohn/hgen-612-project3", "https://marjoriekohn-ggp.share.connect.posit.cloud/");
		const projectCardGlioma = projectGlioma.createCardElement();
		document.querySelector(".grid-container").appendChild(projectCardGlioma);

		// project invertebrateR (live demo only: the repository is private)
		const projectInvertebrateR = new ProjectCard("invertebrateR", "A co-developed R Shiny app that compares mitochondrial genomes with interactive genetic distance heatmaps.", ["R", "Shiny", "Plotly"], null, "https://invertebrater.shinyapps.io/invertebrateR/");
		const projectCardInvertebrateR = projectInvertebrateR.createCardElement();
		document.querySelector(".grid-container").appendChild(projectCardInvertebrateR);

		// project Pine Beetle Dashboard
		const projectPineBeetle = new ProjectCard("Pine Beetle Dashboard", "Predicting brood tree proximity from pine beetle outbreak data.", ["R", "Plotly"], "https://github.com/marjoriekohn/hgen-612-project2", "https://marjoriekohn-outbreak-predictor.share.connect.posit.cloud");
		const projectCardPineBeetle = projectPineBeetle.createCardElement();
		document.querySelector(".grid-container").appendChild(projectCardPineBeetle);

		// project Public Dataset Analysis
		const projectDatasetAnalysis = new ProjectCard("Public Dataset Analysis", "An analysis of the CDCs Chronic Disease Indicators dataset.", ["R"], "https://github.com/marjoriekohn/Chronic-Disease-Indicators---Analysis", "https://marjoriekohn-cdi-analysis.share.connect.posit.cloud/");
		const projectCardDatasetAnalysis = projectDatasetAnalysis.createCardElement();
		document.querySelector(".grid-container").appendChild(projectCardDatasetAnalysis);

		// project Rosalind
		const projectRosalind = new ProjectCard("Rosalind", "A repository of solutions to bioinformatics coding challenges.", ["Python", "Streamlit"], "https://github.com/marjoriekohn/rosalind", "https://marjoriekohn-rosalind.streamlit.app/");
		const projectCardRosalind = projectRosalind.createCardElement();
		document.querySelector(".grid-container").appendChild(projectCardRosalind);

		// project SPTLC3 PheWAS (no links yet: add the repository and report links once they are public)
		const projectPheWAS = new ProjectCard("SPTLC3 PheWAS", "A phenome-wide association study of 8 SPTLC3 variants in the All of Us cohort.", ["Python", "R", "Plotly"], null, null);
		const projectCardPheWAS = projectPheWAS.createCardElement();
		document.querySelector(".grid-container").appendChild(projectCardPheWAS);

		// project Quote Generator
		const projectQuoteGenerator = new ProjectCard("Quotes", "Fetches random quotes from an external API.", ["HTML", "CSS", "TypeScript", "Node.js", "Netlify"], "https://github.com/marjoriekohn/quote-generator", "https://quotes.marjoriekohn.com");
		const projectCardQuoteGenerator = projectQuoteGenerator.createCardElement();
		document.querySelector(".grid-container").appendChild(projectCardQuoteGenerator);

		// project Code Solutions (hidden: a beginner exercise that overlaps with Rosalind)
		// const projectJSFunctions = new ProjectCard("Code Solutions", "A repository of solutions to coding challenges.", ["HTML", "CSS", "Javascript"], "https://github.com/marjoriekohn/code-solutions", "https://codesolutions.marjoriekohn.com");
		// const projectCardJSFunctions = projectJSFunctions.createCardElement();
		// document.querySelector(".grid-container").appendChild(projectCardJSFunctions);

		// project Calculator (hidden: a beginner exercise)
		// const projectCalculator = new ProjectCard("Calculator", "A simple calculator built using jQuery.", ["HTML", "CSS", "Javascript"], "https://github.com/marjoriekohn/calculator", "https://calculator.marjoriekohn.com");
		// const projectCardCalculator = projectCalculator.createCardElement();
		// document.querySelector(".grid-container").appendChild(projectCardCalculator);

		// project Ask AI
		// const projectBNFO620 = new ProjectCard("Ask AI", "An asynchronous python program to query AI models.", ["Python"], "https://github.com/marjoriekohn/bnfo620_ai_caller", "https://github.com/marjoriekohn/bnfo620_ai_caller");
		// const projectCardBNFO620 = projectBNFO620.createCardElement();
		// document.querySelector(".grid-container").appendChild(projectCardBNFO620);

		// project Weather
		// const projectByteWeather = new ProjectCard("Weather", "A real-time weather data platform that uses OpenWeather API.", ["HTML", "CSS", "Javascript", "NodeJS"], "https://github.com/marjoriekohn/weather", "https://weather.marjoriekohn.com");
		// const projectCardByteWeather = projectByteWeather.createCardElement();
		// document.querySelector(".grid-container").appendChild(projectCardByteWeather);
}
