// DS blancs de thermodynamique : exercices de calcul de type TD (données fournies dans l'énoncé).
// Format : [points, énoncé, [bonne réponse, faux1, faux2, faux3], explication]
// Constantes : R = 8,314 J·mol⁻¹·K⁻¹ ; σ = 5,67×10⁻⁸ W·m⁻²·K⁻⁴ ; air : γ = 1,4, M = 29 g·mol⁻¹.
const BANK = [];

BANK.push({id:'t1', title:'Transferts thermiques', sub:'Conduction, murs composites, convection, rayonnement', qs:[
[2,"Un mur plan de béton (λ = 1,0 W·m⁻¹·K⁻¹) de 12 m² et 20 cm d'épaisseur sépare deux ambiances à 15 K d'écart, en régime stationnaire. Quel flux le traverse ?",
 ["900 W","90 W","9 000 W","36 W"],
 "Φ = λ·S·ΔT / e = 1,0 × 12 × 15 / 0,20 = 900 W. Attention à convertir l'épaisseur en mètres."],
[3,"Un mur de 10 m² est formé d'une brique (e = 20 cm, λ = 0,8 W·m⁻¹·K⁻¹) accolée à un isolant (e = 10 cm, λ = 0,04 W·m⁻¹·K⁻¹). L'écart de température entre les deux faces est de 30 K. Quel flux traverse la paroi ?",
 ["Environ 109 W","Environ 120 W","Environ 1 200 W","Environ 10,9 W"],
 "R_brique = 0,2/(0,8×10) = 0,025 K/W ; R_isolant = 0,1/(0,04×10) = 0,25 K/W. En série : R = 0,275 K/W, Φ = 30/0,275 ≈ 109 W. 120 W ne tient compte que de l'isolant, 1 200 W que de la brique."],
[3,"Même paroi (brique + isolant, flux ≈ 109 W). La face côté brique est à 20 °C et la face côté isolant à −10 °C. Quelle est la température à l'interface brique / isolant ?",
 ["Environ 17,3 °C","Environ 5,0 °C","Environ 2,7 °C","Environ 7,3 °C"],
 "La chute de température dans la brique vaut R_brique × Φ = 0,025 × 109 ≈ 2,7 K, donc T_interface = 20 − 2,7 ≈ 17,3 °C. L'essentiel de la chute a lieu dans l'isolant, de plus forte résistance."],
[2,"Une plaque de 2 m² à 60 °C échange avec de l'air à 20 °C par convection, avec h = 15 W·m⁻²·K⁻¹. Quelle puissance est cédée à l'air ?",
 ["1 200 W","600 W","30 W","12 000 W"],
 "Loi de Newton : Φ = h·S·(T_paroi − T_air) = 15 × 2 × 40 = 1 200 W."],
[3,"Une paroi (λ = 1,2 W·m⁻¹·K⁻¹, e = 30 cm) sépare un intérieur à 20 °C (h_int = 8 W·m⁻²·K⁻¹) d'un extérieur à −5 °C (h_ext = 25 W·m⁻²·K⁻¹). Quel est le flux surfacique en régime stationnaire ?",
 ["Environ 60 W·m⁻²","Environ 100 W·m⁻²","Environ 6 W·m⁻²","Environ 2,4 W·m⁻²"],
 "Résistances surfaciques en série : 1/8 + 0,3/1,2 + 1/25 = 0,125 + 0,25 + 0,04 = 0,415 m²·K/W, soit U ≈ 2,41 W·m⁻²·K⁻¹. Flux = U × 25 ≈ 60 W·m⁻². 100 W·m⁻² oublie les deux couches de convection."],
[2,"Un corps noir de 0,5 m² est à 500 K. Quelle puissance rayonne-t-il (σ = 5,67×10⁻⁸ W·m⁻²·K⁻⁴) ?",
 ["Environ 1,77 kW","Environ 3,54 kW","Environ 0,89 kW","Environ 17,7 kW"],
 "Loi de Stefan : Φ = S·σ·T⁴ = 0,5 × 5,67×10⁻⁸ × 500⁴ ≈ 1 772 W. Penser à la surface S et à la puissance 4."],
[3,"Un corps gris d'émissivité 0,8 et de surface 1 m², à 400 K, est placé dans une enceinte à 300 K. Quel flux net rayonne-t-il ?",
 ["Environ 794 W","Environ 992 W","Environ 1 161 W","Environ 4,5 W"],
 "Φ = ε·S·σ·(T⁴ − Te⁴) = 0,8 × 5,67×10⁻⁸ × (2,56×10¹⁰ − 8,1×10⁹) ≈ 794 W. 992 W oublie ε ; 1 161 W oublie l'absorption du milieu ; 4,5 W prend (T − Te)⁴."],
[2,"Le filament d'une lampe à incandescence est à 2 900 K. À quelle longueur d'onde son émission est-elle maximale (loi de Wien : λmax·T = 2,90×10⁻³ m·K) ?",
 ["Environ 1,0 µm","Environ 0,5 µm","Environ 10 µm","Environ 0,1 µm"],
 "λmax = 2,90×10⁻³ / 2 900 = 1,0×10⁻⁶ m : dans l'infrarouge proche, ce qui explique le mauvais rendement lumineux des lampes à incandescence."]
]});

BANK.push({id:'t2', title:'Gaz parfaits et mélanges', sub:'Équation d\'état, masse volumique, pressions partielles', qs:[
[2,"Quelle quantité de gaz parfait contient un récipient de 10 L à 2 bar et 300 K (R = 8,314) ?",
 ["Environ 0,80 mol","Environ 0,080 mol","Environ 8,0 mol","Environ 0,40 mol"],
 "n = PV/(RT) = 2×10⁵ × 0,010 / (8,314 × 300) ≈ 0,80 mol. 10 L = 0,010 m³ et 2 bar = 2×10⁵ Pa."],
[3,"Un mélange de 2 kg de N₂ (28 g·mol⁻¹) et 1 kg d'O₂ (32 g·mol⁻¹) est sous 2 bar au total. Quelle est la pression partielle de l'O₂ ?",
 ["Environ 0,61 bar","Environ 0,67 bar","Environ 0,31 bar","Environ 1,39 bar"],
 "n_N₂ = 71,4 mol, n_O₂ = 31,25 mol, x_O₂ = 0,304. p_O₂ = x·P = 0,61 bar. 0,67 bar utilise la fraction massique au lieu de la fraction molaire."],
[2,"Quelle est la masse volumique de l'air (M = 29 g·mol⁻¹) à 20 °C sous 1,013 bar ?",
 ["Environ 1,21 kg·m⁻³","Environ 1,29 kg·m⁻³","Environ 0,83 kg·m⁻³","Environ 12,1 kg·m⁻³"],
 "ρ = P·M/(R·T) = 101 300 × 0,029 / (8,314 × 293,15) ≈ 1,21 kg·m⁻³. La valeur 1,29 correspond à 0 °C."]
]});

BANK.push({id:'t3', title:'Premier principe', sub:'Transformations d\'un gaz parfait, calorimétrie, chaleur latente', qs:[
[2,"1 mol de gaz parfait à 300 K se détend de façon isotherme et réversible de 10 L à 20 L. Quel travail reçoit-il ?",
 ["Environ −1,73 kJ","Environ +1,73 kJ","Environ −2,49 kJ","Environ −0,75 kJ"],
 "W = −nRT·ln(V2/V1) = −8,314 × 300 × ln 2 ≈ −1 729 J : le gaz fournit du travail (signe négatif). Q = +1,73 kJ puisque ΔU = 0."],
[3,"De l'air (γ = 1,4) à 300 K et 1 bar est comprimé de façon adiabatique réversible jusqu'à 5 bar. Quelle est la température finale ?",
 ["Environ 475 K","Environ 571 K","Environ 1 500 K","Environ 300 K"],
 "T2 = T1·(P2/P1)^((γ−1)/γ) = 300 × 5^0,2857 ≈ 475 K. 571 K vient de l'exposant 0,4 au lieu de (γ−1)/γ."],
[3,"Pour cette compression adiabatique réversible de 1 mol d'air (Cv = 5R/2) de 300 K à 475 K, quel travail est reçu ?",
 ["Environ +3,64 kJ","Environ +5,10 kJ","Environ −3,64 kJ","Environ +1,46 kJ"],
 "Q = 0 donc W = ΔU = n·Cv·ΔT = 20,79 × 175 ≈ 3,64 kJ. Le travail est reçu (compression) donc positif. 5,10 kJ utilise Cp au lieu de Cv."],
[2,"2 mol de gaz parfait diatomique sont chauffées de 300 K à 400 K à pression constante. Quelle est la variation d'énergie interne ?",
 ["Environ 4,16 kJ","Environ 5,82 kJ","Environ 1,66 kJ","Environ 2,08 kJ"],
 "ΔU = n·Cv·ΔT = 2 × (5R/2) × 100 ≈ 4 157 J. 5,82 kJ est la chaleur Q = ΔH = n·Cp·ΔT."],
[2,"Pour la même transformation (2 mol de gaz parfait diatomique, 300 K à 400 K, isobare), quel est le travail reçu par le gaz ?",
 ["Environ −1,66 kJ","Environ +1,66 kJ","Environ −4,16 kJ","Environ −5,82 kJ"],
 "W = −P·ΔV = −nR·ΔT = −2 × 8,314 × 100 ≈ −1 663 J (le gaz se dilate, il fournit du travail). Vérification : ΔU = Q + W = 5,82 − 1,66 = 4,16 kJ."],
[2,"Un gaz initialement à 1 bar et 10 L est comprimé brutalement par une pression extérieure constante de 3 bar jusqu'à 4 L. Quel travail reçoit-il ?",
 ["+1,8 kJ","−1,8 kJ","+0,6 kJ","+18 kJ"],
 "W = −Pe·ΔV = −3×10⁵ × (4×10⁻³ − 10×10⁻³) = +1 800 J. On utilise la pression extérieure, pas la pression initiale du gaz (qui donnerait 0,6 kJ)."],
[3,"On plonge 0,5 kg de cuivre (c = 385 J·kg⁻¹·K⁻¹) à 200 °C dans 1 kg d'eau (c = 4 180 J·kg⁻¹·K⁻¹) à 20 °C, dans un calorimètre isolé. Quelle est la température d'équilibre ?",
 ["Environ 28 °C","Environ 110 °C","Environ 38 °C","Environ 20 °C"],
 "Σ m·c·(T − Ti) = 0 donne T = (0,5×385×200 + 1×4180×20)/(0,5×385 + 4180) ≈ 27,9 °C. La capacité de l'eau domine largement."],
[2,"Quelle chaleur faut-il fournir pour fondre 2 kg de glace à 0 °C (L = 334 kJ·kg⁻¹) puis chauffer l'eau obtenue jusqu'à 20 °C (c = 4,18 kJ·kg⁻¹·K⁻¹) ?",
 ["Environ 835 kJ","Environ 668 kJ","Environ 167 kJ","Environ 1 003 kJ"],
 "Q = m·L + m·c·ΔT = 2 × 334 + 2 × 4,18 × 20 = 668 + 167 ≈ 835 kJ. Les deux étapes s'ajoutent."]
]});

BANK.push({id:'t4', title:'Entropie', sub:'Variations d\'entropie, entropie créée, mélanges', qs:[
[2,"1 mol de gaz parfait se détend de façon isotherme de V à 3V. Quelle est sa variation d'entropie ?",
 ["Environ +9,13 J·K⁻¹","Environ +27,4 J·K⁻¹","Environ +3,97 J·K⁻¹","0"],
 "ΔS = nR·ln(V2/V1) = 8,314 × ln 3 ≈ 9,13 J·K⁻¹. La température constante n'implique pas une entropie constante."],
[3,"1 kg d'eau à 80 °C est refroidi à 20 °C au contact d'un thermostat à 20 °C (c = 4 180 J·kg⁻¹·K⁻¹). Quelle entropie est créée ?",
 ["Environ +77 J·K⁻¹","Environ +778 J·K⁻¹","Environ +855 J·K⁻¹","Environ −77 J·K⁻¹"],
 "ΔS_eau = mc·ln(293/353) ≈ −778 J·K⁻¹ ; ΔS_thermostat = Q/T = 250 800/293,15 ≈ +855 J·K⁻¹. Somme : +77 J·K⁻¹, positive comme il se doit."],
[2,"On chauffe 2 mol de gaz parfait diatomique (Cp = 7R/2) de 300 K à 600 K, à pression constante. Quelle est la variation d'entropie ?",
 ["Environ +40,3 J·K⁻¹","Environ +20,2 J·K⁻¹","Environ +58,2 J·K⁻¹","Environ +80,7 J·K⁻¹"],
 "ΔS = n·Cp·ln(T2/T1) = 2 × 29,1 × ln 2 ≈ 40,3 J·K⁻¹. 58,2 est n·Cp·ΔT/T1 (sans logarithme)."],
[3,"On mélange 1 kg d'eau à 80 °C et 1 kg d'eau à 20 °C dans un récipient adiabatique (température finale 50 °C, c = 4 180). Quelle est la variation d'entropie de l'ensemble ?",
 ["Environ +36 J·K⁻¹","0","Environ −36 J·K⁻¹","Environ +4 180 J·K⁻¹"],
 "ΔS = mc·[ln(323/353) + ln(323/293)] ≈ 4 180 × 0,0087 ≈ +36 J·K⁻¹. Le mélange est irréversible, donc ΔS > 0 pour ce système isolé."]
]});

BANK.push({id:'t5', title:'Machines dithermes', sub:'Efficacité de Carnot, rendement, machines frigorifiques, pompes à chaleur', qs:[
[2,"Quelle est l'efficacité d'un moteur de Carnot fonctionnant entre une source chaude à 500 °C et une source froide à 30 °C ?",
 ["Environ 0,61","Environ 0,94","Environ 0,39","Environ 0,06"],
 "ξ = 1 − TF/Tc avec des kelvins : 1 − 303,15/773,15 ≈ 0,61. 0,94 est l'erreur classique en °C."],
[3,"Un moteur reçoit 200 kJ de la source chaude (700 K), fournit 50 kJ de travail et rejette le reste à la source froide (300 K). Quel est son rendement (efficacité réelle / efficacité de Carnot) ?",
 ["Environ 0,44","Environ 0,25","Environ 0,57","Environ 2,29"],
 "ξ = 50/200 = 0,25 ; ξ_Carnot = 1 − 300/700 = 0,571 ; η = 0,25/0,571 ≈ 0,44. 0,25 est l'efficacité, 0,57 celle de Carnot."],
[3,"Un réfrigérateur de Carnot extrait 2 kW d'un local à −10 °C et rejette la chaleur à 30 °C. Quelle puissance mécanique consomme-t-il ?",
 ["Environ 0,30 kW","Environ 13,2 kW","Environ 0,76 kW","Environ 2,30 kW"],
 "ξ = TF/(Tc − TF) = 263,15/40 ≈ 6,58 ; W = QF/ξ = 2/6,58 ≈ 0,30 kW. 13,2 kW multiplierait au lieu de diviser."],
[3,"Une pompe à chaleur de Carnot prélève de la chaleur à 5 °C et chauffe à 35 °C avec une puissance utile de 10 kW. Quelle puissance électrique absorbe-t-elle ?",
 ["Environ 0,97 kW","Environ 1,08 kW","Environ 3,0 kW","Environ 10,3 kW"],
 "ξ_PAC = Tc/(Tc − TF) = 308,15/30 ≈ 10,27 ; W = 10/10,27 ≈ 0,97 kW. 1,08 kW utilise l'efficacité frigorifique 9,27 au lieu de celle de la pompe à chaleur."],
[2,"Un cycle ditherme échange Qc = +1 000 J avec une source à 500 K et QF = −500 J avec une source à 300 K. Que peut-on en conclure ?",
 ["Il est impossible : Qc/Tc + QF/TF > 0","Il est réversible : Qc/Tc + QF/TF = 0","Il est irréversible mais possible : Qc/Tc + QF/TF < 0","Il est réalisable seulement s'il est parcouru en sens inverse"],
 "Qc/Tc + QF/TF = 2 − 1,67 = +0,33 J·K⁻¹ > 0 : l'inégalité de Clausius est violée. Son efficacité 0,5 dépasserait celle de Carnot (0,4)."]
]});

BANK.push({id:'t6', title:'Cycle à vapeur de Rankine', sub:'Pompe, chaudière, turbine, condenseur, efficacité', qs:[
[3,"Cycle de Rankine : liquide saturant à la sortie du condenseur (h₁ = 192 kJ·kg⁻¹, v = 0,001 m³·kg⁻¹, 0,1 bar). La pompe l'amène à 50 bar. Quel est son travail massique ?",
 ["Environ 5 kJ·kg⁻¹","Environ 5 000 kJ·kg⁻¹","Environ 0,005 kJ·kg⁻¹","Environ 50 kJ·kg⁻¹"],
 "Liquide incompressible : w = v·ΔP = 0,001 × (50 − 0,1)×10⁵ ≈ 4 990 J·kg⁻¹ ≈ 5 kJ·kg⁻¹, soit h₂ ≈ 197 kJ·kg⁻¹."],
[3,"Même cycle : la chaudière fournit de la vapeur à h₃ = 3 400 kJ·kg⁻¹, la turbine l'amène (détente isentropique) à h₄ = 2 200 kJ·kg⁻¹, et h₂ = 197 kJ·kg⁻¹. Quelle est l'efficacité du cycle ?",
 ["Environ 0,37","Environ 0,63","Environ 0,35","Environ 0,56"],
 "q_chaudière = h₃ − h₂ = 3 203 ; w_turbine = 1 200 ; w_pompe = 5 ; ξ = (1 200 − 5)/3 203 ≈ 0,37. 0,63 est le rapport q_condenseur/q_chaudière ; 0,35 oublie la pompe et prend h₃ au dénominateur."],
[3,"Pour obtenir 10 MW de puissance nette avec ce cycle (travail net ≈ 1 195 kJ·kg⁻¹), quel débit de vapeur faut-il ?",
 ["Environ 8,4 kg·s⁻¹","Environ 3,1 kg·s⁻¹","Environ 0,12 kg·s⁻¹","Environ 84 kg·s⁻¹"],
 "ṁ = P_nette / w_net = 10 000 kW / 1 195 kJ·kg⁻¹ ≈ 8,4 kg·s⁻¹."],
[2,"La turbine réelle du cycle précédent sort à h₄ = 2 400 kJ·kg⁻¹ au lieu de 2 200 (détente idéale). Quel est son rendement isentropique ?",
 ["Environ 0,83","Environ 0,92","Environ 0,17","Environ 1,20"],
 "η_s = w_réel / w_isentropique = (3 400 − 2 400)/(3 400 − 2 200) = 1 000/1 200 ≈ 0,83."],
[2,"Dans ce même cycle, quelle chaleur massique est cédée au condenseur (le fluide ressort à h₁ = 192 kJ·kg⁻¹ après la turbine idéale à 2 200) ?",
 ["Environ 2 008 kJ·kg⁻¹","Environ 1 200 kJ·kg⁻¹","Environ 2 392 kJ·kg⁻¹","Environ 3 203 kJ·kg⁻¹"],
 "|q_condenseur| = h₄ − h₁ = 2 200 − 192 = 2 008 kJ·kg⁻¹. Bilan : 3 203 reçus = 1 195 de travail net + 2 008 cédés."]
]});

BANK.push({id:'t7', title:'Moteurs thermiques', sub:'Cycles d\'Otto et de Brayton, taux de compression', qs:[
[2,"Quel est le rendement théorique d'un cycle d'Otto de taux de compression 10 (γ = 1,4) ?",
 ["Environ 0,60","Environ 0,40","Environ 0,90","Environ 0,71"],
 "η = 1 − 1/a^(γ−1) = 1 − 10^(−0,4) ≈ 0,60. 0,40 est la valeur de 10^(−0,4) lui-même."],
[2,"Dans ce moteur (a = 10), l'air est aspiré à 300 K. Quelle est sa température en fin de compression adiabatique réversible ?",
 ["Environ 754 K","Environ 3 000 K","Environ 1 200 K","Environ 480 K"],
 "T2 = T1·a^(γ−1) = 300 × 10^0,4 ≈ 754 K."],
[2,"Un cylindre a une cylindrée de 500 cm³ et un volume mort de 55 cm³. Quel est son taux de compression volumétrique ?",
 ["Environ 10,1","Environ 9,1","Environ 8,1","Environ 0,11"],
 "a = (V_cylindrée + V_mort)/V_mort = 555/55 ≈ 10,1. 9,1 s'obtient en oubliant le volume mort au numérateur."],
[2,"Quel est le rendement théorique d'un cycle de Brayton de rapport de pression 8 (γ = 1,4) ?",
 ["Environ 0,45","Environ 0,55","Environ 0,88","Environ 0,13"],
 "η = 1 − r^(−(γ−1)/γ) = 1 − 8^(−0,2857) = 1 − 0,552 ≈ 0,45."],
[3,"Turbine à gaz idéale (cp = 1,005 kJ·kg⁻¹·K⁻¹) : air aspiré à 300 K, r = 8, température d'entrée turbine 1 200 K. Quel est le travail net massique ?",
 ["Environ 296 kJ·kg⁻¹","Environ 540 kJ·kg⁻¹","Environ 245 kJ·kg⁻¹","Environ 785 kJ·kg⁻¹"],
 "T2 = 300×8^0,2857 ≈ 543 K ; T4 = 1 200/1,811 ≈ 663 K. w_turbine = 1,005 × 537 ≈ 540 ; w_compresseur = 1,005 × 243 ≈ 245 ; net ≈ 296 kJ·kg⁻¹."]
]});

BANK.push({id:'t8', title:'Froid industriel', sub:'Cycle à compression de vapeur, efficacité, débit', qs:[
[3,"Machine frigorifique à compression de vapeur : sortie évaporateur h₁ = 400 kJ·kg⁻¹, sortie compresseur h₂ = 440, sortie condenseur (liquide saturé) h₃ = 250. La détente est isenthalpique. Quelle est l'efficacité frigorifique ?",
 ["3,75","4,75","0,27","11"],
 "q_F = h₁ − h₄ = 400 − 250 = 150 ; w = h₂ − h₁ = 40 ; ξ = 150/40 = 3,75. 4,75 est l'efficacité en pompe à chaleur."],
[3,"Avec les mêmes enthalpies, quelle est l'efficacité de cette machine utilisée comme pompe à chaleur ?",
 ["4,75","3,75","0,21","5,5"],
 "ξ_PAC = |q_c|/w = (h₂ − h₃)/(h₂ − h₁) = 190/40 = 4,75, soit toujours 1 + ξ_frigo."],
[3,"Cette machine doit extraire 3 kW de froid. Quel débit de fluide frigorigène doit-elle assurer ?",
 ["0,020 kg·s⁻¹","0,075 kg·s⁻¹","0,016 kg·s⁻¹","0,20 kg·s⁻¹"],
 "ṁ = Φ_F / q_F = 3 / 150 = 0,020 kg·s⁻¹. 0,075 divise par le travail au lieu de la chaleur absorbée."],
[3,"Pour ce même débit, quelle est la puissance du compresseur ?",
 ["0,80 kW","3,0 kW","0,60 kW","0,63 kW"],
 "P = ṁ·w = 0,020 × 40 = 0,80 kW. Vérification : 3 kW / 3,75 = 0,80 kW."],
[3,"Après la détente isenthalpique (h = 250 kJ·kg⁻¹), le fluide est à basse pression, où h_liquide = 200 et h_vapeur = 400 kJ·kg⁻¹. Quel est le titre en vapeur ?",
 ["0,25","0,75","0,125","0,625"],
 "x = (h − h_L)/(h_V − h_L) = (250 − 200)/(400 − 200) = 0,25 : un quart de la masse se vaporise dans le détendeur."]
]});
