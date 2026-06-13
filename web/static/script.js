const SERVERS = JSON.parse(document.getElementById('servers-data').textContent);

const SERVER_URL = {
    'hq'            : 'hq.iskarion',
    'm4gtracker'    : 'm4gtracker',
    'melodify'      : 'melodify',
    'auth'          : 'auth.iskarion',
    'db'            : 'db.iskarion',
    'webmail'       : 'webmail.iskarion',
    'ai'            : 'ai.iskarion',
    'ai-cpanel'     : 'ai-cpanel.iskarion',
    'ollama'        : 'ollama.iskarion',
    'adam'          : 'adam.iskarion',
    'blackbox'      : 'blackbox.iskarion',
    'tts'           : 'tts.iskarion',
    'gol'           : 'gol.iskarion',
    'pinball'       : 'pinball.iskarion',
    'jmud'          : 'jmud.iskarion',
    'mines'         : 'minesweeper.iskarion',
    'pacman'        : 'pacman.iskarion',
    'dungeon'       : 'dungeon.iskarion',
    'snake'         : 'snake.iskarion',
    'cells'         : 'cells.iskarion',
    'trickynoid'    : 'trickynoid.iskarion',
    'flysim'        : 'flysim.iskarion',
    'byteworld'     : 'byteworld.iskarion',
    'cutremux'      : 'cutremux.iskarion',
    'thingcodex'    : 'thingcodex.iskarion',
    'livingworlds'  : 'livingworlds.iskarion',
    'erebus'        : 'erebus.iskarion',
    'tetris'        : 'tetris.iskarion',
    'ticketshare'   : 'ticketshare.iskarion',
    'scenia'        : 'scenia.iskarion',
    'warhammer'     : 'warhammer.iskarion',
};

console.log(SERVERS);

function loadLogsCallback( event ){
    const logs = event.target.getAttribute('title');
    document.getElementsByTagName('info')[0].textContent = logs;
}

function createServer(server) {
    const node = document.createElement('server');
    node.id = `server[${ server.name }]`;
    node.innerHTML = `<span> ${ server.status }</span>`;
    node.setAttribute('title', server.logs );
    node.setAttribute('aria-server-name'    , server.name);
    node.setAttribute('aria-server-url'     , SERVER_URL[ server.name ] ?? '???');
    node.setAttribute('aria-server-status'  , "kk");
    node.appendChild(circleText(server.name));
    node.addEventListener('click', loadLogsCallback)
    document.getElementsByTagName('servers')[0].append(node);
    return node;
}

function circleText( target_text ){
    const svg  = document.createElement('svg');
    const defs = document.createElement('defs');
    const path = document.createElement('path');
    const text = document.createElement('text');
    const g    = document.createElement('g');
    const use  = document.createElement('use');
    const txPt = document.createElement('textPath');
    use.className = 'circulo-linea';
    g.className = 'texto-rotando';
    svg.setAttribute('viewBox'          , "0 0 300 300");
    svg.setAttribute('width'            , "300");
    svg.setAttribute('height'           , "300");
    path.setAttribute('id'              , "circlePath");
    path.setAttribute('d'               , "M 150, 150 m -100, 0 a 100,100 0 1,1 200,0 a 100,100 0 1,1 -200,0");
    use.setAttribute('href'             , "#circlePath");
    text.setAttribute('fill'            , "#007bff");
    text.setAttribute('font-size'       , "20");
    text.setAttribute('font-family'     , "sans-serif");
    text.setAttribute('letter-spacing'  , "4");
    text.setAttribute('text-anchor'     , "middle");
    txPt.setAttribute('href'            , "#circlePath");
    txPt.setAttribute('startOffset'     , "25%");
    txPt.innerHTML =  target_text;
    defs.appendChild(path);
    svg.appendChild(defs);
    svg.appendChild(use);
    text.appendChild(txPt);
    g.appendChild(text);
    svg.appendChild(g);
    return svg;
}

function positionServer(server, x, y){
    server.style.left = x + 'px';
    server.style.top = y + 'px';
}

async function checkServer(url) {
    try {
        const respuesta = await fetch(url, { method: 'HEAD' });
        return respuesta.status;
    }
    catch (error) {
        console.error("Network Error:", error.message);
        return null;
    }
}

async function checkServers(){
    const origin_x = 0;
    const origin_y = 0;
    var global_x = origin_x;
    var global_y = origin_y;

    for( const ARRAYKEY in SERVERS){
        const SERVER = SERVERS[ ARRAYKEY ];
        var srv = createServer( SERVER );
        positionServer(srv, global_x, global_y);
        global_x += 128;
        if(global_x >= 880){
            global_x = origin_x;
            global_y += 128;
        }

        // if( SERVER_URL[ SERVER.name ] ?? false){
        //    status = await checkServer( `https://${ SERVER_URL[ SERVER.name ] }.ddns.net` );
        // }

        if(SERVER.status == 'running') {
            srv.setAttribute('aria-server-status', 'ok');
        } else {
            srv.setAttribute('aria-server-status', 'ko');
        }
        srv.querySelector('span').innerHTML = SERVER.status; 
    };
}


checkServers();