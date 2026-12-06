/* Contenido de Cumbre Matemática.
   Cada campamento trabaja una técnica:
   - leccion: lección corta de la técnica (opcional, se puede volver a ver).
   - practica / sube: problemas de andamiaje, de menor a mayor dificultad, que preparan el problema de cumbre.
   - cumbre: problemas del CMAT. Los marcados con provisional:true son de reemplazo hasta cargar los problemas reales.
   Cada problema: t = enunciado, r = respuesta (texto o lista de respuestas aceptadas),
   o = alternativas (si no tiene, se responde escribiendo), g = preguntas guía, v = pregunta para revisar.
   Regla: g y v SIEMPRE son preguntas y nunca dicen la respuesta. */
window.CONTENIDO = [
{id:"parejas", nombre:"Sumar en parejas", ico:"num",
 leccion:{idea:"Para sumar muchos números que avanzan de a pasos iguales, junta el primero con el último, el segundo con el penúltimo… Todas las parejas suman lo mismo.",
  ejemplo:"1 + 2 + 3 + 4 + 5 + 6 + 7 + 8",
  pasos:["Parejas: 1 + 8, 2 + 7, 3 + 6, 4 + 5.","Cada pareja suma 9 y hay 4 parejas.","Total: 4 × 9 = 36."],
  cuando:"Úsala cuando veas una suma larga de números que suben siempre lo mismo."},
 practica:[
  {t:"Calcula 1 + 2 + 3 + … + 20.",r:"210",g:["¿Cuánto suma la pareja formada por el primero y el último?","Con 20 números, ¿cuántas parejas puedes formar?"],v:"¿Tu resultado es igual a (cantidad de parejas) × (lo que suma cada pareja)?"},
  {t:"Calcula 2 + 4 + 6 + … + 20.",r:"110",g:["¿Cuántos números hay en esta lista?","¿Cuánto suman el primero y el último?"],v:"¿Contaste bien cuántos números pares hay entre 2 y 20?"},
  {t:"Calcula 11 + 12 + 13 + … + 20.",r:"155",g:["¿Cuántos números hay desde 11 hasta 20?","¿Cuánto suma cada pareja?"],v:"¿Revisaste que la lista tiene 10 números y no 9?"},
  {t:"Calcula 1 + 2 + 3 + … + 100.",r:"5050",g:["¿Cuánto suma 1 + 100? ¿Y 2 + 99?","¿Cuántas parejas hay en total?"],v:"¿Multiplicaste la cantidad de parejas por lo que suma cada una?"}],
 sube:[
  {t:"Calcula 1 + 3 + 5 + … + 19 (los números impares hasta 19).",r:"100",g:["¿Cuántos números impares hay desde 1 hasta 19?","¿Cuánto suma la pareja 1 + 19?"],v:"¿Tu respuesta tiene sentido si comparas con 10 números que valen en promedio 10?"},
  {t:"Una escalera de bloques tiene 1 bloque en la fila de arriba, 2 en la siguiente, 3 en la siguiente, y así hasta 15 bloques en la fila de abajo. ¿Cuántos bloques hay en total?",r:"120",g:["¿Qué suma representa esta escalera?","¿Cómo puedes usar parejas con esa suma?"],v:"¿Comprobaste que hay 15 filas?"},
  {t:"Sumé 1 + 2 + 3 + … hasta cierto número y el resultado fue 78. ¿Hasta qué número sumé?",r:"12",g:["Si sumas hasta 10, ¿cuánto da? ¿Te pasaste o te faltó?","¿Puedes probar con el siguiente número y el siguiente?"],v:"¿Comprobaste sumando de nuevo hasta tu número que da 78?"}],
 cumbre:[
  {provisional:true,t:"La suma de cinco números enteros consecutivos es 100. ¿Cuál es el mayor de ellos?",o:["22","20","24","21"],r:"22",g:["Si los cinco números fueran iguales, ¿cuánto valdría cada uno?","Al formar parejas (primero con último, segundo con cuarto), ¿qué número queda solo al medio?","¿Cuánto mayor que el del medio es el último?"],v:"¿Sumaste tus cinco números para ver si dan 100?"}]},

{id:"contar", nombre:"Contar sin repetir", ico:"set",
 leccion:{idea:"Para contar múltiplos hasta un número, divide y mira cuántas veces cabe completo. Si cuentas dos grupos que se mezclan, súmalos y resta lo que contaste dos veces.",
  ejemplo:"¿Cuántos números del 1 al 12 son múltiplos de 2 o de 3?",
  pasos:["Múltiplos de 2: 12 ÷ 2 = 6. Múltiplos de 3: 12 ÷ 3 = 4.","Los múltiplos de 6 están en los dos grupos: 12 ÷ 6 = 2.","Total: 6 + 4 − 2 = 8."],
  cuando:"Úsala cuando el problema diga «o» entre dos condiciones, o cuando un mismo número pueda caer en dos grupos."},
 practica:[
  {t:"¿Cuántos múltiplos de 4 hay entre 1 y 50?",r:"12",g:["¿Cuántas veces cabe 4 completo en 50?","¿Qué pasa con lo que sobra de la división?"],v:"¿El último múltiplo de 4 de tu cuenta es menor o igual que 50?"},
  {t:"¿Cuántos múltiplos de 7 hay entre 1 y 100?",r:"14",g:["¿Cuál es el múltiplo de 7 más grande que no pasa de 100?","¿Ese múltiplo es 7 por cuánto?"],v:"¿Revisaste que 7 por tu respuesta no se pasa de 100?"},
  {t:"¿Cuántos números entre 1 y 20 son múltiplos de 2 o de 3?",r:"13",g:["¿Cuántos múltiplos de 2 hay? ¿Y de 3?","¿Qué números están en los dos grupos a la vez?"],v:"¿Restaste los números que contaste dos veces?"},
  {t:"En un curso de 30 estudiantes, 18 juegan fútbol, 15 juegan básquetbol y 7 juegan los dos. ¿Cuántos juegan al menos uno de los dos?",r:"26",g:["Si sumas 18 + 15, ¿a quiénes contaste dos veces?","¿Puedes dibujar dos círculos que se cruzan?"],v:"¿Tu número es menor o igual que 30?"}],
 sube:[
  {t:"¿Cuántos múltiplos de 6 hay entre 20 y 80?",r:"10",g:["¿Cuál es el primer múltiplo de 6 después de 20? ¿Y el último antes de 80?","¿Cuántos múltiplos de 6 hay hasta 80, y cuántos hasta 20?"],v:"¿Revisaste si contaste un múltiplo de más o de menos en los extremos?"},
  {t:"En un curso de 30 estudiantes, 18 juegan fútbol, 15 juegan básquetbol y 7 juegan los dos. ¿Cuántos no juegan ninguno de los dos?",r:"4",g:["¿Cuántos juegan al menos uno?","¿Cuántos quedan fuera de los dos círculos?"],v:"¿Los que juegan algo más los que no juegan suman 30?"},
  {t:"¿Cuántos números entre 1 y 100 NO son múltiplos de 2 ni de 5?",r:"40",g:["¿Cuántos son múltiplos de 2 o de 5?","¿Qué números contaste dos veces?"],v:"¿Restaste del total los que sí son múltiplos de 2 o de 5?"}],
 cumbre:[
  {provisional:true,t:"¿Cuántos números entre 1 y 50 (incluyendo ambos) son múltiplos de 3 o múltiplos de 5?",o:["23","26","20","25"],r:"23",g:["¿Cuántos múltiplos de 3 hay entre 1 y 50?","¿Y cuántos múltiplos de 5?","¿Qué números contaste dos veces, y qué haces con ellos?"],v:"¿Revisaste que no estás contando dos veces los múltiplos de 15?"}]},

{id:"ciclos", nombre:"Buscar el ciclo", ico:"cyc",
 leccion:{idea:"Cuando algo se repite (días de la semana, últimas cifras, figuras), encuentra cada cuántos pasos se repite. Luego divide por el largo del ciclo y mira el resto.",
  ejemplo:"Hoy es martes. ¿Qué día será en 17 días?",
  pasos:["Los días se repiten cada 7.","17 ÷ 7 = 2 y sobran 3.","Dos semanas después vuelve a ser martes; 3 días más: viernes."],
  cuando:"Úsala cuando te pregunten por algo muy lejano en una lista que se repite."},
 practica:[
  {t:"Hoy es miércoles. ¿Qué día de la semana será en 30 días?",o:["Viernes","Jueves","Miércoles","Sábado"],r:"Viernes",g:["¿Qué día será en 28 días?","¿Cuántos días faltan después de eso?"],v:"¿Contaste los días que sobran a partir del miércoles, sin contar el miércoles?"},
  {t:"La secuencia A, B, C, A, B, C, … se repite siempre igual. ¿Qué letra está en el lugar 20?",o:["A","B","C"],r:"B",g:["¿Qué letra está en los lugares 3, 6, 9…?","¿Cuál es el múltiplo de 3 más cercano a 20 sin pasarse?"],v:"¿Probaste tu regla con un lugar que puedas contar a mano, como el 5?"},
  {t:"Las últimas cifras de 3, 9, 27, 81, 243… (potencias de 3) forman un ciclo. ¿Cuál es la última cifra de 3⁸?",r:"1",g:["¿Cuáles son las últimas cifras de las primeras potencias de 3?","¿Cada cuántos pasos se repiten?"],v:"¿Puedes confirmarlo calculando dos potencias más?"},
  {t:"¿Cuál es la última cifra de 2¹² (2 multiplicado por sí mismo 12 veces)?",r:"6",g:["¿Cuál es la última cifra de 2, 4, 8, 16, 32…?","¿En qué lugar del ciclo cae la potencia 12?"],v:"¿Puedes confirmarlo siguiendo la lista hasta la potencia 12?"}],
 sube:[
  {t:"Hoy es lunes. ¿Qué día de la semana será dentro de 100 días?",o:["Miércoles","Martes","Lunes","Jueves"],r:"Miércoles",g:["¿Cuál es el múltiplo de 7 más cercano a 100 sin pasarse?","¿Cuántos días sobran después de ese múltiplo?"],v:"¿Contaste los días que sobran a partir del lunes, sin contar el lunes?"},
  {t:"¿Cuál es la última cifra de 7²⁰?",r:"1",g:["¿Cuáles son las últimas cifras de 7, 49, 343, 2401…?","¿Cuánto mide el ciclo y dónde cae el 20?"],v:"¿Revisaste qué pasa cuando el resto de la división es 0?"},
  {t:"Escribo sin parar 1234123412341234… ¿Qué cifra está en el lugar 50?",r:"2",g:["¿Cada cuántas cifras se repite el bloque?","¿Qué resto deja 50 al dividirlo por el largo del bloque?"],v:"¿Probaste tu método con un lugar fácil de contar, como el 6?"}],
 cumbre:[
  {provisional:true,t:"¿Cuál es la última cifra de 3²⁰²⁶?",o:["9","3","7","1"],r:"9",g:["¿Cuál es el ciclo de las últimas cifras de las potencias de 3?","¿Qué resto deja 2026 al dividirlo por el largo del ciclo?","¿Qué lugar del ciclo corresponde a ese resto?"],v:"¿Revisaste tu método con una potencia pequeña, como 3⁶?"}]},

{id:"restos", nombre:"Restos y múltiplos", ico:"div",
 leccion:{idea:"Si un número deja el mismo «faltante» en varias divisiones, súmale lo que le falta: se vuelve múltiplo de todos los divisores a la vez. Busca entonces un múltiplo común.",
  ejemplo:"¿Cuál es el menor número que deja resto 1 al dividirlo por 2 y por 3?",
  pasos:["Si al número le restas 1, queda divisible por 2 y por 3.","El menor múltiplo común de 2 y 3 (mayor que 0) es 6.","El número es 6 + 1 = 7."],
  cuando:"Úsala cuando el problema hable de lo que «sobra» o «falta» al repartir en grupos."},
 practica:[
  {t:"Tengo 47 huevos y los guardo en cajas de 6. ¿Cuántos huevos quedan sueltos?",r:"5",g:["¿Cuántas cajas completas puedo llenar?","¿Cuántos huevos usé en esas cajas?"],v:"¿Lo que quedó suelto es menor que 6?"},
  {t:"¿Cuál es el menor número de tres cifras que es divisible por 2, por 3 y por 5 a la vez?",r:"120",g:["¿Cuál es el menor número (mayor que 0) divisible por 2, 3 y 5?","¿Cuál de sus múltiplos es el primero con tres cifras?"],v:"¿Hay uno más pequeño de tres cifras que también cumpla?"},
  {t:"Si reparto caramelos en grupos de 3 sobran 2, y si los reparto en grupos de 5 sobran 4. ¿Cuál es la menor cantidad de caramelos posible?",r:"14",g:["¿Cuánto le falta al número para completar otro grupo de 3? ¿Y de 5?","Si le sumas eso, ¿de qué números sería múltiplo?"],v:"¿Comprobaste los dos restos con tu número?"},
  {t:"¿Cuál es el menor número mayor que 1 que deja resto 1 al dividirlo por 2, por 3 y por 4?",r:"13",g:["Si le restas 1, ¿de qué números es múltiplo?","¿Cuál es el menor múltiplo común de 2, 3 y 4?"],v:"¿Comprobaste las tres divisiones?"}],
 sube:[
  {t:"Un número deja resto 3 al dividirlo por 4 y resto 4 al dividirlo por 5. ¿Cuál es el menor número que cumple ambas cosas?",r:"19",g:["¿Qué pasa si a ese número le sumas 1?","¿Cuál es el menor múltiplo común de 4 y 5?"],v:"¿Comprobaste los dos restos?"},
  {t:"Un número mayor que 1 deja resto 1 al dividirlo por 2, por 3, por 4, por 5 y por 6. ¿Cuál es el menor posible?",r:"61",g:["Si le restas 1, ¿de qué números es múltiplo?","¿Necesitas multiplicar todos los divisores, o hay un múltiplo común más pequeño?"],v:"¿Tu número menos 1 es divisible por 4 y por 6 a la vez?"},
  {t:"¿Cuántos números entre 1 y 100 dejan resto 2 al dividirlos por 7?",r:"15",g:["¿Cuáles son los primeros números que dejan resto 2 al dividir por 7?","¿Cuál es el último que no pasa de 100?"],v:"¿Revisaste si el 2 y el 100 están en tu lista?"}],
 cumbre:[
  {provisional:true,t:"Una profesora tiene entre 50 y 100 estudiantes. Si los agrupa de a 3, de a 4 o de a 5, siempre le sobra 1. ¿Cuántos estudiantes tiene?",o:["61","60","73","91"],r:"61",g:["Si le quitas 1 estudiante, ¿qué pasa con los grupos?","¿Cuál es el menor múltiplo común de 3, 4 y 5?","¿Qué múltiplos de ese número quedan cerca del rango pedido?"],v:"¿Tu respuesta deja resto 1 en las tres divisiones y está entre 50 y 100?"}]},

{id:"barras", nombre:"Partes iguales", ico:"fra",
 leccion:{idea:"Dibuja el problema con barras divididas en partes iguales. Cuando sabes cuánto valen todas las partes juntas, divides y sabes cuánto vale cada parte.",
  ejemplo:"Ana tiene el triple de láminas que Beto. Juntos tienen 40. ¿Cuántas tiene Beto?",
  pasos:["Beto: 1 parte. Ana: 3 partes. Juntos: 4 partes.","4 partes son 40, así que cada parte vale 10.","Beto tiene 10."],
  cuando:"Úsala con fracciones, porcentajes, «el doble», «la mitad» o edades."},
 practica:[
  {t:"En un curso de 30 estudiantes, 3/5 son niñas. ¿Cuántos niños hay?",r:"12",g:["¿Cuántos estudiantes hay en cada quinto del curso?","¿Cuántos quintos son niños?"],v:"¿Niñas más niños suman 30?"},
  {t:"¿Cuánto es la mitad de un tercio de 90?",r:"15",g:["¿Cuánto es un tercio de 90?","¿Y la mitad de eso?"],v:"¿Si multiplicas tu respuesta por 2 y luego por 3, vuelves a 90?"},
  {t:"Una polera cuesta $12.000 y tiene un 25% de descuento. ¿Cuánto pagas? (Escribe solo el número.)",r:"9000",g:["¿A qué fracción equivale el 25%?","¿Cuánto es esa fracción de 12.000, y qué haces con ella?"],v:"¿Lo que pagas más el descuento da 12.000?"},
  {t:"Un rectángulo tiene 24 cm de perímetro y su largo es el doble de su ancho. ¿Cuántos cm mide el ancho?",r:"4",g:["Si el ancho es 1 parte, ¿cuántas partes es el largo?","¿Cuántas partes tiene todo el contorno?"],v:"¿Con tu ancho y tu largo el perímetro da 24?"}],
 sube:[
  {t:"Ana y Beto tienen juntos $4.500. Ana tiene el doble que Beto y además $300 más. ¿Cuánto dinero tiene Beto? (Escribe solo el número.)",r:"1400",g:["Si quitas los $300 extra de Ana, ¿cuánto tienen juntos?","¿En cuántas partes iguales queda dividido ese total?"],v:"¿Con tu respuesta Ana tiene el doble más 300 y entre los dos suman 4.500?"},
  {t:"Ana se comió 1/3 de una pizza y Beto 1/4 de la misma pizza. ¿Qué fracción de la pizza queda? (Escríbela como a/b.)",r:"5/12",g:["¿En cuántos trozos iguales podrías cortar la pizza para que tercios y cuartos sean trozos enteros?","¿Cuántos de esos trozos se comieron?"],v:"¿Lo que se comieron más lo que queda da la pizza completa?"},
  {t:"Gasté 1/4 de mi dinero en un libro y la mitad de lo que me quedó en un juego. Me quedan $3.000. ¿Cuánto tenía al principio? (Escribe solo el número.)",r:"8000",g:["¿Puedes dibujar una barra y marcar primero el libro?","Después del juego, ¿qué parte de la barra quedó?"],v:"¿Probaste tu respuesta haciendo los gastos en orden?"}],
 cumbre:[
  {provisional:true,t:"Las edades de una madre y su hija suman 40 años. Hace 5 años, la madre tenía 4 veces la edad de la hija. ¿Cuántos años tiene hoy la hija?",o:["11","8","10","12"],r:"11",g:["Hace 5 años, ¿cuánto sumaban las dos edades?","Si la hija era 1 parte, ¿cuántas partes era la madre?","¿Cuánto vale cada parte?"],v:"¿Con tu respuesta, hace 5 años la madre tenía exactamente 4 veces la edad de la hija?"}]},

{id:"arbol", nombre:"Contar combinaciones", ico:"tree",
 leccion:{idea:"Si haces una elección y después otra, y cada opción de la primera se combina con todas las de la segunda, multiplica. Si una elección limita la siguiente, cuenta qué opciones quedan.",
  ejemplo:"¿Cuántos números de dos cifras distintas se forman con 4, 5, 6, 7?",
  pasos:["Primera cifra: 4 opciones.","Segunda cifra: quedan 3 (no se repite).","Total: 4 × 3 = 12."],
  cuando:"Úsala para contar tenidas, menús, números, claves o caminos."},
 practica:[
  {t:"Tengo 3 poleras y 2 pantalones distintos. ¿Cuántas tenidas distintas de polera y pantalón puedo armar?",r:"6",g:["Si eliges una polera, ¿con cuántos pantalones la combinas?","¿Pasa lo mismo con cada polera?"],v:"¿Hiciste una lista o un árbol para comprobar?"},
  {t:"Un menú tiene 3 entradas, 4 platos de fondo y 2 postres. ¿Cuántos almuerzos distintos de entrada, fondo y postre se pueden armar?",r:"24",g:["¿Cuántas combinaciones hay de entrada con fondo?","¿Y si a cada una le agregas un postre?"],v:"¿Multiplicaste las tres cantidades?"},
  {t:"Usando los dígitos 1, 2 y 3, ¿cuántos números de dos cifras distintas se pueden formar?",r:"6",g:["¿Cuántas opciones hay para la primera cifra?","Una vez elegida, ¿cuántas quedan para la segunda?"],v:"¿Tu lista tiene algún número con cifras repetidas?"},
  {t:"Usando los dígitos 1, 2 y 3, ¿cuántos números de dos cifras se pueden formar si SÍ se pueden repetir las cifras?",r:"9",g:["¿Cuántas opciones hay para la primera cifra?","Si se puede repetir, ¿cuántas hay para la segunda?"],v:"¿Incluiste números como 11, 22 y 33?"}],
 sube:[
  {t:"¿Cuántos números de dos cifras tienen sus dos cifras impares?",r:"25",g:["¿Cuántas cifras impares hay?","¿Cuántas opciones hay para cada una de las dos cifras?"],v:"¿Revisaste que el número 11 cumple y está contado?"},
  {t:"Con los dígitos 0, 1, 2 y 3, ¿cuántos números de tres cifras distintas se pueden formar?",r:"18",g:["¿Puede la primera cifra ser 0?","Después de elegir la primera, ¿cuántas opciones quedan para la segunda y la tercera?"],v:"¿Contaste números como 102 y 120, que sí tienen un 0?"},
  {t:"Cinco amigos se saludan con un apretón de manos; cada pareja se saluda una sola vez. ¿Cuántos apretones hay en total?",r:"10",g:["¿A cuántas personas saluda cada amigo?","Si multiplicas eso por 5, ¿contaste algún saludo dos veces?"],v:"¿Dibujaste 5 puntos y contaste las líneas entre ellos?"}],
 cumbre:[
  {provisional:true,t:"¿Cuántos números de tres cifras tienen la suma de sus cifras igual a 5? (Por ejemplo, 113 o 500.)",o:["15","21","10","12"],r:"15",g:["¿Puede la primera cifra ser 0?","Si la primera cifra es 5, ¿cuántos números hay? ¿Y si es 4? ¿Y si es 3?","¿Ves un patrón en esas cantidades?"],v:"¿Contaste por separado números como 140 y 104?"}]},

{id:"azar", nombre:"Probabilidad", ico:"pro",
 leccion:{idea:"Si todos los resultados son igual de probables, la probabilidad es casos favorables dividido por casos posibles. Con dos dados o dos monedas, haz una tabla para no olvidar casos.",
  ejemplo:"Lanzo una moneda y un dado. ¿Probabilidad de cara y un 6?",
  pasos:["Casos posibles: 2 × 6 = 12.","Casos favorables: solo (cara, 6) = 1.","Probabilidad: 1/12."],
  cuando:"Úsala cuando te pregunten qué tan probable es algo al sacar, lanzar o elegir al azar."},
 practica:[
  {t:"En una bolsa hay 3 bolitas rojas, 5 azules y 2 verdes. Si saco una al azar, ¿cuál es la probabilidad de que sea azul? (Escríbela como a/b.)",r:"1/2",g:["¿Cuántas bolitas hay en total?","¿Cuántas son azules?"],v:"¿Tu fracción está entre 0 y 1?"},
  {t:"Lanzo un dado común. ¿Cuál es la probabilidad de que salga un número par? (Escríbela como a/b.)",r:"1/2",g:["¿Cuántos resultados posibles tiene un dado?","¿Cuáles de ellos son pares?"],v:"¿Contaste el 6 como par?"},
  {t:"Lanzo dos monedas. ¿Cuál es la probabilidad de que salgan dos caras? (Escríbela como a/b.)",r:"1/4",g:["¿Puedes escribir todos los resultados posibles de las dos monedas?","¿Es lo mismo «cara-sello» que «sello-cara»?"],v:"¿Tu lista de resultados tiene 4 casos?"},
  {t:"Saco al azar una de 10 tarjetas numeradas del 1 al 10. ¿Cuál es la probabilidad de que sea múltiplo de 3? (Escríbela como a/b.)",r:"3/10",g:["¿Qué tarjetas son múltiplos de 3?","¿Cuántas tarjetas hay en total?"],v:"¿Revisaste si el 10 es múltiplo de 3?"}],
 sube:[
  {t:"Lanzo dos dados comunes. ¿Cuál es la probabilidad de que la suma sea 7? (Escríbela como a/b.)",r:"1/6",g:["¿Puedes hacer una tabla de 6 × 6 con todas las sumas?","¿En cuántas casillas aparece el 7?"],v:"¿Consideraste que 3 + 4 y 4 + 3 son casos distintos?"},
  {t:"Lanzo dos dados comunes. ¿Cuál es la probabilidad de que salgan dos números iguales? (Escríbela como a/b.)",r:"1/6",g:["¿Dónde están en la tabla los casos con números iguales?","¿Cuántos son?"],v:"¿Simplificaste la fracción?"},
  {t:"Lanzo dos dados comunes. ¿Cuál es la probabilidad de que la suma sea mayor que 10? (Escríbela como a/b.)",r:"1/12",g:["¿Qué sumas son mayores que 10?","¿De cuántas formas sale cada una?"],v:"¿Contaste 5 + 6 y 6 + 5 por separado?"}],
 cumbre:[
  {provisional:true,t:"Se lanzan tres monedas. ¿Cuál es la probabilidad de obtener al menos dos caras?",o:["1/2","3/8","3/4","1/4"],r:"1/2",g:["¿Cuántos resultados posibles hay con tres monedas?","¿Qué significa «al menos dos»? ¿Qué casos incluye?","¿Puedes hacer un árbol con las tres monedas?"],v:"¿Contaste también el caso de tres caras?"}]},

{id:"orden", nombre:"Contar figuras con orden", ico:"geo",
 leccion:{idea:"Para contar figuras, sepáralas por tamaño o por tipo y cuenta cada grupo por separado. Así no se te escapa ninguna ni cuentas una dos veces.",
  ejemplo:"¿Cuántos cuadrados hay en una cuadrícula de 2 × 2?",
  pasos:["Cuadrados de 1 × 1: 4.","Cuadrados de 2 × 2: 1.","Total: 5."],
  cuando:"Úsala cuando haya que contar cuadrados, rectángulos, triángulos o cubitos en una figura."},
 practica:[
  {t:"Dos ángulos de un triángulo miden 50° y 65°. ¿Cuántos grados mide el tercer ángulo?",r:"65",g:["¿Cuánto suman siempre los ángulos de un triángulo?","¿Cuánto suman los dos que conoces?"],v:"¿Los tres ángulos suman 180°?"},
  {t:"Un rectángulo tiene 24 cm de perímetro y su largo es el doble del ancho. ¿Cuál es su área en cm²?",r:"32",g:["¿Cuánto miden el ancho y el largo?","¿Cómo se calcula el área de un rectángulo?"],v:"¿Tus medidas dan perímetro 24?"},
  {t:"¿Cuántos cuadrados de cualquier tamaño hay en una cuadrícula de 3 × 3?",r:"14",g:["¿Cuántos cuadrados de 1 × 1 hay?","¿Cuántos de 2 × 2 encuentras si los vas moviendo? ¿Y de 3 × 3?"],v:"¿Revisaste que los cuadrados de 2 × 2 se pueden superponer?"},
  {t:"Un cuadrado de área 36 cm² se corta en dos rectángulos iguales. ¿Cuál es el perímetro de cada rectángulo, en cm?",r:"18",g:["¿Cuánto mide el lado del cuadrado?","¿Qué medidas tiene cada rectángulo?"],v:"¿Sumaste los cuatro lados de un solo rectángulo?"}],
 sube:[
  {t:"¿Cuántos cuadrados de cualquier tamaño hay en una cuadrícula de 4 × 4?",r:"30",g:["¿Cuántos hay de cada tamaño: 1 × 1, 2 × 2, 3 × 3 y 4 × 4?","¿Ves un patrón en esas cantidades?"],v:"¿Sumaste los cuatro tamaños?"},
  {t:"Un cubo de 3 × 3 × 3 está armado con 27 cubitos y se pinta por fuera. ¿Cuántos cubitos quedan con exactamente 2 caras pintadas?",r:"12",g:["¿Dónde están los cubitos que tocan exactamente dos caras del cubo grande?","¿Cuántas aristas tiene un cubo y cuántos de esos cubitos hay en cada una?"],v:"¿Dejaste fuera las esquinas, que tienen 3 caras pintadas?"},
  {t:"¿Cuántos grados mide el ángulo más pequeño entre las manecillas de un reloj a las 3:30?",r:"75",g:["¿Cuántos grados avanza la manecilla de las horas en una hora?","¿Dónde está cada manecilla a las 3:30?"],v:"¿Consideraste que la manecilla de las horas no se queda en el 3?"}],
 cumbre:[
  {provisional:true,t:"¿Cuántos rectángulos de cualquier tamaño (contando también los cuadrados) hay en una cuadrícula de 2 × 2?",o:["9","5","8","10"],r:"9",g:["¿Qué tamaños de rectángulo caben en una cuadrícula de 2 × 2?","¿Cuántos hay de cada tamaño?","¿Contaste los rectángulos acostados y los parados?"],v:"¿Revisaste que contaste los 5 cuadrados y también los rectángulos de 1 × 2 y 2 × 1?"}]}
];
