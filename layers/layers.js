var wms_layers = [];

var lyr_ZKLADNMAPAR_0 = new ol.layer.Tile({
                            source: new ol.source.TileWMS(({
                              url: "https://ags.cuzk.gov.cz/arcgis1/services/ZTM/ZTM25/MapServer/WMSServer",
                              attributions: ' ',
                              params: {
                                "LAYERS": "0",
                                "TILED": "true",
                                "VERSION": "1.3.0"},
                            })),
                            title: 'ZÁKLADNÍ MAPA ČR ',
                            opacity: 0.700000,
                            
                            
                          });
              wms_layers.push([lyr_ZKLADNMAPAR_0, 0]);
var format_PPOpolygony_1 = new ol.format.GeoJSON();
var features_PPOpolygony_1 = format_PPOpolygony_1.readFeatures(json_PPOpolygony_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PPOpolygony_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PPOpolygony_1.addFeatures(features_PPOpolygony_1);
var lyr_PPOpolygony_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PPOpolygony_1, 
                style: style_PPOpolygony_1,
                popuplayertitle: 'PPO - polygony',
                interactive: true,
    title: 'PPO - polygony<br />\
    <img src="styles/legend/PPOpolygony_1_0.png" /> Blíže nespecifikovaná PPO (UAP)<br />\
    <img src="styles/legend/PPOpolygony_1_1.png" /> Inundace<br />\
    <img src="styles/legend/PPOpolygony_1_2.png" /> Mobilní hrazení<br />\
    <img src="styles/legend/PPOpolygony_1_3.png" /> Nádrž<br />\
    <img src="styles/legend/PPOpolygony_1_4.png" /> Odvodnění ploch s regulací odtoku<br />\
    <img src="styles/legend/PPOpolygony_1_5.png" /> Ohrázování<br />\
    <img src="styles/legend/PPOpolygony_1_6.png" /> Organizační<br />\
    <img src="styles/legend/PPOpolygony_1_7.png" /> Příčné překážky<br />\
    <img src="styles/legend/PPOpolygony_1_8.png" /> revitalizace<br />\
    <img src="styles/legend/PPOpolygony_1_9.png" /> Revitalizace<br />\
    <img src="styles/legend/PPOpolygony_1_10.png" /> Úprava koryta toku<br />\
    <img src="styles/legend/PPOpolygony_1_11.png" /> Zdi<br />\
    <img src="styles/legend/PPOpolygony_1_12.png" /> Zkapacitnění<br />\
    <img src="styles/legend/PPOpolygony_1_13.png" /> Zpomalení odtoku, retence<br />\
    <img src="styles/legend/PPOpolygony_1_14.png" /> <br />' });
var format_PPOlinie_2 = new ol.format.GeoJSON();
var features_PPOlinie_2 = format_PPOlinie_2.readFeatures(json_PPOlinie_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PPOlinie_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PPOlinie_2.addFeatures(features_PPOlinie_2);
var lyr_PPOlinie_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PPOlinie_2, 
                style: style_PPOlinie_2,
                popuplayertitle: 'PPO - linie',
                interactive: true,
    title: 'PPO - linie<br />\
    <img src="styles/legend/PPOlinie_2_0.png" /> Inundace<br />\
    <img src="styles/legend/PPOlinie_2_1.png" /> Mobilní hrazení<br />\
    <img src="styles/legend/PPOlinie_2_2.png" /> Nádrž<br />\
    <img src="styles/legend/PPOlinie_2_3.png" /> Odvodnění ploch s regulací odtoku<br />\
    <img src="styles/legend/PPOlinie_2_4.png" /> Ohrázování<br />\
    <img src="styles/legend/PPOlinie_2_5.png" /> Organizační<br />\
    <img src="styles/legend/PPOlinie_2_6.png" /> Příčné překážky<br />\
    <img src="styles/legend/PPOlinie_2_7.png" /> Revitalizace<br />\
    <img src="styles/legend/PPOlinie_2_8.png" /> Úprava koryta toku<br />\
    <img src="styles/legend/PPOlinie_2_9.png" /> Zdi<br />\
    <img src="styles/legend/PPOlinie_2_10.png" /> Zkapacitnění<br />\
    <img src="styles/legend/PPOlinie_2_11.png" /> Zpomalení odtoku, retence<br />\
    <img src="styles/legend/PPOlinie_2_12.png" /> <br />' });
var format_PPObody_3 = new ol.format.GeoJSON();
var features_PPObody_3 = format_PPObody_3.readFeatures(json_PPObody_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PPObody_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PPObody_3.addFeatures(features_PPObody_3);
var lyr_PPObody_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PPObody_3, 
                style: style_PPObody_3,
                popuplayertitle: 'PPO - body',
                interactive: true,
    title: 'PPO - body<br />\
    <img src="styles/legend/PPObody_3_0.png" /> Mobilní hrazení<br />\
    <img src="styles/legend/PPObody_3_1.png" /> Nádrž<br />\
    <img src="styles/legend/PPObody_3_2.png" /> Odvodnění ploch s regulací odtoku<br />\
    <img src="styles/legend/PPObody_3_3.png" /> Ohrázování<br />\
    <img src="styles/legend/PPObody_3_4.png" /> Organizační<br />\
    <img src="styles/legend/PPObody_3_5.png" /> Příčné překážky<br />\
    <img src="styles/legend/PPObody_3_6.png" /> Revitalizace<br />\
    <img src="styles/legend/PPObody_3_7.png" /> Úprava koryta toku<br />\
    <img src="styles/legend/PPObody_3_8.png" /> Zkapacitnění<br />\
    <img src="styles/legend/PPObody_3_9.png" /> Zpomalení odtoku, retence<br />\
    <img src="styles/legend/PPObody_3_10.png" /> <br />' });
var format_sekysvznamnmpovrizikem_4 = new ol.format.GeoJSON();
var features_sekysvznamnmpovrizikem_4 = format_sekysvznamnmpovrizikem_4.readFeatures(json_sekysvznamnmpovrizikem_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_sekysvznamnmpovrizikem_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_sekysvznamnmpovrizikem_4.addFeatures(features_sekysvznamnmpovrizikem_4);
var lyr_sekysvznamnmpovrizikem_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_sekysvznamnmpovrizikem_4, 
                style: style_sekysvznamnmpovrizikem_4,
                popuplayertitle: 'úseky s významným pov. rizikem',
                interactive: true,
                title: '<img src="styles/legend/sekysvznamnmpovrizikem_4.png" /> úseky s významným pov. rizikem'
            });
var format_kraj_5 = new ol.format.GeoJSON();
var features_kraj_5 = format_kraj_5.readFeatures(json_kraj_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_kraj_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_kraj_5.addFeatures(features_kraj_5);
var lyr_kraj_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_kraj_5, 
                style: style_kraj_5,
                popuplayertitle: 'kraj',
                interactive: false,
                title: '<img src="styles/legend/kraj_5.png" /> kraj'
            });

lyr_ZKLADNMAPAR_0.setVisible(true);lyr_PPOpolygony_1.setVisible(true);lyr_PPOlinie_2.setVisible(true);lyr_PPObody_3.setVisible(true);lyr_sekysvznamnmpovrizikem_4.setVisible(true);lyr_kraj_5.setVisible(true);
var layersList = [lyr_ZKLADNMAPAR_0,lyr_PPOpolygony_1,lyr_PPOlinie_2,lyr_PPObody_3,lyr_sekysvznamnmpovrizikem_4,lyr_kraj_5];
lyr_PPOpolygony_1.set('fieldAliases', {'ID_OP': 'ID_OP', 'NAZEV': 'NAZEV', 'TYP_PPO': 'TYP_PPO', 'GIS_ID_PPO': 'GIS_ID_PPO', 'GIS_ID_P_1': 'GIS_ID_P_1', 'GIS_ID_P_2': 'GIS_ID_P_2', 'GIS_ID_P_4': 'GIS_ID_P_4', 'GIS_ID_P_5': 'GIS_ID_P_5', 'GIS_ID_P_6': 'GIS_ID_P_6', });
lyr_PPOlinie_2.set('fieldAliases', {'ID_OP': 'ID_OP', 'NAZEV': 'NAZEV', 'TYP_PPO': 'TYP_PPO', 'GIS_ID_PPO': 'GIS_ID_PPO', 'GIS_ID_P_1': 'GIS_ID_P_1', 'GIS_ID_P_3': 'GIS_ID_P_3', 'GIS_ID_P_4': 'GIS_ID_P_4', 'GIS_ID_P_5': 'GIS_ID_P_5', });
lyr_PPObody_3.set('fieldAliases', {'ID_OP': 'ID_OP', 'NAZEV': 'NAZEV', 'TYP_PPO': 'TYP_PPO', 'GIS_ID_PPO': 'GIS_ID_PPO', 'GIS_ID_P_1': 'GIS_ID_P_1', 'GIS_ID_P_2': 'GIS_ID_P_2', 'GIS_ID_P_3': 'GIS_ID_P_3', 'GIS_ID_P_4': 'GIS_ID_P_4', 'GIS_ID_P_5': 'GIS_ID_P_5', });
lyr_sekysvznamnmpovrizikem_4.set('fieldAliases', {'objectid': 'objectid', 'idvt': 'idvt', 'jev_id': 'jev_id', 'tok_id': 'tok_id', 'naz_tok': 'naz_tok', 'typ_cevt': 'typ_cevt', 'povodi': 'povodi', 'st_length(': 'st_length(', 'ID_USEKU': 'ID_USEKU', });
lyr_kraj_5.set('fieldAliases', {'ID': 'ID', 'KOD_NUTS3': 'KOD_NUTS3', 'NAZEV_NUTS': 'NAZEV_NUTS', });
lyr_PPOpolygony_1.set('fieldImages', {'ID_OP': 'TextEdit', 'NAZEV': 'TextEdit', 'TYP_PPO': 'TextEdit', 'GIS_ID_PPO': 'TextEdit', 'GIS_ID_P_1': 'TextEdit', 'GIS_ID_P_2': 'TextEdit', 'GIS_ID_P_4': 'TextEdit', 'GIS_ID_P_5': 'TextEdit', 'GIS_ID_P_6': 'TextEdit', });
lyr_PPOlinie_2.set('fieldImages', {'ID_OP': 'TextEdit', 'NAZEV': 'TextEdit', 'TYP_PPO': 'TextEdit', 'GIS_ID_PPO': 'TextEdit', 'GIS_ID_P_1': 'TextEdit', 'GIS_ID_P_3': 'TextEdit', 'GIS_ID_P_4': 'TextEdit', 'GIS_ID_P_5': 'TextEdit', });
lyr_PPObody_3.set('fieldImages', {'ID_OP': 'TextEdit', 'NAZEV': 'TextEdit', 'TYP_PPO': 'TextEdit', 'GIS_ID_PPO': 'TextEdit', 'GIS_ID_P_1': 'TextEdit', 'GIS_ID_P_2': 'TextEdit', 'GIS_ID_P_3': 'TextEdit', 'GIS_ID_P_4': 'TextEdit', 'GIS_ID_P_5': 'TextEdit', });
lyr_sekysvznamnmpovrizikem_4.set('fieldImages', {'objectid': 'TextEdit', 'idvt': 'TextEdit', 'jev_id': 'TextEdit', 'tok_id': 'TextEdit', 'naz_tok': 'TextEdit', 'typ_cevt': 'TextEdit', 'povodi': 'TextEdit', 'st_length(': 'TextEdit', 'ID_USEKU': 'TextEdit', });
lyr_kraj_5.set('fieldImages', {'ID': 'TextEdit', 'KOD_NUTS3': 'TextEdit', 'NAZEV_NUTS': 'TextEdit', });
lyr_PPOpolygony_1.set('fieldLabels', {'ID_OP': 'inline label - visible with data', 'NAZEV': 'inline label - visible with data', 'TYP_PPO': 'inline label - visible with data', 'GIS_ID_PPO': 'hidden field', 'GIS_ID_P_1': 'hidden field', 'GIS_ID_P_2': 'inline label - visible with data', 'GIS_ID_P_4': 'inline label - visible with data', 'GIS_ID_P_5': 'hidden field', 'GIS_ID_P_6': 'hidden field', });
lyr_PPOlinie_2.set('fieldLabels', {'ID_OP': 'inline label - visible with data', 'NAZEV': 'inline label - visible with data', 'TYP_PPO': 'inline label - visible with data', 'GIS_ID_PPO': 'hidden field', 'GIS_ID_P_1': 'hidden field', 'GIS_ID_P_3': 'inline label - visible with data', 'GIS_ID_P_4': 'inline label - visible with data', 'GIS_ID_P_5': 'hidden field', });
lyr_PPObody_3.set('fieldLabels', {'ID_OP': 'inline label - visible with data', 'NAZEV': 'inline label - visible with data', 'TYP_PPO': 'inline label - visible with data', 'GIS_ID_PPO': 'hidden field', 'GIS_ID_P_1': 'hidden field', 'GIS_ID_P_2': 'hidden field', 'GIS_ID_P_3': 'inline label - visible with data', 'GIS_ID_P_4': 'hidden field', 'GIS_ID_P_5': 'hidden field', });
lyr_sekysvznamnmpovrizikem_4.set('fieldLabels', {'objectid': 'hidden field', 'idvt': 'hidden field', 'jev_id': 'hidden field', 'tok_id': 'hidden field', 'naz_tok': 'inline label - visible with data', 'typ_cevt': 'hidden field', 'povodi': 'hidden field', 'st_length(': 'hidden field', 'ID_USEKU': 'hidden field', });
lyr_kraj_5.set('fieldLabels', {'ID': 'hidden field', 'KOD_NUTS3': 'hidden field', 'NAZEV_NUTS': 'hidden field', });
lyr_kraj_5.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});