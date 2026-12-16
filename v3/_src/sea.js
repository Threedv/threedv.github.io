import * as T from "three";

// Silver Passage. Coordinates in the painting are measured in plane heights.
const fragmentShader = /* glsl */ `
varying vec2 st;
uniform float clockSea;
uniform vec3 impacts[6];

float hash21(vec2 p){
  vec3 a=fract(p.xyx*vec3(.1031,.1030,.0973));
  a+=dot(a,a.yzx+33.33);
  return fract((a.x+a.y)*a.z);
}
float n2(vec2 p){
  vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(hash21(i),hash21(i+vec2(1,0)),f.x),
             mix(hash21(i+vec2(0,1)),hash21(i+1.),f.x),f.y);
}
float mist(vec2 p){
  float a=.53, f=0.;
  for(int i=0;i<5;i++){
    f+=n2(p)*a; p=mat2(1.72,1.13,-1.13,1.72)*p+13.; a*=.5;
  }
  return f;
}
float bell(float x){return exp(-x*x);}
float stars(vec2 p,float scale,float px){
  vec2 cell=floor(p*scale);
  float seed=hash21(cell);
  vec2 q=fract(p*scale)-.2-.6*vec2(hash21(cell+7.),hash21(cell-4.));
  float d=length(q)/scale;
  float r=.00038+.00059*pow(seed,9.);
  float w=max(r,.56*px);
  return smoothstep(.52,.98,seed)*(.82+.18*sin(clockSea*(1.+seed)+seed*450.))
    *(bell(d/w)*r/w+.12*bell(d/(3.2*r)));
}
// The little kite, with a trailing tail of double stars.
float kite(vec2 p,float px){
  const vec2 points[8]=vec2[8](vec2(.535,.115),vec2(.584,.137),vec2(.624,.128),
    vec2(.683,.103),vec2(.727,.139),vec2(.797,.125),vec2(.749,.087),vec2(.683,.103));
  float line=1.,star=1.;
  for(int i=0;i<7;i++){
    vec2 a=p-points[i],b=points[i+1]-points[i];
    line=min(line,length(a-b*clamp(dot(a,b)/dot(b,b),0.,1.)));
    star=min(star,length(a));
  }
  return .19*bell(line/max(px*.53,.00034))+1.25*bell(star/.0013)+.28*exp(-star*360.);
}
vec3 sky(vec2 p,float px){
  vec2 m=p-vec2(1.3,.09);
  float d=length(m), h=p.y;
  vec3 col=mix(vec3(.019,.035,.137),vec3(.027,.26,.46),exp(-h*10.));
  col+=vec3(.25,.39,.39)*exp(-h*24.);
  float veil=mist(p*vec2(4.,11.)+3.);
  col+=vec3(.07,.23,.24)*bell((h-.29+.22*p.x+.086*(veil-.5))/.062)*veil;
  float dust=stars(p,47.,px)+.47*stars(p+1.,103.,px);
  if(abs(p.x-.66)<.16 && h<.16) dust+=kite(p,px);
  col+=vec3(.82,.94,1.)*dust*smoothstep(.012,.093,h)*smoothstep(.034,.105,d);
  col+=vec3(.13,.43,.48)*exp(-d*9.)+vec3(.54,.58,.48)*exp(-max(d-.029,0.)*59.);
  col+=vec3(.029,.044,.051)*bell((d-.071)/.0025);
  if(d<.037){
    float maria=smoothstep(.41,.72,mist(m*107.+6.));
    vec3 disc=vec3(1.06,1.055,.962)-vec3(.16,.095,.04)*maria;
    col=mix(col,disc,1.-smoothstep(.029-px*.6,.029+px*.6,d));
  }
  vec2 wind=vec2(p.x*5.-clockSea*.007,h*47.+veil*1.7);
  float cloud=smoothstep(.48,.79,mist(wind))*bell((h-.068)/.064);
  col=mix(col,vec3(.072,.125,.28)+vec3(.45,.61,.65)*exp(-d*9.),cloud*.57);
  return col;
}

// Broken ridgelines recede into the sea fog. Leave a channel under the moon.
float ridge(float x,float layer){
  float j=x+layer*4.71;
  float hills=.055*n2(vec2(j*5.,1.))+.026*n2(vec2(j*14.,3.))
    +.012*n2(vec2(j*35.,4.))+.005*n2(vec2(j*99.,7.))+.002*n2(vec2(j*334.,8.));
  float gap=smoothstep(.038+.064*layer,.39+.068*layer,abs(x-1.30));
  return hills*(.24+.98*gap)-.009-layer*.013+.022*bell((x-.38-layer*.05)/.15);
}
float village(float x){
  return bell((x-.56)/.076)+.74*bell((x-.76)/.043)+.82*bell((x-1.71)/.087)+.58*bell((x-.29)/.041);
}
float lamps(float x,float y,float px){
  vec2 grid=vec2(x*252.,y*315.);
  vec2 id=floor(grid);
  float a=hash21(id+11.);
  vec2 q=fract(grid)-.5-.48*(vec2(a,hash21(id))-.5);
  float r=length(q);
  return smoothstep(.27,.86,hash21(id-19.))*(1.5*bell(r/max(.198,px*146.))+.33*bell(r/.47));
}
const vec3 amber=vec3(1.,.59,.205);
vec3 coast(vec2 p,vec3 col,float px){
  float h=p.y,x=p.x;
  for(int i=0;i<3;i++){
    float k=float(i),top=ridge(x,k);
    vec3 rock=mix(vec3(.085,.234,.38),vec3(.012,.045,.108),k*.5);
    rock+=vec3(.073,.146,.165)*(exp(-h*46.)+.48*exp(-abs(x-1.3)*5.))*(1.-k*.36);
    rock+=vec3(.024,.045,.06)*n2(vec2(x*86.+h*46.,k))*smoothstep(.001,.025,h);
    col=mix(col,rock,smoothstep(-px,px,top-h));
  }
  float town=village(x);
  float terrace=.004+.019*town*n2(vec2(x*27.,1.));
  col+=amber*town*(.17*exp(-h*95.)+lamps(x,h,px)*(1.-smoothstep(terrace,terrace+.004,h)));
  return col;
}

vec3 ocean(vec2 p){
  float z=-p.y,t=clockSea;
  float ring=0.;
  for(int i=0;i<6;i++){
    float age=t-impacts[i].z;
    if(age>=0. && age<3.){
      vec2 delta=(st-impacts[i].xy)*vec2(2.,2.8);
      float front=length(delta)-.105*age;
      ring+=cos(front*355.)*bell((front+.015)/.032)*exp(-age*1.25);
    }
  }
  // Compress wave spacing near the horizon; two crossing swells shear the glitter.
  float x=p.x, dist=1.+z*9.;
  vec2 q=vec2(x*44.,log(dist)*30.);
  float swell=n2(q*vec2(.37,.46)+vec2(.18,-.38)*t);
  q.y+=swell*2.1+ring*1.5;
  float a=n2(q+vec2(.33,.75)*t)-.5;
  float b=n2(q*vec2(2.3,2.67)+vec2(-.4,.92)*t+a)-.5;
  float c=n2(q*vec2(4.7,4.3)-vec2(.58,1.22)*t+b)-.5;
  float slope=.72*a+.62*b+.38*c+ring*.46;
  float ray=x-1.3+(.021+.17*z)*(a+b*.8)+.019*(swell-.5);
  float glow=bell(ray/(.12+.36*z));
  float trail=bell(ray/(.023+.21*z));
  float crest=smoothstep(.05,.47,slope);
  vec3 col=mix(vec3(.006,.035,.10),vec3(.039,.26,.357),exp(-z*10.));
  col+=vec3(.033,.145,.205)*(slope+.32*swell+.63*crest)*exp(-z*3.);
  col+=vec3(.09,.32,.38)*glow*(.53+slope)*exp(-z*4.);
  float fleck=smoothstep(.24,.36,slope+.31*trail);
  col+=vec3(.87,1.,.99)*(trail*(.18+fleck)+glow*crest*.55)*exp(-z*4.3);
  float rx=x+(.006+.14*z)*(a+b);
  float gold=village(rx)*exp(-z*21.);
  col+=amber*gold*(.13+1.68*crest*lamps(rx,.004, .001)+.25*crest);
  col+=vec3(.31,.85,.94)*max(0.,ring)*(.72+b);
  return col;
}
void main(){
  vec2 p=vec2(st.x*2.,st.y-.54);
  float px=fwidth(p.y);
  vec3 col;
  if(p.y<0.) col=ocean(p);
  else {
    col=sky(p,px);
    if(p.y<.15) col=coast(p,col,px);
  }
  col*=1.-.26*pow(abs(p.x-1.),3.);
  col+=(hash21(gl_FragCoord.xy)-.5)*.011;
  gl_FragColor=sRGBTransferEOTF(vec4(clamp(col,0.,1.),1.));
  #include <colorspace_fragment>
}`;

export function sea() {
  const clockSea = { value: 0 };
  const impacts = Array.from({ length: 6 }, () => new T.Vector3(0, 0, -10));
  let next = 0;
  const material = new T.ShaderMaterial({
    uniforms: { clockSea, impacts: { value: impacts } },
    toneMapped: false,
    vertexShader: `varying vec2 st;
      void main(){ st=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
    fragmentShader,
  });
  const root = new T.Mesh(new T.PlaneGeometry(22, 11), material);
  root.name = "Silver Passage";
  return {
    root,
    update(t) {
      clockSea.value = t;
    },
    splash(u, v) {
      impacts[next].set(u, v, clockSea.value);
      next = (next + 1) % impacts.length;
    },
  };
}
