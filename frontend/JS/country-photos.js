/**
 * Mapa de fotografias representativas dos países para as cartas do Super Trunfo.
 * Imagens locais armazenadas na pasta IMG, organizadas por código ISO 3166-1 alpha-3.
 * Cada entrada usa o código ISO como chave e aponta para o arquivo local correspondente.
 * Fotografias selecionadas: principais atrações turísticas, monumentos e paisagens icônicas.
 */
const COUNTRY_PHOTOS = {
	// América do Norte
	USA: "IMG/Estados Unidos — USA.jpg",
	CAN: "IMG/Canadá — CAN.jpg",

	// América do Sul
	BRA: "IMG/Brasil — Cristo Redentor.jpg",
	ARG: "IMG/Argentina — ARG.jpg",

	// Europa
	GBR: "IMG/Reino Unido — GBR.jpg",
	DEU: "IMG/Alemanha — DEU.jpg",
	FRA: "IMG/França — Torre Eiffel.jpg",
	ITA: "IMG/Itália — Coliseu.jpg",
	ESP: "IMG/Espanha — ESP.jpg",
	PRT: "IMG/Portugal — PRT.jpg",
	NLD: "IMG/Países Baixos — NLD.jpg",
	CHE: "IMG/Suíça — CHE.jpg",
	AUT: "IMG/Áustria — AUT.jpg",
	SWE: "IMG/Suécia — SWE.jpg",
	NOR: "IMG/Noruega — NOR.jpg",
	DNK: "IMG/Dinamarca — DNK.jpg",
	FIN: "IMG/Finlândia — FIN.jpg",
	BEL: "IMG/Bélgica — BEL.jpg",
	IRL: "IMG/Irlanda — IRL.jpg",
	GRC: "IMG/Grécia — GRC.jpg",
	POL: "IMG/Polônia — POL.jpg",
	TUR: "IMG/Türkiye — TUR.jpg",
	RUS: "IMG/Rússia — RUS.jpg",
	LUX: "IMG/Luxemburgo — LUX.jpg",
	MCO: "IMG/Mônaco — MCO.jpg",
	ISL: "IMG/Islândia — ISL.jpg",

	// Ásia
	CHN: "IMG/China — Grande Muralha.jpg",
	JPN: "IMG/Japão — Monte Fuji.jpg",
	KOR: "IMG/Coreia do Sul — KOR.jpg",
	IND: "IMG/Índia — Taj Mahal.jpg",
	THA: "IMG/Tailândia — THA.jpg",
	SGP: "IMG/Singapura — SGP.jpg",
	MYS: "IMG/Malásia — MYS.jpg",
	ARE: "IMG/Emirados Árabes Unidos — ARE.jpg",
	SAU: "IMG/Arábia Saudita — SAU.jpg",
	ISR: "IMG/Israel — ISR.jpg",
	EGY: "IMG/Egito — EGY.jpg",
	QAT: "IMG/Catar — QAT.jpg",

	// Oceania
	AUS: "IMG/Austrália — AUS.jpg",
	NZL: "IMG/Nova Zelândia — NZL.jpg"
};

/**
 * Retorna o caminho local da foto de um país pelo código ISO.
 * @param {string} countryCode - Código ISO 3166-1 alpha-3 (ex: "BRA")
 * @returns {string} Caminho relativo da imagem ou fallback genérico
 */
function getCountryPhoto(countryCode) {
	return COUNTRY_PHOTOS[countryCode] || "IMG/imt-logo.png";
}

/**
 * Retorna a URL da bandeira via flagcdn.
 * @param {string} flagCode - Código de 2 letras (ex: "br")
 * @returns {string} URL da bandeira
 */
function getFlagUrl(flagCode) {
	if (!flagCode) return "";
	return `https://flagcdn.com/w160/${flagCode}.png`;
}

// Exportar para uso global
if (typeof window !== "undefined") {
	window.COUNTRY_PHOTOS = COUNTRY_PHOTOS;
	window.getCountryPhoto = getCountryPhoto;
	window.getFlagUrl = getFlagUrl;
}