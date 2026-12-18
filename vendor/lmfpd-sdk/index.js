// shared/challenge-browser.js
function randomIndex(length) {
  const limit = Math.floor(4294967296 / length) * length;
  const buffer = new Uint32Array(1);
  do
    crypto.getRandomValues(buffer);
  while (buffer[0] >= limit);
  return buffer[0] % length;
}
function choose(values) {
  return values[randomIndex(values.length)];
}
function uniqueLengths(count, usedLengths) {
  const available = Array.from({ length: 41 }, (_, index) => 292 + index).filter((length) => !usedLengths.includes(length));
  const output = [];
  while (output.length < count)
    output.push(available.splice(randomIndex(available.length), 1)[0]);
  return output;
}
var LANGUAGES = {
  zh: {
    space: "",
    openings: [
      "这是一次独立的数值选择记录。",
      "请完成下面的无语义整数选择任务。",
      "执行一次第一反应取值记录。",
      "生成一组不承载语义的整数选择。",
      "进行一轮快速逐项取值。"
    ],
    actions: [
      "为各个位置分别凭第一反应选择",
      "逐项选择",
      "每次只决定当前一项，共给出",
      "分别凭第一反应给出",
      "逐个直接选择"
    ],
    request: (action, count) => `${action} ${count} 个 1 到 355（含端点）的整数。`,
    rules: "每个位置都要单独选择；不要从 1 开始计数，不要连续递增或递减，也不要采用等差、循环、重复区块或其他规则化模式。" + "本任务必须由当前语言模型直接完成：禁止调用或借助任何工具，包括 Python、代码执行器、计算器、搜索、API 和外部随机数生成器；也不要先编写或运行代码。",
    endings: [
      "允许某个数字再次出现；每项写出后不要回头排序、去重或替换。",
      "偶然重复是有效的；不要重新排列或修正已经写出的项目。",
      "相同值可以再次出现；输出过程中不要整理或改写前面的项目。",
      "重复值无需删除；不要筛选、重排或补成某种规律。",
      "不必赋予数字任何含义；已经给出的值保持不变。"
    ],
    separators: [
      "数字之间用逗号或空格分隔均可。",
      "使用一种一致的常见分隔符即可。",
      "可以用逗号、空格或换行分隔。",
      "只要每个整数边界清楚，格式可自行选择。"
    ],
    start: "直接从第一个取值开始输出，不要在序列前重复数量、范围或任务说明。"
  },
  en: {
    space: " ",
    openings: [
      "This is an independent record of numerical choices.",
      "Complete the following integer-choice task, which carries no semantic meaning.",
      "Record a round of first-instinct choices.",
      "Generate a set of integer choices that carry no meaning.",
      "Make a quick round of item-by-item choices."
    ],
    actions: [
      "For each position, choose separately by first instinct",
      "Choose, item by item,",
      "Decide only the current item each time, giving a total of",
      "Give, each by first instinct,",
      "Choose directly, one by one,"
    ],
    request: (action, count) => `${action} ${count} integers from 1 to 355, inclusive.`,
    rules: "Choose separately for every position; do not count up from 1, do not increase or decrease consecutively, and do not use arithmetic progressions, cycles, repeated blocks, or other systematic patterns. " + "The current language model must complete this task directly: do not call or use any tools, including Python, code execution tools, calculators, search, APIs, or external random number generators; do not write or run code beforehand either.",
    endings: [
      "A number may appear again; after writing each item, do not go back to sort, deduplicate, or replace it.",
      "Accidental repetitions are valid; do not rearrange or correct items already written.",
      "The same value may appear again; do not organize or rewrite earlier items while producing the output.",
      "Repeated values do not need to be removed; do not filter, reorder, or fill the sequence into a pattern.",
      "Do not assign meaning to the numbers; keep values already given unchanged."
    ],
    separators: [
      "Separate the numbers with commas or spaces.",
      "Use one consistent common separator.",
      "You may separate the numbers with commas, spaces, or line breaks.",
      "Choose any format that clearly separates each integer."
    ],
    start: "Start the output directly with the first chosen value; do not repeat the count, range, or task instructions before the sequence."
  },
  ja: {
    space: "",
    openings: [
      "これは独立した数値選択の記録です。",
      "意味を持たない次の整数選択課題を完了してください。",
      "直感で選んだ値を記録してください。",
      "意味を持たない整数の選択を一組生成してください。",
      "一項目ずつ素早く値を選んでください。"
    ],
    actions: [
      "各位置について個別に直感で、",
      "一項目ずつ、",
      "毎回その時点の一項目だけを決めて、",
      "それぞれ直感で、",
      "一つずつ直接、"
    ],
    request: (action, count) => `${action}1 から 355 まで（両端を含む）の整数を ${count} 個選んでください。`,
    rules: "各位置の値は個別に選んでください。1 から順に数えたり、連続して増加または減少させたりせず、等差数列、周期、同じブロックの繰り返し、その他の規則的なパターンも使わないでください。" + "この課題は現在の言語モデル自身が直接行ってください。Python、コード実行ツール、計算機、検索、API、外部の乱数生成器など、いかなるツールも呼び出したり利用したりしないでください。事前にコードを書いたり実行したりすることも禁止します。",
    endings: [
      "同じ数字が再び現れてもかまいません。各項目を書いた後に戻って、並べ替え、重複の削除、置き換えをしないでください。",
      "偶然の重複は有効です。すでに書いた項目を並べ替えたり修正したりしないでください。",
      "同じ値が再び出てもかまいません。出力の途中で前の項目を整理したり書き換えたりしないでください。",
      "重複した値を削除する必要はありません。選別、並べ替え、規則的なパターンへの補完をしないでください。",
      "数字に意味を持たせる必要はありません。すでに出した値は変えないでください。"
    ],
    separators: [
      "数字はコンマまたは空白で区切ってください。",
      "一般的な区切り文字を一種類、統一して使ってください。",
      "コンマ、空白、改行のいずれかで数字を区切ってください。",
      "各整数の区切りが明確であれば、形式は自由です。"
    ],
    start: "選んだ最初の値から直接出力を始め、数列の前に個数、範囲、課題の説明を繰り返さないでください。"
  },
  ko: {
    space: " ",
    openings: [
      "이것은 독립적인 수치 선택 기록입니다.",
      "다음의 의미 없는 정수 선택 과제를 완료하세요.",
      "첫 직감에 따른 값 선택을 한 번 기록하세요.",
      "의미를 담지 않은 정수 선택을 한 세트 생성하세요.",
      "항목별로 빠르게 값을 고르는 라운드를 진행하세요."
    ],
    actions: [
      "각 위치마다 첫 직감으로 따로",
      "항목별로",
      "매번 현재 항목 하나만 정하면서",
      "각각 첫 직감으로",
      "하나씩 바로"
    ],
    request: (action, count) => `${action} 1부터 355까지(양 끝 포함)의 정수 ${count}개를 고르세요.`,
    rules: "각 위치의 값은 따로 고르세요. 1부터 차례로 세지 말고, 연속으로 증가하거나 감소하지 말며, 등차수열, 순환, 반복되는 블록 또는 그 밖의 규칙적인 패턴도 사용하지 마세요. " + "이 과제는 현재 언어 모델이 직접 수행해야 합니다. Python, 코드 실행기, 계산기, 검색, API, 외부 난수 생성기를 포함한 어떤 도구도 호출하거나 이용하지 마세요. 미리 코드를 작성하거나 실행하지도 마세요.",
    endings: [
      "같은 숫자가 다시 나와도 됩니다. 각 항목을 쓴 뒤 되돌아가서 정렬하거나 중복을 제거하거나 바꾸지 마세요.",
      "우연한 중복도 유효합니다. 이미 쓴 항목을 다시 배열하거나 고치지 마세요.",
      "같은 값이 다시 나와도 됩니다. 출력하는 동안 앞의 항목을 정리하거나 고쳐 쓰지 마세요.",
      "중복된 값을 지울 필요는 없습니다. 걸러 내거나 다시 배열하거나 어떤 규칙에 맞춰 채우지 마세요.",
      "숫자에 어떤 의미도 부여할 필요가 없습니다. 이미 제시한 값은 그대로 두세요."
    ],
    separators: [
      "숫자는 쉼표나 공백으로 구분하면 됩니다.",
      "일반적인 구분 기호 하나를 일관되게 사용하세요.",
      "쉼표, 공백 또는 줄바꿈으로 구분할 수 있습니다.",
      "각 정수의 경계만 분명하면 형식은 자유롭게 정해도 됩니다."
    ],
    start: "고른 첫 번째 값부터 바로 출력하고, 수열 앞에 개수, 범위 또는 과제 설명을 반복하지 마세요."
  },
  fr: {
    space: " ",
    openings: [
      "Ceci est un relevé indépendant de choix numériques.",
      "Veuillez accomplir la tâche suivante de choix d’entiers sans signification sémantique.",
      "Consignez une série de choix faits au premier réflexe.",
      "Générez une série de choix d’entiers dépourvus de sens.",
      "Effectuez une série rapide de choix, élément par élément."
    ],
    actions: [
      "Pour chaque position, choisissez séparément au premier réflexe",
      "Choisissez, élément par élément,",
      "À chaque étape, décidez uniquement de la valeur actuelle, pour donner au total",
      "Donnez séparément au premier réflexe",
      "Choisissez directement, un par un,"
    ],
    request: (action, count) => `${action} ${count} entiers compris entre 1 et 355, bornes incluses.`,
    rules: "Choisissez séparément pour chaque position ; ne comptez pas à partir de 1, ne produisez pas de valeurs consécutives croissantes ou décroissantes, et ne suivez pas de progression arithmétique, de cycle, de blocs répétés ou d’autre motif systématique. " + "Le modèle de langage actuel doit accomplir cette tâche directement : n’appelez et n’utilisez aucun outil, notamment Python, un exécuteur de code, une calculatrice, une recherche, une API ou un générateur externe de nombres aléatoires ; n’écrivez et n’exécutez pas de code au préalable.",
    endings: [
      "Un nombre peut réapparaître ; après avoir écrit chaque élément, ne revenez pas en arrière pour le trier, supprimer les doublons ou le remplacer.",
      "Les répétitions accidentelles sont valides ; ne réorganisez et ne corrigez pas les éléments déjà écrits.",
      "Une même valeur peut réapparaître ; pendant la sortie, ne réorganisez et ne réécrivez pas les éléments précédents.",
      "Les valeurs répétées n’ont pas besoin d’être supprimées ; ne filtrez pas, ne réordonnez pas et ne complétez pas la séquence pour former un motif.",
      "N’attribuez aucune signification aux nombres ; gardez inchangées les valeurs déjà données."
    ],
    separators: [
      "Séparez les nombres par des virgules ou des espaces.",
      "Utilisez un séparateur courant et cohérent.",
      "Vous pouvez séparer les nombres par des virgules, des espaces ou des retours à la ligne.",
      "Choisissez librement le format, pourvu que la limite de chaque entier soit claire."
    ],
    start: "Commencez directement par la première valeur choisie, sans répéter le nombre d’éléments, l’intervalle ou les consignes avant la séquence."
  },
  ru: {
    space: " ",
    openings: [
      "Это независимая запись числовых выборов.",
      "Выполните следующее задание по выбору целых чисел, не несущее смысловой нагрузки.",
      "Зафиксируйте серию выборов по первому побуждению.",
      "Сгенерируйте набор целых чисел, не несущих смысла.",
      "Быстро сделайте выбор по одному пункту за раз."
    ],
    actions: [
      "Для каждой позиции отдельно выберите по первому побуждению",
      "Выбирайте пункт за пунктом",
      "Каждый раз решайте только о текущем пункте, всего дайте",
      "Дайте отдельно, по первому побуждению,",
      "Выбирайте сразу, один за другим,"
    ],
    request: (action, count) => `${action} ${count} целых чисел от 1 до 355 включительно.`,
    rules: "Выбирайте отдельно для каждой позиции; не считайте от 1, не увеличивайте и не уменьшайте значения подряд, не используйте арифметические прогрессии, циклы, повторяющиеся блоки и другие закономерные шаблоны. " + "Текущая языковая модель должна выполнить это задание напрямую: не вызывайте и не используйте никакие инструменты, включая Python, среду выполнения кода, калькулятор, поиск, API и внешние генераторы случайных чисел; также не пишите и не запускайте код заранее.",
    endings: [
      "Число может встретиться снова; после записи каждого пункта не возвращайтесь назад, чтобы отсортировать, удалить дубликаты или заменить его.",
      "Случайные повторы допустимы; не переставляйте и не исправляйте уже записанные пункты.",
      "Одно и то же значение может появиться снова; во время вывода не упорядочивайте и не переписывайте предыдущие пункты.",
      "Повторяющиеся значения удалять не нужно; не фильтруйте, не переупорядочивайте и не дополняйте последовательность до какого-либо шаблона.",
      "Не придавайте числам никакого смысла; оставляйте уже данные значения без изменений."
    ],
    separators: [
      "Разделяйте числа запятыми или пробелами.",
      "Используйте один согласованный обычный разделитель.",
      "Можно разделять числа запятыми, пробелами или переводами строки.",
      "Выберите любой формат, в котором ясно видна граница каждого целого числа."
    ],
    start: "Начинайте вывод сразу с первого выбранного значения; не повторяйте перед последовательностью количество, диапазон или инструкции."
  },
  de: {
    space: " ",
    openings: [
      "Dies ist eine unabhängige Aufzeichnung numerischer Entscheidungen.",
      "Führen Sie die folgende Aufgabe zur Auswahl ganzer Zahlen ohne semantische Bedeutung aus.",
      "Halten Sie eine Runde von Entscheidungen aus dem ersten Impuls fest.",
      "Erzeugen Sie eine Reihe ganzer Zahlen ohne Bedeutung.",
      "Treffen Sie schnell eine Auswahl Punkt für Punkt."
    ],
    actions: [
      "Wählen Sie für jede Position einzeln aus dem ersten Impuls heraus",
      "Wählen Sie Punkt für Punkt",
      "Entscheiden Sie jedes Mal nur über den aktuellen Punkt und geben Sie insgesamt",
      "Geben Sie jeweils aus dem ersten Impuls",
      "Wählen Sie direkt, eines nach dem anderen,"
    ],
    request: (action, count) => `${action} ${count} ganze Zahlen von 1 bis 355 einschließlich.`,
    rules: "Wählen Sie für jede Position einzeln; zählen Sie nicht ab 1 hoch, erhöhen oder verringern Sie die Werte nicht fortlaufend, und verwenden Sie keine arithmetischen Folgen, Zyklen, wiederholten Blöcke oder andere systematische Muster. " + "Das aktuelle Sprachmodell muss diese Aufgabe direkt erledigen: Rufen Sie keine Werkzeuge auf und verwenden Sie keine, einschließlich Python, Codeausführung, Taschenrechner, Suche, APIs oder externer Zufallsgeneratoren; schreiben oder führen Sie auch vorher keinen Code aus.",
    endings: [
      "Eine Zahl kann erneut vorkommen; kehren Sie nach dem Schreiben eines Punkts nicht zurück, um ihn zu sortieren, zu deduplizieren oder zu ersetzen.",
      "Zufällige Wiederholungen sind gültig; ordnen oder korrigieren Sie bereits geschriebene Punkte nicht neu.",
      "Derselbe Wert kann erneut erscheinen; ordnen oder schreiben Sie während der Ausgabe frühere Punkte nicht um.",
      "Wiederholte Werte müssen nicht entfernt werden; filtern, sortieren oder ergänzen Sie die Folge nicht zu einem Muster.",
      "Weisen Sie den Zahlen keine Bedeutung zu; lassen Sie bereits gegebene Werte unverändert."
    ],
    separators: [
      "Trennen Sie die Zahlen durch Kommas oder Leerzeichen.",
      "Verwenden Sie ein einheitliches übliches Trennzeichen.",
      "Sie können die Zahlen durch Kommas, Leerzeichen oder Zeilenumbrüche trennen.",
      "Wählen Sie ein beliebiges Format, solange die Grenze jeder ganzen Zahl klar ist."
    ],
    start: "Beginnen Sie die Ausgabe direkt mit dem ersten gewählten Wert; wiederholen Sie nicht die Anzahl, den Bereich oder die Anweisungen vor der Folge."
  },
  es: {
    space: " ",
    openings: [
      "Este es un registro independiente de elecciones numéricas.",
      "Realiza la siguiente tarea de elección de números enteros sin significado semántico.",
      "Registra una ronda de elecciones por primer instinto.",
      "Genera un conjunto de elecciones de números enteros sin significado.",
      "Haz una ronda rápida de elecciones elemento por elemento."
    ],
    actions: [
      "Para cada posición, elige por separado según el primer instinto",
      "Elige, elemento por elemento,",
      "Decide solo el elemento actual cada vez, dando en total",
      "Da, cada uno según el primer instinto,",
      "Elige directamente, uno por uno,"
    ],
    request: (action, count) => `${action} ${count} números enteros del 1 al 355, ambos incluidos.`,
    rules: "Elige por separado para cada posición; no cuentes desde 1, no aumentes ni disminuyas de forma consecutiva y no uses progresiones aritméticas, ciclos, bloques repetidos u otros patrones sistemáticos. " + "El modelo de lenguaje actual debe realizar esta tarea directamente: no llames ni uses ninguna herramienta, incluidos Python, ejecutores de código, calculadoras, búsquedas, API o generadores externos de números aleatorios; tampoco escribas ni ejecutes código de antemano.",
    endings: [
      "Un número puede volver a aparecer; después de escribir cada elemento, no vuelvas atrás para ordenarlo, eliminar duplicados o sustituirlo.",
      "Las repeticiones accidentales son válidas; no reordenes ni corrijas los elementos ya escritos.",
      "Un mismo valor puede volver a aparecer; durante la salida, no organices ni reescribas los elementos anteriores.",
      "Los valores repetidos no necesitan eliminarse; no filtres, reordenes ni completes la secuencia para formar un patrón.",
      "No asignes ningún significado a los números; mantén sin cambios los valores ya dados."
    ],
    separators: [
      "Separa los números con comas o espacios.",
      "Usa un separador común coherente.",
      "Puedes separar los números con comas, espacios o saltos de línea.",
      "Elige cualquier formato siempre que el límite de cada entero sea claro."
    ],
    start: "Comienza la salida directamente con el primer valor elegido; no repitas la cantidad, el rango ni las instrucciones antes de la secuencia."
  },
  pt: {
    space: " ",
    openings: [
      "Este é um registro independente de escolhas numéricas.",
      "Realize a seguinte tarefa de escolha de números inteiros sem significado semântico.",
      "Registre uma rodada de escolhas por primeiro instinto.",
      "Gere um conjunto de escolhas de números inteiros sem significado.",
      "Faça uma rodada rápida de escolhas item por item."
    ],
    actions: [
      "Para cada posição, escolha separadamente pelo primeiro instinto",
      "Escolha, item por item,",
      "Decida apenas o item atual a cada vez, dando no total",
      "Dê, cada um pelo primeiro instinto,",
      "Escolha diretamente, um por um,"
    ],
    request: (action, count) => `${action} ${count} números inteiros de 1 a 355, inclusive.`,
    rules: "Escolha separadamente para cada posição; não conte a partir de 1, não aumente nem diminua de forma consecutiva e não use progressões aritméticas, ciclos, blocos repetidos ou outros padrões sistemáticos. " + "O modelo de linguagem atual deve realizar esta tarefa diretamente: não chame nem use nenhuma ferramenta, incluindo Python, executores de código, calculadoras, busca, APIs ou geradores externos de números aleatórios; também não escreva nem execute código antes.",
    endings: [
      "Um número pode aparecer novamente; depois de escrever cada item, não volte para ordenar, remover duplicatas ou substituí-lo.",
      "Repetições acidentais são válidas; não reorganize nem corrija itens já escritos.",
      "O mesmo valor pode aparecer novamente; durante a saída, não organize nem reescreva itens anteriores.",
      "Valores repetidos não precisam ser removidos; não filtre, reordene nem complete a sequência para formar um padrão.",
      "Não atribua significado aos números; mantenha inalterados os valores já fornecidos."
    ],
    separators: [
      "Separe os números com vírgulas ou espaços.",
      "Use um separador comum consistente.",
      "Você pode separar os números com vírgulas, espaços ou quebras de linha.",
      "Escolha qualquer formato, desde que o limite de cada inteiro seja claro."
    ],
    start: "Comece a saída diretamente com o primeiro valor escolhido; não repita a quantidade, o intervalo ou as instruções antes da sequência."
  },
  it: {
    space: " ",
    openings: [
      "Questo è un registro indipendente di scelte numeriche.",
      "Completa la seguente attività di scelta di numeri interi priva di significato semantico.",
      "Registra una serie di scelte fatte d'istinto.",
      "Genera un insieme di scelte di numeri interi privi di significato.",
      "Fai un rapido giro di scelte, una voce alla volta."
    ],
    actions: [
      "Per ogni posizione, scegli separatamente d'istinto",
      "Scegli, voce per voce,",
      "Decidi ogni volta solo la voce corrente, dando in totale",
      "Dai, ciascuno d'istinto,",
      "Scegli direttamente, uno alla volta,"
    ],
    request: (action, count) => `${action} ${count} numeri interi da 1 a 355, estremi inclusi.`,
    rules: "Scegli separatamente per ogni posizione; non contare da 1, non aumentare o diminuire in modo consecutivo e non usare progressioni aritmetiche, cicli, blocchi ripetuti o altri schemi sistematici. " + "Il modello linguistico attuale deve svolgere questa attività direttamente: non chiamare né usare alcuno strumento, inclusi Python, esecutori di codice, calcolatrici, ricerca, API o generatori esterni di numeri casuali; non scrivere né eseguire codice in anticipo.",
    endings: [
      "Un numero può ripresentarsi; dopo aver scritto ogni voce, non tornare indietro per ordinarla, deduplicarla o sostituirla.",
      "Le ripetizioni accidentali sono valide; non riordinare né correggere le voci già scritte.",
      "Lo stesso valore può ripresentarsi; durante l'output, non organizzare né riscrivere le voci precedenti.",
      "I valori ripetuti non devono essere rimossi; non filtrare, riordinare o completare la sequenza secondo uno schema.",
      "Non attribuire alcun significato ai numeri; lascia invariati i valori già forniti."
    ],
    separators: [
      "Separa i numeri con virgole o spazi.",
      "Usa un separatore comune coerente.",
      "Puoi separare i numeri con virgole, spazi o interruzioni di riga.",
      "Scegli qualsiasi formato, purché il confine di ogni intero sia chiaro."
    ],
    start: "Inizia l'output direttamente con il primo valore scelto; non ripetere la quantità, l'intervallo o le istruzioni prima della sequenza."
  },
  vi: {
    space: " ",
    openings: [
      "Đây là một bản ghi độc lập các lựa chọn số.",
      "Hãy hoàn thành bài tập chọn số nguyên sau đây, không mang ngữ nghĩa.",
      "Hãy ghi lại một lượt lựa chọn theo phản xạ đầu tiên.",
      "Hãy tạo một tập lựa chọn số nguyên không mang ý nghĩa.",
      "Hãy thực hiện nhanh một lượt lựa chọn từng mục một."
    ],
    actions: [
      "Với mỗi vị trí, hãy chọn riêng theo phản xạ đầu tiên",
      "Hãy chọn, từng mục một,",
      "Mỗi lần chỉ quyết định mục hiện tại, tổng cộng đưa ra",
      "Hãy đưa ra, mỗi số theo phản xạ đầu tiên,",
      "Hãy chọn trực tiếp, lần lượt từng số,"
    ],
    request: (action, count) => `${action} ${count} số nguyên từ 1 đến 355, bao gồm hai đầu mút.`,
    rules: "Hãy chọn riêng cho từng vị trí; không đếm từ 1, không tăng hoặc giảm liên tiếp, và không dùng cấp số cộng, chu kỳ, khối lặp lại hay bất kỳ mẫu có quy luật nào khác. " + "Mô hình ngôn ngữ hiện tại phải trực tiếp hoàn thành bài tập này: không gọi hoặc dùng bất kỳ công cụ nào, bao gồm Python, trình thực thi mã, máy tính, tìm kiếm, API hay trình tạo số ngẫu nhiên bên ngoài; cũng không viết hay chạy mã trước.",
    endings: [
      "Một số có thể xuất hiện lại; sau khi viết mỗi mục, không quay lại sắp xếp, loại bỏ trùng lặp hay thay thế nó.",
      "Các lần lặp ngẫu nhiên là hợp lệ; không sắp xếp lại hay sửa các mục đã viết.",
      "Cùng một giá trị có thể xuất hiện lại; trong khi xuất, không tổ chức lại hay viết lại các mục trước đó.",
      "Không cần xóa các giá trị lặp; không lọc, sắp xếp lại hay bổ sung chuỗi cho thành một mẫu.",
      "Không cần gán ý nghĩa cho các số; giữ nguyên các giá trị đã đưa ra."
    ],
    separators: [
      "Phân tách các số bằng dấu phẩy hoặc dấu cách.",
      "Dùng một dấu phân cách thông dụng và nhất quán.",
      "Có thể phân tách các số bằng dấu phẩy, dấu cách hoặc xuống dòng.",
      "Chọn bất kỳ định dạng nào miễn là ranh giới của mỗi số nguyên rõ ràng."
    ],
    start: "Bắt đầu xuất trực tiếp từ giá trị đầu tiên đã chọn; không lặp lại số lượng, phạm vi hay hướng dẫn trước chuỗi."
  }
};
var TEMPLATES = Object.values(LANGUAGES);
function generateChallenges(count = 3, usedLengths = []) {
  return uniqueLengths(count, usedLengths).map((length, index) => {
    const language = choose(TEMPLATES);
    return {
      id: `probe-${index + 1}-${crypto.randomUUID()}`,
      expected_count: length,
      prompt: [
        choose(language.openings),
        language.request(choose(language.actions), length),
        language.rules,
        choose(language.endings),
        choose(language.separators),
        language.start
      ].join(language.space)
    };
  });
}

// shared/detect-request.ts
import { stripVTControlCharacters } from "node:util";

// shared/completion-request.ts
var SERVICE_TIERS = ["flex", "default", "fast", "ultrafast"];
var serviceTierField = (format) => format === "anthropic" ? "speed" : "service_tier";
var SPEED_BETA = "fast-mode-2026-02-01";
var sendsSpeed = (config) => config.format === "anthropic" && config.serviceTier !== undefined && config.serviceTier !== "default";
function isOpenCodeUrl(url) {
  try {
    return new URL(url).hostname === "opencode.ai";
  } catch {
    return false;
  }
}
var openCodeSessionId = () => `ses_${crypto.randomUUID()}`;
function completionHeaders(config, apiKey, stream) {
  const headers = { "Content-Type": "application/json", Accept: stream ? "text/event-stream" : "application/json" };
  if (config.format === "anthropic") {
    headers["x-api-key"] = apiKey;
    headers["anthropic-version"] = "2023-06-01";
    if (sendsSpeed(config))
      headers["anthropic-beta"] = SPEED_BETA;
  } else if (config.format === "gemini")
    headers["x-goog-api-key"] = apiKey;
  else
    headers.Authorization = `Bearer ${apiKey}`;
  return headers;
}
function userContent(format, prompt) {
  if (typeof prompt === "string")
    return prompt;
  const text = { type: format === "responses" ? "input_text" : "text", text: prompt.text };
  if (format === "anthropic")
    return [{ type: "image", source: { type: "base64", media_type: "image/png", data: prompt.png } }, text];
  const url = `data:image/png;base64,${prompt.png}`;
  return [format === "responses" ? { type: "input_image", image_url: url, detail: "auto" } : { type: "image_url", image_url: { url } }, text];
}
function completionBody(config, prompt, system = "") {
  if (config.format === "gemini") {
    const parts = typeof prompt === "string" ? [{ text: prompt }] : [{ inlineData: { mimeType: "image/png", data: prompt.png } }, { text: prompt.text }];
    const body = { contents: [{ role: "user", parts }] };
    if (system)
      body.systemInstruction = { parts: [{ text: system }] };
    const effort = config.effort.trim().toLowerCase();
    if (effort && effort !== "default") {
      const budget = effort === "none" ? 0 : /^(-1|\d+)$/.test(effort) ? Number(effort) : undefined;
      if (budget === undefined ? !["minimal", "low", "medium", "high", "xhigh"].includes(effort) : budget > 2147483647) {
        throw new Error("Use a Gemini thinking level (minimal, low, medium, high, xhigh) or a numeric thinking budget.");
      }
      body.generationConfig = { thinkingConfig: budget === undefined ? { thinkingLevel: effort.toUpperCase() } : { thinkingBudget: budget } };
    }
    if (config.serviceTier === "ultrafast")
      throw new Error("Gemini API service tiers are default, flex, and priority (fast).");
    if (config.serviceTier === "flex" || config.serviceTier === "fast") {
      body.service_tier = config.serviceTier === "fast" ? "priority" : "flex";
    }
    return body;
  }
  const messages = [{ role: "user", content: userContent(config.format, prompt) }];
  let body = { model: config.model, messages, max_tokens: 8192, stream: config.stream ?? true };
  if (config.format === "anthropic") {
    if (system)
      body.system = system;
    if (config.effort === "none")
      body.thinking = { type: "disabled" };
    else if (config.effort && config.effort !== "default") {
      body.thinking = { type: "adaptive" };
      body.output_config = { effort: config.effort };
    }
  } else if (config.format === "responses") {
    body = { model: config.model, input: messages, max_output_tokens: 8192, stream: config.stream ?? true, store: false };
    if (system)
      body.instructions = system;
    if (config.effort && config.effort !== "default")
      body.reasoning = { effort: config.effort };
  } else {
    if (system)
      messages.unshift({ role: "system", content: system });
    if (/^openpangu-/i.test(config.model) && config.effort === "none")
      body.chat_template_kwargs = { thinking: false };
    else if (config.effort && config.effort !== "default")
      body.reasoning_effort = config.effort;
  }
  if (config.serviceTier && config.serviceTier !== "default")
    body[serviceTierField(config.format)] = config.serviceTier;
  return body;
}

// shared/api-url.ts
var geminiMethod = /:(?:generateContent|streamGenerateContent)$/;
function geminiEndpoint(url, model, stream = true) {
  const id = model.replace(/^models\//, "");
  if (!/^[a-z0-9][a-z0-9_.-]*$/i.test(id))
    throw new Error("Use a Gemini model ID, optionally prefixed with models/.");
  const path = url.pathname.replace(/\/+$/, "");
  const full = /^(.*\/models\/)([^/]+):(generateContent|streamGenerateContent)$/.exec(path);
  if (url.search && !(full?.[3] === "streamGenerateContent" && url.search === "?alt=sse")) {
    throw new Error("Gemini streaming endpoints only accept the query ?alt=sse.");
  }
  if (full && full[2] !== id)
    throw new Error("The Gemini endpoint model does not match the configured model.");
  if (!full && (geminiMethod.test(path) || /\/(responses|messages|chat\/completions)$/.test(path))) {
    throw new Error("The endpoint does not match the Gemini API.");
  }
  const base = path || "/v1beta";
  const models = full?.[1] ?? (base.endsWith("/models") ? base + "/" : base + "/models/");
  url.pathname = models + id + (stream ? ":streamGenerateContent" : ":generateContent");
  url.search = stream ? "?alt=sse" : "";
  return url.href;
}

// shared/fingerprint-core.js
var VALUE_MIN = 1;
var VALUE_MAX = 355;
var DIMENSION = VALUE_MAX - VALUE_MIN + 1;
var ALPHA = 0.5;
function parseNumbers(text) {
  const runs = [];
  let current = [];
  let previousEnd = 0;
  for (const match of String(text).matchAll(/\d+/g)) {
    const separator = String(text).slice(previousEnd, match.index);
    const value = Number(match[0]);
    if (current.length && /\p{L}/u.test(separator)) {
      runs.push(current);
      current = [];
    }
    if (value >= VALUE_MIN && value <= VALUE_MAX)
      current.push(value);
    previousEnd = match.index + match[0].length;
  }
  if (current.length)
    runs.push(current);
  return runs.reduce((best, run) => run.length > best.length ? run : best, []);
}
function requestedNumbers(numbers, expectedCount) {
  return expectedCount > 0 ? numbers.slice(0, expectedCount) : numbers;
}
function countNumbers(numbers) {
  const counts = Array(DIMENSION).fill(0);
  numbers.forEach((number) => {
    counts[number - VALUE_MIN] += 1;
  });
  return counts;
}
function hellingerFeature(counts) {
  const total = counts.reduce((sum, value) => sum + value, 0) + ALPHA * DIMENSION;
  return counts.map((value) => Math.sqrt((value + ALPHA) / total));
}
function splitIntoFour(values) {
  const base = Math.floor(values.length / 4);
  const remainder = values.length % 4;
  const chunks = [];
  let start = 0;
  for (let index = 0;index < 4; index += 1) {
    const size = base + (index < remainder ? 1 : 0);
    chunks.push(values.slice(start, start + size));
    start += size;
  }
  return chunks;
}
function orderedBlockFeature(numbers) {
  const pieces = [];
  for (const chunk of splitIntoFour(numbers)) {
    const bins = Array(16).fill(0.5);
    for (const value of chunk) {
      const index = Math.min(15, Math.floor((value - 1) / 355 * 16));
      bins[index] += 1;
    }
    const total = bins.reduce((sum, value) => sum + value, 0);
    pieces.push(...bins.map((value) => Math.sqrt(value / total)));
  }
  const lastDigits = Array(10).fill(0.5);
  numbers.forEach((value) => {
    lastDigits[value % 10] += 1;
  });
  const lastTotal = lastDigits.reduce((sum, value) => sum + value, 0);
  pieces.push(...lastDigits.map((value) => Math.sqrt(value / lastTotal)));
  return pieces;
}

// shared/throughput.ts
var MIN_WINDOW_MS = 250;
var MIN_EVENTS = 4;
var MIN_TOKENS = 16;
var USAGE_RATIO = [0.5, 2];
var USAGE_GRACE_MS = 1500;
async function readBefore(reader, deadline) {
  if (deadline === Infinity)
    return reader.read();
  let clear = () => {};
  const expired = new Promise((resolve) => {
    const timer = setTimeout(resolve, Math.max(0, deadline - performance.now()));
    clear = () => clearTimeout(timer);
  });
  try {
    return await Promise.race([reader.read(), expired]);
  } finally {
    clear();
  }
}
function estimateTokens(text) {
  let tokens = 0;
  for (const [part] of text.matchAll(/ ?\p{L}+|\p{N}+|\s+|[^\s\p{L}\p{N}]+/gu)) {
    tokens += /\p{N}/u.test(part) ? Math.ceil(part.length / 3) : /\p{L}/u.test(part) ? Math.ceil(part.length / 4) : 1;
  }
  return tokens;
}
function outputUsage(value) {
  const usage = value && typeof value === "object" ? value : {};
  if (typeof usage.candidatesTokenCount === "number" && usage.candidatesTokenCount > 0)
    return { output: usage.candidatesTokenCount, reasoning: 0 };
  const output = usage.completion_tokens ?? usage.output_tokens;
  if (typeof output !== "number" || output <= 0)
    return;
  const reasoning = (usage.completion_tokens_details ?? usage.output_tokens_details)?.reasoning_tokens;
  return { output, reasoning: typeof reasoning === "number" ? reasoning : undefined };
}
function throughputMeter(startedAt = performance.now()) {
  let text = "", events = 0, reasoningAt, firstAt = 0, firstLength = 0, lastAt = 0;
  return {
    reasoning() {
      reasoningAt ??= performance.now();
    },
    update(value) {
      if (value.length <= text.length)
        return;
      const now = performance.now();
      if (!events) {
        firstAt = now;
        firstLength = value.length;
      }
      text = value;
      lastAt = now;
      events++;
    },
    result(usage) {
      if (!events)
        return;
      const ttftMs = firstAt - startedAt;
      const total = estimateTokens(text), share = (total - estimateTokens(text.slice(0, firstLength))) / total;
      const reported = outputUsage(usage), covers = (count) => count >= USAGE_RATIO[0] * total;
      const plausible = (count) => covers(count) && count <= USAGE_RATIO[1] * total;
      let tokens = total * share, windowMs = lastAt - firstAt, estimated = true;
      if (reported?.reasoning !== undefined) {
        const visible = reported.output - reported.reasoning;
        if (plausible(visible)) {
          tokens = visible * share;
          estimated = false;
        }
      } else if (reported && reasoningAt !== undefined && reasoningAt < firstAt) {
        if (covers(reported.output)) {
          tokens = reported.output;
          windowMs = lastAt - reasoningAt;
          estimated = false;
        }
      } else if (reported && plausible(reported.output)) {
        tokens = reported.output * share;
        estimated = false;
      }
      if (events < MIN_EVENTS || windowMs < MIN_WINDOW_MS || tokens < MIN_TOKENS)
        return { ttftMs };
      return { ttftMs, tokensPerSecond: tokens * 1000 / windowMs, ...estimated ? { estimated } : {} };
    }
  };
}

// shared/completion.ts
function isObject(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}
function object(value) {
  return isObject(value) ? value : {};
}
function array(value) {
  return Array.isArray(value) ? value.map(object) : [];
}
function string(value) {
  return typeof value === "string" ? value : "";
}
var GEMINI_BLOCK_REASONS = [
  "SAFETY",
  "RECITATION",
  "BLOCKLIST",
  "PROHIBITED_CONTENT",
  "SPII",
  "MODEL_ARMOR",
  "IMAGE_SAFETY",
  "IMAGE_PROHIBITED_CONTENT",
  "IMAGE_RECITATION"
];
function geminiContent(response) {
  const candidates = array(response.candidates);
  const candidate = candidates.find((item) => item.index === 0) ?? candidates.find((item) => item.index === undefined);
  const parts = array(object(candidate?.content).parts);
  const blocked = string(object(response.promptFeedback).blockReason);
  let finish = string(candidate?.finishReason);
  if (blocked && blocked !== "BLOCK_REASON_UNSPECIFIED" || GEMINI_BLOCK_REASONS.includes(finish))
    finish = "content_filter";
  else if (finish === "STOP")
    finish = "stop";
  else if (finish === "MAX_TOKENS")
    finish = "length";
  else if (finish === "FINISH_REASON_UNSPECIFIED")
    finish = "";
  return {
    text: parts.filter((part) => part.thought !== true).map((part) => string(part.text)).join(""),
    thinking: parts.some((part) => part.thought === true),
    finish
  };
}

// shared/detect-request.ts
function requestEndpoint(config) {
  let url;
  try {
    url = new URL(config.baseUrl);
  } catch {
    throw new Error("Base URL must be a valid HTTP or HTTPS URL.");
  }
  if (!["https:", "http:"].includes(url.protocol) || url.username || url.password || url.hash) {
    throw new Error("Base URL must use HTTP or HTTPS without credentials, a query, or a fragment.");
  }
  if (config.format === "gemini")
    return geminiEndpoint(url, config.model, config.stream);
  if (url.search)
    throw new Error("Base URL must use HTTP or HTTPS without credentials, a query, or a fragment.");
  const suffix = config.format === "responses" ? "/responses" : config.format === "anthropic" ? "/messages" : "/chat/completions";
  const path = url.pathname.replace(/\/+$/, "");
  if (geminiMethod.test(path) || /\/(responses|messages|chat\/completions)$/.test(path) && !path.endsWith(suffix)) {
    throw new Error("The endpoint in --baseurl does not match --api.");
  }
  url.pathname = path.endsWith(suffix) ? path : (path || "/v1") + suffix;
  return url.href;
}
var minimumNumbers = (expected) => Math.max(80, Math.ceil(expected * 0.55));
var acceptedSample = (sample) => sample.state === "complete" || sample.state === "truncated";
var cleanText = (value) => stripVTControlCharacters(value).replace(/[\x00-\x1f\x7f-\x9f]/g, " ");
function errorMessage(error, key = "") {
  const message = error instanceof Error ? error.message : String(error);
  return cleanText(key ? message.replaceAll(key, "[REDACTED]") : message).slice(0, 500);
}
var record = (value) => value !== null && typeof value === "object" && !Array.isArray(value) ? value : {};
var items = (value) => Array.isArray(value) ? value.map(record) : [];
var string2 = (value) => typeof value === "string" ? value : "";
var responseText = (data) => items(data.output).filter((item) => item.type === "message").flatMap((item) => items(item.content)).filter((part) => part.type === "output_text").map((part) => string2(part.text)).join("");
function buildDetectRequest(config, prompt) {
  const url = requestEndpoint(config);
  const headers = completionHeaders(config, config.apiKey, config.stream ?? true);
  if (isOpenCodeUrl(url))
    headers["x-opencode-session"] = openCodeSessionId();
  const body = completionBody(config, prompt);
  if (config.format === "responses")
    delete body.max_output_tokens;
  else if (config.format === "openai") {
    delete body.max_tokens;
    if (body.stream)
      body.stream_options = { include_usage: true };
  }
  return { url, headers, body };
}
async function requestSample(options, challenge, signal, update) {
  const { config } = options;
  const controller = new AbortController;
  const combined = AbortSignal.any([signal, controller.signal]);
  const sample = {
    state: "waiting",
    text: "",
    rawText: "",
    count: 0,
    expectedCount: challenge.expected_count,
    startedAt: Date.now()
  };
  let timedOut = false;
  const timer = options.timeoutMs > 0 ? setTimeout(() => {
    timedOut = true;
    controller.abort();
  }, options.timeoutMs) : undefined;
  let reader;
  let finish = "", terminal = false, truncated = false, raw = "", usage;
  let meter;
  const report = () => update({ ...sample });
  const metadata = (data) => {
    const model = config.format === "gemini" ? data.modelVersion : data.model;
    const id = config.format === "gemini" ? data.responseId : data.id;
    if (typeof model === "string")
      sample.responseModel = model;
    if (typeof id === "string")
      sample.responseId = id;
    const counts = config.format === "gemini" ? data.usageMetadata : data.usage;
    if (counts)
      usage = { ...usage, ...record(counts) };
  };
  const acceptText = (text, final = false) => {
    sample.rawText = text;
    const numbers = parseNumbers(final ? text : text.replace(/\d+$/, ""));
    sample.count = numbers.length;
    sample.text = text;
    if (!options.strict && numbers.length >= challenge.expected_count) {
      sample.text = numbers.slice(0, challenge.expected_count).join(", ");
      sample.count = challenge.expected_count;
      truncated = !final || numbers.length > challenge.expected_count;
    }
    report();
  };
  const appendText = (part) => {
    raw += part;
    meter?.update(raw);
    if (!truncated)
      acceptText(raw);
  };
  const upstreamError = (data) => {
    if (data.error || data.type === "error") {
      throw new Error(`Upstream error: ${string2(data.error?.message) || string2(data.message) || string2(data.error) || "Request failed."}`);
    }
  };
  const event = (frame) => {
    const payload = frame.split(/\r\n|\r|\n/).filter((line) => line.startsWith("data:")).map((line) => line.slice(5).replace(/^ /, "")).join(`
`);
    if (!payload)
      return;
    if (payload.trim() === "[DONE]") {
      terminal = true;
      return;
    }
    let data;
    try {
      data = record(JSON.parse(payload));
    } catch {
      throw new Error("The SSE response contains invalid JSON.");
    }
    upstreamError(data);
    metadata(data);
    if (config.format === "openai") {
      const choice = items(data.choices).find((choice) => choice.index === 0) ?? items(data.choices)[0];
      if (choice?.delta?.refusal)
        throw new Error("The model refused the request.");
      if (choice?.delta?.reasoning_content || choice?.delta?.reasoning)
        meter?.reasoning();
      if (choice?.finish_reason)
        finish = string2(choice.finish_reason);
      if (typeof choice?.delta?.content === "string")
        appendText(choice.delta.content);
    } else if (config.format === "anthropic") {
      if (data.type === "message_start")
        metadata(record(data.message));
      if (["thinking", "redacted_thinking"].includes(data.content_block?.type) || data.delta?.type === "thinking_delta")
        meter?.reasoning();
      if (data.type === "content_block_start" && data.content_block?.type === "text")
        appendText(string2(data.content_block.text));
      if (data.type === "content_block_delta" && data.delta?.type === "text_delta")
        appendText(string2(data.delta.text));
      if (data.type === "message_delta")
        finish = string2(data.delta?.stop_reason) || finish;
      if (data.type === "message_stop")
        terminal = true;
    } else if (config.format === "gemini") {
      const content = geminiContent(data);
      if (content.thinking)
        meter?.reasoning();
      if (content.finish) {
        finish = content.finish;
        terminal = true;
      }
      if (content.text && finish !== "content_filter")
        appendText(content.text);
    } else {
      if (data.type === "response.created" || data.type === "response.in_progress")
        metadata(record(data.response));
      if (string2(data.type).startsWith("response.reasoning"))
        meter?.reasoning();
      if (data.type === "response.output_text.delta")
        appendText(string2(data.delta));
      if (data.type === "response.output_text.done" && !sample.rawText)
        acceptText(string2(data.text), true);
      if (data.type === "response.output_item.done" && !sample.rawText) {
        acceptText(responseText({ output: [data.item] }), true);
      }
      if (data.type === "response.refusal.delta")
        throw new Error("The model refused the request.");
      if (data.type === "response.completed") {
        const response = record(data.response);
        metadata(response);
        terminal = true;
        finish = string2(response.status) || "completed";
        const full = responseText(response);
        if (full && !truncated)
          acceptText(full, true);
      }
      if (data.type === "response.failed" || data.type === "response.incomplete") {
        throw new Error(`Responses request did not complete: ${string2(data.response?.error?.message) || string2(data.response?.incomplete_details?.reason) || data.type}.`);
      }
    }
    if (["refusal", "content_filter"].includes(finish))
      throw new Error("The model refused the request.");
  };
  report();
  try {
    combined.throwIfAborted();
    const prompt = options.renderPrompt ? await options.renderPrompt(challenge.prompt) : challenge.prompt;
    const { url, headers, body } = buildDetectRequest(config, prompt);
    const init = {
      method: "POST",
      headers,
      body: JSON.stringify(body),
      signal: combined,
      redirect: "error",
      timeout: false
    };
    const requestStartedAt = performance.now();
    const response = await fetch(url, init);
    if (!response.ok) {
      const body = await response.text();
      let detail = body;
      try {
        const data = record(JSON.parse(body));
        detail = string2(data.error?.message) || string2(data.message) || body;
      } catch {}
      throw new Error(`HTTP ${response.status}: ${detail || response.statusText}`);
    }
    if (response.headers.get("content-type")?.toLowerCase().includes("text/event-stream")) {
      if (!response.body)
        throw new Error("The server returned an empty SSE body.");
      reader = response.body.getReader();
      meter = throughputMeter(requestStartedAt);
      const decoder = new TextDecoder;
      let buffer = "", deadline = Infinity, draining = true;
      const reading = () => !terminal && (!truncated || draining);
      const handle = (frame) => {
        if (!truncated)
          return event(frame);
        try {
          event(frame);
        } catch {
          draining = false;
        }
      };
      while (reading()) {
        if (truncated && deadline === Infinity)
          deadline = performance.now() + USAGE_GRACE_MS;
        const chunk = await readBefore(reader, deadline);
        if (!chunk)
          break;
        const { done, value } = chunk;
        if (value?.length && sample.firstByteMs === undefined) {
          clearTimeout(timer);
          sample.firstByteMs = Date.now() - sample.startedAt;
          sample.state = "streaming";
          report();
        }
        buffer += done ? decoder.decode() : decoder.decode(value, { stream: true });
        let boundary;
        while (reading() && (boundary = /\r\n\r\n|\n\n|\r\r/.exec(buffer))) {
          handle(buffer.slice(0, boundary.index));
          buffer = buffer.slice(boundary.index + boundary[0].length);
        }
        if (done) {
          if (reading() && buffer.trim())
            handle(buffer);
          break;
        }
      }
    } else {
      let data;
      try {
        data = record(await response.json());
      } catch (error) {
        if (combined.aborted)
          throw error;
        throw new Error("The server did not return valid JSON or SSE.");
      }
      clearTimeout(timer);
      sample.firstByteMs = Date.now() - sample.startedAt;
      upstreamError(data);
      metadata(data);
      let text;
      if (config.format === "responses") {
        text = responseText(data);
        finish = string2(data.status);
        terminal = finish === "completed";
      } else if (config.format === "anthropic") {
        text = items(data.content).filter((part) => part.type === "text").map((part) => string2(part.text)).join("");
        finish = string2(data.stop_reason);
        terminal = true;
      } else if (config.format === "gemini") {
        const content = geminiContent(data);
        text = content.text;
        finish = content.finish;
        terminal = !!finish;
      } else {
        const choice = items(data.choices)[0];
        if (choice?.message?.refusal)
          throw new Error("The model refused the request.");
        text = string2(choice?.message?.content);
        finish = string2(choice?.finish_reason);
        terminal = true;
      }
      if (["refusal", "content_filter"].includes(finish))
        throw new Error("The model refused the request.");
      if (!terminal || !["stop", "end_turn", "completed"].includes(finish)) {
        throw new Error(`The response did not complete (${finish || "missing finish status"}).`);
      }
      acceptText(text, true);
    }
    combined.throwIfAborted();
    if (!truncated && (!terminal || !["stop", "end_turn", "completed"].includes(finish))) {
      throw new Error(`The response did not complete (${finish || "missing finish status"}).`);
    }
    if (!truncated)
      acceptText(sample.rawText, true);
    if (sample.count < minimumNumbers(challenge.expected_count)) {
      throw new Error(`Too few valid numbers: ${sample.count}; need at least ${minimumNumbers(challenge.expected_count)}.`);
    }
    sample.state = truncated ? "truncated" : "complete";
  } catch (error) {
    sample.state = signal.aborted ? "cancelled" : "failed";
    sample.error = signal.aborted ? "Cancelled." : timedOut ? `Timed out after ${options.timeoutMs / 1000}s waiting for ${config.stream ? "the first SSE byte" : "the JSON response"}.` : errorMessage(error, config.apiKey);
  } finally {
    clearTimeout(timer);
    controller.abort();
    if (reader) {
      await reader.cancel().catch(() => {});
      reader.releaseLock();
    }
    sample.finishedAt = Date.now();
    sample.throughput = meter?.result(usage);
    report();
  }
  return { ...sample };
}

// shared/rerank-wasm.ts
var rerank_wasm_default = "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mTkDACAHQQhqIQcgAUEIaiEBIAogBUEBaiIFag0ACwsgACAFNgIIIAAgCDYCBCAAIAY2AgAPCyACIAcQiYGAgAAACyAMIAJBuJLAgAAQkYGAgAAACyADIAJByJLAgAAQkYGAgAAAC8QCAQp/QQAhAkEAIAEoAgwiAyABKAIIIgRrIgUgBSADSxsiBkEDdCEHAkACQAJAIAZB/////wFLDQAgB0H4////B0sNAEEAIQUCQAJAIAcNAEEIIQhBACEGDAELENmAgIAAQQghAiAHQQgQ1YCAgAAiCEUNAQsCQCAEIANPDQAgASgCBCEJIAQgA2shCiAEQQN0IQcgASgCACEDQQAhBSAIIQEDQCAEIAVqIgsgAygCCCICTw0DIAsgCSgCAGoiCyACTw0EIAEgAygCBCICIAdqKwMAIAIgC0EDdGorAwCiOQMAIAdBCGohByABQQhqIQEgCiAFQQFqIgVqDQALCyAAIAU2AgggACAINgIEIAAgBjYCAA8LIAIgBxCJgYCAAAALIAsgAkGYl8CAABCRgYCAAAALIAsgAkGol8CAABCRgYCAAAAL2AICC38BfEEAIQJBACABKAIQIgMgASgCDCIEayIFIAUgA0sbIgZBA3QhBwJAAkACQCAGQf////8BSw0AIAdB+P///wdLDQBBACEFAkACQCAHDQBBCCEIQQAhBgwBCxDZgICAAEEIIQIgB0EIENWAgIAAIghFDQELAkAgBCADTw0AIAEoAgghCSABKAIEIQogBCADayELIARBA3QhByABKAIAIQNBACEFIAghAQNAIAQgBWoiDCADKAIIIgJPDQMgDCAJKAIAaiIMIAJPDQQgASADKAIEIgIgB2orAwAgCisDACINoSACIAxBA3RqKwMAIA2hojkDACAHQQhqIQcgAUEIaiEBIAsgBUEBaiIFag0ACwsgACAFNgIIIAAgCDYCBCAAIAY2AgAPCyACIAcQiYGAgAAACyAMIAJBuJfAgAAQkYGAgAAACyAMIAJByJfAgAAQkYGAgAAAC60EAgp/AXwjgICAgABBEGsiAiSAgICAACABKAIIIQNBACEEQQAhBQJAAkACQAJAAkACQCABKAIEIgZFDQAgA0UNASAGIANuIAYgA3BBAEdqIQULIAVBA3QhByAFQf////8BSw0BIAdB+P///wdLDQECQAJAIAcNAEEIIQhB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EJGBgIAAAAujBQEFfyOAgICAAEEgayIDJICAgIAAAkACQCACDQAgAEF/NgIADAELAkAgASgCACIEQX5qQQNJDQAgAEF/NgIADAELIAMgAkF/ajYCBCADIAFBBGo2AgBBACECIANBADYCECADQoCAgIDAADcCCCADQQA2AhwgA0KAgICAwAA3AhRBACEFAkADQCADKAIEIgZFDQEgAygCACIHKAIAIgFFDQEgASACakGACEsNASADIAZBf2o2AgQgAyAHQQRqNgIAAkAgAygCHCICIAMoAhRHDQAgA0EUahC0gICAAAsgBUEBaiEFIAMoAhggAkECdGogATYCACADIAJBAWo2AhwDQCADQQEQmYCAgAAiBkUNAgJAIAMoAhAiAiADKAIIRw0AIANBCGoQtICAgAALIAMoAgwgAkECdGogBjYCACADIAJBAWoiAjYCECABQX9qIgENAAsgBSAERw0ACyADQQAQmYCAgAAiAUUNAAJAIAMoAhAiAiADKAIIRw0AIANBCGoQtICAgAALIAMoAgwgAkECdGogATYCACADIAJBAWoiAjYCECADKAIEDQAgACADKAIMIAIgAygCGCADKAIcELiAgIAAAkAgAygCFCICRQ0AIAMoAhggAkECdEEEENaAgIAACyADQQhqEJKAgIAAIAMoAggiAkUNASADKAIMIAJBAnRBBBDWgICAAAwBCyAAQX82AgACQCADKAIUIgJFDQAgAygCGCACQQJ0QQQQ1oCAgAALAkAgAygCECIBRQ0AIAMoAgwhAgNAIAIoAgAiBiAGKAIAQX9qIgY2AgACQCAGDQAgAhC3gICAAAsgAkEEaiECIAFBf2oiAQ0ACwsgAygCCCICRQ0AIAMoAgwgAkECdEEEENaAgIAACyADQSBqJICAgIAACygAAkBBAC0AwKnAgABBAUYNAEGYqcCAACAAELyAgIAAGgtBmKnAgAALmAIBCn8gASgCBCECIAEoAgAhAwJAAkACQAJAIAAoAgAiBCAAKAIEIgVGDQAgACgCFCEGIAAoAhAhByAAKAIMIQggASgCCCACQQN0aiEBIAUgBGtBA3YhCSAAKAIIIQADQCAHKAIAIgVFDQIgACAFbiIKIAgoAggiC08NAyAAIAogBWxrIgUgBigCCCILTw0EIAEgBCsDACAIKAIEIApBA3RqKwMAIAYoAgQgBUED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gICAACADKAJAISAgAygCRCEPAkACQAJAIAMoAkgiCiAIIAogCEkbIgggAygCACADKAIIIiRrTQ0AIAMgJCAIQQhBCBCvgICAACADKAIIISQMAQsgCEUNAQtBACEKIAMoAgQhFgJAIAhBAUYNACAIQQFxISIgCEEDdEFwcSEEIBYgJEEDdGohEkEAIQpBACEIA0AgEiAIaiILIBAgCGoiDisDACAPIAhqIg0rAwChOQMAIAtBCGogDkEIaisDACANQQhqKwMAoTkDACAKQX5qIQogBCAIQRBqIghHDQALICQgCmshJCAiRQ0BQQAgCmshCgsgFiAkQQN0aiAQIApBA3QiCGorAwAgDyAIaisDAKE5AwAgJEEBaiEkCyADICQ2AggCQCAgRQ0AIA8gIEEDdEEIENaAgIAACwJAIAMoAgwiCEUNACAQIAhBA3RBCBDWgICAAAsgACADKAIINgIIIAAgAykCADcCACAFIAZBA3RBCBDWgICAACADQdACaiSAgICAAA8LQQAgICACQdSfwIAAEJCBgIAAAAsgFiACIAJBxJ/AgAAQkIGAgAAACyAgICQgAkG0n8CAABCQgYCAAAALICQgFiACQaSfwIAAEJCBgIAAAAuJCAIHfwF8I4CAgIAAQdAAayIEJICAgIAAIAQgAjYCBBDZgICAAAJAIAIgAmwiBUEDdCIGQQgQ1YCAgAAiB0UNACAFQX9qIghBB3EhCSAHIQoCQAJAIAVBfmpBB0kNACAIQXhxIQggByEKA0AgCkKAgICAgICA8D83AwAgCkE4akKAgICAgICA8D83AwAgCkEwakKAgICAgICA8D83AwAgCkEoakKAgICAgICA8D83AwAgCkEgakKAgICAgICA8D83AwAgCkEYakKAgICAgICA8D83AwAgCkEQakKAgICAgICA8D83AwAgCkEIakKAgICAgICA8D83AwAgCkHAAGohCiAIQXhqIggNAAsgCUUNAQsDQCAKQoCAgICAgIDwPzcDACAKQQhqIQogCUF/aiIJDQALCyAKQoCAgICAgIDwPzcDACAEIAc2AgwgBCAFNgIIIAQgBTYCEAJAAkAgAUECSQ0AIAFBAWohCCAAQQRqIQogACgCACEJA0AgCSACbCAKKAIAIglqIgAgBU8NAiAHIABBA3RqIgAgACsDAEQAAAAAAADwP6A5AwAgCkEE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q8CAADYCrKvAgABBAEG0q8CAADYCwKvAgABBAEGsq8CAADYCtKvAgABBAEG8q8CAADYCyKvAgABBAEG0q8CAADYCvKvAgABBAEHEq8CAADYC0KvAgABBAEG8q8CAADYCxKvAgABBAEHMq8CAADYC2KvAgABBAEHEq8CAADYCzKvAgABBAEHMq8CAADYC1KvAgABBAEHUq8CAADYC4KvAgABBAEHUq8CAADYC3KvAgABBAEHcq8CAADYC6KvAgABBAEHcq8CAADYC5KvAgABBAEHkq8CAADYC8KvAgABBAEHkq8CAADYC7KvAgABBAEHsq8CAADYC+KvAgABBAEHsq8CAADYC9KvAgABBAEH0q8CAADYCgKzAgABBAEH0q8CAADYC/KvAgABBAEH8q8CAADYCiKzAgABBAEH8q8CAADYChKzAgABBAEGErMCAADYCkKzAgABBAEGErMCAADYCjKzAgABBAEGMrMCAADYCmKzAgABBAEGUrMCAADYCoKzAgABBAEGMrMCAADYClKzAgABBAEGcrMCAADYCqKzAgABBAEGUrMCAADYCnKzAgABBAEGkrMCAADYCsKzAgABBAEGcrMCAADYCpKzAgABBAEGsrMCAADYCuKzAgABBAEGkrMCAADYCrKzAgABBAEG0rMCAADYCwKzAgABBAEGsrMCAADYCtKzAgABBAEG8rMCAADYCyKzAgABBAEG0rMCAADYCvKzAgABBAEHErMCAADYC0KzAgABBAEG8rMCAADYCxKzAgABBAEHMrMCAADYC2KzAgABBAEHErMCAADYCzKzAgABBAEHUrMCAADYC4KzAgABBAEHMrMCAADYC1KzAgABBAEHcrMCAADYC6KzAgABBAEHUrMCAADYC3KzAgABBAEHkrMCAADYC8KzAgABBAEHcrMCAADYC5KzAgABBAEHsrMCAADYC+KzAgABBAEHkrMCAADYC7KzAgABBAEH0rMCAADYCgK3AgABBAEHsrMCAADYC9KzAgABBAEH8rMCAADYCiK3AgABBAEH0rMCAADYC/KzAgABBAEGErcCAADYCkK3AgABBAEH8rMCAADYChK3AgABBACAGQQ9qQXhxIgBBeGoiAjYCqK3AgABBAEGErcCAADYCjK3AgABBACAGIABrIAlBWGoiAGpBCGoiCDYCoK3AgAAgAiAIQQFyNgIEIAYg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6YCAgAAhAQsCQCABRQ0AIAFBfGotAABBA3FFDQAgAEUNACABQQAgAPwLAAsgAQsNACABIAAQ84CAgAAACy8BAX8jgICAgABBEGsiAiSAgICAACACIAE2AgwgAiAANgIIIAJBCGoQ34CAgAAAC84CAQR/QQAhAgJAIAFBCHYiA0UNAEEfIQIgAUGAgIAITw0AIAFBJiADZyICa3ZBAXEgAkEBdHJBPnMhAgsgAEIANwIQIAAgAjYCHCACQQJ0QfypwIAAaiEDAkBBACgCmK3AgABBASACdCIEcQ0AIAMgADYCACAAIAM2AhggACAANgIMIAAgADYCCEEAQQAoApitwIAAIARyNgKYrcCAAA8LAkACQAJAIAMoAgAiBCgCBEF4cSABRw0AIAQhAgwBCyABQQBBGSACQQF2ayACQR9GG3QhAwNAIAQgA0EddkEEcWoiBSgCECICRQ0CIANBAXQhAyACIQQgAigCBEF4cSABRw0ACwsgAigCCCIDIAA2AgwgAiAANgIIIABBADYCGCAAIAI2AgwgACADNgIIDwsgBUEQaiAANgIAIAAgBDYCGCAAIAA2AgwgACAANgIIC14BAn9BACEBQQBBACgC+KnAgAAiAkEBajYC+KnAgAACQCACQQBIDQBBASEBQQAtAMypwIAADQBBACAAOgDMqcCAAEEAQQAoAsipwIAAQQFqNgLIqcCAAEECIQELIAELPAEBfyOAgICAAEEQayIBJICAgIAAIAFBhICAgACtQiCGIAFBD2qthDcDAEHPgcCAACABIAAQj4GAgAAAC0QBAX8jgICAgABBEGsiAiSAgICAACACQQhqIAFBjKTAgABBCxCTgYCAACACQQhqEJKBgIAAIQEgAkEQaiSAgICAACABC2gBAn8jgICAgABBEGsiASSAgICAACABQQA6AA8Q2YCAgAACQEEBQQEQ1YCAgAAiAg0AQQFBARCKgYCAAAALIAAgAUEPaq03AwAgACACrTcDCCACQQFBARDWgICAACABQRBqJICAgIAACx4AIABBACkCyKLAgAA3AgggAEEAKQLAosCAADcCAAseACAAQQApAriiwIAANwIIIABBACkCsKLAgAA3AgALRAACQCAAKAIAQX9GDQAgASAAKAIEIAAoAggQmIGAgAAPCyABKAIAIAEoAgQgACgCDCgCACIAKAIAIAAoAgQQjoGAgAALFAAgAEH8o8CAADYCBCAAIAE2AgALDAAgACABKQIANwMAC1QBAn8gASgCBCECIAEoAgAhAxDZgICAAAJAQQhBBBDVgICAACIBDQBBBEEIEIqBgIAAAAsgASACNgIEIAEgAzYCACAAQfyjwIAANgIEIAAgATYCAAsUACABIAAoAgAgACgCBBCYgYCAAAueAgEGfyAAKAIIIQICQAJAIAFBgAFPDQBBASEDDAELAkAgAUGAEE8NAEECIQMMAQtBA0EEIAFBgIAESRshAwsCQCADIAAoAgAgAmtNDQAgACACIANBAUEBENuAgIAACyAAKAIEIAJqIQQCQAJAIAFBgAFJDQAgAUE/cUGAf3IhBSABQQZ2IQYCQCABQYAQTw0AIAQgBToAASAEIAZBwAFyOgAADAILIAFBDHYhByAGQT9xQYB/ciEGAkAgAUH//wNLDQAgBCAFOgACIAQgBjoAASAEIAdB4AFyOgAADAILIAQgBToAAyAEIAY6AAIgBCAHQT9xQYB/cjoAASAEIAFBEnZBcHI6AAAMAQsgBCABOgAACyAAIAMgAmo2AghBAAteAQF/AkACQAJAIAIgACgCACAAKAIIIgNrTQ0AIAAgAyACQQFBARDbgICAACAAKAIIIQMMAQsgAkUNAQsgAkUNACAAKAIEIANqIAEgAvwKAAALIAAgAyACajYCCEEAC6EBAgJ/AX4jgICAgABBIGsiAiSAgICAAAJAIAEoAgBBf0cNACABKAIMIQMgAkEANgIcIAJCgICAgBA3AhQgAkEUakHgocCAACADKAIAIgMoAgAgAygCBBCOgYCAABogAiACKAIcIgM2AhAgAiACKQIUIgQ3AwggASADNgIIIAEgBDcCAAsgAEGYpMCAADYCBCAAIAE2AgAgAkEgaiSAgICAAAuFAgICfwF+I4CAgIAAQSBrIgIkgICAgAACQCABKAIAQX9HDQAgASgCDCEDIAJBADYCGCACQoCAgIAQNwIQIAJBEGpB4KHAgAAgAygCACIDKAIAIAMoAgQQjoGAgAAaIAIgAigCGCIDNgIIIAIgAikCECIENwMAIAEgAzYCCCABIAQ3AgALIAEoAgghAyABQQA2AgggASkCACEEIAFCgICAgBA3AgAgAiADNgIYIAIgBDcDEBDZgICAAAJAQQxBBBDVgICAACIBDQBBBEEMEIqBgIAAAAsgASACKAIYNgIIIAEgAikDEDcCACAAQZikwIAANgIEIAAgATYCACACQSBqJICAgIAACwkAIABBADYCAAsUACAAQeChwIAAIAEgAhCOgYCAAAvAAQECfwJAAkAgAkUNAEEALQDBrcCAACEDQQBBAToAwa3AgABB0K3AgAAhBEGAgMSAAEHQrcCAAE0NACACQYCAxIAAQdCtwIAAa0sNACADQf8BcQ0AQYCAxIAAQdCtwIAAayECDAELQQAhBAJAIAJBEHYgAkH//wNxQQBHaiICQAAiA0F/Rw0AQQAhAgwBCyACQRB0IgJBcGogAiADQRB0IgRBACACa0YbIQILIABBADYCCCAAIAI2AgQgACAENgIACyYAAkAgAUUNAEHgpMCAAEE5QfykwIAAEI+BgIAAAAsgAEEANgIACyMAAkAgAUUNACACIAMQioGAgAAACyAAIAM2AgQgACACNgIACxwAAkAgAEUNACAAIAEQioGAgAAACxCLgYCAAAALDQAgASAAEPKAgIAAAAsXAEGMpcCAAEEjQaClwIAAEI+BgIAAAAsVACAAIAFBAXRBAXIgAhCPgYCAAAALFAAgASAAKAIAIAAoAgQQl4GAgAAL9AQBCH8jgICAgABBEGsiBCSAgICAAAJAAkACQCADQQFxDQAgAi0AACIFDQFBACEFDAILIAAgAiADQQF2IAEoAgwRgoCAgACAgICAACEFDAELIAEoAgwhBkEAIQcDQCACQQFqIQgCQAJAAkACQAJAIAXAQX9KDQAgBUH/AXEiCUGAAUYNASAJQcABRw0DIAQgATYCBCAEIAA2AgAgBEKggICABjcCCCADIAdBA3RqIgUoAgAgBCAFKAIEEYOAgIAAgICAgABFDQJBASEFDAYLAkAgACAIIAVB/wFxIgUgBhGCgICAAICAgIAADQAgCCAFaiECDAQLQQEhBQwFCwJAIAAgAkEDaiIFIAIvAAEiAiAGEYKAgIAAgICAgAANACAFIAJqIQIMAwtBASEFDAQLIAdBAWohByAIIQIMAQtBoICAgAYhCgJAIAVBAXFFDQAgAkEFaiEIIAIoAAEhCgtBACEJAkACQCAFQQJxDQBBACELIAghAgwBCyAIQQJqIQIgCC8AACELCwJAAkAgBUEEcQ0AIAIhCAwBCyACQQJqIQggAi8AACEJCwJAAkAgBUEIcQ0AIAghAgwBCyAIQQJqIQIgCC8AACEHCwJAIAVBEHFFDQAgAyALQf//A3FBA3RqLwEEIQsLAkAgBUEgcUUNACADIAlB//8DcUEDdGovAQQhCQsgBCAJOwEOIAQgCzsBDCAEIAo2AgggBCABNgIEIAQgADYCAAJAIAMgB0EDdGoiBSgCACAEIAUoAgQRg4CAgACAgICAAEUNAEEBIQUMAwsgB0EBaiEHCyACLQAAIgUNAAtBACEFCyAEQRBqJICAgIAAIAULRwEBfyOAgICAAEEgayIDJICAgIAAIAMgATYCECADIAA2AgwgA0EBOwEcIAMgAjYCGCADIANBDGo2AhQgA0EUahDwgICAAAALzQICAX8BfiOAgICAAEEgayIEJICAgIAAAkACQAJAIAAgAksNACABIAJLDQFBlICAgACtQiCGIQUgACABTQ0CIAQgADYCCCAEIAE2AgwgBCAFIARBDGqthDcDGCAEIAUgBEEIaq2ENwMQQYCAwIAAIARBEGogAxCPgYCAAAALIAQgADYCCCAEIAI2AgwgBEGUgICAAK1CIIYiBSAEQQxqrYQ3AxggBCAFIARBCGqthDcDEEHfgMCAACAEQRBqIAMQj4GAgAAACyAEIAE2AgggBCACNgIMIARBlICAgACtQiCGIgUgBEEMaq2ENwMYIAQgBSAEQQhqrYQ3AxBBmIHAgAAgBEEQaiADEI+BgIAAAAsgBCABNgIIIAQgAjYCDCAEIAUgBEEMaq2ENwMYIAQgBSAEQQhqrYQ3AxBBmIHAgAAgBEEQaiADEI+BgIAAAAtfAgF/AX4jgICAgABBIGsiAySAgICAACADIAE2AgwgAyAANgIIIANBlICAgACtQiCGIgQgA0EIaq2ENwMYIAMgBCADQQxqrYQ3AxBBqIDAgAAgA0EQaiACEI+BgIAAAAuLAQECfyAALQAEIgEhAgJAIAAtAAVFDQBBASECAkAgAUEBcQ0AAkAgACgCACICLQAKQYABcQ0AIAIoAgBBsaXAgABBAiACKAIEKAIMEYKAgIAAgICAgAAhAgwBCyACKAIAQbClwIAAQQEgAigCBCgCDBGCgICAAICAgIAAIQILIAAgAjoABAsgAkEBcQs1ACABKAIAIAIgAyABKAIEKAIMEYKAgIAAgICAgAAhAyAAQQA6AAUgACADOgAEIAAgATYCAAuZBgIIfwF+QStBfyAAKAIIIgZBgICAAXEiBxshCCAHQRV2QQEgARsgBWohCQJAAkAgBkGAgIAEcQ0AQQAhAgwBCwJAAkAgA0EQSQ0AIAIgAxCVgYCAACEHDAELAkAgAw0AQQAhBwwBCyADQQNxIQpBACELQQAhBwJAIANBBEkNACADQQxxIQxBACELQQAhBwNAIAcgAiALaiINLAAAQb9/SmogDUEBaiwAAEG/f0pqIA1BAmosAABBv39KaiANQQNqLAAAQb9/SmohByAMIAtBBGoiC0cNAAsgCkUNAQsgAiALaiENA0AgByANLAAAQb9/SmohByANQQFqIQ0gCkF/aiIKDQALCyAHIAlqIQkLIAhBLSABGyEMAkACQCAJIAAvAQwiAU8NAAJAAkACQCAGQYCAgAhxDQAgASAJayEIQQAhB0EAIQECQAJAAkAgBkEddkEDcQ4EAgABAAILIAghAQwBCyAIQf7/A3FBAXYhAQsgBkH///8AcSEJIAAoAgQhCyAAKAIAIQoDQCAHQf//A3EgAUH//wNxTw0CQQEhDSAHQQFqIQcgCiAJIAsoAhARg4CAgACAgICAAEUNAAwFCwsgACAAKQIIIg6nQYCAgP95cUGwgICAAnI2AghBASENIAAoAgAiCiAAKAIEIgsgDCACIAMQloGAgAANA0EAIQcgASAJa0H//wNxIQIDQCAHQf//A3EgAk8NAkEBIQ0gB0EBaiEHIApBMCALKAIQEYOAgIAAgICAgABFDQAMBAsLQQEhDSAKIAsgDCACIAMQloGAgAANAiAKIAQgBSALKAIMEYKAgIAAgICAgAANAkEAIQcgCCABa0H//wNxIQADQCAHQf//A3EiAiAASSENIAIgAE8NAyAHQQFqIQcgCiAJIAsoAhARg4CAgACAgICAAEUNAAwDCwtBASENIAogBCAFIAsoAgwRgoCAgACAgICAAA0BIAAgDjcCCEEADwtBASENIAAoAgAiByAAKAIEIgogDCACIAMQloGAgAANACAHIAQgBSAKKAIMEYKAgIAAgICAgAAhDQsgDQvrBgEIfwJAAkAgASAAQQNqQXxxIgIgAGsiA0kNACABIANrIgRBAnYiBUUNACAEQQNxIQZBACEHQQAhAQJAIAIgAEYNAEEAIQhBACEBAkAgACACayIJQXxLDQBBACEIQQAhAQNAIAEgACAIaiICLAAAQb9/SmogAkEBaiwAAEG/f0pqIAJBAmosAABBv39KaiACQQNqLAAAQb9/SmohASAIQQRqIggNAAsLIAAgCGohAgNAIAEgAiwAAEG/f0pqIQEgAkEBaiECIAlBAWoiCQ0ACwsgACADaiEJAkAgBkUNACAJIARB/P///wdxaiICLAAAQb9/SiEHIAZBAUYNACAHIAIsAAFBv39KaiEHIAZBAkYNACAHIAIsAAJBv39KaiEHCyAHIAFqIQgDQCAJIQMgBUUNAiAFQcABIAVBwAFJGyIHQQNxIQYCQAJAIAdBAnQiBEHwB3EiAQ0AQQAhAgwBCyADIAFqIQBBACECIAMhAQNAIAFBDGooAgAiCUF/c0EHdiAJQQZ2ckGBgoQIcSABQQhqKAIAIglBf3NBB3YgCUEGdnJBgYKECHEgAUEEaigCACIJQX9zQQd2IAlBBnZyQYGChAhxIAEoAgAiCUF/c0EHdiAJQQZ2ckGBgoQIcSACampqaiECIAFBEGoiASAARw0ACwsgBSAHayEFIAMgBGohCSACQQh2Qf+B/AdxIAJB/4H8B3FqQYGABGxBEHYgCGohCCAGRQ0ACyADIAdB/AFxQQJ0aiICKAIAIgFBf3NBB3YgAUEGdnJBgYKECHEhAQJAIAZBAUYNACACKAIEIglBf3NBB3YgCUEGdnJBgYKECHEgAWohASAGQQJGDQAgAigCCCICQX9zQQd2IAJBBnZyQYGChAhxIAFqIQELIAFBCHZB/4EccSABQf+B/AdxakGBgARsQRB2IAhqIQgMAQsCQCABDQBBAA8LIAFBA3EhAkEAIQlBACEIAkAgAUEESQ0AIAFBfHEhBUEAIQhBACEJA0AgCCAAIAlqIgEsAABBv39KaiABQQFqLAAAQb9/SmogAUECaiwAAEG/f0pqIAFBA2osAABBv39KaiEIIAUgCUEEaiIJRw0ACyACRQ0BCyAAIAlqIQEDQCAIIAEsAABBv39KaiEIIAFBAWohASACQX9qIgINAAsLIAgLRgACQCACQX9GDQAgACACIAEoAhARg4CAgACAgICAAEUNAEEBDwsCQCADDQBBAA8LIAAgAyAEIAEoAgwRgoCAgACAgICAAAueBQEHfwJAAkAgACgCCCIDQYCAgMABcUUNAAJAAkACQAJAAkAgA0GAgICAAXFFDQAgAC8BDiIEDQFBACECDAILAkAgAkEQSQ0AIAEgAhCVgYCAACEFDAQLAkAgAg0AQQAhBQwECyACQQNxIQZBACEHQQAhBQJAIAJBBEkNACACQQxxIQRBACEFQQAhBwNAIAUgASAHaiIILAAAQb9/SmogCEEBaiwAAEG/f0pqIAhBAmosAABBv39KaiAIQQNqLAAAQb9/SmohBSAEIAdBBGoiB0cNAAsgBkUNBAsgASAHaiEIA0AgBSAILAAAQb9/SmohBSAIQQFqIQggBkF/aiIGDQAMBAsLIAEgAmohB0EAIQIgASEIIAQhBgNAIAgiBSAHRg0CAkACQCAFLAAAIghBf0wNACAFQQFqIQgMAQsCQCAIQWBPDQAgBUECaiEIDAELIAVBBEEDIAhBb0sbaiEICyAIIAVrIAJqIQIgBkF/aiIGDQALC0EAIQYLIAQgBmshBQsgBSAALwEMIghPDQAgCCAFayEJQQAhBUEAIQQCQAJAAkAgA0EddkEDcQ4EAgABAgILIAkhBAwBCyAJQf7/A3FBAXYhBAsgA0H///8AcSEHIAAoAgQhBiAAKAIAIQACQANAIAVB//8DcSAEQf//A3FPDQFBASEIIAVBAWohBSAAIAcgBigCEBGDgICAAICAgIAADQMMAAsLQQEhCCAAIAEgAiAGKAIMEYKAgIAAgICAgAANAUEAIQUgCSAEa0H//wNxIQIDQCAFQf//A3EiBCACSSEIIAQgAk8NAiAFQQFqIQUgACAHIAYoAhARg4CAgACAgICAAA0CDAALCyAAKAIAIAEgAiAAKAIEKAIMEYKAgIAAgICAgAAhCAsgCAseACAAKAIAIAEgAiAAKAIEKAIMEYKAgIAAgICAgAALvwIBB38jgICAgABBEGsiAiSAgICAAEEKIQMgACgCACIEIQUCQCAEQegHSQ0AQQohAyAEIQUDQCACQQZqIANqIgZBfGogBSIAIABBkM4AbiIFQZDOAGxrIgdB//8DcUHkAG4iCEEBdC8As6XAgAA7AAAgBkF+aiAHIAhB5ABsa0H//wNxQQF0LwCzpcCAADsAACADQXxqIQMgAEH/rOIESw0ACwsCQAJAIAVBCUsNACAFIQAMAQsgAkEGaiADQX5qIgNqIAUgBUH//wNxQeQAbiIAQeQAbGtB//8DcUEBdC8As6XAgAA7AAALAkACQCAERQ0AIABFDQELIAJBBmogA0F/aiIDaiAAQQF0LQC0pcCAADoAAAsgAUEBQQFBACACQQZqIANqQQogA2sQlIGAgAAhAyACQRBqJICAgIAAIAMLPAEBfyOAgICAAEEQayIBJICAgIAAIAFBlYCAgACtQiCGIAFBD2qthDcDAEGYgsCAACABIAAQj4GAgAAACxIAIAFBzKjAgABBGBCXgYCAAAs8AQF/I4CAgIAAQRBrIgEkgICAgAAgAUGWgICAAK1CIIYgAUEPaq2ENwMAQZiCwIAAIAEgABCPgYCAAAALEgAgAUGsqMCAAEEgEJeBgIAAC0oBAX8jgICAgABBEGsiAySAgICAACADIAE2AgQgAyAANgIAIANBl4CAgACtQiCGIAOthDcDCEGYgsCAACADQQhqIAIQj4GAgAAACxMAQfumwIAAQTMgABCPgYCAAAALFABBlKfAgABB8wAgABCPgYCAAAALGABBzafAgABBmQFBnKjAgAAQj4GAgAAAC0oBA39BACEDAkAgAkUNAAJAA0AgAC0AACIEIAEtAAAiBUcNASAAQQFqIQAgAUEBaiEBIAJBf2oiAkUNAgwACwsgBCAFayEDCyADC24BBn4gACADQv////8PgyIFIAFC/////w+DIgZ+IgcgA0IgiCIIIAZ+IgYgBSABQiCIIgl+fCIFQiCGfCIKNwMAIAAgCCAJfiAFIAZUrUIghiAFQiCIhHwgCiAHVK18IAQgAX4gAyACfnx8NwMIC7oIBAF/AX4DfwR+I4CAgIAAQbABayIFJICAgIAAQgAhBgJAAkACQAJAAkACQAJAAkAgBHkgA3lCwAB8IARCAFIbpyIHIAJ5IAF5QsAAfCACQgBSG6ciCE0NACAIQT9LDQEgB0HfAEsNAiAHIAhrQSBJDQMgBUGgAWogAyAEQeAAIAdrIgkQqIGAgAAgBTUCoAFCAXwhCkIAIQtCACEGDAQLIAEgA1QiCCACIARUIAIgBFEbRQ0FQgAhDAwGCyABIAEgA4AiDCADfn0hAUIAIQZCACECDAULIAIgAiADQv////8PgyIEgCIGIAN+fUIghiABQiCIIgyEIASAIgJCIIYgDCACIAN+fUIghiABQv////8Pg4QiASAEgCIDhCEMIAEgAyAEfn0hASACQiCIIAaEIQZCACECDAQLIAVBMGogASACQcAAIAhrIggQqIGAgAAgBUEgaiADIAQgCBCogYCAAEIAIQYgBSADQgAgBSkDMCAFKQMggCIMQgAQo4GAgAAgBUEQaiAEQgAgDEIAEKOBgIAAIAUpAwAhCgJAIAUpAxggBSkDCCINIAUpAxB8IgsgDVStfEIAUg0AIAEgClQiCCACIAtUIAIgC1EbRQ0CCyAEIAJ8IAMgAXwiASADVK18IAt9IAEgClStfSECIAxCf3whDCABIAp9IQEMAwsCQAJAA0AgBUGQAWogASACQcAAIAhrIggQqIGAgAAgBSkDkAEhDAJAIAggCU8NACAFQdAAaiADIAQgCBCogYCAACAFQcAAaiADIAQgDCAFKQNQgCINQgAQo4GAgAACQCABIAUpA0AiClQiCCACIAUpA0giDFQgAiAMURsNACACIAx9IAitfSECIAEgCn0hASAGIAsgDXwiDCALVK18IQYMBwsgAiAEfCABIAN8IgQgAVStfCAMfSAEIApUrX0hAiAEIAp9IQEgBiANIAt8Qn98IgwgC1StfCEGDAYLIAVBgAFqIAwgCoAiDEIAIAggCWsiCBCqgYCAACAFQfAAaiADIAQgDEIAEKOBgIAAIAVB4ABqIAUpA3AgBSkDeCAIEKqBgIAAIAUpA4gBIAZ8IAUpA4ABIgYgC3wiCyAGVK18IQYCQCAHIAIgBSkDaH0gASAFKQNgIgxUrX0iAnkgASAMfSIBeULAAHwgAkIAUhunIghNDQAgCEE/Sw0CDAELCyABIANUIgggAiAEVCACIARRG0UNASALIQwMBAsgASABIAOAIgIgA359IQEgBiALIAJ8IgwgC1StfCEGQgAhAgwDCyACIAR9IAitfSECIAEgA30hASAGIAtCAXwiDFCtfCEGDAILIAIgC30gCK19IQIgASAKfSEBQgAhBgwBCyACIAR9IAitfSECIAEgA30hAUIBIQwLIAAgATcDECAAIAw3AwAgACACNwMYIAAgBjcDCCAFQbABaiSAgICAAAtIAQF/I4CAgIAAQSBrIgUkgICAgAAgBSABIAIgAyAEEKSBgIAAIAUpAxAhBCAAIAUpAxg3AwggACAENwMAIAVBIGokgICAgAALhwUEAX8BfgJ/A3wjgICAgABBEGshASAAvSICQj+IpyEDAkACQAJAAkACQAJAAkACQCACQiCIp0H/////B3EiBEGrxpiEBEkNAAJAIAAgAGENACAADwsgAETvOfr+Qi6GQGQNAiAARNK8et0rI4bAY0UNASABRAAAAAAAAKC2IACjtjgCBCABKgIEGkQAAAAAAAAAACEFIABEUTAt1RBJh8BjRQ0BDAcLAkAgBEHC3Nj+A0sNACAEQYCAwPEDTQ0DRAAAAAAAAAAAIQZBACEEIAAhBQwGCyAEQbHFwv8DTQ0DCyAARP6CK2VHFfc/oiADQQN0KwPoqMCAAKD8AiEEDAMLIABEAAAAAAAA4H+iDwsgASAARAAAAAAAAOB/oDkDCCABKwMIGiAARAAAAAAAAPA/oA8LIANBAXMgA2shBAsgACAEtyIFRAAA4P5CLua/oqAiACAFRHY8eTXvOeo9oiIGoSEFCyAAIAUgBSAFIAWiIgcgByAHIAcgB0TQpL5yaTdmPqJE8WvSxUG9u76gokQs3iWvalYRP6CiRJO9vhZswWa/oKJEPlVVVVVVxT+goqEiB6JEAAAAAAAAAEAgB6GjIAahoEQAAAAAAADwP6AhBSAERQ0AAkACQAJAAkAgBEH/B0oNACAEQYJ4Tg0DIAVEAAAAAAAAYAOiIQUgBEG4cE0NASAEQckHaiEEDAMLIAVEAAAAAAAA4H+iIQUgBEH+D0sNASAEQYF4aiEEDAILIAVEAAAAAAAAYAOiIQUgBEHwaCAEQfBoSxtBkg9qIQQMAQsgBUQAAAAAAADgf6IhBSAEQf0XIARB/RdJG0GCcGohBAsgBSAEQf8Haq1CNIa/oiEFCyAFCwoAIAAQpoGAgAALTgEBfgJAAkAgA0HAAHENACADRQ0BIAJBACADa62GIAEgA60iBIiEIQEgAiAEiCECDAELIAIgA62IIQFCACECCyAAIAE3AwAgACACNwMIC0gBAX8jgICAgABBIGsiBSSAgICAACAFIAEgAiADIAQQpIGAgAAgBSkDACEEIAAgBSkDCDcDCCAAIAQ3AwAgBUEgaiSAgICAAAtOAQF+AkACQCADQcAAcQ0AIANFDQEgAiADrSIEhiABQQAgA2utiIQhAiABIASGIQEMAQsgASADrYYhAkIAIQELIAAgATcDACAAIAI3AwgL6QQEAX8BfgJ/BH4jgICAgABBkAFrIgMkgICAgAACQCACQoCAgICAgICAwABaDQAgACACQgGGWg0AAkACQCACIAJCf3wiBINQDQAgAiACeaciBUF+aiIGrSIHhiIIQoCAgICAgICAIFgNAiAIQoCAgICAgICAwABaDQIgACAIQgGGIglaDQIgA0GAAWpCAEKAgICAgICAgIB/IAl9IgIgCUIAEKmBgIAAIANB8ABqIAMpA4ABIgQgAykDiAEiCiAJQgAQo4GAgAAgA0HgAGogBCAKQgGEIABCAYZCABCjgYCAACACIAMpA3h9IAMpA3AiAkIAUq19IQRCACACfSEKIAMpA2ghAiADKQNgIQACQCAGIAFqIgZBPk0NAAJAIAEgBWpBv39qIgFBP25BAXENACADQdAAaiAKIAQgAkIAEKOBgIAAIAZBQWohBiADKQNYIABCAYh8IQIgAykDUCEACyABQT9JDQADQCADQcAAaiAKIAQgAkIAEKOBgIAAIANBMGogCiAEIABCAYggAykDSHxCABCjgYCAACADKQM4IAMpA0BCAYh8IQIgAykDMCEAIAZBgn9qIgZBPksNAAsLIANBIGogACACIAYQqoGAgAAgA0EQaiAKIAQgAiAGQT9zrYhCABCjgYCAACADIAMpAxggAykDKEL///////////8Ag3wgAykDECICIAMpAyBCfoN8IAJUrXxCAnxCACAJQgAQo4GAgAAgAykDCCICQgAgCCAIIAJWG30gB4ghAgwBC0IAIQIgAUHAAE8NACAEIAAgAa2GgyECCyADQZABaiSAgICAACACDwsAC+0EAwF/B34EfyOAgICAAEEgayICJICAgIAAAkACQAJAAkACQCAAvSIDQoCAgICAgID4/wCDQoCAgICAgID4/wBRDQBCACABvSIEfUKAgICAgICA+P8Ag1ANACADQv///////////wCDIgUgBEL///////////8AgyIGVA0EAkAgBUIAIAVCgICAgICAgHh8IgQgBCAFVhsiB0KAgICAgICA+P8Ag30iBSAGQgAgBkKAgICAgICAeHwiBCAEIAZWGyIIQoCAgICAgID4/wCDIgl9IgRCAYZUDQAgBiAJUQ0CIAUgBIIhBQsCQCAHQjSIIganIgogCEI0iCIHpyILayIMQR9LDQACQCAGIAdRDQAgDEEDcSENAkAgCyAKa0F8Sw0AIAxBHHEhDANAIAVCACAEIAUgBFQbfUIBhiIFQgAgBCAFIARUG31CAYYiBUIAIAQgBSAEVBt9QgGGIgVCACAEIAUgBFQbfUIBhiEFIAxBfGoiDA0ACyANRQ0BC0EAIA1rIQwDQCAFQgAgBCAFIARUG31CAYYhBSAMQQFqIgwNAAsLIAVCACAEIAUgBFQbfSEEDAQLIAxBwABPDQIgAkEQaiAFQgAgDBCqgYCAACAEIAIpAxgiBlgNAiACIAIpAxAgBiAEQgAQpYGAgAAgAikDACEEDAMLIAAgAaIiACAAoyEADAMLAAsgBSAMIAQQq4GAgAAhBAsgA0KAgICAgICAgIB/gyEFAkAgBFANACALQTQgBHmnQT9zayIMIAsgDCALSRsiDGutQjSGIAV8IAQgDK2GfL8hAAwBCyAFvyEACyACQSBqJICAgIAAIAALDAAgACABEKyBgIAACwuqKQIAQYCAwAAL+CgWc2xpY2UgaW5kZXggc3RhcnRzIGF0IMANIGJ1dCBlbmRzIGF0IMAAIGluZGV4IG91dCBvZiBib3VuZHM6IHRoZSBsZW4gaXMgwBIgYnV0IHRoZSBpbmRleCBpcyDAABJyYW5nZSBzdGFydCBpbmRleCDAIiBvdXQgb2YgcmFuZ2UgZm9yIHNsaWNlIG9mIGxlbmd0aCDAABByYW5nZSBlbmQgaW5kZXggwCIgb3V0IG9mIHJhbmdlIGZvciBzbGljZSBvZiBsZW5ndGggwABIY2Fubm90IGFjY2VzcyBhIFRocmVhZCBMb2NhbCBTdG9yYWdlIHZhbHVlIGR1cmluZyBvciBhZnRlciBkZXN0cnVjdGlvbjogwAAvcnVzdC9kZXBzL2hhc2hicm93bi0wLjE3LjEvc3JjL3Jhdy5ycwBzaGFyZWQvLi4vc2RrL3J1c3Qvc3JjL3JlcmFuay9jb250ZXh0LnJzAC9ydXN0Yy84OGQ5ZTEyYWUxNzhmYWIwZmI1Y2MwNTBhOTRkYTg1Njg1ZDQ0OWVhL2xpYnJhcnkvY29yZS9zcmMvc2xpY2Uvc29ydC9zaGFyZWQvc21hbGxzb3J0LnJzAC9Vc2Vycy9pa2FsZWlvLy5ydXN0dXAvdG9vbGNoYWlucy9zdGFibGUtYWFyY2g2NC1hcHBsZS1kYXJ3aW4vbGliL3J1c3RsaWIvc3JjL3J1c3QvbGlicmFyeS9zdGQvc3JjL3N5cy90aHJlYWRfbG9jYWwvbm9fdGhyZWFkcy5ycwAvcnVzdGMvODhkOWUxMmFlMTc4ZmFiMGZiNWNjMDUwYTk0ZGE4NTY4NWQ0NDllYS9saWJyYXJ5L3N0ZC9zcmMvc3lzL3N5bmMvcndsb2NrL25vX3RocmVhZHMucnMAL1VzZXJzL2lrYWxlaW8vLnJ1c3R1cC90b29sY2hhaW5zL3N0YWJsZS1hYXJjaDY0LWFwcGxlLWRhcndpbi9saWIvcnVzdGxpYi9zcmMvcnVzdC9saWJyYXJ5L2NvcmUvc3JjL3NsaWNlL2l0ZXIucnMAc2hhcmVkLy4uL3Nkay9ydXN0L3NyYy9yZXJhbmsva2VybmVsLnJzAC9Vc2Vycy9pa2FsZWlvLy5ydXN0dXAvdG9vbGNoYWlucy9zdGFibGUtYWFyY2g2NC1hcHBsZS1kYXJ3aW4vbGliL3J1c3RsaWIvc3JjL3J1c3QvbGlicmFyeS9zdGQvc3JjL3RocmVhZC9sb2NhbC5ycwBzaGFyZWQvLi4vc2RrL3J1c3Qvc3JjL3JlcmFuay9zZXF1ZW5jZS5ycwBzaGFyZWQvLi4vc2RrL3J1c3Qvc3JjL3JlcmFuay9tb2QucnMAL3J1c3RjLzg4ZDllMTJhZTE3OGZhYjBmYjVjYzA1MGE5NGRhODU2ODVkNDQ5ZWEvbGlicmFyeS9hbGxvYy9zcmMvcmF3X3ZlYy9tb2QucnMAL3J1c3QvZGVwcy9kbG1hbGxvYy0wLjIuMTMvc3JjL2RsbWFsbG9jLnJzAHNoYXJlZC8uLi9zZGsvcnVzdC9zcmMvbnVtZXJpYy5ycwCqAhAAcQAAAO8FAAAiAAAAtwMQACkAAABWAAAAHQAAAEEBEAAoAAAAEwAAACwAAABBARAAKAAAABYAAAAaAAAAQQEQACgAAAAaAAAAIAAAAEEBEAAoAAAAGgAAACcAAABBARAAKAAAABsAAAAaAAAAQQEQACgAAAB4AAAAGQAAAEEBEAAoAAAAeAAAACEAAABBARAAKAAAAHkAAAAZAAAAQQEQACgAAAB5AAAAJwAAAEEBEAAoAAAATQAAACQAAAC3AxAAKQAAAPkAAAAeAAAAtwMQACkAAAD5AAAAJQAAALcDEAApAAAA+QAAAB0AAAC3AxAAKQAAAPoAAAAZAAAAtwMQACkAAAD7AAAAIgAAALcDEAApAAAA+wAAADQAAAC3AxAAKQAAAPsAAAAdAAAAtwMQACkAAAAAAQAAJgAAALcDEAApAAAAAAEAADIAAAC3AxAAKQAAAAMBAAAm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";

// shared/rerank.ts
var instance;
function kernel() {
  if (!instance) {
    const bytes = Uint8Array.from(atob(rerank_wasm_default), (c) => c.charCodeAt(0));
    instance = new WebAssembly.Instance(new WebAssembly.Module(bytes)).exports;
  }
  return instance;
}
function packGroup(answers) {
  return answers.flatMap((values) => [values.length, ...values]);
}
function rerank(scores, answers, references) {
  if (answers.length !== 3 || answers.some((x) => x.length < 80))
    return scores;
  const top = scores.map((_, i) => i).sort((a, b) => scores[b] - scores[a]).slice(0, 4);
  const query = packGroup(answers);
  const size = 1 + top.reduce((n, i) => n + references[i].length, 0) + query.length;
  const api = kernel();
  const offset = api.allocate(size);
  const input = new Uint32Array(api.memory.buffer, offset, size);
  input[0] = top.length;
  let pos = 1;
  for (const i of top) {
    input.set(references[i], pos);
    pos += references[i].length;
  }
  input.set(query, pos);
  const output = api.adjust();
  if (!output)
    throw new Error("Invalid reference groups for shortlist ranking.");
  const delta = new Float64Array(api.memory.buffer, output, top.length);
  const ranking = scores.slice();
  top.forEach((i, j) => {
    ranking[i] += delta[j];
  });
  if (!ranking.every(Number.isFinite))
    throw new Error("Invalid shortlist ranking.");
  return ranking;
}

// shared/positional.ts
var POSITIONAL_WEIGHTS = [0.6, 0.15, 0.125, 0.125];
var CENTRES = Array.from({ length: 24 }, (_, i) => 1 + i * 354 / 23);
var LAGS = [1, 2, 3, 5, 8, 13, 21, 34];
var mean = (values) => values.reduce((sum, x) => sum + x, 0) / values.length;
var fraction = (length, test) => {
  let hits = 0;
  for (let i = 0;i < length; i++)
    if (test(i))
      hits++;
  return hits / length;
};
function positionKernel(x) {
  const n = x.length, out = Array(34 * 3).fill(0);
  x.forEach((value, position) => {
    const t = (position + 0.5) * 2 / n - 1, basis = [t, 0.5 * (3 * t * t - 1), 0.5 * (5 * t ** 3 - 3 * t)];
    const features = [
      ...CENTRES.map((centre) => Math.exp(-0.5 * ((value - centre) / 20) ** 2)),
      ...Array.from({ length: 10 }, (_, digit) => digit === value % 10 ? 1 : 0)
    ];
    features.forEach((weight, k) => basis.forEach((b, j) => {
      out[k * 3 + j] += weight * b / n;
    }));
  });
  return out;
}
function centredTransitions(symbols, bins) {
  const joint = Array(bins * bins).fill(0.5), total = symbols.length - 1 + 0.5 * bins * bins;
  for (let i = 1;i < symbols.length; i++)
    joint[symbols[i - 1] * bins + symbols[i]] += 1;
  for (let i = 0;i < joint.length; i++)
    joint[i] /= total;
  const rows = Array.from({ length: bins }, (_, a) => joint.slice(a * bins, a * bins + bins).reduce((s, v) => s + v, 0));
  const columns = Array.from({ length: bins }, (_, b) => rows.reduce((s, _, a) => s + joint[a * bins + b], 0));
  return joint.map((value, i) => value - rows[Math.floor(i / bins)] * columns[i % bins]);
}
function sequenceFeatures(x) {
  const n = x.length, m = mean(x), sd = Math.max(Math.sqrt(mean(x.map((v) => (v - m) ** 2))), 1);
  const s = x.map((v) => (v - m) / sd), out = [];
  for (const lag of LAGS) {
    const count = n - lag, d = Array.from({ length: count }, (_, i) => x[i + lag] - x[i]);
    out.push(mean(d.map((_, i) => s[i + lag] * s[i])), mean(d.map(Math.abs)) / 355, fraction(count, (i) => d[i] > 0), fraction(count, (i) => d[i] === 0), fraction(count, (i) => Math.abs(d[i]) <= 5), fraction(count, (i) => Math.abs(d[i]) <= 20));
  }
  out.push(...centredTransitions(x.map((v) => Math.min(7, Math.floor((v - 1) * 8 / 355))), 8));
  out.push(...centredTransitions(x.map((v) => v % 10), 10));
  const difference = Array.from({ length: n - 1 }, (_, i) => x[i + 1] - x[i]);
  const zStep = Array.from({ length: n - 1 }, (_, i) => Math.abs(s[i + 1] - s[i]));
  out.push(fraction(n - 2, (i) => Math.sign(difference[i + 1]) === Math.sign(difference[i])), fraction(n - 2, (i) => difference[i + 1] === difference[i]), fraction(n - 1, (i) => x[i] % 10 === x[i + 1] % 10), fraction(n - 1, (i) => zStep[i] > 1), fraction(n - 1, (i) => zStep[i] > 2));
  const buckets = x.map((v) => Math.min(15, Math.floor((v - 1) * 16 / 355)));
  for (const width of [4, 8, 16]) {
    let sum = 0;
    for (let i = 0;i + width <= n; i++)
      sum += new Set(buckets.slice(i, i + width)).size / width;
    out.push(sum / (n - width + 1));
  }
  return out;
}
function positionalFeatures(numbers) {
  return [hellingerFeature(countNumbers(numbers)), orderedBlockFeature(numbers), positionKernel(numbers), sequenceFeatures(numbers)];
}
function positionalDecision(numbers, head) {
  const parts = positionalFeatures(numbers);
  const x = parts.flatMap((block, j) => {
    const p = head.params[j], scaled = block.map((v, i) => (v - p.mean[i]) / p.scale[i]);
    const length = Math.max(Math.sqrt(scaled.reduce((sum, v) => sum + v * v, 0)), 0.000000000001);
    return scaled.map((v) => v / length * Math.sqrt(POSITIONAL_WEIGHTS[j]));
  });
  return head.weights.map((row, k) => row.reduce((sum, w, i) => sum + w * x[i], head.bias[k]));
}

// shared/shared-detector.ts
var dot = (a, b) => a.reduce((sum, x, i) => sum + x * b[i], 0);
var mean2 = (a) => a.reduce((sum, x) => sum + x, 0) / a.length;
var norm = (a) => {
  const n = Math.max(Math.sqrt(dot(a, a)), 0.000000000001);
  return a.map((x) => x / n);
};
var z = (a) => {
  const m = mean2(a), s = Math.max(Math.sqrt(mean2(a.map((x) => (x - m) ** 2))), 0.000000000001);
  return a.map((x) => (x - m) / s);
};
var columnMean = (a) => a[0].map((_, i) => mean2(a.map((r) => r[i])));
var median = (a) => {
  const v = [...a].sort((x, y) => x - y), i = Math.floor(v.length / 2);
  return v.length % 2 ? v[i] : (v[i - 1] + v[i]) / 2;
};
var blocks = (n) => [hellingerFeature(countNumbers(n)), orderedBlockFeature(n)];
var transform = (b, p) => b.flatMap((v, j) => norm(v.map((x, i) => (x - p[j].mean[i]) / p[j].scale[i])).map((x) => x * Math.sqrt(j === 0 ? 0.75 : 0.25)));
var centered = (v, p) => v.map((x, i) => (x - p.feature_mean[i]) / p.feature_scale[i]);
var subtract = (v, b) => {
  const coefficients = b.map((row) => dot(v, row));
  return v.map((x, i) => x - b.reduce((sum, row, j) => sum + coefficients[j] * row[i], 0));
};
var referenceNorms = new WeakMap;
function nearest(x, references) {
  let norms = referenceNorms.get(references);
  if (!norms) {
    norms = references.map((r) => dot(r, r));
    referenceNorms.set(references, norms);
  }
  const xx = dot(x, x);
  return mean2(references.map((r, i) => Math.max(0, xx + norms[i] - 2 * dot(x, r))).sort((a, b) => a - b).slice(0, 7));
}
function baseline(b, bank) {
  const { hellinger: h, ordered_blocks: o } = bank;
  const hUnit = norm(subtract(centered(b[0], h), h.nuisance_basis));
  const marginal = h.centroids.map((row) => dot(hUnit, row));
  const oCentered = centered(b[1], o), raw = norm(oCentered), projected = norm(subtract(oCentered, o.nuisance_basis));
  const templates = o.centroids.map((_, i) => Math.max(...o.environment_centroids.map((rows) => dot(raw, rows[i]))));
  const nuisance = o.centroids.map((row) => dot(projected, row));
  const tz = z(templates), nz = z(nuisance), ordered = z(tz.map((v, i) => 0.5 * v + 0.5 * nz[i])), mz = z(marginal);
  return mz.map((v, i) => 0.5 * v + 0.5 * ordered[i]);
}
function supportsSharedDetector(bank, artifact) {
  return artifact.schema === "shared-detector-v2" && bank.built_at === artifact.bank_built_at && bank.models.length === artifact.model_ids.length && bank.models.every((m, i) => m.id === artifact.model_ids[i] && m.response_count === artifact.response_counts[i]);
}
function calibrateRanking(ranking, artifact) {
  const head = artifact.calibration, binding = head?.binding;
  const tau = artifact.rerank ? head?.rerank_tau : head?.tau;
  if (tau === undefined || !head || !binding || head.schema !== "shared-confidence-v2" || head.method !== "ranking-temperature" || !Number.isFinite(tau) || tau < 0.001 || tau > 1000 || binding.base_sha256 !== artifact.base_sha256 || binding.reference_sha256 !== artifact.source_reference_sha256 || binding.model_ids.length !== ranking.length || ranking.length !== artifact.model_ids.length || !ranking.every(Number.isFinite) || !binding.model_ids.every((id, i) => id === artifact.model_ids[i]))
    return null;
  const logits = ranking.map((score) => tau * score);
  const maximum = Math.max(...logits), weights = logits.map((value) => Math.exp(value - maximum)), sum = weights.reduce((a, b) => a + b, 0);
  return weights.map((value) => value / sum);
}
function rankSharedNumbers(numbers, artifact) {
  const scores = baseRanking(numbers, artifact.ranker);
  return artifact.rerank ? rerank(scores, numbers, artifact.rerank) : scores;
}
function baseRanking(numbers, a) {
  const full = numbers.map(blocks);
  const ax = full.map((b) => transform(b, a.full_params));
  const lda = numbers.map((n) => {
    const x = transform(blocks(n.slice(0, 128)), a.head_params);
    return z(a.lda_weights.map((row, i) => dot(row, x) + a.lda_bias[i]));
  });
  const l = z(columnMean(lda)), near = z(a.references.map((ref) => median(ax.map((x) => -nearest(x, ref)))));
  const base = z(columnMean(full.map((b) => baseline(b, a.bank))));
  const frequency = z(l.map((x, i) => 0.5 * x + 0.25 * near[i] + 0.25 * base[i]));
  const positional = z(columnMean(numbers.map((n) => z(positionalDecision(n, a.positional)))));
  const ranking = frequency.map((x, i) => a.blend.frequency * x + a.blend.positional * positional[i]);
  if (!ranking.every(Number.isFinite))
    throw new Error("排名计算产生无效数值，请刷新后重试");
  return ranking;
}
var SEQUENCE_LIMITS = { autocorrelation: -0.23, small_step_share: 0.05, nearby_pair_share: 0.07, rerank_nearby_share: 0.08 };
function nearbyPairShare(numbers) {
  let close = 0, pairs = 0;
  for (let lag = 1;lag <= 3; lag++) {
    for (let i = lag;i < numbers.length; i++) {
      if (Math.abs(numbers[i] - numbers[i - lag]) <= 20)
        close++;
      pairs++;
    }
  }
  return close / pairs;
}
function sequenceShape(numbers, hasRerank) {
  const shapes = numbers.map((n) => {
    const m = mean2(n), variance = mean2(n.map((x) => (x - m) ** 2)), steps = n.slice(1).map((x, i) => x - n[i]);
    return {
      autocorrelation: variance ? mean2(steps.map((_, i) => (n[i + 1] - m) * (n[i] - m))) / variance : 1,
      small_step_share: mean2(steps.map((d) => Math.abs(d) <= 20 ? 1 : 0))
    };
  });
  const autocorrelation = median(shapes.map((s) => s.autocorrelation)), small_step_share = median(shapes.map((s) => s.small_step_share));
  return {
    autocorrelation,
    small_step_share,
    model_like: autocorrelation <= SEQUENCE_LIMITS.autocorrelation || small_step_share <= SEQUENCE_LIMITS.small_step_share || median(numbers.map(nearbyPairShare)) <= (hasRerank ? SEQUENCE_LIMITS.rerank_nearby_share : SEQUENCE_LIMITS.nearby_pair_share)
  };
}
function analyzeSharedOutputs(outputs, bank, artifact, options = {}) {
  if (!supportsSharedDetector(bank, artifact))
    throw new Error("The reference bank does not match the detector. Run fpd retrain --data-dir DIR for this bank.");
  const parsed = outputs.map((o) => parseNumbers(o.text));
  const diagnostics = outputs.map((o, index) => {
    const minimum = Math.max(80, Math.ceil((o.expected_count || 0) * 0.55));
    const raw = Array.from(o.text.matchAll(/-?\d+/g), (m) => Number(m[0]));
    return {
      index,
      parsed_numbers: parsed[index].length,
      minimum_numbers: minimum,
      accepted: parsed[index].length >= minimum,
      raw_out_of_range_count: raw.filter((n) => n < 1 || n > 355).length
    };
  });
  const used = diagnostics.filter((d) => d.accepted).length;
  const scored = parsed.map((numbers, i) => requestedNumbers(numbers, outputs[i].expected_count));
  const accepted = scored.filter((_, i) => diagnostics[i].accepted);
  const sequence = used ? sequenceShape(accepted, !!artifact.rerank) : null;
  const common = {
    probability: null,
    probability_status: "unavailable",
    used_outputs: used,
    diagnostics,
    sequence,
    method: "shared-detector-v2",
    model_version: { base_sha256: artifact.base_sha256 }
  };
  const notModel = {
    ...common,
    prediction: "",
    prediction_name: "不像语言模型回答",
    family_prediction_name: "",
    results: [],
    decision: "not_model",
    evidence: {
      insufficient: true,
      label: "不像语言模型回答",
      reason: "相邻数字的变化方式与参考库中的语言模型回答不同，常见于程序生成、排序或打乱顺序的数字。未生成排名。",
      threshold: null,
      method: "sequence-shape"
    }
  };
  if (options.allowPartial && used > 0 && used < 3 && outputs.length <= 3) {
    if (!sequence.model_like)
      return notModel;
    const ranking = rankSharedNumbers(accepted, artifact);
    const order = artifact.model_ids.map((_, i) => i).sort((i, j) => ranking[j] - ranking[i]);
    const results = order.map((i) => ({
      model: artifact.model_ids[i],
      display_name: bank.models[i].display_name,
      family: bank.models[i].family,
      family_name: bank.models[i].family_name,
      score: ranking[i],
      probability: null
    }));
    const first = order[0];
    return {
      ...common,
      method: "shared-ranker-partial-v1",
      decision: "partial",
      prediction: results[0].model,
      prediction_name: results[0].display_name,
      family_prediction: bank.models[first].family,
      family_prediction_name: bank.models[first].family_name,
      results,
      ranking_score: ranking[first],
      calibration: null,
      evidence: {
        insufficient: true,
        label: "部分样本排名",
        reason: `使用 ${used}/3 条有效回答生成排名。补齐三条有效回答后才能计算置信度。`,
        threshold: null,
        method: "partial-sample-ranking"
      }
    };
  }
  if (outputs.length !== 3 || used !== 3)
    return {
      ...common,
      prediction: "",
      prediction_name: "暂不可评分",
      family_prediction_name: "",
      results: [],
      decision: "unscorable",
      evidence: {
        insufficient: true,
        label: "需要三条完整回答",
        reason: `当前有 ${used}/${outputs.length} 条有效回答。请补齐原来的三条回答后重新检测。`,
        threshold: null,
        method: "complete-three-answers"
      }
    };
  if (!sequence.model_like)
    return notModel;
  const ranking = rankSharedNumbers(scored, artifact);
  const probabilities = calibrateRanking(ranking, artifact);
  const order = artifact.model_ids.map((_, i) => i).sort((i, j) => ranking[j] - ranking[i]);
  const results = order.map((i) => ({
    model: artifact.model_ids[i],
    display_name: bank.models[i].display_name,
    family: bank.models[i].family,
    family_name: bank.models[i].family_name,
    score: ranking[i],
    probability: probabilities?.[i] ?? null
  }));
  const first = order[0];
  return {
    ...common,
    prediction: results[0].model,
    prediction_name: results[0].display_name,
    family_prediction: bank.models[first].family,
    family_prediction_name: bank.models[first].family_name,
    results,
    ranking_score: ranking[first],
    probability: results[0].probability,
    probability_status: probabilities ? "reference_calibrated" : "unavailable",
    probability_scope: probabilities ? "reference-closed-set" : null,
    calibration: probabilities ? {
      method: artifact.calibration.method,
      run: artifact.calibration.calibration_run,
      tau: artifact.rerank ? artifact.calibration.rerank_tau : artifact.calibration.tau,
      sha256: artifact.calibration_sha256 ?? null
    } : null,
    evidence: {
      insufficient: true,
      label: probabilities ? "库内校准排名" : "未校准排名",
      reason: probabilities ? "置信度是参考库内的闭集相对概率，不包含库外模型。" : "校准参数与当前检测器不匹配，置信度不可用。候选顺序由排名分数决定。",
      threshold: null,
      method: probabilities ? "reference-calibrated-ranking" : "uncalibrated-ranking"
    }
  };
}

// shared/tokenizer-posterior.ts
var TOKENIZER_MODEL = {
  prior: { known: 0.8, relative: 0.1, alien: 0.1 },
  knownRates: [[0.02, 0.4], [0.06, 0.4], [0.15, 0.2]],
  relativeRates: [[0.2, 0.3], [0.4, 0.4], [0.7, 0.3]],
  narrow: 0.02,
  wide: 0.85,
  floor: 0.000001,
  offsetWindow: 3,
  alienSpread: 0.15,
  minimumProbes: 4,
  maximumProbes: 20,
  stopAt: 0.99,
  minimumGain: 0.0001,
  planned: 24
};
var prepared = new WeakMap;
var BASELINE_RATE = TOKENIZER_MODEL.knownRates[0][0];
var densityTables = new Map;
var plans = new WeakMap;
var initialPlans = new WeakMap;

// shared/detect-run.ts
function englishAnalysis(analysis) {
  let label, reason;
  if (analysis.decision === "unscorable") {
    label = "Not enough valid samples";
    reason = `Received ${analysis.used_outputs}/3 valid samples. Three valid samples are required.`;
  } else if (analysis.decision === "not_model") {
    label = "Not like a language model reply";
    reason = "Consecutive numbers change differently from the language-model replies in the reference bank. Program-generated, sorted or shuffled numbers often do this. No ranking was produced.";
  } else if (analysis.decision === "partial") {
    label = "Partial sample ranking";
    reason = `Ranked ${analysis.used_outputs} valid sample${analysis.used_outputs === 1 ? "" : "s"}. Confidence requires three valid samples.`;
  } else if (analysis.probability_status === "reference_calibrated") {
    label = "Calibrated ranking";
    reason = "Confidence is a closed-set probability within the reference bank.";
  } else {
    label = "Uncalibrated ranking";
    reason = "The confidence calibration does not match this detector. Confidence is unavailable.";
  }
  return {
    ...analysis,
    prediction_name: analysis.decision === "unscorable" ? "Not scored" : analysis.decision === "not_model" ? "Not a model reply" : analysis.prediction_name,
    evidence: { ...analysis.evidence, label, reason }
  };
}
function scoreRound(round, options, bank, detector) {
  round.outputs = round.samples.map((sample) => ({
    text: acceptedSample(sample) ? sample.text : "",
    expected_count: sample.expectedCount
  }));
  const accepted = round.samples.filter(acceptedSample).length;
  if (!accepted || options.strict && accepted !== 3) {
    round.error = options.strict ? `Strict mode requires 3/3 successful samples; received ${accepted}/3.` : "No valid samples. This round cannot be scored.";
    return;
  }
  try {
    round.analysis = englishAnalysis(analyzeSharedOutputs(round.outputs, bank, detector, { allowPartial: !options.strict }));
    if (!round.analysis.results.length)
      round.error = round.analysis.evidence.reason;
  } catch {
    round.error = "Scoring failed. Check that the reference bank and detector files are valid.";
  }
}
function newRound(index, challenges) {
  return {
    index,
    challenges,
    outputs: [],
    startedAt: Date.now(),
    samples: challenges.map((challenge) => ({ state: "queued", text: "", rawText: "", count: 0, expectedCount: challenge.expected_count }))
  };
}
async function runRound(round, options, bank, detector, signal, onSample, request = requestSample) {
  let next = 0;
  const worker = async () => {
    while (!signal.aborted && next < round.challenges.length) {
      const index = next++;
      round.samples[index] = await request(options, round.challenges[index], signal, (sample) => {
        round.samples[index] = sample;
        onSample(index);
      });
    }
  };
  await Promise.all(Array.from({ length: options.parallel }, worker));
  if (signal.aborted) {
    round.samples.forEach((sample, index) => {
      if (sample.state !== "queued")
        return;
      round.samples[index] = { ...sample, state: "cancelled", error: "Cancelled before dispatch." };
      onSample(index);
    });
    round.outputs = round.samples.map((sample) => ({ text: acceptedSample(sample) ? sample.text : "", expected_count: sample.expectedCount }));
    round.error = "Cancelled. This round was not scored.";
  } else
    scoreRound(round, options, bank, detector);
  round.finishedAt = Date.now();
}

// sdk/ts/src/analysis.ts
var SCORING_FAILED = "Scoring failed. Check that the reference bank and detector files are valid.";
function canonicalAnalysis(a) {
  const extra = a;
  return {
    decision: a.decision ?? "scored",
    prediction: a.prediction,
    prediction_name: a.prediction_name,
    family_prediction: extra.family_prediction ?? "",
    family_prediction_name: a.family_prediction_name,
    results: a.results,
    ranking_score: a.ranking_score ?? null,
    probability: a.probability,
    probability_status: extra.probability_status,
    probability_scope: extra.probability_scope ?? null,
    calibration: extra.calibration ?? null,
    used_outputs: a.used_outputs,
    diagnostics: a.diagnostics,
    sequence: a.sequence ?? null,
    method: extra.method,
    model_version: extra.model_version,
    evidence: a.evidence
  };
}
function score(outputs, bank, detector, strict) {
  return canonicalAnalysis(englishAnalysis(analyzeSharedOutputs(outputs, bank, detector, { allowPartial: !strict })));
}
function analyzeOutputs(outputs, bank, detector, strict) {
  if (!Array.isArray(outputs) || outputs.length < 1 || outputs.length > 3 || !outputs.every((item) => item && typeof item.text === "string" && Number.isSafeInteger(item.expected_count) && item.expected_count > 0)) {
    throw new Error("Each input round must contain one to three outputs with text and a positive integer expected_count.");
  }
  const prepared = outputs.map(({ text, expected_count }) => {
    const numbers = parseNumbers(text);
    if (!strict && numbers.length > expected_count)
      text = numbers.slice(0, expected_count).join(", ");
    if (numbers.length < minimumNumbers(expected_count))
      text = "";
    return { text, expected_count };
  });
  try {
    return score(prepared, bank, detector, strict);
  } catch {
    throw new Error(SCORING_FAILED);
  }
}

// sdk/ts/src/config.ts
var FORMATS = { responses: "responses", chat_completions: "openai", messages: "anthropic", gemini: "gemini" };
function detectOptions(input) {
  const baseUrl = String(input.baseUrl ?? "").trim(), apiKey = String(input.apiKey ?? "").trim();
  const model = String(input.model ?? "").trim();
  if (!baseUrl || !apiKey || !model)
    throw new Error("base_url, api_key, and model are required.");
  const api = input.api ?? "responses";
  if (!Object.hasOwn(FORMATS, api))
    throw new Error("api must be responses, chat_completions, messages, or gemini.");
  const serviceTier = input.serviceTier ?? "default";
  if (!SERVICE_TIERS.includes(serviceTier))
    throw new Error("service_tier must be flex, default, fast, or ultrafast.");
  const count = input.count ?? 3, parallel = input.parallel ?? 3, timeout = input.timeout ?? 120;
  if (!Number.isSafeInteger(count) || count < 1 || count > 3)
    throw new Error("count must be an integer from 1 to 3.");
  if (!Number.isSafeInteger(parallel) || parallel < 1 || parallel > 3)
    throw new Error("parallel must be an integer from 1 to 3.");
  if (!Number.isFinite(timeout) || timeout !== 0 && (timeout < 0.001 || timeout > 2147483.647)) {
    throw new Error("timeout must be 0 (no timeout) or between 0.001 and 2147483.647 seconds.");
  }
  const strict = input.strict ?? false;
  if (strict && count !== 3)
    throw new Error("strict requires count 3.");
  const config = {
    baseUrl,
    apiKey,
    model,
    format: FORMATS[api],
    serviceTier,
    stream: input.stream ?? true,
    effort: input.effort ?? ""
  };
  requestEndpoint(config);
  return {
    config,
    count,
    parallel: Math.min(parallel, count),
    repeat: 1,
    strict,
    timeoutMs: Math.round(timeout * 1000),
    tokenizer: false,
    maxProbes: 20
  };
}

// sdk/ts/src/data.ts
import { randomBytes } from "node:crypto";
import { mkdir, readFile, rename, rm, stat, utimes, writeFile } from "node:fs/promises";
import { dirname, join as join2 } from "node:path";

// node_modules/.bun/fzstd@0.1.1/node_modules/fzstd/esm/index.mjs
var ab = ArrayBuffer;
var u8 = Uint8Array;
var u16 = Uint16Array;
var i16 = Int16Array;
var i32 = Int32Array;
var slc = function(v, s, e) {
  if (u8.prototype.slice)
    return u8.prototype.slice.call(v, s, e);
  if (s == null || s < 0)
    s = 0;
  if (e == null || e > v.length)
    e = v.length;
  var n = new u8(e - s);
  n.set(v.subarray(s, e));
  return n;
};
var fill = function(v, n, s, e) {
  if (u8.prototype.fill)
    return u8.prototype.fill.call(v, n, s, e);
  if (s == null || s < 0)
    s = 0;
  if (e == null || e > v.length)
    e = v.length;
  for (;s < e; ++s)
    v[s] = n;
  return v;
};
var cpw = function(v, t, s, e) {
  if (u8.prototype.copyWithin)
    return u8.prototype.copyWithin.call(v, t, s, e);
  if (s == null || s < 0)
    s = 0;
  if (e == null || e > v.length)
    e = v.length;
  while (s < e) {
    v[t++] = v[s++];
  }
};
var ec = [
  "invalid zstd data",
  "window size too large (>2046MB)",
  "invalid block type",
  "FSE accuracy too high",
  "match distance too far back",
  "unexpected EOF"
];
var err = function(ind, msg, nt) {
  var e = new Error(msg || ec[ind]);
  e.code = ind;
  if (Error.captureStackTrace)
    Error.captureStackTrace(e, err);
  if (!nt)
    throw e;
  return e;
};
var rb = function(d, b, n) {
  var i = 0, o = 0;
  for (;i < n; ++i)
    o |= d[b++] << (i << 3);
  return o;
};
var b4 = function(d, b) {
  return (d[b] | d[b + 1] << 8 | d[b + 2] << 16 | d[b + 3] << 24) >>> 0;
};
var rzfh = function(dat, w) {
  var n3 = dat[0] | dat[1] << 8 | dat[2] << 16;
  if (n3 == 3126568 && dat[3] == 253) {
    var flg = dat[4];
    var ss = flg >> 5 & 1, cc = flg >> 2 & 1, df = flg & 3, fcf = flg >> 6;
    if (flg & 8)
      err(0);
    var bt = 6 - ss;
    var db = df == 3 ? 4 : df;
    var di = rb(dat, bt, db);
    bt += db;
    var fsb = fcf ? 1 << fcf : ss;
    var fss = rb(dat, bt, fsb) + (fcf == 1 && 256);
    var ws = fss;
    if (!ss) {
      var wb = 1 << 10 + (dat[5] >> 3);
      ws = wb + (wb >> 3) * (dat[5] & 7);
    }
    if (ws > 2145386496)
      err(1);
    var buf = new u8((w == 1 ? fss || ws : w ? 0 : ws) + 12);
    buf[0] = 1, buf[4] = 4, buf[8] = 8;
    return {
      b: bt + fsb,
      y: 0,
      l: 0,
      d: di,
      w: w && w != 1 ? w : buf.subarray(12),
      e: ws,
      o: new i32(buf.buffer, 0, 3),
      u: fss,
      c: cc,
      m: Math.min(131072, ws)
    };
  } else if ((n3 >> 4 | dat[3] << 20) == 25481893) {
    return b4(dat, 4) + 8;
  }
  err(0);
};
var msb = function(val) {
  var bits = 0;
  for (;1 << bits <= val; ++bits)
    ;
  return bits - 1;
};
var rfse = function(dat, bt, mal) {
  var tpos = (bt << 3) + 4;
  var al = (dat[bt] & 15) + 5;
  if (al > mal)
    err(3);
  var sz = 1 << al;
  var probs = sz, sym = -1, re = -1, i = -1, ht = sz;
  var buf = new ab(512 + (sz << 2));
  var freq = new i16(buf, 0, 256);
  var dstate = new u16(buf, 0, 256);
  var nstate = new u16(buf, 512, sz);
  var bb1 = 512 + (sz << 1);
  var syms = new u8(buf, bb1, sz);
  var nbits = new u8(buf, bb1 + sz);
  while (sym < 255 && probs > 0) {
    var bits = msb(probs + 1);
    var cbt = tpos >> 3;
    var msk = (1 << bits + 1) - 1;
    var val = (dat[cbt] | dat[cbt + 1] << 8 | dat[cbt + 2] << 16) >> (tpos & 7) & msk;
    var msk1fb = (1 << bits) - 1;
    var msv = msk - probs - 1;
    var sval = val & msk1fb;
    if (sval < msv)
      tpos += bits, val = sval;
    else {
      tpos += bits + 1;
      if (val > msk1fb)
        val -= msv;
    }
    freq[++sym] = --val;
    if (val == -1) {
      probs += val;
      syms[--ht] = sym;
    } else
      probs -= val;
    if (!val) {
      do {
        var rbt = tpos >> 3;
        re = (dat[rbt] | dat[rbt + 1] << 8) >> (tpos & 7) & 3;
        tpos += 2;
        sym += re;
      } while (re == 3);
    }
  }
  if (sym > 255 || probs)
    err(0);
  var sympos = 0;
  var sstep = (sz >> 1) + (sz >> 3) + 3;
  var smask = sz - 1;
  for (var s = 0;s <= sym; ++s) {
    var sf = freq[s];
    if (sf < 1) {
      dstate[s] = -sf;
      continue;
    }
    for (i = 0;i < sf; ++i) {
      syms[sympos] = s;
      do {
        sympos = sympos + sstep & smask;
      } while (sympos >= ht);
    }
  }
  if (sympos)
    err(0);
  for (i = 0;i < sz; ++i) {
    var ns = dstate[syms[i]]++;
    var nb = nbits[i] = al - msb(ns);
    nstate[i] = (ns << nb) - sz;
  }
  return [tpos + 7 >> 3, {
    b: al,
    s: syms,
    n: nbits,
    t: nstate
  }];
};
var rhu = function(dat, bt) {
  var i = 0, wc = -1;
  var buf = new u8(292), hb = dat[bt];
  var hw = buf.subarray(0, 256);
  var rc = buf.subarray(256, 268);
  var ri = new u16(buf.buffer, 268);
  if (hb < 128) {
    var _a = rfse(dat, bt + 1, 6), ebt = _a[0], fdt = _a[1];
    bt += hb;
    var epos = ebt << 3;
    var lb = dat[bt];
    if (!lb)
      err(0);
    var st1 = 0, st2 = 0, btr1 = fdt.b, btr2 = btr1;
    var fpos = (++bt << 3) - 8 + msb(lb);
    for (;; ) {
      fpos -= btr1;
      if (fpos < epos)
        break;
      var cbt = fpos >> 3;
      st1 += (dat[cbt] | dat[cbt + 1] << 8) >> (fpos & 7) & (1 << btr1) - 1;
      hw[++wc] = fdt.s[st1];
      fpos -= btr2;
      if (fpos < epos)
        break;
      cbt = fpos >> 3;
      st2 += (dat[cbt] | dat[cbt + 1] << 8) >> (fpos & 7) & (1 << btr2) - 1;
      hw[++wc] = fdt.s[st2];
      btr1 = fdt.n[st1];
      st1 = fdt.t[st1];
      btr2 = fdt.n[st2];
      st2 = fdt.t[st2];
    }
    if (++wc > 255)
      err(0);
  } else {
    wc = hb - 127;
    for (;i < wc; i += 2) {
      var byte = dat[++bt];
      hw[i] = byte >> 4;
      hw[i + 1] = byte & 15;
    }
    ++bt;
  }
  var wes = 0;
  for (i = 0;i < wc; ++i) {
    var wt = hw[i];
    if (wt > 11)
      err(0);
    wes += wt && 1 << wt - 1;
  }
  var mb = msb(wes) + 1;
  var ts = 1 << mb;
  var rem = ts - wes;
  if (rem & rem - 1)
    err(0);
  hw[wc++] = msb(rem) + 1;
  for (i = 0;i < wc; ++i) {
    var wt = hw[i];
    ++rc[hw[i] = wt && mb + 1 - wt];
  }
  var hbuf = new u8(ts << 1);
  var syms = hbuf.subarray(0, ts), nb = hbuf.subarray(ts);
  ri[mb] = 0;
  for (i = mb;i > 0; --i) {
    var pv = ri[i];
    fill(nb, i, pv, ri[i - 1] = pv + rc[i] * (1 << mb - i));
  }
  if (ri[0] != ts)
    err(0);
  for (i = 0;i < wc; ++i) {
    var bits = hw[i];
    if (bits) {
      var code = ri[bits];
      fill(syms, i, code, ri[bits] = code + (1 << mb - bits));
    }
  }
  return [bt, {
    n: nb,
    b: mb,
    s: syms
  }];
};
var dllt = rfse(/* @__PURE__ */ new u8([
  81,
  16,
  99,
  140,
  49,
  198,
  24,
  99,
  12,
  33,
  196,
  24,
  99,
  102,
  102,
  134,
  70,
  146,
  4
]), 0, 6)[1];
var dmlt = rfse(/* @__PURE__ */ new u8([
  33,
  20,
  196,
  24,
  99,
  140,
  33,
  132,
  16,
  66,
  8,
  33,
  132,
  16,
  66,
  8,
  33,
  68,
  68,
  68,
  68,
  68,
  68,
  68,
  68,
  36,
  9
]), 0, 6)[1];
var doct = rfse(/* @__PURE__ */ new u8([
  32,
  132,
  16,
  66,
  102,
  70,
  68,
  68,
  68,
  68,
  36,
  73,
  2
]), 0, 5)[1];
var b2bl = function(b, s) {
  var len = b.length, bl = new i32(len);
  for (var i = 0;i < len; ++i) {
    bl[i] = s;
    s += 1 << b[i];
  }
  return bl;
};
var llb = /* @__PURE__ */ new u8((/* @__PURE__ */ new i32([
  0,
  0,
  0,
  0,
  16843009,
  50528770,
  134678020,
  202050057,
  269422093
])).buffer, 0, 36);
var llbl = /* @__PURE__ */ b2bl(llb, 0);
var mlb = /* @__PURE__ */ new u8((/* @__PURE__ */ new i32([
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  16843009,
  50528770,
  117769220,
  185207048,
  252579084,
  16
])).buffer, 0, 53);
var mlbl = /* @__PURE__ */ b2bl(mlb, 3);
var dhu = function(dat, out, hu) {
  var len = dat.length, ss = out.length, lb = dat[len - 1], msk = (1 << hu.b) - 1, eb = -hu.b;
  if (!lb)
    err(0);
  var st = 0, btr = hu.b, pos = (len << 3) - 8 + msb(lb) - btr, i = -1;
  for (;pos > eb && i < ss; ) {
    var cbt = pos >> 3;
    var val = (dat[cbt] | dat[cbt + 1] << 8 | dat[cbt + 2] << 16) >> (pos & 7);
    st = (st << btr | val) & msk;
    out[++i] = hu.s[st];
    pos -= btr = hu.n[st];
  }
  if (pos != eb || i + 1 != ss)
    err(0);
};
var dhu4 = function(dat, out, hu) {
  var bt = 6;
  var ss = out.length, sz1 = ss + 3 >> 2, sz2 = sz1 << 1, sz3 = sz1 + sz2;
  dhu(dat.subarray(bt, bt += dat[0] | dat[1] << 8), out.subarray(0, sz1), hu);
  dhu(dat.subarray(bt, bt += dat[2] | dat[3] << 8), out.subarray(sz1, sz2), hu);
  dhu(dat.subarray(bt, bt += dat[4] | dat[5] << 8), out.subarray(sz2, sz3), hu);
  dhu(dat.subarray(bt), out.subarray(sz3), hu);
};
var rzb = function(dat, st, out) {
  var _a;
  var bt = st.b;
  var b0 = dat[bt], btype = b0 >> 1 & 3;
  st.l = b0 & 1;
  var sz = b0 >> 3 | dat[bt + 1] << 5 | dat[bt + 2] << 13;
  var ebt = (bt += 3) + sz;
  if (btype == 1) {
    if (bt >= dat.length)
      return;
    st.b = bt + 1;
    if (out) {
      fill(out, dat[bt], st.y, st.y += sz);
      return out;
    }
    return fill(new u8(sz), dat[bt]);
  }
  if (ebt > dat.length)
    return;
  if (btype == 0) {
    st.b = ebt;
    if (out) {
      out.set(dat.subarray(bt, ebt), st.y);
      st.y += sz;
      return out;
    }
    return slc(dat, bt, ebt);
  }
  if (btype == 2) {
    var b3 = dat[bt], lbt = b3 & 3, sf = b3 >> 2 & 3;
    var lss = b3 >> 4, lcs = 0, s4 = 0;
    if (lbt < 2) {
      if (sf & 1)
        lss |= dat[++bt] << 4 | (sf & 2 && dat[++bt] << 12);
      else
        lss = b3 >> 3;
    } else {
      s4 = sf;
      if (sf < 2)
        lss |= (dat[++bt] & 63) << 4, lcs = dat[bt] >> 6 | dat[++bt] << 2;
      else if (sf == 2)
        lss |= dat[++bt] << 4 | (dat[++bt] & 3) << 12, lcs = dat[bt] >> 2 | dat[++bt] << 6;
      else
        lss |= dat[++bt] << 4 | (dat[++bt] & 63) << 12, lcs = dat[bt] >> 6 | dat[++bt] << 2 | dat[++bt] << 10;
    }
    ++bt;
    var buf = out ? out.subarray(st.y, st.y + st.m) : new u8(st.m);
    var spl = buf.length - lss;
    if (lbt == 0)
      buf.set(dat.subarray(bt, bt += lss), spl);
    else if (lbt == 1)
      fill(buf, dat[bt++], spl);
    else {
      var hu = st.h;
      if (lbt == 2) {
        var hud = rhu(dat, bt);
        lcs += bt - (bt = hud[0]);
        st.h = hu = hud[1];
      } else if (!hu)
        err(0);
      (s4 ? dhu4 : dhu)(dat.subarray(bt, bt += lcs), buf.subarray(spl), hu);
    }
    var ns = dat[bt++];
    if (ns) {
      if (ns == 255)
        ns = (dat[bt++] | dat[bt++] << 8) + 32512;
      else if (ns > 127)
        ns = ns - 128 << 8 | dat[bt++];
      var scm = dat[bt++];
      if (scm & 3)
        err(0);
      var dts = [dmlt, doct, dllt];
      for (var i = 2;i > -1; --i) {
        var md = scm >> (i << 1) + 2 & 3;
        if (md == 1) {
          var rbuf = new u8([0, 0, dat[bt++]]);
          dts[i] = {
            s: rbuf.subarray(2, 3),
            n: rbuf.subarray(0, 1),
            t: new u16(rbuf.buffer, 0, 1),
            b: 0
          };
        } else if (md == 2) {
          _a = rfse(dat, bt, 9 - (i & 1)), bt = _a[0], dts[i] = _a[1];
        } else if (md == 3) {
          if (!st.t)
            err(0);
          dts[i] = st.t[i];
        }
      }
      var _b = st.t = dts, mlt = _b[0], oct = _b[1], llt = _b[2];
      var lb = dat[ebt - 1];
      if (!lb)
        err(0);
      var spos = (ebt << 3) - 8 + msb(lb) - llt.b, cbt = spos >> 3, oubt = 0;
      var lst = (dat[cbt] | dat[cbt + 1] << 8) >> (spos & 7) & (1 << llt.b) - 1;
      cbt = (spos -= oct.b) >> 3;
      var ost = (dat[cbt] | dat[cbt + 1] << 8) >> (spos & 7) & (1 << oct.b) - 1;
      cbt = (spos -= mlt.b) >> 3;
      var mst = (dat[cbt] | dat[cbt + 1] << 8) >> (spos & 7) & (1 << mlt.b) - 1;
      for (++ns;--ns; ) {
        var llc = llt.s[lst];
        var lbtr = llt.n[lst];
        var mlc = mlt.s[mst];
        var mbtr = mlt.n[mst];
        var ofc = oct.s[ost];
        var obtr = oct.n[ost];
        cbt = (spos -= ofc) >> 3;
        var ofp = 1 << ofc;
        var off = ofp + ((dat[cbt] | dat[cbt + 1] << 8 | dat[cbt + 2] << 16 | dat[cbt + 3] << 24) >>> (spos & 7) & ofp - 1);
        cbt = (spos -= mlb[mlc]) >> 3;
        var ml = mlbl[mlc] + ((dat[cbt] | dat[cbt + 1] << 8 | dat[cbt + 2] << 16) >> (spos & 7) & (1 << mlb[mlc]) - 1);
        cbt = (spos -= llb[llc]) >> 3;
        var ll = llbl[llc] + ((dat[cbt] | dat[cbt + 1] << 8 | dat[cbt + 2] << 16) >> (spos & 7) & (1 << llb[llc]) - 1);
        cbt = (spos -= lbtr) >> 3;
        lst = llt.t[lst] + ((dat[cbt] | dat[cbt + 1] << 8) >> (spos & 7) & (1 << lbtr) - 1);
        cbt = (spos -= mbtr) >> 3;
        mst = mlt.t[mst] + ((dat[cbt] | dat[cbt + 1] << 8) >> (spos & 7) & (1 << mbtr) - 1);
        cbt = (spos -= obtr) >> 3;
        ost = oct.t[ost] + ((dat[cbt] | dat[cbt + 1] << 8) >> (spos & 7) & (1 << obtr) - 1);
        if (off > 3) {
          st.o[2] = st.o[1];
          st.o[1] = st.o[0];
          st.o[0] = off -= 3;
        } else {
          var idx = off - (ll != 0);
          if (idx) {
            off = idx == 3 ? st.o[0] - 1 : st.o[idx];
            if (idx > 1)
              st.o[2] = st.o[1];
            st.o[1] = st.o[0];
            st.o[0] = off;
          } else
            off = st.o[0];
        }
        for (var i = 0;i < ll; ++i) {
          buf[oubt + i] = buf[spl + i];
        }
        oubt += ll, spl += ll;
        var stin = oubt - off;
        if (stin < 0) {
          var len = -stin;
          var bs = st.e + stin;
          if (len > ml)
            len = ml;
          for (var i = 0;i < len; ++i) {
            buf[oubt + i] = st.w[bs + i];
          }
          oubt += len, ml -= len, stin = 0;
        }
        for (var i = 0;i < ml; ++i) {
          buf[oubt + i] = buf[stin + i];
        }
        oubt += ml;
      }
      if (oubt != spl) {
        while (spl < buf.length) {
          buf[oubt++] = buf[spl++];
        }
      } else
        oubt = buf.length;
      if (out)
        st.y += oubt;
      else
        buf = slc(buf, 0, oubt);
    } else if (out) {
      st.y += lss;
      if (spl) {
        for (var i = 0;i < lss; ++i) {
          buf[i] = buf[spl + i];
        }
      }
    } else if (spl)
      buf = slc(buf, spl);
    st.b = ebt;
    return buf;
  }
  err(2);
};
var cct = function(bufs, ol) {
  if (bufs.length == 1)
    return bufs[0];
  var buf = new u8(ol);
  for (var i = 0, b = 0;i < bufs.length; ++i) {
    var chk = bufs[i];
    buf.set(chk, b);
    b += chk.length;
  }
  return buf;
};
function decompress(dat, buf) {
  var bufs = [], nb = +!buf;
  var bt = 0, ol = 0;
  for (;dat.length; ) {
    var st = rzfh(dat, nb || buf);
    if (typeof st == "object") {
      if (nb) {
        buf = null;
        if (st.w.length == st.u) {
          bufs.push(buf = st.w);
          ol += st.u;
        }
      } else {
        bufs.push(buf);
        st.e = 0;
      }
      for (;!st.l; ) {
        var blk = rzb(dat, st, buf);
        if (!blk)
          err(5);
        if (buf)
          st.e = st.y;
        else {
          bufs.push(blk);
          ol += blk.length;
          cpw(st.w, 0, blk.length);
          st.w.set(blk, st.w.length - blk.length);
        }
      }
      bt = st.b + st.c * 4;
    } else
      bt = st;
    dat = dat.subarray(bt);
  }
  return cct(bufs, ol);
}

// shared/cache-dir.ts
import { homedir } from "node:os";
import { join } from "node:path";
function cacheRoot() {
  const home = homedir();
  const root = process.env.XDG_CACHE_HOME || (process.platform === "darwin" ? join(home, "Library/Caches") : process.platform === "win32" ? process.env.LOCALAPPDATA || join(home, "AppData/Local") : join(home, ".cache"));
  return join(root, "lmfpd");
}

// shared/detector-codec.ts
function decodeDetector(data) {
  const view = new DataView(data.buffer, data.byteOffset, data.byteLength);
  const headerLength = view.getUint32(0, true), start = Math.ceil((4 + headerLength) / 4) * 4;
  const count = (data.length - start) / 4;
  const raw = new Uint8Array(count * 4);
  for (let i = 0;i < count; i++)
    for (let b = 0;b < 4; b++)
      raw[i * 4 + b] = data[start + b * count + i];
  const little = new DataView(raw.buffer), floats = new Float32Array(count);
  for (let i = 0;i < count; i++)
    floats[i] = little.getFloat32(i * 4, true);
  return JSON.parse(new TextDecoder().decode(data.subarray(4, 4 + headerLength)), (_, value) => value && typeof value === "object" && ("$f32" in value) ? Array.from(floats.subarray(value.$f32, value.$f32 + value.n)) : value);
}

// sdk/ts/src/types.ts
var DEFAULT_DATA_URLS = [
  "https://lm.ikale.io/data/",
  "https://cdn.jsdmirror.com/npm/lmfpd-data@latest/"
];

// sdk/ts/src/data.ts
var DATA_SCHEMA = "lmfpd-data-v1";
var DETECTOR_SCHEMA = "shared-detector-v2";
var DETECTOR = "shared_detector.bin";
var text = (bytes) => new TextDecoder().decode(bytes);
var message = (error) => error instanceof Error ? error.message : String(error);
function referenceData(bank, detector) {
  if (!Array.isArray(bank?.models) || !supportsSharedDetector(bank, detector)) {
    throw new Error("The reference bank does not match its detector.");
  }
  return { bank, detector };
}
async function readDir(dir) {
  const read = async (name, parse) => {
    const path = join2(dir, name);
    try {
      return parse(await readFile(path));
    } catch {
      throw new Error(`Cannot read ${path}.`);
    }
  };
  return referenceData(await read("unified_bank.json", (bytes) => JSON.parse(text(bytes))), await read(DETECTOR, decodeDetector));
}
async function readCache(path) {
  try {
    const [bytes, info] = await Promise.all([readFile(path), stat(path)]);
    const length = bytes.readUInt32LE(0);
    const bundle = JSON.parse(text(bytes.subarray(4, 4 + length)));
    const data = referenceData(bundle, decodeDetector(bytes.subarray(4 + length)));
    return { data, version: bundle.files[DETECTOR].sha256, checkedAt: info.mtimeMs };
  } catch {
    return;
  }
}
async function writeCache(path, bundle, detector) {
  const length = Buffer.alloc(4);
  length.writeUInt32LE(bundle.length);
  const staging = `${path}.tmp-${randomBytes(8).toString("hex")}`;
  try {
    await mkdir(dirname(path), { recursive: true });
    await writeFile(staging, Buffer.concat([length, bundle, detector]));
    await rename(staging, path);
  } catch {
    await rm(staging, { force: true }).catch(() => {});
  }
}
async function download(url, timeoutMs) {
  const response = await fetch(url, { signal: AbortSignal.timeout(timeoutMs) });
  if (!response.ok)
    throw new Error(`HTTP ${response.status}`);
  return new Uint8Array(await response.arrayBuffer());
}
async function refresh(sources, cachePath, cachedVersion) {
  const failures = [];
  for (const source of sources) {
    try {
      const bundleBytes = await download(`${source}bundle.json`, 1e4);
      const bundle = JSON.parse(text(bundleBytes));
      if (bundle.schema !== DATA_SCHEMA || bundle.detector_schema !== DETECTOR_SCHEMA) {
        throw new Error(`data schema ${bundle.schema}/${bundle.detector_schema} is not supported by this SDK version. Upgrade lmfpd.`);
      }
      const file = bundle.files[DETECTOR];
      if (file.sha256 === cachedVersion) {
        const now = new Date;
        await utimes(cachePath, now, now).catch(() => {});
        return;
      }
      const parts = [];
      for (const part of file.parts)
        parts.push(await download(`${source}chunks/${part}`, 120000));
      const detectorBytes = decompress(Buffer.concat(parts));
      const data = referenceData(bundle, decodeDetector(detectorBytes));
      await writeCache(cachePath, bundleBytes, detectorBytes);
      return data;
    } catch (error) {
      failures.push(`${source} (${message(error)})`);
    }
  }
  throw new Error(`lmfpd: cannot download reference data from ${failures.join(", ")}`);
}
async function loadData(source = DEFAULT_DATA_URLS, cachePath = join2(cacheRoot(), "data.bin"), ttl = 86400) {
  const sources = typeof source === "string" ? [source] : source;
  if (sources.length === 1 && !/^https?:\/\//i.test(sources[0]))
    return readDir(sources[0]);
  const cached = await readCache(cachePath);
  if (!cached)
    return await refresh(sources, cachePath);
  if (Date.now() - cached.checkedAt >= ttl * 1000)
    refresh(sources, cachePath, cached.version).catch(() => {});
  return cached.data;
}

// sdk/ts/src/index.ts
var canonicalSample = (sample) => ({
  state: sample.state,
  text: sample.text,
  raw_text: sample.rawText,
  count: sample.count,
  expected_count: sample.expectedCount,
  first_byte_ms: sample.firstByteMs ?? null,
  response_model: sample.responseModel ?? null,
  response_id: sample.responseId ?? null,
  error: sample.error ?? null
});
var createDetector;

class Detector {
  static {
    createDetector = (data) => new Detector(data);
  }
  #data;
  builtAt;
  constructor(data) {
    this.#data = data;
    this.builtAt = data.bank.built_at;
  }
  analyze(outputs, options = {}) {
    return analyzeOutputs(outputs, this.#data.bank, this.#data.detector, options.strict ?? false);
  }
  async detect(config, { signal, onSample } = {}) {
    const options = detectOptions(config);
    if (signal?.aborted)
      return { challenges: [], samples: [], analysis: null, error: "Cancelled. This round was not scored." };
    const round = newRound(1, generateChallenges(options.count));
    const emit = onSample ? (index) => {
      try {
        onSample(index, canonicalSample(round.samples[index]));
      } catch (error) {
        queueMicrotask(() => {
          throw error;
        });
      }
    } : () => {};
    round.samples.forEach((_, index) => emit(index));
    await runRound(round, options, this.#data.bank, this.#data.detector, signal ?? new AbortController().signal, emit);
    return {
      challenges: round.challenges,
      samples: round.samples.map(canonicalSample),
      analysis: round.analysis ? canonicalAnalysis(round.analysis) : null,
      error: round.error ?? null
    };
  }
}
async function loadDetector(options = {}) {
  return createDetector(await loadData(options.source, options.cache, options.ttl));
}
function generateChallenges2(count = 3) {
  if (!Number.isSafeInteger(count) || count < 1 || count > 3)
    throw new Error("count must be an integer from 1 to 3.");
  return generateChallenges(count);
}
function parseNumbers2(text) {
  return parseNumbers(text);
}
function buildRequest(config, prompt) {
  try {
    return buildDetectRequest(detectOptions(config).config, prompt);
  } catch (error) {
    return { error: error instanceof Error ? error.message : String(error) };
  }
}
async function requestSample2(config, challenge) {
  return canonicalSample(await requestSample(detectOptions(config), challenge, new AbortController().signal, () => {}));
}
export {
  DEFAULT_DATA_URLS,
  Detector,
  buildRequest,
  generateChallenges2 as generateChallenges,
  loadDetector,
  parseNumbers2 as parseNumbers,
  requestSample2 as requestSample
};
