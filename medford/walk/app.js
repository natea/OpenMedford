/*! Medford Walk. three.js: The MIT License

Copyright © 2010-2025 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.

earcut: ISC License

Copyright (c) 2024, Mapbox

Permission to use, copy, modify, and/or distribute this software for any purpose
with or without fee is hereby granted, provided that the above copyright notice
and this permission notice appear in all copies.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH
REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY AND
FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,
INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM LOSS
OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR OTHER
TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR PERFORMANCE OF
THIS SOFTWARE.

Boston Drive (sky cloud banks in viewer/lighting.js): MIT License

Copyright (c) 2026 acoh64 and Boston Drive contributors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE. */
(()=>{var D1=Object.defineProperty;var U1=(s,t)=>{for(var e in t)D1(s,e,{get:t[e],enumerable:!0})};var Nn={};U1(Nn,{ACESFilmicToneMapping:()=>Zd,AddEquation:()=>Bi,AddOperation:()=>Wd,AdditiveAnimationBlendMode:()=>Hu,AdditiveBlending:()=>Lu,AgXToneMapping:()=>Jd,AlphaFormat:()=>zu,AlwaysCompare:()=>up,AlwaysDepth:()=>Tl,AlwaysStencilFunc:()=>Th,AmbientLight:()=>fl,AnimationAction:()=>Sl,AnimationClip:()=>ps,AnimationLoader:()=>Gh,AnimationMixer:()=>eu,AnimationObjectGroup:()=>tu,AnimationUtils:()=>Vh,ArcCurve:()=>Da,ArrayCamera:()=>vl,ArrowHelper:()=>Tu,AttachedBindMode:()=>wh,Audio:()=>Ml,AudioAnalyser:()=>Qh,AudioContext:()=>So,AudioListener:()=>Kh,AudioLoader:()=>$h,AxesHelper:()=>Au,BackSide:()=>Ce,BasicDepthPacking:()=>np,BasicShadowMap:()=>wm,BatchedMesh:()=>Ta,Bone:()=>io,BooleanKeyframeTrack:()=>vi,Box2:()=>fu,Box3:()=>Ge,Box3Helper:()=>Su,BoxGeometry:()=>bn,BoxHelper:()=>bu,BufferAttribute:()=>ie,BufferGeometry:()=>Wt,BufferGeometryLoader:()=>yl,ByteType:()=>Nu,Cache:()=>ni,Camera:()=>Ws,CameraHelper:()=>Mu,CanvasTexture:()=>zi,CapsuleGeometry:()=>Ra,CatmullRomCurve3:()=>Ua,CineonToneMapping:()=>Yd,CircleGeometry:()=>Ia,ClampToEdgeWrapping:()=>un,Clock:()=>_l,Color:()=>_t,ColorKeyframeTrack:()=>_o,ColorManagement:()=>oe,CompressedArrayTexture:()=>kh,CompressedCubeTexture:()=>Oh,CompressedTexture:()=>$s,CompressedTextureLoader:()=>Hh,ConeGeometry:()=>ao,ConstantAlphaFactor:()=>Vd,ConstantColorFactor:()=>Od,Controls:()=>Cu,CubeCamera:()=>ga,CubeReflectionMapping:()=>Si,CubeRefractionMapping:()=>Hi,CubeTexture:()=>ls,CubeTextureLoader:()=>Wh,CubeUVReflectionMapping:()=>er,CubicBezierCurve:()=>lo,CubicBezierCurve3:()=>Fa,CubicInterpolant:()=>sl,CullFaceBack:()=>Iu,CullFaceFront:()=>Sd,CullFaceFrontBack:()=>Sm,CullFaceNone:()=>bd,Curve:()=>Sn,CurvePath:()=>Ba,CustomBlending:()=>Td,CustomToneMapping:()=>$d,CylinderGeometry:()=>si,Cylindrical:()=>hu,Data3DTexture:()=>Vs,DataArrayTexture:()=>zs,DataTexture:()=>fn,DataTextureLoader:()=>Xh,DataUtils:()=>Ch,DecrementStencilOp:()=>km,DecrementWrapStencilOp:()=>zm,DefaultLoadingManager:()=>vp,DepthFormat:()=>Bs,DepthStencilFormat:()=>or,DepthTexture:()=>ro,DetachedBindMode:()=>jd,DirectionalLight:()=>ul,DirectionalLightHelper:()=>_u,DiscreteInterpolant:()=>rl,DodecahedronGeometry:()=>Pa,DoubleSide:()=>je,DstAlphaFactor:()=>Ud,DstColorFactor:()=>Nd,DynamicCopyUsage:()=>tg,DynamicDrawUsage:()=>Xu,DynamicReadUsage:()=>Km,EdgesGeometry:()=>La,EllipseCurve:()=>Js,EqualCompare:()=>ap,EqualDepth:()=>El,EqualStencilFunc:()=>Wm,EquirectangularReflectionMapping:()=>To,EquirectangularRefractionMapping:()=>Ao,Euler:()=>Mn,EventDispatcher:()=>Pn,ExternalTexture:()=>oo,ExtrudeGeometry:()=>Va,FileLoader:()=>Xn,Float16BufferAttribute:()=>Dh,Float32BufferAttribute:()=>Lt,FloatType:()=>dn,Fog:()=>va,FogExp2:()=>ya,FramebufferTexture:()=>Bh,FrontSide:()=>gi,Frustum:()=>Oi,FrustumArray:()=>wa,GLBufferAttribute:()=>ou,GLSL1:()=>ng,GLSL3:()=>qu,GreaterCompare:()=>lp,GreaterDepth:()=>Rl,GreaterEqualCompare:()=>hp,GreaterEqualDepth:()=>Cl,GreaterEqualStencilFunc:()=>Zm,GreaterStencilFunc:()=>qm,GridHelper:()=>yu,Group:()=>_n,HalfFloatType:()=>sr,HemisphereLight:()=>al,HemisphereLightHelper:()=>xu,IcosahedronGeometry:()=>Ga,ImageBitmapLoader:()=>Zh,ImageLoader:()=>ms,ImageUtils:()=>ma,IncrementStencilOp:()=>Bm,IncrementWrapStencilOp:()=>Om,InstancedBufferAttribute:()=>yi,InstancedBufferGeometry:()=>xl,InstancedInterleavedBuffer:()=>ru,InstancedMesh:()=>Zs,Int16BufferAttribute:()=>Ph,Int32BufferAttribute:()=>Lh,Int8BufferAttribute:()=>Rh,IntType:()=>Ll,InterleavedBuffer:()=>Ys,InterleavedBufferAttribute:()=>cs,Interpolant:()=>hs,InterpolateDiscrete:()=>Yr,InterpolateLinear:()=>pa,InterpolateSmooth:()=>la,InterpolationSamplingMode:()=>rg,InterpolationSamplingType:()=>sg,InvertStencilOp:()=>Vm,KeepStencilOp:()=>ns,KeyframeTrack:()=>pn,LOD:()=>Ma,LatheGeometry:()=>Ha,Layers:()=>Gs,LessCompare:()=>op,LessDepth:()=>Al,LessEqualCompare:()=>Wu,LessEqualDepth:()=>os,LessEqualStencilFunc:()=>Xm,LessStencilFunc:()=>Hm,Light:()=>oi,LightProbe:()=>ml,Line:()=>ii,Line3:()=>du,LineBasicMaterial:()=>Je,LineCurve:()=>co,LineCurve3:()=>Na,LineDashedMaterial:()=>il,LineLoop:()=>Aa,LineSegments:()=>Dn,LinearFilter:()=>Fe,LinearInterpolant:()=>vo,LinearMipMapLinearFilter:()=>Cm,LinearMipMapNearestFilter:()=>Em,LinearMipmapLinearFilter:()=>Fn,LinearMipmapNearestFilter:()=>Eo,LinearSRGBColorSpace:()=>as,LinearToneMapping:()=>Xd,LinearTransfer:()=>$r,Loader:()=>Ke,LoaderUtils:()=>bo,LoadingManager:()=>Mo,LoopOnce:()=>Qd,LoopPingPong:()=>ep,LoopRepeat:()=>tp,MOUSE:()=>Mm,Material:()=>He,MaterialLoader:()=>gl,MathUtils:()=>Do,Matrix2:()=>uu,Matrix3:()=>$t,Matrix4:()=>Ht,MaxEquation:()=>Rd,Mesh:()=>ce,MeshBasicMaterial:()=>on,MeshDepthMaterial:()=>xo,MeshDistanceMaterial:()=>yo,MeshLambertMaterial:()=>Un,MeshMatcapMaterial:()=>nl,MeshNormalMaterial:()=>el,MeshPhongMaterial:()=>Qa,MeshPhysicalMaterial:()=>ja,MeshStandardMaterial:()=>go,MeshToonMaterial:()=>tl,MinEquation:()=>Cd,MirroredRepeatWrapping:()=>qr,MixOperation:()=>Hd,MultiplyBlending:()=>Uu,MultiplyOperation:()=>wo,NearestFilter:()=>$e,NearestMipMapLinearFilter:()=>Am,NearestMipMapNearestFilter:()=>Tm,NearestMipmapLinearFilter:()=>nr,NearestMipmapNearestFilter:()=>Fu,NeutralToneMapping:()=>Kd,NeverCompare:()=>rp,NeverDepth:()=>wl,NeverStencilFunc:()=>Gm,NoBlending:()=>Mi,NoColorSpace:()=>Ti,NoToneMapping:()=>bi,NormalAnimationBlendMode:()=>fc,NormalBlending:()=>rs,NotEqualCompare:()=>cp,NotEqualDepth:()=>Il,NotEqualStencilFunc:()=>Ym,NumberKeyframeTrack:()=>us,Object3D:()=>ue,ObjectLoader:()=>Yh,ObjectSpaceNormalMap:()=>sp,OctahedronGeometry:()=>mo,OneFactor:()=>Pd,OneMinusConstantAlphaFactor:()=>Gd,OneMinusConstantColorFactor:()=>zd,OneMinusDstAlphaFactor:()=>Fd,OneMinusDstColorFactor:()=>Bd,OneMinusSrcAlphaFactor:()=>da,OneMinusSrcColorFactor:()=>Dd,OrthographicCamera:()=>tr,PCFShadowMap:()=>Pu,PCFSoftShadowMap:()=>wd,PMREMGenerator:()=>pc,Path:()=>Ks,PerspectiveCamera:()=>Ue,Plane:()=>Qn,PlaneGeometry:()=>Gi,PlaneHelper:()=>wu,PointLight:()=>hl,PointLightHelper:()=>gu,Points:()=>Ea,PointsMaterial:()=>so,PolarGridHelper:()=>vu,PolyhedronGeometry:()=>Vi,PositionalAudio:()=>jh,PropertyBinding:()=>me,PropertyMixer:()=>bl,QuadraticBezierCurve:()=>ho,QuadraticBezierCurve3:()=>uo,Quaternion:()=>Ee,QuaternionKeyframeTrack:()=>fs,QuaternionLinearInterpolant:()=>ol,RED_GREEN_RGTC2_Format:()=>hc,RED_RGTC1_Format:()=>lc,REVISION:()=>Md,RGBADepthPacking:()=>ip,RGBAFormat:()=>rn,RGBAIntegerFormat:()=>Bl,RGBA_ASTC_10x10_Format:()=>nc,RGBA_ASTC_10x5_Format:()=>Ql,RGBA_ASTC_10x6_Format:()=>tc,RGBA_ASTC_10x8_Format:()=>ec,RGBA_ASTC_12x10_Format:()=>ic,RGBA_ASTC_12x12_Format:()=>sc,RGBA_ASTC_4x4_Format:()=>Xl,RGBA_ASTC_5x4_Format:()=>ql,RGBA_ASTC_5x5_Format:()=>Yl,RGBA_ASTC_6x5_Format:()=>Zl,RGBA_ASTC_6x6_Format:()=>$l,RGBA_ASTC_8x5_Format:()=>Jl,RGBA_ASTC_8x6_Format:()=>Kl,RGBA_ASTC_8x8_Format:()=>jl,RGBA_BPTC_Format:()=>rc,RGBA_ETC2_EAC_Format:()=>Wl,RGBA_PVRTC_2BPPV1_Format:()=>Vl,RGBA_PVRTC_4BPPV1_Format:()=>zl,RGBA_S3TC_DXT1_Format:()=>Io,RGBA_S3TC_DXT3_Format:()=>Po,RGBA_S3TC_DXT5_Format:()=>Lo,RGBDepthPacking:()=>Dm,RGBFormat:()=>Vu,RGBIntegerFormat:()=>Rm,RGB_BPTC_SIGNED_Format:()=>oc,RGB_BPTC_UNSIGNED_Format:()=>ac,RGB_ETC1_Format:()=>Gl,RGB_ETC2_Format:()=>Hl,RGB_PVRTC_2BPPV1_Format:()=>Ol,RGB_PVRTC_4BPPV1_Format:()=>kl,RGB_S3TC_DXT1_Format:()=>Ro,RGDepthPacking:()=>Um,RGFormat:()=>Gu,RGIntegerFormat:()=>Nl,RawShaderMaterial:()=>Ka,Ray:()=>ki,Raycaster:()=>au,RectAreaLight:()=>dl,RedFormat:()=>Fl,RedIntegerFormat:()=>Co,ReinhardToneMapping:()=>qd,RenderTarget:()=>Qr,RenderTarget3D:()=>nu,RepeatWrapping:()=>xi,ReplaceStencilOp:()=>Nm,ReverseSubtractEquation:()=>Ed,RingGeometry:()=>Wa,SIGNED_RED_GREEN_RGTC2_Format:()=>uc,SIGNED_RED_RGTC1_Format:()=>cc,SRGBColorSpace:()=>Ve,SRGBTransfer:()=>ge,Scene:()=>qs,ShaderChunk:()=>Qt,ShaderLib:()=>li,ShaderMaterial:()=>We,ShadowMaterial:()=>Ja,Shape:()=>mi,ShapeGeometry:()=>Xa,ShapePath:()=>Eu,ShapeUtils:()=>Wn,ShortType:()=>Bu,Skeleton:()=>Sa,SkeletonHelper:()=>mu,SkinnedMesh:()=>ba,Source:()=>ei,Sphere:()=>Ne,SphereGeometry:()=>ri,Spherical:()=>cu,SphericalHarmonics3:()=>pl,SplineCurve:()=>fo,SpotLight:()=>cl,SpotLightHelper:()=>pu,Sprite:()=>_a,SpriteMaterial:()=>no,SrcAlphaFactor:()=>fa,SrcAlphaSaturateFactor:()=>kd,SrcColorFactor:()=>Ld,StaticCopyUsage:()=>Qm,StaticDrawUsage:()=>Jr,StaticReadUsage:()=>Jm,StereoCamera:()=>Jh,StreamCopyUsage:()=>eg,StreamDrawUsage:()=>$m,StreamReadUsage:()=>jm,StringKeyframeTrack:()=>_i,SubtractEquation:()=>Ad,SubtractiveBlending:()=>Du,TOUCH:()=>bm,TangentSpaceNormalMap:()=>Wi,TetrahedronGeometry:()=>qa,Texture:()=>ke,TextureLoader:()=>qh,TextureUtils:()=>Ru,Timer:()=>lu,TimestampQuery:()=>ig,TorusGeometry:()=>Qs,TorusKnotGeometry:()=>Ya,Triangle:()=>ti,TriangleFanDrawMode:()=>Lm,TriangleStripDrawMode:()=>Pm,TrianglesDrawMode:()=>Im,TubeGeometry:()=>Za,UVMapping:()=>Pl,Uint16BufferAttribute:()=>to,Uint32BufferAttribute:()=>eo,Uint8BufferAttribute:()=>Hs,Uint8ClampedBufferAttribute:()=>Ih,Uniform:()=>iu,UniformsGroup:()=>su,UniformsLib:()=>Ft,UniformsUtils:()=>gp,UnsignedByteType:()=>qn,UnsignedInt101111Type:()=>Ou,UnsignedInt248Type:()=>rr,UnsignedInt5999Type:()=>ku,UnsignedIntType:()=>wi,UnsignedShort4444Type:()=>Dl,UnsignedShort5551Type:()=>Ul,UnsignedShortType:()=>ir,VSMShadowMap:()=>ai,Vector2:()=>vt,Vector3:()=>P,Vector4:()=>le,VectorKeyframeTrack:()=>ds,VideoFrameTexture:()=>Nh,VideoTexture:()=>Ca,WebGL3DRenderTarget:()=>Eh,WebGLArrayRenderTarget:()=>Ah,WebGLCoordinateSystem:()=>vn,WebGLCubeRenderTarget:()=>xa,WebGLRenderTarget:()=>Ln,WebGLRenderer:()=>mc,WebGLUtils:()=>Wg,WebGPUCoordinateSystem:()=>ks,WebXRController:()=>Xs,WireframeGeometry:()=>$a,WrapAroundEnding:()=>Zr,ZeroCurvatureEnding:()=>is,ZeroFactor:()=>Id,ZeroSlopeEnding:()=>ss,ZeroStencilOp:()=>Fm,createCanvasElement:()=>pp});var Md="180",Mm={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},bm={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},bd=0,Iu=1,Sd=2,Sm=3,wm=0,Pu=1,wd=2,ai=3,gi=0,Ce=1,je=2,Mi=0,rs=1,Lu=2,Du=3,Uu=4,Td=5,Bi=100,Ad=101,Ed=102,Cd=103,Rd=104,Id=200,Pd=201,Ld=202,Dd=203,fa=204,da=205,Ud=206,Fd=207,Nd=208,Bd=209,kd=210,Od=211,zd=212,Vd=213,Gd=214,wl=0,Tl=1,Al=2,os=3,El=4,Cl=5,Rl=6,Il=7,wo=0,Hd=1,Wd=2,bi=0,Xd=1,qd=2,Yd=3,Zd=4,$d=5,Jd=6,Kd=7,wh="attached",jd="detached",Pl=300,Si=301,Hi=302,To=303,Ao=304,er=306,xi=1e3,un=1001,qr=1002,$e=1003,Fu=1004,Tm=1004,nr=1005,Am=1005,Fe=1006,Eo=1007,Em=1007,Fn=1008,Cm=1008,qn=1009,Nu=1010,Bu=1011,ir=1012,Ll=1013,wi=1014,dn=1015,sr=1016,Dl=1017,Ul=1018,rr=1020,ku=35902,Ou=35899,zu=1021,Vu=1022,rn=1023,Bs=1026,or=1027,Fl=1028,Co=1029,Gu=1030,Nl=1031,Rm=1032,Bl=1033,Ro=33776,Io=33777,Po=33778,Lo=33779,kl=35840,Ol=35841,zl=35842,Vl=35843,Gl=36196,Hl=37492,Wl=37496,Xl=37808,ql=37809,Yl=37810,Zl=37811,$l=37812,Jl=37813,Kl=37814,jl=37815,Ql=37816,tc=37817,ec=37818,nc=37819,ic=37820,sc=37821,rc=36492,oc=36494,ac=36495,lc=36283,cc=36284,hc=36285,uc=36286,Qd=2200,tp=2201,ep=2202,Yr=2300,pa=2301,la=2302,is=2400,ss=2401,Zr=2402,fc=2500,Hu=2501,Im=0,Pm=1,Lm=2,np=3200,ip=3201,Dm=3202,Um=3203,Wi=0,sp=1,Ti="",Ve="srgb",as="srgb-linear",$r="linear",ge="srgb",Fm=0,ns=7680,Nm=7681,Bm=7682,km=7683,Om=34055,zm=34056,Vm=5386,Gm=512,Hm=513,Wm=514,Xm=515,qm=516,Ym=517,Zm=518,Th=519,rp=512,op=513,ap=514,Wu=515,lp=516,cp=517,hp=518,up=519,Jr=35044,Xu=35048,$m=35040,Jm=35045,Km=35049,jm=35041,Qm=35046,tg=35050,eg=35042,ng="100",qu="300 es",vn=2e3,ks=2001,ig={COMPUTE:"compute",RENDER:"render"},sg={PERSPECTIVE:"perspective",LINEAR:"linear",FLAT:"flat"},rg={NORMAL:"normal",CENTROID:"centroid",SAMPLE:"sample",FIRST:"first",EITHER:"either"},Pn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}},en=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],p0=1234567,Ns=Math.PI/180,Os=180/Math.PI;function In(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(en[s&255]+en[s>>8&255]+en[s>>16&255]+en[s>>24&255]+"-"+en[t&255]+en[t>>8&255]+"-"+en[t>>16&15|64]+en[t>>24&255]+"-"+en[e&63|128]+en[e>>8&255]+"-"+en[e>>16&255]+en[e>>24&255]+en[n&255]+en[n>>8&255]+en[n>>16&255]+en[n>>24&255]).toLowerCase()}function Yt(s,t,e){return Math.max(t,Math.min(e,s))}function fp(s,t){return(s%t+t)%t}function F1(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function N1(s,t,e){return s!==t?(e-s)/(t-s):0}function ca(s,t,e){return(1-e)*s+e*t}function B1(s,t,e,n){return ca(s,t,1-Math.exp(-e*n))}function k1(s,t=1){return t-Math.abs(fp(s,t*2)-t)}function O1(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function z1(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function V1(s,t){return s+Math.floor(Math.random()*(t-s+1))}function G1(s,t){return s+Math.random()*(t-s)}function H1(s){return s*(.5-Math.random())}function W1(s){s!==void 0&&(p0=s);let t=p0+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function X1(s){return s*Ns}function q1(s){return s*Os}function Y1(s){return(s&s-1)===0&&s!==0}function Z1(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function $1(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function J1(s,t,e,n,i){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),f=o((t-n)/2),d=r((n-t)/2),p=o((n-t)/2);switch(i){case"XYX":s.set(a*h,l*u,l*f,a*c);break;case"YZY":s.set(l*f,a*h,l*u,a*c);break;case"ZXZ":s.set(l*u,l*f,a*h,a*c);break;case"XZX":s.set(a*h,l*p,l*d,a*c);break;case"YXY":s.set(l*d,a*h,l*p,a*c);break;case"ZYZ":s.set(l*p,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function hn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function jt(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var Do={DEG2RAD:Ns,RAD2DEG:Os,generateUUID:In,clamp:Yt,euclideanModulo:fp,mapLinear:F1,inverseLerp:N1,lerp:ca,damp:B1,pingpong:k1,smoothstep:O1,smootherstep:z1,randInt:V1,randFloat:G1,randFloatSpread:H1,seededRandom:W1,degToRad:X1,radToDeg:q1,isPowerOfTwo:Y1,ceilPowerOfTwo:Z1,floorPowerOfTwo:$1,setQuaternionFromProperEuler:J1,normalize:jt,denormalize:hn},vt=class s{constructor(t=0,e=0){s.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Yt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Yt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ee=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],f=r[o+0],d=r[o+1],p=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=p,t[e+3]=x;return}if(u!==x||l!==f||c!==d||h!==p){let g=1-a,m=l*f+c*d+h*p+u*x,v=m>=0?1:-1,_=1-m*m;if(_>Number.EPSILON){let M=Math.sqrt(_),S=Math.atan2(M,m*v);g=Math.sin(g*S)/M,a=Math.sin(a*S)/M}let y=a*v;if(l=l*g+f*y,c=c*g+d*y,h=h*g+p*y,u=u*g+x*y,g===1-a){let M=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=M,c*=M,h*=M,u*=M}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return t[e]=a*p+h*u+l*d-c*f,t[e+1]=l*p+h*f+c*u-a*d,t[e+2]=c*p+h*d+a*f-l*u,t[e+3]=h*p-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(r/2),f=l(n/2),d=l(i/2),p=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"YZX":this._x=f*h*u+c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u-f*d*p;break;case"XZY":this._x=f*h*u-c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u+f*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-i)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-i)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Yt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+i*c-r*l,this._y=i*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+i*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*i+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class s{constructor(t=0,e=0,n=0){s.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(m0.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(m0.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),h=2*(a*e-r*i),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=i+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this.z=Yt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this.z=Yt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Yt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Tf.copy(this).projectOnVector(t),this.sub(Tf)}reflect(t){return this.sub(Tf.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Yt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Tf=new P,m0=new Ee,$t=class s{constructor(t,e,n,i,r,o,a,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c)}set(t,e,n,i,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],x=i[0],g=i[3],m=i[6],v=i[1],_=i[4],y=i[7],M=i[2],S=i[5],w=i[8];return r[0]=o*x+a*v+l*M,r[3]=o*g+a*_+l*S,r[6]=o*m+a*y+l*w,r[1]=c*x+h*v+u*M,r[4]=c*g+h*_+u*S,r[7]=c*m+h*y+u*w,r[2]=f*x+d*v+p*M,r[5]=f*g+d*_+p*S,r[8]=f*m+d*y+p*w,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+i*r*c-i*o*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,p=e*u+n*f+i*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=u*x,t[1]=(i*c-h*n)*x,t[2]=(a*n-i*o)*x,t[3]=f*x,t[4]=(h*e-i*l)*x,t[5]=(i*r-a*e)*x,t[6]=d*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Af.makeScale(t,e)),this}rotate(t){return this.premultiply(Af.makeRotation(-t)),this}translate(t,e){return this.premultiply(Af.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Af=new $t;function dp(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}var K1={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};function Wr(s,t){return new K1[s](t)}function Kr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function pp(){let s=Kr("canvas");return s.style.display="block",s}var g0={};function jr(s){s in g0||(g0[s]=!0,console.warn(s))}function og(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var x0=new $t().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),y0=new $t().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function j1(){let s={enabled:!0,workingColorSpace:as,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ge&&(i.r=Ni(i.r),i.g=Ni(i.g),i.b=Ni(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ge&&(i.r=Xr(i.r),i.g=Xr(i.g),i.b=Xr(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ti?$r:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return jr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return jr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[as]:{primaries:t,whitePoint:n,transfer:$r,toXYZ:x0,fromXYZ:y0,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ve},outputColorSpaceConfig:{drawingBufferColorSpace:Ve}},[Ve]:{primaries:t,whitePoint:n,transfer:ge,toXYZ:x0,fromXYZ:y0,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ve}}}),s}var oe=j1();function Ni(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Xr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var wr,ma=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{wr===void 0&&(wr=Kr("canvas")),wr.width=t.width,wr.height=t.height;let i=wr.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=wr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Kr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Ni(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ni(e[n]/255)*255):e[n]=Ni(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Q1=0,ei=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Q1++}),this.uuid=In(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Ef(i[o].image)):r.push(Ef(i[o]))}else r=Ef(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function Ef(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?ma.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var ty=0,Cf=new P,ke=class s extends Pn{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=un,i=un,r=Fe,o=Fn,a=rn,l=qn,c=s.DEFAULT_ANISOTROPY,h=Ti){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ty++}),this.uuid=In(),this.name="",this.source=new ei(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new vt(0,0),this.repeat=new vt(1,1),this.center=new vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $t,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Cf).x}get height(){return this.source.getSize(Cf).y}get depth(){return this.source.getSize(Cf).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Pl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case xi:t.x=t.x-Math.floor(t.x);break;case un:t.x=t.x<0?0:1;break;case qr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case xi:t.y=t.y-Math.floor(t.y);break;case un:t.y=t.y<0?0:1;break;case qr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ke.DEFAULT_IMAGE=null;ke.DEFAULT_MAPPING=Pl;ke.DEFAULT_ANISOTROPY=1;var le=class s{constructor(t=0,e=0,n=0,i=1){s.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],p=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(p+g)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(c+1)/2,y=(d+1)/2,M=(m+1)/2,S=(h+f)/4,w=(u+x)/4,A=(p+g)/4;return _>y&&_>M?_<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(_),i=S/n,r=w/n):y>M?y<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(y),n=S/i,r=A/i):M<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(M),n=w/r,i=A/r),this.set(n,i,r,e),this}let v=Math.sqrt((g-p)*(g-p)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(g-p)/v,this.y=(u-x)/v,this.z=(f-h)/v,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this.z=Yt(this.z,t.z,e.z),this.w=Yt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this.z=Yt(this.z,t,e),this.w=Yt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Yt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Qr=class extends Pn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Fe,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new le(0,0,t,e),this.scissorTest=!1,this.viewport=new le(0,0,t,e);let i={width:t,height:e,depth:n.depth},r=new ke(i);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:Fe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new ei(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ln=class extends Qr{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},zs=class extends ke{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=$e,this.minFilter=$e,this.wrapR=un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},Ah=class extends Ln{constructor(t=1,e=1,n=1,i={}){super(t,e,i),this.isWebGLArrayRenderTarget=!0,this.depth=n,this.texture=new zs(null,t,e,n),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}},Vs=class extends ke{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=$e,this.minFilter=$e,this.wrapR=un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Eh=class extends Ln{constructor(t=1,e=1,n=1,i={}){super(t,e,i),this.isWebGL3DRenderTarget=!0,this.depth=n,this.texture=new Vs(null,t,e,n),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}},Ge=class{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Jn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Jn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Jn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Jn):Jn.fromBufferAttribute(r,o),Jn.applyMatrix4(t.matrixWorld),this.expandByPoint(Jn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Nc.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Nc.copy(n.boundingBox)),Nc.applyMatrix4(t.matrixWorld),this.union(Nc)}let i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Jn),Jn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Zo),Bc.subVectors(this.max,Zo),Tr.subVectors(t.a,Zo),Ar.subVectors(t.b,Zo),Er.subVectors(t.c,Zo),$i.subVectors(Ar,Tr),Ji.subVectors(Er,Ar),Ss.subVectors(Tr,Er);let e=[0,-$i.z,$i.y,0,-Ji.z,Ji.y,0,-Ss.z,Ss.y,$i.z,0,-$i.x,Ji.z,0,-Ji.x,Ss.z,0,-Ss.x,-$i.y,$i.x,0,-Ji.y,Ji.x,0,-Ss.y,Ss.x,0];return!Rf(e,Tr,Ar,Er,Bc)||(e=[1,0,0,0,1,0,0,0,1],!Rf(e,Tr,Ar,Er,Bc))?!1:(kc.crossVectors($i,Ji),e=[kc.x,kc.y,kc.z],Rf(e,Tr,Ar,Er,Bc))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Jn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Jn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ri),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ri=[new P,new P,new P,new P,new P,new P,new P,new P],Jn=new P,Nc=new Ge,Tr=new P,Ar=new P,Er=new P,$i=new P,Ji=new P,Ss=new P,Zo=new P,Bc=new P,kc=new P,ws=new P;function Rf(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){ws.fromArray(s,r);let a=i.x*Math.abs(ws.x)+i.y*Math.abs(ws.y)+i.z*Math.abs(ws.z),l=t.dot(ws),c=e.dot(ws),h=n.dot(ws);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var ey=new Ge,$o=new P,If=new P,Ne=class{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):ey.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;$o.subVectors(t,this.center);let e=$o.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector($o,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(If.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint($o.copy(t.center).add(If)),this.expandByPoint($o.copy(t.center).sub(If))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Ii=new P,Pf=new P,Oc=new P,Ki=new P,Lf=new P,zc=new P,Df=new P,ki=class{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ii)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ii.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ii.copy(this.origin).addScaledVector(this.direction,e),Ii.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Pf.copy(t).add(e).multiplyScalar(.5),Oc.copy(e).sub(t).normalize(),Ki.copy(this.origin).sub(Pf);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Oc),a=Ki.dot(this.direction),l=-Ki.dot(Oc),c=Ki.lengthSq(),h=Math.abs(1-o*o),u,f,d,p;if(h>0)if(u=o*l-a,f=o*a-l,p=r*h,u>=0)if(f>=-p)if(f<=p){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-p?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=p?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Pf).addScaledVector(Oc,f),d}intersectSphere(t,e){Ii.subVectors(t.center,this.origin);let n=Ii.dot(this.direction),i=Ii.dot(Ii)-n*n,r=t.radius*t.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,i=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,i=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Ii)!==null}intersectTriangle(t,e,n,i,r){Lf.subVectors(e,t),zc.subVectors(n,t),Df.crossVectors(Lf,zc);let o=this.direction.dot(Df),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ki.subVectors(this.origin,t);let l=a*this.direction.dot(zc.crossVectors(Ki,zc));if(l<0)return null;let c=a*this.direction.dot(Lf.cross(Ki));if(c<0||l+c>o)return null;let h=-a*Ki.dot(Df);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ht=class s{constructor(t,e,n,i,r,o,a,l,c,h,u,f,d,p,x,g){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c,h,u,f,d,p,x,g)}set(t,e,n,i,r,o,a,l,c,h,u,f,d,p,x,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=i,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/Cr.setFromMatrixColumn(t,0).length(),r=1/Cr.setFromMatrixColumn(t,1).length(),o=1/Cr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,p=a*h,x=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+p*c,e[5]=f-x*c,e[9]=-a*l,e[2]=x-f*c,e[6]=p+d*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,p=c*h,x=c*u;e[0]=f+x*a,e[4]=p*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-p,e[6]=x+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,p=c*h,x=c*u;e[0]=f-x*a,e[4]=-o*u,e[8]=p+d*a,e[1]=d+p*a,e[5]=o*h,e[9]=x-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,d=o*u,p=a*h,x=a*u;e[0]=l*h,e[4]=p*c-d,e[8]=f*c+x,e[1]=l*u,e[5]=x*c+f,e[9]=d*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,d=o*c,p=a*l,x=a*c;e[0]=l*h,e[4]=x-f*u,e[8]=p*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+p,e[10]=f-x*u}else if(t.order==="XZY"){let f=o*l,d=o*c,p=a*l,x=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+x,e[5]=o*h,e[9]=d*u-p,e[2]=p*u-d,e[6]=a*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ny,t,iy)}lookAt(t,e,n){let i=this.elements;return Cn.subVectors(t,e),Cn.lengthSq()===0&&(Cn.z=1),Cn.normalize(),ji.crossVectors(n,Cn),ji.lengthSq()===0&&(Math.abs(n.z)===1?Cn.x+=1e-4:Cn.z+=1e-4,Cn.normalize(),ji.crossVectors(n,Cn)),ji.normalize(),Vc.crossVectors(Cn,ji),i[0]=ji.x,i[4]=Vc.x,i[8]=Cn.x,i[1]=ji.y,i[5]=Vc.y,i[9]=Cn.y,i[2]=ji.z,i[6]=Vc.z,i[10]=Cn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],x=n[6],g=n[10],m=n[14],v=n[3],_=n[7],y=n[11],M=n[15],S=i[0],w=i[4],A=i[8],b=i[12],E=i[1],R=i[5],L=i[9],Y=i[13],V=i[2],G=i[6],z=i[10],W=i[14],U=i[3],Z=i[7],j=i[11],et=i[15];return r[0]=o*S+a*E+l*V+c*U,r[4]=o*w+a*R+l*G+c*Z,r[8]=o*A+a*L+l*z+c*j,r[12]=o*b+a*Y+l*W+c*et,r[1]=h*S+u*E+f*V+d*U,r[5]=h*w+u*R+f*G+d*Z,r[9]=h*A+u*L+f*z+d*j,r[13]=h*b+u*Y+f*W+d*et,r[2]=p*S+x*E+g*V+m*U,r[6]=p*w+x*R+g*G+m*Z,r[10]=p*A+x*L+g*z+m*j,r[14]=p*b+x*Y+g*W+m*et,r[3]=v*S+_*E+y*V+M*U,r[7]=v*w+_*R+y*G+M*Z,r[11]=v*A+_*L+y*z+M*j,r[15]=v*b+_*Y+y*W+M*et,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],p=t[3],x=t[7],g=t[11],m=t[15];return p*(+r*l*u-i*c*u-r*a*f+n*c*f+i*a*d-n*l*d)+x*(+e*l*d-e*c*f+r*o*f-i*o*d+i*c*h-r*l*h)+g*(+e*c*u-e*a*d-r*o*u+n*o*d+r*a*h-n*c*h)+m*(-i*a*h-e*l*u+e*a*f+i*o*u-n*o*f+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],p=t[12],x=t[13],g=t[14],m=t[15],v=u*g*c-x*f*c+x*l*d-a*g*d-u*l*m+a*f*m,_=p*f*c-h*g*c-p*l*d+o*g*d+h*l*m-o*f*m,y=h*x*c-p*u*c+p*a*d-o*x*d-h*a*m+o*u*m,M=p*u*l-h*x*l-p*a*f+o*x*f+h*a*g-o*u*g,S=e*v+n*_+i*y+r*M;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/S;return t[0]=v*w,t[1]=(x*f*r-u*g*r-x*i*d+n*g*d+u*i*m-n*f*m)*w,t[2]=(a*g*r-x*l*r+x*i*c-n*g*c-a*i*m+n*l*m)*w,t[3]=(u*l*r-a*f*r-u*i*c+n*f*c+a*i*d-n*l*d)*w,t[4]=_*w,t[5]=(h*g*r-p*f*r+p*i*d-e*g*d-h*i*m+e*f*m)*w,t[6]=(p*l*r-o*g*r-p*i*c+e*g*c+o*i*m-e*l*m)*w,t[7]=(o*f*r-h*l*r+h*i*c-e*f*c-o*i*d+e*l*d)*w,t[8]=y*w,t[9]=(p*u*r-h*x*r-p*n*d+e*x*d+h*n*m-e*u*m)*w,t[10]=(o*x*r-p*a*r+p*n*c-e*x*c-o*n*m+e*a*m)*w,t[11]=(h*a*r-o*u*r-h*n*c+e*u*c+o*n*d-e*a*d)*w,t[12]=M*w,t[13]=(h*x*i-p*u*i+p*n*f-e*x*f-h*n*g+e*u*g)*w,t[14]=(p*a*i-o*x*i-p*n*l+e*x*l+o*n*g-e*a*g)*w,t[15]=(o*u*i-h*a*i+h*n*l-e*u*l-o*n*f+e*a*f)*w,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,p=r*u,x=o*h,g=o*u,m=a*u,v=l*c,_=l*h,y=l*u,M=n.x,S=n.y,w=n.z;return i[0]=(1-(x+m))*M,i[1]=(d+y)*M,i[2]=(p-_)*M,i[3]=0,i[4]=(d-y)*S,i[5]=(1-(f+m))*S,i[6]=(g+v)*S,i[7]=0,i[8]=(p+_)*w,i[9]=(g-v)*w,i[10]=(1-(f+x))*w,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,r=Cr.set(i[0],i[1],i[2]).length(),o=Cr.set(i[4],i[5],i[6]).length(),a=Cr.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],Kn.copy(this);let c=1/r,h=1/o,u=1/a;return Kn.elements[0]*=c,Kn.elements[1]*=c,Kn.elements[2]*=c,Kn.elements[4]*=h,Kn.elements[5]*=h,Kn.elements[6]*=h,Kn.elements[8]*=u,Kn.elements[9]*=u,Kn.elements[10]*=u,e.setFromRotationMatrix(Kn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,i,r,o,a=vn,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-i),f=(e+t)/(e-t),d=(n+i)/(n-i),p,x;if(l)p=r/(o-r),x=o*r/(o-r);else if(a===vn)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===ks)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=vn,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-i),f=-(e+t)/(e-t),d=-(n+i)/(n-i),p,x;if(l)p=1/(o-r),x=o/(o-r);else if(a===vn)p=-2/(o-r),x=-(o+r)/(o-r);else if(a===ks)p=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Cr=new P,Kn=new Ht,ny=new P(0,0,0),iy=new P(1,1,1),ji=new P,Vc=new P,Cn=new P,v0=new Ht,_0=new Ee,Mn=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(Yt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Yt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Yt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Yt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Yt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Yt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return v0.makeRotationFromQuaternion(t),this.setFromRotationMatrix(v0,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return _0.setFromEuler(this),this.setFromQuaternion(_0,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Mn.DEFAULT_ORDER="XYZ";var Gs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},sy=0,M0=new P,Rr=new Ee,Pi=new Ht,Gc=new P,Jo=new P,ry=new P,oy=new Ee,b0=new P(1,0,0),S0=new P(0,1,0),w0=new P(0,0,1),T0={type:"added"},ay={type:"removed"},Ir={type:"childadded",child:null},Uf={type:"childremoved",child:null},ue=class s extends Pn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:sy++}),this.uuid=In(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new P,e=new Mn,n=new Ee,i=new P(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ht},normalMatrix:{value:new $t}}),this.matrix=new Ht,this.matrixWorld=new Ht,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Gs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Rr.setFromAxisAngle(t,e),this.quaternion.multiply(Rr),this}rotateOnWorldAxis(t,e){return Rr.setFromAxisAngle(t,e),this.quaternion.premultiply(Rr),this}rotateX(t){return this.rotateOnAxis(b0,t)}rotateY(t){return this.rotateOnAxis(S0,t)}rotateZ(t){return this.rotateOnAxis(w0,t)}translateOnAxis(t,e){return M0.copy(t).applyQuaternion(this.quaternion),this.position.add(M0.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(b0,t)}translateY(t){return this.translateOnAxis(S0,t)}translateZ(t){return this.translateOnAxis(w0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Pi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Gc.copy(t):Gc.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Jo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pi.lookAt(Jo,Gc,this.up):Pi.lookAt(Gc,Jo,this.up),this.quaternion.setFromRotationMatrix(Pi),i&&(Pi.extractRotation(i.matrixWorld),Rr.setFromRotationMatrix(Pi),this.quaternion.premultiply(Rr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(T0),Ir.child=t,this.dispatchEvent(Ir),Ir.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ay),Uf.child=t,this.dispatchEvent(Uf),Uf.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Pi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Pi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Pi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(T0),Ir.child=t,this.dispatchEvent(Ir),Ir.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Jo,t,ry),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Jo,oy,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};ue.DEFAULT_UP=new P(0,1,0);ue.DEFAULT_MATRIX_AUTO_UPDATE=!0;ue.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var jn=new P,Li=new P,Ff=new P,Di=new P,Pr=new P,Lr=new P,A0=new P,Nf=new P,Bf=new P,kf=new P,Of=new le,zf=new le,Vf=new le,ti=class s{constructor(t=new P,e=new P,n=new P){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),jn.subVectors(t,e),i.cross(jn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){jn.subVectors(i,e),Li.subVectors(n,e),Ff.subVectors(t,e);let o=jn.dot(jn),a=jn.dot(Li),l=jn.dot(Ff),c=Li.dot(Li),h=Li.dot(Ff),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,p=(o*h-a*l)*f;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Di)===null?!1:Di.x>=0&&Di.y>=0&&Di.x+Di.y<=1}static getInterpolation(t,e,n,i,r,o,a,l){return this.getBarycoord(t,e,n,i,Di)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Di.x),l.addScaledVector(o,Di.y),l.addScaledVector(a,Di.z),l)}static getInterpolatedAttribute(t,e,n,i,r,o){return Of.setScalar(0),zf.setScalar(0),Vf.setScalar(0),Of.fromBufferAttribute(t,e),zf.fromBufferAttribute(t,n),Vf.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(Of,r.x),o.addScaledVector(zf,r.y),o.addScaledVector(Vf,r.z),o}static isFrontFacing(t,e,n,i){return jn.subVectors(n,e),Li.subVectors(t,e),jn.cross(Li).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return jn.subVectors(this.c,this.b),Li.subVectors(this.a,this.b),jn.cross(Li).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,o,a;Pr.subVectors(i,n),Lr.subVectors(r,n),Nf.subVectors(t,n);let l=Pr.dot(Nf),c=Lr.dot(Nf);if(l<=0&&c<=0)return e.copy(n);Bf.subVectors(t,i);let h=Pr.dot(Bf),u=Lr.dot(Bf);if(h>=0&&u<=h)return e.copy(i);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(Pr,o);kf.subVectors(t,r);let d=Pr.dot(kf),p=Lr.dot(kf);if(p>=0&&d<=p)return e.copy(r);let x=d*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(Lr,a);let g=h*p-d*u;if(g<=0&&u-h>=0&&d-p>=0)return A0.subVectors(r,i),a=(u-h)/(u-h+(d-p)),e.copy(i).addScaledVector(A0,a);let m=1/(g+x+f);return o=x*m,a=f*m,e.copy(n).addScaledVector(Pr,o).addScaledVector(Lr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ag={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qi={h:0,s:0,l:0},Hc={h:0,s:0,l:0};function Gf(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var _t=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ve){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,oe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=oe.workingColorSpace){return this.r=t,this.g=e,this.b=n,oe.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=oe.workingColorSpace){if(t=fp(t,1),e=Yt(e,0,1),n=Yt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Gf(o,r,t+1/3),this.g=Gf(o,r,t),this.b=Gf(o,r,t-1/3)}return oe.colorSpaceToWorking(this,i),this}setStyle(t,e=Ve){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ve){let n=ag[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ni(t.r),this.g=Ni(t.g),this.b=Ni(t.b),this}copyLinearToSRGB(t){return this.r=Xr(t.r),this.g=Xr(t.g),this.b=Xr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ve){return oe.workingToColorSpace(nn.copy(this),t),Math.round(Yt(nn.r*255,0,255))*65536+Math.round(Yt(nn.g*255,0,255))*256+Math.round(Yt(nn.b*255,0,255))}getHexString(t=Ve){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=oe.workingColorSpace){oe.workingToColorSpace(nn.copy(this),e);let n=nn.r,i=nn.g,r=nn.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=oe.workingColorSpace){return oe.workingToColorSpace(nn.copy(this),e),t.r=nn.r,t.g=nn.g,t.b=nn.b,t}getStyle(t=Ve){oe.workingToColorSpace(nn.copy(this),t);let e=nn.r,n=nn.g,i=nn.b;return t!==Ve?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Qi),this.setHSL(Qi.h+t,Qi.s+e,Qi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Qi),t.getHSL(Hc);let n=ca(Qi.h,Hc.h,e),i=ca(Qi.s,Hc.s,e),r=ca(Qi.l,Hc.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},nn=new _t;_t.NAMES=ag;var ly=0,He=class extends Pn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ly++}),this.uuid=In(),this.name="",this.type="Material",this.blending=rs,this.side=gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=fa,this.blendDst=da,this.blendEquation=Bi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new _t(0,0,0),this.blendAlpha=0,this.depthFunc=os,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Th,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ns,this.stencilZFail=ns,this.stencilZPass=ns,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==rs&&(n.blending=this.blending),this.side!==gi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==fa&&(n.blendSrc=this.blendSrc),this.blendDst!==da&&(n.blendDst=this.blendDst),this.blendEquation!==Bi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==os&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Th&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ns&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ns&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ns&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},on=class extends He{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new _t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.combine=wo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Fi=cy();function cy(){let s=new ArrayBuffer(4),t=new Float32Array(s),e=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,i[l]=24,i[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,i[l]=-c-1,i[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,i[l]=13,i[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,i[l]=24,i[l|256]=24):(n[l]=31744,n[l|256]=64512,i[l]=13,i[l|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:o,offsetTable:a}}function yn(s){Math.abs(s)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),s=Yt(s,-65504,65504),Fi.floatView[0]=s;let t=Fi.uint32View[0],e=t>>23&511;return Fi.baseTable[e]+((t&8388607)>>Fi.shiftTable[e])}function oa(s){let t=s>>10;return Fi.uint32View[0]=Fi.mantissaTable[Fi.offsetTable[t]+(s&1023)]+Fi.exponentTable[t],Fi.floatView[0]}var Ch=class{static toHalfFloat(t){return yn(t)}static fromHalfFloat(t){return oa(t)}},ze=new P,Wc=new vt,hy=0,ie=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:hy++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Jr,this.updateRanges=[],this.gpuType=dn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Wc.fromBufferAttribute(this,e),Wc.applyMatrix3(t),this.setXY(e,Wc.x,Wc.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix3(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix4(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyNormalMatrix(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.transformDirection(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=hn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=jt(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=hn(e,this.array)),e}setX(t,e){return this.normalized&&(e=jt(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=hn(e,this.array)),e}setY(t,e){return this.normalized&&(e=jt(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=hn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=jt(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=hn(e,this.array)),e}setW(t,e){return this.normalized&&(e=jt(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=jt(e,this.array),n=jt(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=jt(e,this.array),n=jt(n,this.array),i=jt(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=jt(e,this.array),n=jt(n,this.array),i=jt(i,this.array),r=jt(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Jr&&(t.usage=this.usage),t}},Rh=class extends ie{constructor(t,e,n){super(new Int8Array(t),e,n)}},Hs=class extends ie{constructor(t,e,n){super(new Uint8Array(t),e,n)}},Ih=class extends ie{constructor(t,e,n){super(new Uint8ClampedArray(t),e,n)}},Ph=class extends ie{constructor(t,e,n){super(new Int16Array(t),e,n)}},to=class extends ie{constructor(t,e,n){super(new Uint16Array(t),e,n)}},Lh=class extends ie{constructor(t,e,n){super(new Int32Array(t),e,n)}},eo=class extends ie{constructor(t,e,n){super(new Uint32Array(t),e,n)}},Dh=class extends ie{constructor(t,e,n){super(new Uint16Array(t),e,n),this.isFloat16BufferAttribute=!0}getX(t){let e=oa(this.array[t*this.itemSize]);return this.normalized&&(e=hn(e,this.array)),e}setX(t,e){return this.normalized&&(e=jt(e,this.array)),this.array[t*this.itemSize]=yn(e),this}getY(t){let e=oa(this.array[t*this.itemSize+1]);return this.normalized&&(e=hn(e,this.array)),e}setY(t,e){return this.normalized&&(e=jt(e,this.array)),this.array[t*this.itemSize+1]=yn(e),this}getZ(t){let e=oa(this.array[t*this.itemSize+2]);return this.normalized&&(e=hn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=jt(e,this.array)),this.array[t*this.itemSize+2]=yn(e),this}getW(t){let e=oa(this.array[t*this.itemSize+3]);return this.normalized&&(e=hn(e,this.array)),e}setW(t,e){return this.normalized&&(e=jt(e,this.array)),this.array[t*this.itemSize+3]=yn(e),this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=jt(e,this.array),n=jt(n,this.array)),this.array[t+0]=yn(e),this.array[t+1]=yn(n),this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=jt(e,this.array),n=jt(n,this.array),i=jt(i,this.array)),this.array[t+0]=yn(e),this.array[t+1]=yn(n),this.array[t+2]=yn(i),this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=jt(e,this.array),n=jt(n,this.array),i=jt(i,this.array),r=jt(r,this.array)),this.array[t+0]=yn(e),this.array[t+1]=yn(n),this.array[t+2]=yn(i),this.array[t+3]=yn(r),this}},Lt=class extends ie{constructor(t,e,n){super(new Float32Array(t),e,n)}},uy=0,Hn=new Ht,Hf=new ue,Dr=new P,Rn=new Ge,Ko=new Ge,Ze=new P,Wt=class s extends Pn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:uy++}),this.uuid=In(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(dp(t)?eo:to)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new $t().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Hn.makeRotationFromQuaternion(t),this.applyMatrix4(Hn),this}rotateX(t){return Hn.makeRotationX(t),this.applyMatrix4(Hn),this}rotateY(t){return Hn.makeRotationY(t),this.applyMatrix4(Hn),this}rotateZ(t){return Hn.makeRotationZ(t),this.applyMatrix4(Hn),this}translate(t,e,n){return Hn.makeTranslation(t,e,n),this.applyMatrix4(Hn),this}scale(t,e,n){return Hn.makeScale(t,e,n),this.applyMatrix4(Hn),this}lookAt(t){return Hf.lookAt(t),Hf.updateMatrix(),this.applyMatrix4(Hf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Dr).negate(),this.translate(Dr.x,Dr.y,Dr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Lt(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ge);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];Rn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ze.addVectors(this.boundingBox.min,Rn.min),this.boundingBox.expandByPoint(Ze),Ze.addVectors(this.boundingBox.max,Rn.max),this.boundingBox.expandByPoint(Ze)):(this.boundingBox.expandByPoint(Rn.min),this.boundingBox.expandByPoint(Rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ne);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){let n=this.boundingSphere.center;if(Rn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Ko.setFromBufferAttribute(a),this.morphTargetsRelative?(Ze.addVectors(Rn.min,Ko.min),Rn.expandByPoint(Ze),Ze.addVectors(Rn.max,Ko.max),Rn.expandByPoint(Ze)):(Rn.expandByPoint(Ko.min),Rn.expandByPoint(Ko.max))}Rn.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)Ze.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Ze));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ze.fromBufferAttribute(a,c),l&&(Dr.fromBufferAttribute(t,c),Ze.add(Dr)),i=Math.max(i,n.distanceToSquared(Ze))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ie(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let A=0;A<n.count;A++)a[A]=new P,l[A]=new P;let c=new P,h=new P,u=new P,f=new vt,d=new vt,p=new vt,x=new P,g=new P;function m(A,b,E){c.fromBufferAttribute(n,A),h.fromBufferAttribute(n,b),u.fromBufferAttribute(n,E),f.fromBufferAttribute(r,A),d.fromBufferAttribute(r,b),p.fromBufferAttribute(r,E),h.sub(c),u.sub(c),d.sub(f),p.sub(f);let R=1/(d.x*p.y-p.x*d.y);isFinite(R)&&(x.copy(h).multiplyScalar(p.y).addScaledVector(u,-d.y).multiplyScalar(R),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-p.x).multiplyScalar(R),a[A].add(x),a[b].add(x),a[E].add(x),l[A].add(g),l[b].add(g),l[E].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let A=0,b=v.length;A<b;++A){let E=v[A],R=E.start,L=E.count;for(let Y=R,V=R+L;Y<V;Y+=3)m(t.getX(Y+0),t.getX(Y+1),t.getX(Y+2))}let _=new P,y=new P,M=new P,S=new P;function w(A){M.fromBufferAttribute(i,A),S.copy(M);let b=a[A];_.copy(b),_.sub(M.multiplyScalar(M.dot(b))).normalize(),y.crossVectors(S,b);let R=y.dot(l[A])<0?-1:1;o.setXYZW(A,_.x,_.y,_.z,R)}for(let A=0,b=v.length;A<b;++A){let E=v[A],R=E.start,L=E.count;for(let Y=R,V=R+L;Y<V;Y+=3)w(t.getX(Y+0)),w(t.getX(Y+1)),w(t.getX(Y+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ie(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let i=new P,r=new P,o=new P,a=new P,l=new P,c=new P,h=new P,u=new P;if(t)for(let f=0,d=t.count;f<d;f+=3){let p=t.getX(f+0),x=t.getX(f+1),g=t.getX(f+2);i.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)i.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ze.fromBufferAttribute(t,e),Ze.normalize(),t.setXYZ(e,Ze.x,Ze.y,Ze.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,p=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*h;for(let m=0;m<h;m++)f[p++]=c[d++]}return new ie(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},E0=new Ht,Ts=new ki,Xc=new Ne,C0=new P,qc=new P,Yc=new P,Zc=new P,Wf=new P,$c=new P,R0=new P,Jc=new P,ce=class extends ue{constructor(t=new Wt,e=new on){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(r&&a){$c.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Wf.fromBufferAttribute(u,t),o?$c.addScaledVector(Wf,h):$c.addScaledVector(Wf.sub(e),h))}e.add($c)}return e}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Xc.copy(n.boundingSphere),Xc.applyMatrix4(r),Ts.copy(t.ray).recast(t.near),!(Xc.containsPoint(Ts.origin)===!1&&(Ts.intersectSphere(Xc,C0)===null||Ts.origin.distanceToSquared(C0)>(t.far-t.near)**2))&&(E0.copy(r).invert(),Ts.copy(t.ray).applyMatrix4(E0),!(n.boundingBox!==null&&Ts.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ts)))}_computeIntersections(t,e,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){let g=f[p],m=o[g.materialIndex],v=Math.max(g.start,d.start),_=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let y=v,M=_;y<M;y+=3){let S=a.getX(y),w=a.getX(y+1),A=a.getX(y+2);i=Kc(this,m,t,n,c,h,u,S,w,A),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let p=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){let v=a.getX(g),_=a.getX(g+1),y=a.getX(g+2);i=Kc(this,o,t,n,c,h,u,v,_,y),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){let g=f[p],m=o[g.materialIndex],v=Math.max(g.start,d.start),_=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let y=v,M=_;y<M;y+=3){let S=y,w=y+1,A=y+2;i=Kc(this,m,t,n,c,h,u,S,w,A),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let p=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){let v=g,_=g+1,y=g+2;i=Kc(this,o,t,n,c,h,u,v,_,y),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}};function fy(s,t,e,n,i,r,o,a){let l;if(t.side===Ce?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,t.side===gi,a),l===null)return null;Jc.copy(a),Jc.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Jc);return c<e.near||c>e.far?null:{distance:c,point:Jc.clone(),object:s}}function Kc(s,t,e,n,i,r,o,a,l,c){s.getVertexPosition(a,qc),s.getVertexPosition(l,Yc),s.getVertexPosition(c,Zc);let h=fy(s,t,e,n,qc,Yc,Zc,R0);if(h){let u=new P;ti.getBarycoord(R0,qc,Yc,Zc,u),i&&(h.uv=ti.getInterpolatedAttribute(i,a,l,c,u,new vt)),r&&(h.uv1=ti.getInterpolatedAttribute(r,a,l,c,u,new vt)),o&&(h.normal=ti.getInterpolatedAttribute(o,a,l,c,u,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new P,materialIndex:0};ti.getNormal(qc,Yc,Zc,f.normal),h.face=f,h.barycoord=u}return h}var bn=class s extends Wt{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,i,o,2),p("x","z","y",1,-1,t,n,-e,i,o,3),p("x","y","z",1,-1,t,e,n,i,r,4),p("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Lt(c,3)),this.setAttribute("normal",new Lt(h,3)),this.setAttribute("uv",new Lt(u,2));function p(x,g,m,v,_,y,M,S,w,A,b){let E=y/w,R=M/A,L=y/2,Y=M/2,V=S/2,G=w+1,z=A+1,W=0,U=0,Z=new P;for(let j=0;j<z;j++){let et=j*R-Y;for(let ct=0;ct<G;ct++){let xt=ct*E-L;Z[x]=xt*v,Z[g]=et*_,Z[m]=V,c.push(Z.x,Z.y,Z.z),Z[x]=0,Z[g]=0,Z[m]=S>0?1:-1,h.push(Z.x,Z.y,Z.z),u.push(ct/w),u.push(1-j/A),W+=1}}for(let j=0;j<A;j++)for(let et=0;et<w;et++){let ct=f+et+G*j,xt=f+et+G*(j+1),X=f+(et+1)+G*(j+1),K=f+(et+1)+G*j;l.push(ct,xt,K),l.push(xt,X,K),U+=6}a.addGroup(d,U,b),d+=U,f+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function ar(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function an(s){let t={};for(let e=0;e<s.length;e++){let n=ar(s[e]);for(let i in n)t[i]=n[i]}return t}function dy(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function mp(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:oe.workingColorSpace}var gp={clone:ar,merge:an},py=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,my=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,We=class extends He{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=py,this.fragmentShader=my,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ar(t.uniforms),this.uniformsGroups=dy(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Ws=class extends ue{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ht,this.projectionMatrix=new Ht,this.projectionMatrixInverse=new Ht,this.coordinateSystem=vn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ts=new P,I0=new vt,P0=new vt,Ue=class extends Ws{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Os*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ns*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Os*2*Math.atan(Math.tan(Ns*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ts.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ts.x,ts.y).multiplyScalar(-t/ts.z),ts.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ts.x,ts.y).multiplyScalar(-t/ts.z)}getViewSize(t,e){return this.getViewBounds(t,I0,P0),e.subVectors(P0,I0)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ns*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ur=-90,Fr=1,ga=class extends ue{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Ue(Ur,Fr,t,e);i.layers=this.layers,this.add(i);let r=new Ue(Ur,Fr,t,e);r.layers=this.layers,this.add(r);let o=new Ue(Ur,Fr,t,e);o.layers=this.layers,this.add(o);let a=new Ue(Ur,Fr,t,e);a.layers=this.layers,this.add(a);let l=new Ue(Ur,Fr,t,e);l.layers=this.layers,this.add(l);let c=new Ue(Ur,Fr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===vn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ks)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},ls=class extends ke{constructor(t=[],e=Si,n,i,r,o,a,l,c,h){super(t,e,n,i,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},xa=class extends Ln{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new ls(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new bn(5,5,5),r=new We({name:"CubemapFromEquirect",uniforms:ar(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ce,blending:Mi});r.uniforms.tEquirect.value=e;let o=new ce(i,r),a=e.minFilter;return e.minFilter===Fn&&(e.minFilter=Fe),new ga(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}},_n=class extends ue{constructor(){super(),this.isGroup=!0,this.type="Group"}},gy={type:"move"},Xs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _n,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _n,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _n,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(gy)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new _n;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},ya=class s{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new _t(t),this.density=e}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},va=class s{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new _t(t),this.near=e,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},qs=class extends ue{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mn,this.environmentIntensity=1,this.environmentRotation=new Mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ys=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Jr,this.updateRanges=[],this.version=0,this.uuid=In()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=In()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=In()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},cn=new P,cs=class s{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.applyMatrix4(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.applyNormalMatrix(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.transformDirection(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=hn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=jt(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=jt(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=jt(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=jt(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=jt(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=hn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=hn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=hn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=hn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=jt(e,this.array),n=jt(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=jt(e,this.array),n=jt(n,this.array),i=jt(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=jt(e,this.array),n=jt(n,this.array),i=jt(i,this.array),r=jt(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new ie(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},no=class extends He{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new _t(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Nr,jo=new P,Br=new P,kr=new P,Or=new vt,Qo=new vt,lg=new Ht,jc=new P,ta=new P,Qc=new P,L0=new vt,Xf=new vt,D0=new vt,_a=class extends ue{constructor(t=new no){if(super(),this.isSprite=!0,this.type="Sprite",Nr===void 0){Nr=new Wt;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ys(e,5);Nr.setIndex([0,1,2,0,2,3]),Nr.setAttribute("position",new cs(n,3,0,!1)),Nr.setAttribute("uv",new cs(n,2,3,!1))}this.geometry=Nr,this.material=t,this.center=new vt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Br.setFromMatrixScale(this.matrixWorld),lg.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),kr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Br.multiplyScalar(-kr.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let o=this.center;th(jc.set(-.5,-.5,0),kr,o,Br,i,r),th(ta.set(.5,-.5,0),kr,o,Br,i,r),th(Qc.set(.5,.5,0),kr,o,Br,i,r),L0.set(0,0),Xf.set(1,0),D0.set(1,1);let a=t.ray.intersectTriangle(jc,ta,Qc,!1,jo);if(a===null&&(th(ta.set(-.5,.5,0),kr,o,Br,i,r),Xf.set(0,1),a=t.ray.intersectTriangle(jc,Qc,ta,!1,jo),a===null))return;let l=t.ray.origin.distanceTo(jo);l<t.near||l>t.far||e.push({distance:l,point:jo.clone(),uv:ti.getInterpolation(jo,jc,ta,Qc,L0,Xf,D0,new vt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function th(s,t,e,n,i,r){Or.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(Qo.x=r*Or.x-i*Or.y,Qo.y=i*Or.x+r*Or.y):Qo.copy(Or),s.copy(t),s.x+=Qo.x,s.y+=Qo.y,s.applyMatrix4(lg)}var eh=new P,U0=new P,Ma=class extends ue{constructor(){super(),this.isLOD=!0,this._currentLevel=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]}}),this.autoUpdate=!0}copy(t){super.copy(t,!1);let e=t.levels;for(let n=0,i=e.length;n<i;n++){let r=e[n];this.addLevel(r.object.clone(),r.distance,r.hysteresis)}return this.autoUpdate=t.autoUpdate,this}addLevel(t,e=0,n=0){e=Math.abs(e);let i=this.levels,r;for(r=0;r<i.length&&!(e<i[r].distance);r++);return i.splice(r,0,{distance:e,hysteresis:n,object:t}),this.add(t),this}removeLevel(t){let e=this.levels;for(let n=0;n<e.length;n++)if(e[n].distance===t){let i=e.splice(n,1);return this.remove(i[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getObjectForDistance(t){let e=this.levels;if(e.length>0){let n,i;for(n=1,i=e.length;n<i;n++){let r=e[n].distance;if(e[n].object.visible&&(r-=r*e[n].hysteresis),t<r)break}return e[n-1].object}return null}raycast(t,e){if(this.levels.length>0){eh.setFromMatrixPosition(this.matrixWorld);let i=t.ray.origin.distanceTo(eh);this.getObjectForDistance(i).raycast(t,e)}}update(t){let e=this.levels;if(e.length>1){eh.setFromMatrixPosition(t.matrixWorld),U0.setFromMatrixPosition(this.matrixWorld);let n=eh.distanceTo(U0)/t.zoom;e[0].object.visible=!0;let i,r;for(i=1,r=e.length;i<r;i++){let o=e[i].distance;if(e[i].object.visible&&(o-=o*e[i].hysteresis),n>=o)e[i-1].object.visible=!1,e[i].object.visible=!0;else break}for(this._currentLevel=i-1;i<r;i++)e[i].object.visible=!1}}toJSON(t){let e=super.toJSON(t);this.autoUpdate===!1&&(e.object.autoUpdate=!1),e.object.levels=[];let n=this.levels;for(let i=0,r=n.length;i<r;i++){let o=n[i];e.object.levels.push({object:o.object.uuid,distance:o.distance,hysteresis:o.hysteresis})}return e}},F0=new P,N0=new le,B0=new le,xy=new P,k0=new Ht,nh=new P,qf=new Ne,O0=new Ht,Yf=new ki,ba=class extends ce{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=wh,this.bindMatrix=new Ht,this.bindMatrixInverse=new Ht,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ge),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,nh),this.boundingBox.expandByPoint(nh)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ne),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,nh),this.boundingSphere.expandByPoint(nh)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),qf.copy(this.boundingSphere),qf.applyMatrix4(i),t.ray.intersectsSphere(qf)!==!1&&(O0.copy(i).invert(),Yf.copy(t.ray).applyMatrix4(O0),!(this.boundingBox!==null&&Yf.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Yf)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new le,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===wh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===jd?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,i=this.geometry;N0.fromBufferAttribute(i.attributes.skinIndex,t),B0.fromBufferAttribute(i.attributes.skinWeight,t),F0.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let o=B0.getComponent(r);if(o!==0){let a=N0.getComponent(r);k0.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(xy.copy(F0).applyMatrix4(k0),o)}}return e.applyMatrix4(this.bindMatrixInverse)}},io=class extends ue{constructor(){super(),this.isBone=!0,this.type="Bone"}},fn=class extends ke{constructor(t=null,e=1,n=1,i,r,o,a,l,c=$e,h=$e,u,f){super(null,o,a,l,c,h,i,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},z0=new Ht,yy=new Ht,Sa=class s{constructor(t=[],e=[]){this.uuid=In(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Ht)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Ht;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:yy;z0.multiplyMatrices(a,e[r]),z0.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new fn(e,t,t,rn,dn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){let r=t.bones[n],o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new io),this.bones.push(o),this.boneInverses.push(new Ht().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let i=0,r=e.length;i<r;i++){let o=e[i];t.bones.push(o.uuid);let a=n[i];t.boneInverses.push(a.toArray())}return t}},yi=class extends ie{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},zr=new Ht,V0=new Ht,ih=[],G0=new Ge,vy=new Ht,ea=new ce,na=new Ne,Zs=class extends ce{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new yi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,vy)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ge),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,zr),G0.copy(t.boundingBox).applyMatrix4(zr),this.boundingBox.union(G0)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ne),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,zr),na.copy(t.boundingSphere).applyMatrix4(zr),this.boundingSphere.union(na)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(ea.geometry=this.geometry,ea.material=this.material,ea.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),na.copy(this.boundingSphere),na.applyMatrix4(n),t.ray.intersectsSphere(na)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,zr),V0.multiplyMatrices(n,zr),ea.matrixWorld=V0,ea.raycast(t,ih);for(let o=0,a=ih.length;o<a;o++){let l=ih[o];l.instanceId=r,l.object=this,e.push(l)}ih.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new yi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new fn(new Float32Array(i*this.count),i,this.count,Fl,dn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Zf=new P,_y=new P,My=new $t,Qn=class{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Zf.subVectors(n,e).cross(_y.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Zf),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||My.getNormalMatrix(t),i=this.coplanarPoint(Zf).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},As=new Ne,by=new vt(.5,.5),sh=new P,Oi=class{constructor(t=new Qn,e=new Qn,n=new Qn,i=new Qn,r=new Qn,o=new Qn){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=vn,n=!1){let i=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],p=r[8],x=r[9],g=r[10],m=r[11],v=r[12],_=r[13],y=r[14],M=r[15];if(i[0].setComponents(c-o,d-h,m-p,M-v).normalize(),i[1].setComponents(c+o,d+h,m+p,M+v).normalize(),i[2].setComponents(c+a,d+u,m+x,M+_).normalize(),i[3].setComponents(c-a,d-u,m-x,M-_).normalize(),n)i[4].setComponents(l,f,g,y).normalize(),i[5].setComponents(c-l,d-f,m-g,M-y).normalize();else if(i[4].setComponents(c-l,d-f,m-g,M-y).normalize(),e===vn)i[5].setComponents(c+l,d+f,m+g,M+y).normalize();else if(e===ks)i[5].setComponents(l,f,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),As.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),As.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(As)}intersectsSprite(t){As.center.set(0,0,0);let e=by.distanceTo(t.center);return As.radius=.7071067811865476+e,As.applyMatrix4(t.matrixWorld),this.intersectsSphere(As)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(sh.x=i.normal.x>0?t.max.x:t.min.x,sh.y=i.normal.y>0?t.max.y:t.min.y,sh.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(sh)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},di=new Ht,pi=new Oi,wa=class s{constructor(){this.coordinateSystem=vn}intersectsObject(t,e){if(!e.isArrayCamera||e.cameras.length===0)return!1;for(let n=0;n<e.cameras.length;n++){let i=e.cameras[n];if(di.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),pi.setFromProjectionMatrix(di,i.coordinateSystem,i.reversedDepth),pi.intersectsObject(t))return!0}return!1}intersectsSprite(t,e){if(!e||!e.cameras||e.cameras.length===0)return!1;for(let n=0;n<e.cameras.length;n++){let i=e.cameras[n];if(di.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),pi.setFromProjectionMatrix(di,i.coordinateSystem,i.reversedDepth),pi.intersectsSprite(t))return!0}return!1}intersectsSphere(t,e){if(!e||!e.cameras||e.cameras.length===0)return!1;for(let n=0;n<e.cameras.length;n++){let i=e.cameras[n];if(di.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),pi.setFromProjectionMatrix(di,i.coordinateSystem,i.reversedDepth),pi.intersectsSphere(t))return!0}return!1}intersectsBox(t,e){if(!e||!e.cameras||e.cameras.length===0)return!1;for(let n=0;n<e.cameras.length;n++){let i=e.cameras[n];if(di.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),pi.setFromProjectionMatrix(di,i.coordinateSystem,i.reversedDepth),pi.intersectsBox(t))return!0}return!1}containsPoint(t,e){if(!e||!e.cameras||e.cameras.length===0)return!1;for(let n=0;n<e.cameras.length;n++){let i=e.cameras[n];if(di.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),pi.setFromProjectionMatrix(di,i.coordinateSystem,i.reversedDepth),pi.containsPoint(t))return!0}return!1}clone(){return new s}};function $f(s,t){return s-t}function Sy(s,t){return s.z-t.z}function wy(s,t){return t.z-s.z}var cd=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(t,e,n,i){let r=this.pool,o=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});let a=r[this.index];o.push(a),this.index++,a.start=t,a.count=e,a.z=n,a.index=i}reset(){this.list.length=0,this.index=0}},xn=new Ht,Ty=new _t(1,1,1),H0=new Oi,Ay=new wa,rh=new Ge,Es=new Ne,ia=new P,W0=new P,Ey=new P,Jf=new cd,sn=new ce,oh=[];function Cy(s,t,e=0){let n=t.itemSize;if(s.isInterleavedBufferAttribute||s.array.constructor!==t.array.constructor){let i=s.count;for(let r=0;r<i;r++)for(let o=0;o<n;o++)t.setComponent(r+e,o,s.getComponent(r,o))}else t.array.set(s.array,e*n);t.needsUpdate=!0}function Cs(s,t){if(s.constructor!==t.constructor){let e=Math.min(s.length,t.length);for(let n=0;n<e;n++)t[n]=s[n]}else{let e=Math.min(s.length,t.length);t.set(new s.constructor(s.buffer,0,e))}}var Ta=class extends ce{constructor(t,e,n=e*2,i){super(new Wt,i),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=t,this._maxVertexCount=e,this._maxIndexCount=n,this._multiDrawCounts=new Int32Array(t),this._multiDrawStarts=new Int32Array(t),this._multiDrawCount=0,this._multiDrawInstances=null,this._matricesTexture=null,this._indirectTexture=null,this._colorsTexture=null,this._initMatricesTexture(),this._initIndirectTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_initMatricesTexture(){let t=Math.sqrt(this._maxInstanceCount*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4),n=new fn(e,t,t,rn,dn);this._matricesTexture=n}_initIndirectTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);let e=new Uint32Array(t*t),n=new fn(e,t,t,Co,wi);this._indirectTexture=n}_initColorsTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);let e=new Float32Array(t*t*4).fill(1),n=new fn(e,t,t,rn,dn);n.colorSpace=oe.workingColorSpace,this._colorsTexture=n}_initializeGeometry(t){let e=this.geometry,n=this._maxVertexCount,i=this._maxIndexCount;if(this._geometryInitialized===!1){for(let r in t.attributes){let o=t.getAttribute(r),{array:a,itemSize:l,normalized:c}=o,h=new a.constructor(n*l),u=new ie(h,l,c);e.setAttribute(r,u)}if(t.getIndex()!==null){let r=n>65535?new Uint32Array(i):new Uint16Array(i);e.setIndex(new ie(r,1))}this._geometryInitialized=!0}}_validateGeometry(t){let e=this.geometry;if(!!t.getIndex()!=!!e.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(let n in e.attributes){if(!t.hasAttribute(n))throw new Error(`THREE.BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);let i=t.getAttribute(n),r=e.getAttribute(n);if(i.itemSize!==r.itemSize||i.normalized!==r.normalized)throw new Error("THREE.BatchedMesh: All attributes must have a consistent itemSize and normalized value.")}}validateInstanceId(t){let e=this._instanceInfo;if(t<0||t>=e.length||e[t].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${t}. Instance is either out of range or has been deleted.`)}validateGeometryId(t){let e=this._geometryInfo;if(t<0||t>=e.length||e[t].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${t}. Geometry is either out of range or has been deleted.`)}setCustomSort(t){return this.customSort=t,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ge);let t=this.boundingBox,e=this._instanceInfo;t.makeEmpty();for(let n=0,i=e.length;n<i;n++){if(e[n].active===!1)continue;let r=e[n].geometryIndex;this.getMatrixAt(n,xn),this.getBoundingBoxAt(r,rh).applyMatrix4(xn),t.union(rh)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ne);let t=this.boundingSphere,e=this._instanceInfo;t.makeEmpty();for(let n=0,i=e.length;n<i;n++){if(e[n].active===!1)continue;let r=e[n].geometryIndex;this.getMatrixAt(n,xn),this.getBoundingSphereAt(r,Es).applyMatrix4(xn),t.union(Es)}}addInstance(t){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");let n={visible:!0,active:!0,geometryIndex:t},i=null;this._availableInstanceIds.length>0?(this._availableInstanceIds.sort($f),i=this._availableInstanceIds.shift(),this._instanceInfo[i]=n):(i=this._instanceInfo.length,this._instanceInfo.push(n));let r=this._matricesTexture;xn.identity().toArray(r.image.data,i*16),r.needsUpdate=!0;let o=this._colorsTexture;return o&&(Ty.toArray(o.image.data,i*4),o.needsUpdate=!0),this._visibilityChanged=!0,i}addGeometry(t,e=-1,n=-1){this._initializeGeometry(t),this._validateGeometry(t);let i={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},r=this._geometryInfo;i.vertexStart=this._nextVertexStart,i.reservedVertexCount=e===-1?t.getAttribute("position").count:e;let o=t.getIndex();if(o!==null&&(i.indexStart=this._nextIndexStart,i.reservedIndexCount=n===-1?o.count:n),i.indexStart!==-1&&i.indexStart+i.reservedIndexCount>this._maxIndexCount||i.vertexStart+i.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let l;return this._availableGeometryIds.length>0?(this._availableGeometryIds.sort($f),l=this._availableGeometryIds.shift(),r[l]=i):(l=this._geometryCount,this._geometryCount++,r.push(i)),this.setGeometryAt(l,t),this._nextIndexStart=i.indexStart+i.reservedIndexCount,this._nextVertexStart=i.vertexStart+i.reservedVertexCount,l}setGeometryAt(t,e){if(t>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(e);let n=this.geometry,i=n.getIndex()!==null,r=n.getIndex(),o=e.getIndex(),a=this._geometryInfo[t];if(i&&o.count>a.reservedIndexCount||e.attributes.position.count>a.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");let l=a.vertexStart,c=a.reservedVertexCount;a.vertexCount=e.getAttribute("position").count;for(let h in n.attributes){let u=e.getAttribute(h),f=n.getAttribute(h);Cy(u,f,l);let d=u.itemSize;for(let p=u.count,x=c;p<x;p++){let g=l+p;for(let m=0;m<d;m++)f.setComponent(g,m,0)}f.needsUpdate=!0,f.addUpdateRange(l*d,c*d)}if(i){let h=a.indexStart,u=a.reservedIndexCount;a.indexCount=e.getIndex().count;for(let f=0;f<o.count;f++)r.setX(h+f,l+o.getX(f));for(let f=o.count,d=u;f<d;f++)r.setX(h+f,l);r.needsUpdate=!0,r.addUpdateRange(h,a.reservedIndexCount)}return a.start=i?a.indexStart:a.vertexStart,a.count=i?a.indexCount:a.vertexCount,a.boundingBox=null,e.boundingBox!==null&&(a.boundingBox=e.boundingBox.clone()),a.boundingSphere=null,e.boundingSphere!==null&&(a.boundingSphere=e.boundingSphere.clone()),this._visibilityChanged=!0,t}deleteGeometry(t){let e=this._geometryInfo;if(t>=e.length||e[t].active===!1)return this;let n=this._instanceInfo;for(let i=0,r=n.length;i<r;i++)n[i].active&&n[i].geometryIndex===t&&this.deleteInstance(i);return e[t].active=!1,this._availableGeometryIds.push(t),this._visibilityChanged=!0,this}deleteInstance(t){return this.validateInstanceId(t),this._instanceInfo[t].active=!1,this._availableInstanceIds.push(t),this._visibilityChanged=!0,this}optimize(){let t=0,e=0,n=this._geometryInfo,i=n.map((o,a)=>a).sort((o,a)=>n[o].vertexStart-n[a].vertexStart),r=this.geometry;for(let o=0,a=n.length;o<a;o++){let l=i[o],c=n[l];if(c.active!==!1){if(r.index!==null){if(c.indexStart!==e){let{indexStart:h,vertexStart:u,reservedIndexCount:f}=c,d=r.index,p=d.array,x=t-u;for(let g=h;g<h+f;g++)p[g]=p[g]+x;d.array.copyWithin(e,h,h+f),d.addUpdateRange(e,f),c.indexStart=e}e+=c.reservedIndexCount}if(c.vertexStart!==t){let{vertexStart:h,reservedVertexCount:u}=c,f=r.attributes;for(let d in f){let p=f[d],{array:x,itemSize:g}=p;x.copyWithin(t*g,h*g,(h+u)*g),p.addUpdateRange(t*g,u*g)}c.vertexStart=t}t+=c.reservedVertexCount,c.start=r.index?c.indexStart:c.vertexStart,this._nextIndexStart=r.index?c.indexStart+c.reservedIndexCount:0,this._nextVertexStart=c.vertexStart+c.reservedVertexCount}}return this}getBoundingBoxAt(t,e){if(t>=this._geometryCount)return null;let n=this.geometry,i=this._geometryInfo[t];if(i.boundingBox===null){let r=new Ge,o=n.index,a=n.attributes.position;for(let l=i.start,c=i.start+i.count;l<c;l++){let h=l;o&&(h=o.getX(h)),r.expandByPoint(ia.fromBufferAttribute(a,h))}i.boundingBox=r}return e.copy(i.boundingBox),e}getBoundingSphereAt(t,e){if(t>=this._geometryCount)return null;let n=this.geometry,i=this._geometryInfo[t];if(i.boundingSphere===null){let r=new Ne;this.getBoundingBoxAt(t,rh),rh.getCenter(r.center);let o=n.index,a=n.attributes.position,l=0;for(let c=i.start,h=i.start+i.count;c<h;c++){let u=c;o&&(u=o.getX(u)),ia.fromBufferAttribute(a,u),l=Math.max(l,r.center.distanceToSquared(ia))}r.radius=Math.sqrt(l),i.boundingSphere=r}return e.copy(i.boundingSphere),e}setMatrixAt(t,e){this.validateInstanceId(t);let n=this._matricesTexture,i=this._matricesTexture.image.data;return e.toArray(i,t*16),n.needsUpdate=!0,this}getMatrixAt(t,e){return this.validateInstanceId(t),e.fromArray(this._matricesTexture.image.data,t*16)}setColorAt(t,e){return this.validateInstanceId(t),this._colorsTexture===null&&this._initColorsTexture(),e.toArray(this._colorsTexture.image.data,t*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(t,e){return this.validateInstanceId(t),e.fromArray(this._colorsTexture.image.data,t*4)}setVisibleAt(t,e){return this.validateInstanceId(t),this._instanceInfo[t].visible===e?this:(this._instanceInfo[t].visible=e,this._visibilityChanged=!0,this)}getVisibleAt(t){return this.validateInstanceId(t),this._instanceInfo[t].visible}setGeometryIdAt(t,e){return this.validateInstanceId(t),this.validateGeometryId(e),this._instanceInfo[t].geometryIndex=e,this}getGeometryIdAt(t){return this.validateInstanceId(t),this._instanceInfo[t].geometryIndex}getGeometryRangeAt(t,e={}){this.validateGeometryId(t);let n=this._geometryInfo[t];return e.vertexStart=n.vertexStart,e.vertexCount=n.vertexCount,e.reservedVertexCount=n.reservedVertexCount,e.indexStart=n.indexStart,e.indexCount=n.indexCount,e.reservedIndexCount=n.reservedIndexCount,e.start=n.start,e.count=n.count,e}setInstanceCount(t){let e=this._availableInstanceIds,n=this._instanceInfo;for(e.sort($f);e[e.length-1]===n.length-1;)n.pop(),e.pop();if(t<n.length)throw new Error(`BatchedMesh: Instance ids outside the range ${t} are being used. Cannot shrink instance count.`);let i=new Int32Array(t),r=new Int32Array(t);Cs(this._multiDrawCounts,i),Cs(this._multiDrawStarts,r),this._multiDrawCounts=i,this._multiDrawStarts=r,this._maxInstanceCount=t;let o=this._indirectTexture,a=this._matricesTexture,l=this._colorsTexture;o.dispose(),this._initIndirectTexture(),Cs(o.image.data,this._indirectTexture.image.data),a.dispose(),this._initMatricesTexture(),Cs(a.image.data,this._matricesTexture.image.data),l&&(l.dispose(),this._initColorsTexture(),Cs(l.image.data,this._colorsTexture.image.data))}setGeometrySize(t,e){let n=[...this._geometryInfo].filter(a=>a.active);if(Math.max(...n.map(a=>a.vertexStart+a.reservedVertexCount))>t)throw new Error(`BatchedMesh: Geometry vertex values are being used outside the range ${e}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...n.map(l=>l.indexStart+l.reservedIndexCount))>e)throw new Error(`BatchedMesh: Geometry index values are being used outside the range ${e}. Cannot shrink further.`);let r=this.geometry;r.dispose(),this._maxVertexCount=t,this._maxIndexCount=e,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new Wt,this._initializeGeometry(r));let o=this.geometry;r.index&&Cs(r.index.array,o.index.array);for(let a in r.attributes)Cs(r.attributes[a].array,o.attributes[a].array)}raycast(t,e){let n=this._instanceInfo,i=this._geometryInfo,r=this.matrixWorld,o=this.geometry;sn.material=this.material,sn.geometry.index=o.index,sn.geometry.attributes=o.attributes,sn.geometry.boundingBox===null&&(sn.geometry.boundingBox=new Ge),sn.geometry.boundingSphere===null&&(sn.geometry.boundingSphere=new Ne);for(let a=0,l=n.length;a<l;a++){if(!n[a].visible||!n[a].active)continue;let c=n[a].geometryIndex,h=i[c];sn.geometry.setDrawRange(h.start,h.count),this.getMatrixAt(a,sn.matrixWorld).premultiply(r),this.getBoundingBoxAt(c,sn.geometry.boundingBox),this.getBoundingSphereAt(c,sn.geometry.boundingSphere),sn.raycast(t,oh);for(let u=0,f=oh.length;u<f;u++){let d=oh[u];d.object=this,d.batchId=a,e.push(d)}oh.length=0}sn.material=null,sn.geometry.index=null,sn.geometry.attributes={},sn.geometry.setDrawRange(0,1/0)}copy(t){return super.copy(t),this.geometry=t.geometry.clone(),this.perObjectFrustumCulled=t.perObjectFrustumCulled,this.sortObjects=t.sortObjects,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this._geometryInfo=t._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox!==null?e.boundingBox.clone():null,boundingSphere:e.boundingSphere!==null?e.boundingSphere.clone():null})),this._instanceInfo=t._instanceInfo.map(e=>({...e})),this._availableInstanceIds=t._availableInstanceIds.slice(),this._availableGeometryIds=t._availableGeometryIds.slice(),this._nextIndexStart=t._nextIndexStart,this._nextVertexStart=t._nextVertexStart,this._geometryCount=t._geometryCount,this._maxInstanceCount=t._maxInstanceCount,this._maxVertexCount=t._maxVertexCount,this._maxIndexCount=t._maxIndexCount,this._geometryInitialized=t._geometryInitialized,this._multiDrawCounts=t._multiDrawCounts.slice(),this._multiDrawStarts=t._multiDrawStarts.slice(),this._indirectTexture=t._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=t._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),this._colorsTexture!==null&&(this._colorsTexture=t._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()),this}dispose(){this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null)}onBeforeRender(t,e,n,i,r){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let o=i.getIndex(),a=o===null?1:o.array.BYTES_PER_ELEMENT,l=this._instanceInfo,c=this._multiDrawStarts,h=this._multiDrawCounts,u=this._geometryInfo,f=this.perObjectFrustumCulled,d=this._indirectTexture,p=d.image.data,x=n.isArrayCamera?Ay:H0;f&&!n.isArrayCamera&&(xn.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse).multiply(this.matrixWorld),H0.setFromProjectionMatrix(xn,n.coordinateSystem,n.reversedDepth));let g=0;if(this.sortObjects){xn.copy(this.matrixWorld).invert(),ia.setFromMatrixPosition(n.matrixWorld).applyMatrix4(xn),W0.set(0,0,-1).transformDirection(n.matrixWorld).transformDirection(xn);for(let _=0,y=l.length;_<y;_++)if(l[_].visible&&l[_].active){let M=l[_].geometryIndex;this.getMatrixAt(_,xn),this.getBoundingSphereAt(M,Es).applyMatrix4(xn);let S=!1;if(f&&(S=!x.intersectsSphere(Es,n)),!S){let w=u[M],A=Ey.subVectors(Es.center,ia).dot(W0);Jf.push(w.start,w.count,A,_)}}let m=Jf.list,v=this.customSort;v===null?m.sort(r.transparent?wy:Sy):v.call(this,m,n);for(let _=0,y=m.length;_<y;_++){let M=m[_];c[g]=M.start*a,h[g]=M.count,p[g]=M.index,g++}Jf.reset()}else for(let m=0,v=l.length;m<v;m++)if(l[m].visible&&l[m].active){let _=l[m].geometryIndex,y=!1;if(f&&(this.getMatrixAt(m,xn),this.getBoundingSphereAt(_,Es).applyMatrix4(xn),y=!x.intersectsSphere(Es,n)),!y){let M=u[_];c[g]=M.start*a,h[g]=M.count,p[g]=m,g++}}d.needsUpdate=!0,this._multiDrawCount=g,this._visibilityChanged=!1}onBeforeShadow(t,e,n,i,r,o){this.onBeforeRender(t,null,i,r,o)}},Je=class extends He{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new _t(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Uh=new P,Fh=new P,X0=new Ht,sa=new ki,ah=new Ne,Kf=new P,q0=new P,ii=class extends ue{constructor(t=new Wt,e=new Je){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)Uh.fromBufferAttribute(e,i-1),Fh.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Uh.distanceTo(Fh);t.setAttribute("lineDistance",new Lt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ah.copy(n.boundingSphere),ah.applyMatrix4(i),ah.radius+=r,t.ray.intersectsSphere(ah)===!1)return;X0.copy(i).invert(),sa.copy(t.ray).applyMatrix4(X0);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let x=d,g=p-1;x<g;x+=c){let m=h.getX(x),v=h.getX(x+1),_=lh(this,t,sa,l,m,v,x);_&&e.push(_)}if(this.isLineLoop){let x=h.getX(p-1),g=h.getX(d),m=lh(this,t,sa,l,x,g,p-1);m&&e.push(m)}}else{let d=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let x=d,g=p-1;x<g;x+=c){let m=lh(this,t,sa,l,x,x+1,x);m&&e.push(m)}if(this.isLineLoop){let x=lh(this,t,sa,l,p-1,d,p-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function lh(s,t,e,n,i,r,o){let a=s.geometry.attributes.position;if(Uh.fromBufferAttribute(a,i),Fh.fromBufferAttribute(a,r),e.distanceSqToSegment(Uh,Fh,Kf,q0)>n)return;Kf.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(Kf);if(!(c<t.near||c>t.far))return{distance:c,point:q0.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}var Y0=new P,Z0=new P,Dn=class extends ii{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)Y0.fromBufferAttribute(e,i),Z0.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Y0.distanceTo(Z0);t.setAttribute("lineDistance",new Lt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Aa=class extends ii{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},so=class extends He{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new _t(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},$0=new Ht,hd=new ki,ch=new Ne,hh=new P,Ea=class extends ue{constructor(t=new Wt,e=new so){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ch.copy(n.boundingSphere),ch.applyMatrix4(i),ch.radius+=r,t.ray.intersectsSphere(ch)===!1)return;$0.copy(i).invert(),hd.copy(t.ray).applyMatrix4($0);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let p=f,x=d;p<x;p++){let g=c.getX(p);hh.fromBufferAttribute(u,g),J0(hh,g,l,i,t,e,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let p=f,x=d;p<x;p++)hh.fromBufferAttribute(u,p),J0(hh,p,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function J0(s,t,e,n,i,r,o){let a=hd.distanceSqToPoint(s);if(a<e){let l=new P;hd.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Ca=class extends ke{constructor(t,e,n,i,r=Fe,o=Fe,a,l,c){super(t,e,n,i,r,o,a,l,c),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;let h=this;function u(){h.needsUpdate=!0,h._requestVideoFrameCallbackId=t.requestVideoFrameCallback(u)}"requestVideoFrameCallback"in t&&(this._requestVideoFrameCallbackId=t.requestVideoFrameCallback(u))}clone(){return new this.constructor(this.image).copy(this)}update(){let t=this.image;"requestVideoFrameCallback"in t===!1&&t.readyState>=t.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),super.dispose()}},Nh=class extends Ca{constructor(t,e,n,i,r,o,a,l){super({},t,e,n,i,r,o,a,l),this.isVideoFrameTexture=!0}update(){}clone(){return new this.constructor().copy(this)}setFrame(t){this.image=t,this.needsUpdate=!0}},Bh=class extends ke{constructor(t,e){super({width:t,height:e}),this.isFramebufferTexture=!0,this.magFilter=$e,this.minFilter=$e,this.generateMipmaps=!1,this.needsUpdate=!0}},$s=class extends ke{constructor(t,e,n,i,r,o,a,l,c,h,u,f){super(null,o,a,l,c,h,i,r,u,f),this.isCompressedTexture=!0,this.image={width:e,height:n},this.mipmaps=t,this.flipY=!1,this.generateMipmaps=!1}},kh=class extends $s{constructor(t,e,n,i,r,o){super(t,e,n,r,o),this.isCompressedArrayTexture=!0,this.image.depth=i,this.wrapR=un,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},Oh=class extends $s{constructor(t,e,n){super(void 0,t[0].width,t[0].height,e,n,Si),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=t}},zi=class extends ke{constructor(t,e,n,i,r,o,a,l,c){super(t,e,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ro=class extends ke{constructor(t,e,n=wi,i,r,o,a=$e,l=$e,c,h=Bs,u=1){if(h!==Bs&&h!==or)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,i,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ei(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},oo=class extends ke{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ra=class s extends Wt{constructor(t=1,e=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:i,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=e/2,u=Math.PI/2*t,f=e,d=2*u+f,p=n*2+r,x=i+1,g=new P,m=new P;for(let v=0;v<=p;v++){let _=0,y=0,M=0,S=0;if(v<=n){let b=v/n,E=b*Math.PI/2;y=-h-t*Math.cos(E),M=t*Math.sin(E),S=-t*Math.cos(E),_=b*u}else if(v<=n+r){let b=(v-n)/r;y=-h+b*e,M=t,S=0,_=u+b*f}else{let b=(v-n-r)/n,E=b*Math.PI/2;y=h+t*Math.sin(E),M=t*Math.cos(E),S=t*Math.sin(E),_=u+f+b*u}let w=Math.max(0,Math.min(1,_/d)),A=0;v===0?A=.5/i:v===p&&(A=-.5/i);for(let b=0;b<=i;b++){let E=b/i,R=E*Math.PI*2,L=Math.sin(R),Y=Math.cos(R);m.x=-M*Y,m.y=y,m.z=M*L,a.push(m.x,m.y,m.z),g.set(-M*Y,S,M*L),g.normalize(),l.push(g.x,g.y,g.z),c.push(E+A,w)}if(v>0){let b=(v-1)*x;for(let E=0;E<i;E++){let R=b+E,L=b+E+1,Y=v*x+E,V=v*x+E+1;o.push(R,L,Y),o.push(L,V,Y)}}}this.setIndex(o),this.setAttribute("position",new Lt(a,3)),this.setAttribute("normal",new Lt(l,3)),this.setAttribute("uv",new Lt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Ia=class s extends Wt{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new P,h=new vt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=n+u/e*i;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Lt(o,3)),this.setAttribute("normal",new Lt(a,3)),this.setAttribute("uv",new Lt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},si=class s extends Wt{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],f=[],d=[],p=0,x=[],g=n/2,m=0;v(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Lt(u,3)),this.setAttribute("normal",new Lt(f,3)),this.setAttribute("uv",new Lt(d,2));function v(){let y=new P,M=new P,S=0,w=(e-t)/n;for(let A=0;A<=r;A++){let b=[],E=A/r,R=E*(e-t)+t;for(let L=0;L<=i;L++){let Y=L/i,V=Y*l+a,G=Math.sin(V),z=Math.cos(V);M.x=R*G,M.y=-E*n+g,M.z=R*z,u.push(M.x,M.y,M.z),y.set(G,w,z).normalize(),f.push(y.x,y.y,y.z),d.push(Y,1-E),b.push(p++)}x.push(b)}for(let A=0;A<i;A++)for(let b=0;b<r;b++){let E=x[b][A],R=x[b+1][A],L=x[b+1][A+1],Y=x[b][A+1];(t>0||b!==0)&&(h.push(E,R,Y),S+=3),(e>0||b!==r-1)&&(h.push(R,L,Y),S+=3)}c.addGroup(m,S,0),m+=S}function _(y){let M=p,S=new vt,w=new P,A=0,b=y===!0?t:e,E=y===!0?1:-1;for(let L=1;L<=i;L++)u.push(0,g*E,0),f.push(0,E,0),d.push(.5,.5),p++;let R=p;for(let L=0;L<=i;L++){let V=L/i*l+a,G=Math.cos(V),z=Math.sin(V);w.x=b*z,w.y=g*E,w.z=b*G,u.push(w.x,w.y,w.z),f.push(0,E,0),S.x=G*.5+.5,S.y=z*.5*E+.5,d.push(S.x,S.y),p++}for(let L=0;L<i;L++){let Y=M+L,V=R+L;y===!0?h.push(V,V+1,Y):h.push(V+1,V,Y),A+=3}c.addGroup(m,A,y===!0?1:2),m+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ao=class s extends si{constructor(t=1,e=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Vi=class s extends Wt{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],o=[];a(i),c(n),h(),this.setAttribute("position",new Lt(r,3)),this.setAttribute("normal",new Lt(r.slice(),3)),this.setAttribute("uv",new Lt(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let _=new P,y=new P,M=new P;for(let S=0;S<e.length;S+=3)d(e[S+0],_),d(e[S+1],y),d(e[S+2],M),l(_,y,M,v)}function l(v,_,y,M){let S=M+1,w=[];for(let A=0;A<=S;A++){w[A]=[];let b=v.clone().lerp(y,A/S),E=_.clone().lerp(y,A/S),R=S-A;for(let L=0;L<=R;L++)L===0&&A===S?w[A][L]=b:w[A][L]=b.clone().lerp(E,L/R)}for(let A=0;A<S;A++)for(let b=0;b<2*(S-A)-1;b++){let E=Math.floor(b/2);b%2===0?(f(w[A][E+1]),f(w[A+1][E]),f(w[A][E])):(f(w[A][E+1]),f(w[A+1][E+1]),f(w[A+1][E]))}}function c(v){let _=new P;for(let y=0;y<r.length;y+=3)_.x=r[y+0],_.y=r[y+1],_.z=r[y+2],_.normalize().multiplyScalar(v),r[y+0]=_.x,r[y+1]=_.y,r[y+2]=_.z}function h(){let v=new P;for(let _=0;_<r.length;_+=3){v.x=r[_+0],v.y=r[_+1],v.z=r[_+2];let y=g(v)/2/Math.PI+.5,M=m(v)/Math.PI+.5;o.push(y,1-M)}p(),u()}function u(){for(let v=0;v<o.length;v+=6){let _=o[v+0],y=o[v+2],M=o[v+4],S=Math.max(_,y,M),w=Math.min(_,y,M);S>.9&&w<.1&&(_<.2&&(o[v+0]+=1),y<.2&&(o[v+2]+=1),M<.2&&(o[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function d(v,_){let y=v*3;_.x=t[y+0],_.y=t[y+1],_.z=t[y+2]}function p(){let v=new P,_=new P,y=new P,M=new P,S=new vt,w=new vt,A=new vt;for(let b=0,E=0;b<r.length;b+=9,E+=6){v.set(r[b+0],r[b+1],r[b+2]),_.set(r[b+3],r[b+4],r[b+5]),y.set(r[b+6],r[b+7],r[b+8]),S.set(o[E+0],o[E+1]),w.set(o[E+2],o[E+3]),A.set(o[E+4],o[E+5]),M.copy(v).add(_).add(y).divideScalar(3);let R=g(M);x(S,E+0,v,R),x(w,E+2,_,R),x(A,E+4,y,R)}}function x(v,_,y,M){M<0&&v.x===1&&(o[_]=v.x-1),y.x===0&&y.z===0&&(o[_]=M/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.details)}},Pa=class s extends Vi{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},uh=new P,fh=new P,jf=new P,dh=new ti,La=class extends Wt{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let i=Math.pow(10,4),r=Math.cos(Ns*e),o=t.getIndex(),a=t.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),f={},d=[];for(let p=0;p<l;p+=3){o?(c[0]=o.getX(p),c[1]=o.getX(p+1),c[2]=o.getX(p+2)):(c[0]=p,c[1]=p+1,c[2]=p+2);let{a:x,b:g,c:m}=dh;if(x.fromBufferAttribute(a,c[0]),g.fromBufferAttribute(a,c[1]),m.fromBufferAttribute(a,c[2]),dh.getNormal(jf),u[0]=`${Math.round(x.x*i)},${Math.round(x.y*i)},${Math.round(x.z*i)}`,u[1]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,u[2]=`${Math.round(m.x*i)},${Math.round(m.y*i)},${Math.round(m.z*i)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let v=0;v<3;v++){let _=(v+1)%3,y=u[v],M=u[_],S=dh[h[v]],w=dh[h[_]],A=`${y}_${M}`,b=`${M}_${y}`;b in f&&f[b]?(jf.dot(f[b].normal)<=r&&(d.push(S.x,S.y,S.z),d.push(w.x,w.y,w.z)),f[b]=null):A in f||(f[A]={index0:c[v],index1:c[_],normal:jf.clone()})}}for(let p in f)if(f[p]){let{index0:x,index1:g}=f[p];uh.fromBufferAttribute(a,x),fh.fromBufferAttribute(a,g),d.push(uh.x,uh.y,uh.z),d.push(fh.x,fh.y,fh.z)}this.setAttribute("position",new Lt(d,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},Sn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);let h=n[i],f=n[i+1]-h,d=(o-h)/f;return(i+d)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),l=e||(o.isVector2?new vt:new P);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new P,i=[],r=[],o=[],a=new P,l=new Ht;for(let d=0;d<=t;d++){let p=d/t;i[d]=this.getTangentAt(p,new P)}r[0]=new P,o[0]=new P;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(Yt(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(i[d],r[d])}if(e===!0){let d=Math.acos(Yt(r[0].dot(r[t]),-1,1));d/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(i[p],d*p)),o[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Js=class extends Sn{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new vt){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Da=class extends Js{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function xp(){let s=0,t=0,e=0,n=0;function i(r,o,a,l){s=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,i(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return s+t*r+e*o+n*a}}}var ph=new P,Qf=new xp,td=new xp,ed=new xp,Ua=class extends Sn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new P){let n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%r]:(ph.subVectors(i[0],i[1]).add(i[0]),c=ph);let u=i[a%r],f=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(ph.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=ph),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),Qf.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,p,x,g),td.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,p,x,g),ed.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,p,x,g)}else this.curveType==="catmullrom"&&(Qf.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),td.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),ed.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Qf.calc(l),td.calc(l),ed.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new P().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function K0(s,t,e,n,i){let r=(n-t)*.5,o=(i-e)*.5,a=s*s,l=s*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*s+e}function Ry(s,t){let e=1-s;return e*e*t}function Iy(s,t){return 2*(1-s)*s*t}function Py(s,t){return s*s*t}function ha(s,t,e,n){return Ry(s,t)+Iy(s,e)+Py(s,n)}function Ly(s,t){let e=1-s;return e*e*e*t}function Dy(s,t){let e=1-s;return 3*e*e*s*t}function Uy(s,t){return 3*(1-s)*s*s*t}function Fy(s,t){return s*s*s*t}function ua(s,t,e,n,i){return Ly(s,t)+Dy(s,e)+Uy(s,n)+Fy(s,i)}var lo=class extends Sn{constructor(t=new vt,e=new vt,n=new vt,i=new vt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new vt){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ua(t,i.x,r.x,o.x,a.x),ua(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Fa=class extends Sn{constructor(t=new P,e=new P,n=new P,i=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new P){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ua(t,i.x,r.x,o.x,a.x),ua(t,i.y,r.y,o.y,a.y),ua(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},co=class extends Sn{constructor(t=new vt,e=new vt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new vt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new vt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Na=class extends Sn{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ho=class extends Sn{constructor(t=new vt,e=new vt,n=new vt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new vt){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(ha(t,i.x,r.x,o.x),ha(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},uo=class extends Sn{constructor(t=new P,e=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new P){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(ha(t,i.x,r.x,o.x),ha(t,i.y,r.y,o.y),ha(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},fo=class extends Sn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new vt){let n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(K0(a,l.x,c.x,h.x,u.x),K0(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new vt().fromArray(i))}return this}},zh=Object.freeze({__proto__:null,ArcCurve:Da,CatmullRomCurve3:Ua,CubicBezierCurve:lo,CubicBezierCurve3:Fa,EllipseCurve:Js,LineCurve:co,LineCurve3:Na,QuadraticBezierCurve:ho,QuadraticBezierCurve3:uo,SplineCurve:fo}),Ba=class extends Sn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new zh[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new zh[i.type]().fromJSON(i))}return this}},Ks=class extends Ba{constructor(t){super(),this.type="Path",this.currentPoint=new vt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new co(this.currentPoint.clone(),new vt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new ho(this.currentPoint.clone(),new vt(t,e),new vt(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,o){let a=new lo(this.currentPoint.clone(),new vt(t,e),new vt(n,i),new vt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new fo(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,r,o),this}absarc(t,e,n,i,r,o){return this.absellipse(t,e,n,n,i,r,o),this}ellipse(t,e,n,i,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,r,o,a,l),this}absellipse(t,e,n,i,r,o,a,l){let c=new Js(t,e,n,i,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},mi=class extends Ks{constructor(t){super(t),this.uuid=In(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new Ks().fromJSON(i))}return this}};function Ny(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=cg(s,0,i,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Vy(s,t,r,e)),s.length>80*e){a=1/0,l=1/0;let h=-1/0,u=-1/0;for(let f=e;f<i;f+=e){let d=s[f],p=s[f+1];d<a&&(a=d),p<l&&(l=p),d>h&&(h=d),p>u&&(u=p)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return ka(r,o,e,a,l,c,0),o}function cg(s,t,e,n,i){let r;if(i===jy(s,t,e,n)>0)for(let o=t;o<e;o+=n)r=j0(o/n|0,s[o],s[o+1],r);else for(let o=e-n;o>=t;o-=n)r=j0(o/n|0,s[o],s[o+1],r);return r&&po(r,r.next)&&(za(r),r=r.next),r}function js(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(po(e,e.next)||Ae(e.prev,e,e.next)===0)){if(za(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ka(s,t,e,n,i,r,o){if(!s)return;!o&&r&&qy(s,n,i,r);let a=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?ky(s,n,i,r):By(s)){t.push(l.i,s.i,c.i),za(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=Oy(js(s),t),ka(s,t,e,n,i,r,2)):o===2&&zy(s,t,e,n,i,r):ka(js(s),t,e,n,i,r,1);break}}}function By(s){let t=s.prev,e=s,n=s.next;if(Ae(t,e,n)>=0)return!1;let i=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(i,r,o),u=Math.min(a,l,c),f=Math.max(i,r,o),d=Math.max(a,l,c),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&aa(i,a,r,l,o,c,p.x,p.y)&&Ae(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function ky(s,t,e,n){let i=s.prev,r=s,o=s.next;if(Ae(i,r,o)>=0)return!1;let a=i.x,l=r.x,c=o.x,h=i.y,u=r.y,f=o.y,d=Math.min(a,l,c),p=Math.min(h,u,f),x=Math.max(a,l,c),g=Math.max(h,u,f),m=ud(d,p,t,e,n),v=ud(x,g,t,e,n),_=s.prevZ,y=s.nextZ;for(;_&&_.z>=m&&y&&y.z<=v;){if(_.x>=d&&_.x<=x&&_.y>=p&&_.y<=g&&_!==i&&_!==o&&aa(a,h,l,u,c,f,_.x,_.y)&&Ae(_.prev,_,_.next)>=0||(_=_.prevZ,y.x>=d&&y.x<=x&&y.y>=p&&y.y<=g&&y!==i&&y!==o&&aa(a,h,l,u,c,f,y.x,y.y)&&Ae(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;_&&_.z>=m;){if(_.x>=d&&_.x<=x&&_.y>=p&&_.y<=g&&_!==i&&_!==o&&aa(a,h,l,u,c,f,_.x,_.y)&&Ae(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;y&&y.z<=v;){if(y.x>=d&&y.x<=x&&y.y>=p&&y.y<=g&&y!==i&&y!==o&&aa(a,h,l,u,c,f,y.x,y.y)&&Ae(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Oy(s,t){let e=s;do{let n=e.prev,i=e.next.next;!po(n,i)&&ug(n,e,e.next,i)&&Oa(n,i)&&Oa(i,n)&&(t.push(n.i,e.i,i.i),za(e),za(e.next),e=s=i),e=e.next}while(e!==s);return js(e)}function zy(s,t,e,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&$y(o,a)){let l=fg(o,a);o=js(o,o.next),l=js(l,l.next),ka(o,t,e,n,i,r,0),ka(l,t,e,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function Vy(s,t,e,n){let i=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:s.length,c=cg(s,a,l,n,!1);c===c.next&&(c.steiner=!0),i.push(Zy(c))}i.sort(Gy);for(let r=0;r<i.length;r++)e=Hy(i[r],e);return e}function Gy(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function Hy(s,t){let e=Wy(s,t);if(!e)return t;let n=fg(e,s);return js(n,n.next),js(e,e.next)}function Wy(s,t){let e=t,n=s.x,i=s.y,r=-1/0,o;if(po(s,e))return e;do{if(po(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let u=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&hg(i<c?n:r,i,l,c,i<c?r:n,i,e.x,e.y)){let u=Math.abs(i-e.y)/(n-e.x);Oa(e,s)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&Xy(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function Xy(s,t){return Ae(s.prev,s,t.prev)<0&&Ae(t.next,s,s.next)<0}function qy(s,t,e,n){let i=s;do i.z===0&&(i.z=ud(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Yy(i)}function Yy(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,e*=2}while(t>1);return s}function ud(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function Zy(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function hg(s,t,e,n,i,r,o,a){return(i-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(i-o)*(n-a)}function aa(s,t,e,n,i,r,o,a){return!(s===o&&t===a)&&hg(s,t,e,n,i,r,o,a)}function $y(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!Jy(s,t)&&(Oa(s,t)&&Oa(t,s)&&Ky(s,t)&&(Ae(s.prev,s,t.prev)||Ae(s,t.prev,t))||po(s,t)&&Ae(s.prev,s,s.next)>0&&Ae(t.prev,t,t.next)>0)}function Ae(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function po(s,t){return s.x===t.x&&s.y===t.y}function ug(s,t,e,n){let i=gh(Ae(s,t,e)),r=gh(Ae(s,t,n)),o=gh(Ae(e,n,s)),a=gh(Ae(e,n,t));return!!(i!==r&&o!==a||i===0&&mh(s,e,t)||r===0&&mh(s,n,t)||o===0&&mh(e,s,n)||a===0&&mh(e,t,n))}function mh(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function gh(s){return s>0?1:s<0?-1:0}function Jy(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&ug(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Oa(s,t){return Ae(s.prev,s,s.next)<0?Ae(s,t,s.next)>=0&&Ae(s,s.prev,t)>=0:Ae(s,t,s.prev)<0||Ae(s,s.next,t)<0}function Ky(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function fg(s,t){let e=fd(s.i,s.x,s.y),n=fd(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function j0(s,t,e,n){let i=fd(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function za(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function fd(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function jy(s,t,e,n){let i=0;for(let r=t,o=e-n;r<e;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var dd=class{static triangulate(t,e,n=2){return Ny(t,e,n)}},Wn=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];Q0(t),tm(n,t);let o=t.length;e.forEach(Q0);for(let l=0;l<e.length;l++)i.push(o),o+=e[l].length,tm(n,e[l]);let a=dd.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Q0(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function tm(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var Va=class s extends Wt{constructor(t=new mi([new vt(.5,.5),new vt(-.5,.5),new vt(-.5,-.5),new vt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Lt(i,3)),this.setAttribute("uv",new Lt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:Qy,_,y=!1,M,S,w,A;m&&(_=m.getSpacedPoints(h),y=!0,f=!1,M=m.computeFrenetFrames(h,!1),S=new P,w=new P,A=new P),f||(g=0,d=0,p=0,x=0);let b=a.extractPoints(c),E=b.shape,R=b.holes;if(!Wn.isClockWise(E)){E=E.reverse();for(let dt=0,ut=R.length;dt<ut;dt++){let lt=R[dt];Wn.isClockWise(lt)&&(R[dt]=lt.reverse())}}function Y(dt){let lt=10000000000000001e-36,ot=dt[0];for(let wt=1;wt<=dt.length;wt++){let Tt=wt%dt.length,Et=dt[Tt],Vt=Et.x-ot.x,O=Et.y-ot.y,C=Vt*Vt+O*O,T=Math.max(Math.abs(Et.x),Math.abs(Et.y),Math.abs(ot.x),Math.abs(ot.y)),k=lt*T*T;if(C<=k){dt.splice(Tt,1),wt--;continue}ot=Et}}Y(E),R.forEach(Y);let V=R.length,G=E;for(let dt=0;dt<V;dt++){let ut=R[dt];E=E.concat(ut)}function z(dt,ut,lt){return ut||console.error("THREE.ExtrudeGeometry: vec does not exist"),dt.clone().addScaledVector(ut,lt)}let W=E.length;function U(dt,ut,lt){let ot,wt,Tt,Et=dt.x-ut.x,Vt=dt.y-ut.y,O=lt.x-dt.x,C=lt.y-dt.y,T=Et*Et+Vt*Vt,k=Et*C-Vt*O;if(Math.abs(k)>Number.EPSILON){let H=Math.sqrt(T),J=Math.sqrt(O*O+C*C),N=ut.x-Vt/H,nt=ut.y+Et/H,at=lt.x-C/J,yt=lt.y+O/J,mt=((at-N)*C-(yt-nt)*O)/(Et*C-Vt*O);ot=N+Et*mt-dt.x,wt=nt+Vt*mt-dt.y;let rt=ot*ot+wt*wt;if(rt<=2)return new vt(ot,wt);Tt=Math.sqrt(rt/2)}else{let H=!1;Et>Number.EPSILON?O>Number.EPSILON&&(H=!0):Et<-Number.EPSILON?O<-Number.EPSILON&&(H=!0):Math.sign(Vt)===Math.sign(C)&&(H=!0),H?(ot=-Vt,wt=Et,Tt=Math.sqrt(T)):(ot=Et,wt=Vt,Tt=Math.sqrt(T/2))}return new vt(ot/Tt,wt/Tt)}let Z=[];for(let dt=0,ut=G.length,lt=ut-1,ot=dt+1;dt<ut;dt++,lt++,ot++)lt===ut&&(lt=0),ot===ut&&(ot=0),Z[dt]=U(G[dt],G[lt],G[ot]);let j=[],et,ct=Z.concat();for(let dt=0,ut=V;dt<ut;dt++){let lt=R[dt];et=[];for(let ot=0,wt=lt.length,Tt=wt-1,Et=ot+1;ot<wt;ot++,Tt++,Et++)Tt===wt&&(Tt=0),Et===wt&&(Et=0),et[ot]=U(lt[ot],lt[Tt],lt[Et]);j.push(et),ct=ct.concat(et)}let xt;if(g===0)xt=Wn.triangulateShape(G,R);else{let dt=[],ut=[];for(let lt=0;lt<g;lt++){let ot=lt/g,wt=d*Math.cos(ot*Math.PI/2),Tt=p*Math.sin(ot*Math.PI/2)+x;for(let Et=0,Vt=G.length;Et<Vt;Et++){let O=z(G[Et],Z[Et],Tt);Q(O.x,O.y,-wt),ot===0&&dt.push(O)}for(let Et=0,Vt=V;Et<Vt;Et++){let O=R[Et];et=j[Et];let C=[];for(let T=0,k=O.length;T<k;T++){let H=z(O[T],et[T],Tt);Q(H.x,H.y,-wt),ot===0&&C.push(H)}ot===0&&ut.push(C)}}xt=Wn.triangulateShape(dt,ut)}let X=xt.length,K=p+x;for(let dt=0;dt<W;dt++){let ut=f?z(E[dt],ct[dt],K):E[dt];y?(w.copy(M.normals[0]).multiplyScalar(ut.x),S.copy(M.binormals[0]).multiplyScalar(ut.y),A.copy(_[0]).add(w).add(S),Q(A.x,A.y,A.z)):Q(ut.x,ut.y,0)}for(let dt=1;dt<=h;dt++)for(let ut=0;ut<W;ut++){let lt=f?z(E[ut],ct[ut],K):E[ut];y?(w.copy(M.normals[dt]).multiplyScalar(lt.x),S.copy(M.binormals[dt]).multiplyScalar(lt.y),A.copy(_[dt]).add(w).add(S),Q(A.x,A.y,A.z)):Q(lt.x,lt.y,u/h*dt)}for(let dt=g-1;dt>=0;dt--){let ut=dt/g,lt=d*Math.cos(ut*Math.PI/2),ot=p*Math.sin(ut*Math.PI/2)+x;for(let wt=0,Tt=G.length;wt<Tt;wt++){let Et=z(G[wt],Z[wt],ot);Q(Et.x,Et.y,u+lt)}for(let wt=0,Tt=R.length;wt<Tt;wt++){let Et=R[wt];et=j[wt];for(let Vt=0,O=Et.length;Vt<O;Vt++){let C=z(Et[Vt],et[Vt],ot);y?Q(C.x,C.y+_[h-1].y,_[h-1].x+lt):Q(C.x,C.y,u+lt)}}}F(),D();function F(){let dt=i.length/3;if(f){let ut=0,lt=W*ut;for(let ot=0;ot<X;ot++){let wt=xt[ot];st(wt[2]+lt,wt[1]+lt,wt[0]+lt)}ut=h+g*2,lt=W*ut;for(let ot=0;ot<X;ot++){let wt=xt[ot];st(wt[0]+lt,wt[1]+lt,wt[2]+lt)}}else{for(let ut=0;ut<X;ut++){let lt=xt[ut];st(lt[2],lt[1],lt[0])}for(let ut=0;ut<X;ut++){let lt=xt[ut];st(lt[0]+W*h,lt[1]+W*h,lt[2]+W*h)}}n.addGroup(dt,i.length/3-dt,0)}function D(){let dt=i.length/3,ut=0;$(G,ut),ut+=G.length;for(let lt=0,ot=R.length;lt<ot;lt++){let wt=R[lt];$(wt,ut),ut+=wt.length}n.addGroup(dt,i.length/3-dt,1)}function $(dt,ut){let lt=dt.length;for(;--lt>=0;){let ot=lt,wt=lt-1;wt<0&&(wt=dt.length-1);for(let Tt=0,Et=h+g*2;Tt<Et;Tt++){let Vt=W*Tt,O=W*(Tt+1),C=ut+ot+Vt,T=ut+wt+Vt,k=ut+wt+O,H=ut+ot+O;gt(C,T,k,H)}}}function Q(dt,ut,lt){l.push(dt),l.push(ut),l.push(lt)}function st(dt,ut,lt){bt(dt),bt(ut),bt(lt);let ot=i.length/3,wt=v.generateTopUV(n,i,ot-3,ot-2,ot-1);B(wt[0]),B(wt[1]),B(wt[2])}function gt(dt,ut,lt,ot){bt(dt),bt(ut),bt(ot),bt(ut),bt(lt),bt(ot);let wt=i.length/3,Tt=v.generateSideWallUV(n,i,wt-6,wt-3,wt-2,wt-1);B(Tt[0]),B(Tt[1]),B(Tt[3]),B(Tt[1]),B(Tt[2]),B(Tt[3])}function bt(dt){i.push(l[dt*3+0]),i.push(l[dt*3+1]),i.push(l[dt*3+2])}function B(dt){r.push(dt.x),r.push(dt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return tv(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new zh[i.type]().fromJSON(i)),new s(n,t.options)}},Qy={generateTopUV:function(s,t,e,n,i){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new vt(r,o),new vt(a,l),new vt(c,h)]},generateSideWallUV:function(s,t,e,n,i,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[i*3],d=t[i*3+1],p=t[i*3+2],x=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new vt(o,1-l),new vt(c,1-u),new vt(f,1-p),new vt(x,1-m)]:[new vt(a,1-l),new vt(h,1-u),new vt(d,1-p),new vt(g,1-m)]}};function tv(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Ga=class s extends Vi{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Ha=class s extends Wt{constructor(t=[new vt(0,-.5),new vt(.5,0),new vt(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=Yt(i,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,u=new P,f=new vt,d=new P,p=new P,x=new P,g=0,m=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:g=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,d.x=m*1,d.y=-g,d.z=m*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:g=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,d.x=m*1,d.y=-g,d.z=m*0,p.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(p)}for(let v=0;v<=e;v++){let _=n+v*h*i,y=Math.sin(_),M=Math.cos(_);for(let S=0;S<=t.length-1;S++){u.x=t[S].x*y,u.y=t[S].y,u.z=t[S].x*M,o.push(u.x,u.y,u.z),f.x=v/e,f.y=S/(t.length-1),a.push(f.x,f.y);let w=l[3*S+0]*y,A=l[3*S+1],b=l[3*S+0]*M;c.push(w,A,b)}}for(let v=0;v<e;v++)for(let _=0;_<t.length-1;_++){let y=_+v*t.length,M=y,S=y+t.length,w=y+t.length+1,A=y+1;r.push(M,S,A),r.push(w,A,S)}this.setIndex(r),this.setAttribute("position",new Lt(o,3)),this.setAttribute("uv",new Lt(a,2)),this.setAttribute("normal",new Lt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}},mo=class s extends Vi{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Gi=class s extends Wt{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=t/a,f=e/l,d=[],p=[],x=[],g=[];for(let m=0;m<h;m++){let v=m*f-o;for(let _=0;_<c;_++){let y=_*u-r;p.push(y,-v,0),x.push(0,0,1),g.push(_/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<a;v++){let _=v+c*m,y=v+c*(m+1),M=v+1+c*(m+1),S=v+1+c*m;d.push(_,y,S),d.push(y,M,S)}this.setIndex(d),this.setAttribute("position",new Lt(p,3)),this.setAttribute("normal",new Lt(x,3)),this.setAttribute("uv",new Lt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},Wa=class s extends Wt{constructor(t=.5,e=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);let a=[],l=[],c=[],h=[],u=t,f=(e-t)/i,d=new P,p=new vt;for(let x=0;x<=i;x++){for(let g=0;g<=n;g++){let m=r+g/n*o;d.x=u*Math.cos(m),d.y=u*Math.sin(m),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/e+1)/2,p.y=(d.y/e+1)/2,h.push(p.x,p.y)}u+=f}for(let x=0;x<i;x++){let g=x*(n+1);for(let m=0;m<n;m++){let v=m+g,_=v,y=v+n+1,M=v+n+2,S=v+1;a.push(_,y,S),a.push(y,M,S)}}this.setIndex(a),this.setAttribute("position",new Lt(l,3)),this.setAttribute("normal",new Lt(c,3)),this.setAttribute("uv",new Lt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Xa=class s extends Wt{constructor(t=new mi([new vt(0,.5),new vt(-.5,-.5),new vt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],i=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Lt(i,3)),this.setAttribute("normal",new Lt(r,3)),this.setAttribute("uv",new Lt(o,2));function c(h){let u=i.length/3,f=h.extractPoints(e),d=f.shape,p=f.holes;Wn.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,m=p.length;g<m;g++){let v=p[g];Wn.isClockWise(v)===!0&&(p[g]=v.reverse())}let x=Wn.triangulateShape(d,p);for(let g=0,m=p.length;g<m;g++){let v=p[g];d=d.concat(v)}for(let g=0,m=d.length;g<m;g++){let v=d[g];i.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let g=0,m=x.length;g<m;g++){let v=x[g],_=v[0]+u,y=v[1]+u,M=v[2]+u;n.push(_,y,M),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return ev(e,t)}static fromJSON(t,e){let n=[];for(let i=0,r=t.shapes.length;i<r;i++){let o=e[t.shapes[i]];n.push(o)}return new s(n,t.curveSegments)}};function ev(s,t){if(t.shapes=[],Array.isArray(s))for(let e=0,n=s.length;e<n;e++){let i=s[e];t.shapes.push(i.uuid)}else t.shapes.push(s.uuid);return t}var ri=class s extends Wt{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new P,f=new P,d=[],p=[],x=[],g=[];for(let m=0;m<=n;m++){let v=[],_=m/n,y=0;m===0&&o===0?y=.5/e:m===n&&l===Math.PI&&(y=-.5/e);for(let M=0;M<=e;M++){let S=M/e;u.x=-t*Math.cos(i+S*r)*Math.sin(o+_*a),u.y=t*Math.cos(o+_*a),u.z=t*Math.sin(i+S*r)*Math.sin(o+_*a),p.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),g.push(S+y,1-_),v.push(c++)}h.push(v)}for(let m=0;m<n;m++)for(let v=0;v<e;v++){let _=h[m][v+1],y=h[m][v],M=h[m+1][v],S=h[m+1][v+1];(m!==0||o>0)&&d.push(_,y,S),(m!==n-1||l<Math.PI)&&d.push(y,M,S)}this.setIndex(d),this.setAttribute("position",new Lt(p,3)),this.setAttribute("normal",new Lt(x,3)),this.setAttribute("uv",new Lt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},qa=class s extends Vi{constructor(t=1,e=0){let n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],i=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,i,t,e),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Qs=class s extends Wt{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let o=[],a=[],l=[],c=[],h=new P,u=new P,f=new P;for(let d=0;d<=n;d++)for(let p=0;p<=i;p++){let x=p/i*r,g=d/n*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(x),u.y=(t+e*Math.cos(g))*Math.sin(x),u.z=e*Math.sin(g),a.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(p/i),c.push(d/n)}for(let d=1;d<=n;d++)for(let p=1;p<=i;p++){let x=(i+1)*d+p-1,g=(i+1)*(d-1)+p-1,m=(i+1)*(d-1)+p,v=(i+1)*d+p;o.push(x,g,v),o.push(g,m,v)}this.setIndex(o),this.setAttribute("position",new Lt(a,3)),this.setAttribute("normal",new Lt(l,3)),this.setAttribute("uv",new Lt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}},Ya=class s extends Wt{constructor(t=1,e=.4,n=64,i=8,r=2,o=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:t,tube:e,tubularSegments:n,radialSegments:i,p:r,q:o},n=Math.floor(n),i=Math.floor(i);let a=[],l=[],c=[],h=[],u=new P,f=new P,d=new P,p=new P,x=new P,g=new P,m=new P;for(let _=0;_<=n;++_){let y=_/n*r*Math.PI*2;v(y,r,o,t,d),v(y+.01,r,o,t,p),g.subVectors(p,d),m.addVectors(p,d),x.crossVectors(g,m),m.crossVectors(x,g),x.normalize(),m.normalize();for(let M=0;M<=i;++M){let S=M/i*Math.PI*2,w=-e*Math.cos(S),A=e*Math.sin(S);u.x=d.x+(w*m.x+A*x.x),u.y=d.y+(w*m.y+A*x.y),u.z=d.z+(w*m.z+A*x.z),l.push(u.x,u.y,u.z),f.subVectors(u,d).normalize(),c.push(f.x,f.y,f.z),h.push(_/n),h.push(M/i)}}for(let _=1;_<=n;_++)for(let y=1;y<=i;y++){let M=(i+1)*(_-1)+(y-1),S=(i+1)*_+(y-1),w=(i+1)*_+y,A=(i+1)*(_-1)+y;a.push(M,S,A),a.push(S,w,A)}this.setIndex(a),this.setAttribute("position",new Lt(l,3)),this.setAttribute("normal",new Lt(c,3)),this.setAttribute("uv",new Lt(h,2));function v(_,y,M,S,w){let A=Math.cos(_),b=Math.sin(_),E=M/y*_,R=Math.cos(E);w.x=S*(2+R)*.5*A,w.y=S*(2+R)*b*.5,w.z=S*Math.sin(E)*.5}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.tubularSegments,t.radialSegments,t.p,t.q)}},Za=class s extends Wt{constructor(t=new uo(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new P,l=new P,c=new vt,h=new P,u=[],f=[],d=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new Lt(u,3)),this.setAttribute("normal",new Lt(f,3)),this.setAttribute("uv",new Lt(d,2));function x(){for(let _=0;_<e;_++)g(_);g(r===!1?e:0),v(),m()}function g(_){h=t.getPointAt(_/e,h);let y=o.normals[_],M=o.binormals[_];for(let S=0;S<=i;S++){let w=S/i*Math.PI*2,A=Math.sin(w),b=-Math.cos(w);l.x=b*y.x+A*M.x,l.y=b*y.y+A*M.y,l.z=b*y.z+A*M.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function m(){for(let _=1;_<=e;_++)for(let y=1;y<=i;y++){let M=(i+1)*(_-1)+(y-1),S=(i+1)*_+(y-1),w=(i+1)*_+y,A=(i+1)*(_-1)+y;p.push(M,S,A),p.push(S,w,A)}}function v(){for(let _=0;_<=e;_++)for(let y=0;y<=i;y++)c.x=_/e,c.y=y/i,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new s(new zh[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},$a=class extends Wt{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){let e=[],n=new Set,i=new P,r=new P;if(t.index!==null){let o=t.attributes.position,a=t.index,l=t.groups;l.length===0&&(l=[{start:0,count:a.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],f=u.start,d=u.count;for(let p=f,x=f+d;p<x;p+=3)for(let g=0;g<3;g++){let m=a.getX(p+g),v=a.getX(p+(g+1)%3);i.fromBufferAttribute(o,m),r.fromBufferAttribute(o,v),em(i,r,n)===!0&&(e.push(i.x,i.y,i.z),e.push(r.x,r.y,r.z))}}}else{let o=t.attributes.position;for(let a=0,l=o.count/3;a<l;a++)for(let c=0;c<3;c++){let h=3*a+c,u=3*a+(c+1)%3;i.fromBufferAttribute(o,h),r.fromBufferAttribute(o,u),em(i,r,n)===!0&&(e.push(i.x,i.y,i.z),e.push(r.x,r.y,r.z))}}this.setAttribute("position",new Lt(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};function em(s,t,e){let n=`${s.x},${s.y},${s.z}-${t.x},${t.y},${t.z}`,i=`${t.x},${t.y},${t.z}-${s.x},${s.y},${s.z}`;return e.has(n)===!0||e.has(i)===!0?!1:(e.add(n),e.add(i),!0)}var nm=Object.freeze({__proto__:null,BoxGeometry:bn,CapsuleGeometry:Ra,CircleGeometry:Ia,ConeGeometry:ao,CylinderGeometry:si,DodecahedronGeometry:Pa,EdgesGeometry:La,ExtrudeGeometry:Va,IcosahedronGeometry:Ga,LatheGeometry:Ha,OctahedronGeometry:mo,PlaneGeometry:Gi,PolyhedronGeometry:Vi,RingGeometry:Wa,ShapeGeometry:Xa,SphereGeometry:ri,TetrahedronGeometry:qa,TorusGeometry:Qs,TorusKnotGeometry:Ya,TubeGeometry:Za,WireframeGeometry:$a}),Ja=class extends He{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new _t(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}},Ka=class extends We{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},go=class extends He{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new _t(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wi,this.normalScale=new vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ja=class extends go{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new vt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Yt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new _t(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new _t(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new _t(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}},Qa=class extends He{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new _t(16777215),this.specular=new _t(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wi,this.normalScale=new vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.combine=wo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},tl=class extends He{constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new _t(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wi,this.normalScale=new vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},el=class extends He{constructor(t){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wi,this.normalScale=new vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this}},Un=class extends He{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new _t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wi,this.normalScale=new vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.combine=wo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},xo=class extends He{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=np,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},yo=class extends He{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},nl=class extends He{constructor(t){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new _t(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wi,this.normalScale=new vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={MATCAP:""},this.color.copy(t.color),this.matcap=t.matcap,this.map=t.map,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.flatShading=t.flatShading,this.fog=t.fog,this}},il=class extends Je{constructor(t){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(t)}copy(t){return super.copy(t),this.scale=t.scale,this.dashSize=t.dashSize,this.gapSize=t.gapSize,this}};function Fs(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function dg(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function pg(s){function t(i,r){return s[i]-s[r]}let e=s.length,n=new Array(e);for(let i=0;i!==e;++i)n[i]=i;return n.sort(t),n}function pd(s,t,e){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=e[r]*t;for(let l=0;l!==t;++l)i[o++]=s[a+l]}return i}function yp(s,t,e,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(t.push(r.time),e.push(...o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(t.push(r.time),o.toArray(e,e.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(t.push(r.time),e.push(o)),r=s[i++];while(r!==void 0)}function nv(s,t,e,n,i=30){let r=s.clone();r.name=t;let o=[];for(let l=0;l<r.tracks.length;++l){let c=r.tracks[l],h=c.getValueSize(),u=[],f=[];for(let d=0;d<c.times.length;++d){let p=c.times[d]*i;if(!(p<e||p>=n)){u.push(c.times[d]);for(let x=0;x<h;++x)f.push(c.values[d*h+x])}}u.length!==0&&(c.times=Fs(u,c.times.constructor),c.values=Fs(f,c.values.constructor),o.push(c))}r.tracks=o;let a=1/0;for(let l=0;l<r.tracks.length;++l)a>r.tracks[l].times[0]&&(a=r.tracks[l].times[0]);for(let l=0;l<r.tracks.length;++l)r.tracks[l].shift(-1*a);return r.resetDuration(),r}function iv(s,t=0,e=s,n=30){n<=0&&(n=30);let i=e.tracks.length,r=t/n;for(let o=0;o<i;++o){let a=e.tracks[o],l=a.ValueTypeName;if(l==="bool"||l==="string")continue;let c=s.tracks.find(function(m){return m.name===a.name&&m.ValueTypeName===l});if(c===void 0)continue;let h=0,u=a.getValueSize();a.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(h=u/3);let f=0,d=c.getValueSize();c.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(f=d/3);let p=a.times.length-1,x;if(r<=a.times[0]){let m=h,v=u-h;x=a.values.slice(m,v)}else if(r>=a.times[p]){let m=p*u+h,v=m+u-h;x=a.values.slice(m,v)}else{let m=a.createInterpolant(),v=h,_=u-h;m.evaluate(r),x=m.resultBuffer.slice(v,_)}l==="quaternion"&&new Ee().fromArray(x).normalize().conjugate().toArray(x);let g=c.times.length;for(let m=0;m<g;++m){let v=m*d+f;if(l==="quaternion")Ee.multiplyQuaternionsFlat(c.values,v,x,0,c.values,v);else{let _=d-f*2;for(let y=0;y<_;++y)c.values[v+y]-=x[y]}}}return s.blendMode=Hu,s}var Vh=class{static convertArray(t,e){return Fs(t,e)}static isTypedArray(t){return dg(t)}static getKeyframeOrder(t){return pg(t)}static sortedArray(t,e,n){return pd(t,e,n)}static flattenJSON(t,e,n,i){yp(t,e,n,i)}static subclip(t,e,n,i,r=30){return nv(t,e,n,i,r)}static makeClipAdditive(t,e=0,n=t,i=30){return iv(t,e,n,i)}},hs=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];t:{e:{let o;n:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=e[++n],t<i)break e}o=e.length;break n}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break e}o=n,n=0;break n}break t}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let o=0;o!==i;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},sl=class extends hs{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:is,endingEnd:is}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,o=t+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case ss:r=t,a=2*e-n;break;case Zr:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ss:o=t,l=2*n-e;break;case Zr:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-e)/(i-e),x=p*p,g=x*p,m=-f*g+2*f*x-f*p,v=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*p+1,_=(-1-d)*g+(1.5+d)*x+.5*p,y=d*g-d*x;for(let M=0;M!==a;++M)r[M]=m*o[h+M]+v*o[c+M]+_*o[l+M]+y*o[u+M];return r}},vo=class extends hs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(i-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},rl=class extends hs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},pn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Fs(e,this.TimeBufferType),this.values=Fs(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Fs(t.times,Array),values:Fs(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new rl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new vo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new sl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Yr:e=this.InterpolantFactoryMethodDiscrete;break;case pa:e=this.InterpolantFactoryMethodLinear;break;case la:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Yr;case this.InterpolantFactoryMethodLinear:return pa;case this.InterpolantFactoryMethodSmooth:return la}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&dg(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===la,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(i)l=!0;else{let u=a*n,f=u-n,d=u+n;for(let p=0;p!==n;++p){let x=e[u+p];if(x!==e[f+p]||x!==e[d+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};pn.prototype.ValueTypeName="";pn.prototype.TimeBufferType=Float32Array;pn.prototype.ValueBufferType=Float32Array;pn.prototype.DefaultInterpolation=pa;var vi=class extends pn{constructor(t,e,n){super(t,e,n)}};vi.prototype.ValueTypeName="bool";vi.prototype.ValueBufferType=Array;vi.prototype.DefaultInterpolation=Yr;vi.prototype.InterpolantFactoryMethodLinear=void 0;vi.prototype.InterpolantFactoryMethodSmooth=void 0;var _o=class extends pn{constructor(t,e,n,i){super(t,e,n,i)}};_o.prototype.ValueTypeName="color";var us=class extends pn{constructor(t,e,n,i){super(t,e,n,i)}};us.prototype.ValueTypeName="number";var ol=class extends hs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e),c=t*a;for(let h=c+a;c!==h;c+=4)Ee.slerpFlat(r,0,o,c-a,o,c,l);return r}},fs=class extends pn{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new ol(this.times,this.values,this.getValueSize(),t)}};fs.prototype.ValueTypeName="quaternion";fs.prototype.InterpolantFactoryMethodSmooth=void 0;var _i=class extends pn{constructor(t,e,n){super(t,e,n)}};_i.prototype.ValueTypeName="string";_i.prototype.ValueBufferType=Array;_i.prototype.DefaultInterpolation=Yr;_i.prototype.InterpolantFactoryMethodLinear=void 0;_i.prototype.InterpolantFactoryMethodSmooth=void 0;var ds=class extends pn{constructor(t,e,n,i){super(t,e,n,i)}};ds.prototype.ValueTypeName="vector";var ps=class{constructor(t="",e=-1,n=[],i=fc){this.name=t,this.tracks=n,this.duration=e,this.blendMode=i,this.uuid=In(),this.userData={},this.duration<0&&this.resetDuration()}static parse(t){let e=[],n=t.tracks,i=1/(t.fps||1);for(let o=0,a=n.length;o!==a;++o)e.push(rv(n[o]).scale(i));let r=new this(t.name,t.duration,e,t.blendMode);return r.uuid=t.uuid,r.userData=JSON.parse(t.userData||"{}"),r}static toJSON(t){let e=[],n=t.tracks,i={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode,userData:JSON.stringify(t.userData)};for(let r=0,o=n.length;r!==o;++r)e.push(pn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(t,e,n,i){let r=e.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let h=pg(l);l=pd(l,1,h),c=pd(c,1,h),!i&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new us(".morphTargetInfluences["+e[a].name+"]",l,c).scale(1/n))}return new this(t,-1,o)}static findByName(t,e){let n=t;if(!Array.isArray(t)){let i=t;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===e)return n[i];return null}static CreateClipsFromMorphTargetSequences(t,e,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=t.length;a<l;a++){let c=t[a],h=c.name.match(r);if(h&&h.length>1){let u=h[1],f=i[u];f||(i[u]=f=[]),f.push(c)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],e,n));return o}static parseAnimation(t,e){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,f,d,p,x){if(d.length!==0){let g=[],m=[];yp(d,g,m,p),g.length!==0&&x.push(new u(f,g,m))}},i=[],r=t.name||"default",o=t.fps||30,a=t.blendMode,l=t.length||-1,c=t.hierarchy||[];for(let u=0;u<c.length;u++){let f=c[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},p;for(p=0;p<f.length;p++)if(f[p].morphTargets)for(let x=0;x<f[p].morphTargets.length;x++)d[f[p].morphTargets[x]]=-1;for(let x in d){let g=[],m=[];for(let v=0;v!==f[p].morphTargets.length;++v){let _=f[p];g.push(_.time),m.push(_.morphTarget===x?1:0)}i.push(new us(".morphTargetInfluence["+x+"]",g,m))}l=d.length*o}else{let d=".bones["+e[u].name+"]";n(ds,d+".position",f,"pos",i),n(fs,d+".quaternion",f,"rot",i),n(ds,d+".scale",f,"scl",i)}}return i.length===0?null:new this(r,l,i,a)}resetDuration(){let t=this.tracks,e=0;for(let n=0,i=t.length;n!==i;++n){let r=this.tracks[n];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){let t=[];for(let n=0;n<this.tracks.length;n++)t.push(this.tracks[n].clone());let e=new this.constructor(this.name,this.duration,t,this.blendMode);return e.userData=JSON.parse(JSON.stringify(this.userData)),e}toJSON(){return this.constructor.toJSON(this)}};function sv(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return us;case"vector":case"vector2":case"vector3":case"vector4":return ds;case"color":return _o;case"quaternion":return fs;case"bool":case"boolean":return vi;case"string":return _i}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function rv(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=sv(s.type);if(s.times===void 0){let e=[],n=[];yp(s.keys,e,n,"value"),s.times=e,s.values=n}return t.parse!==void 0?t.parse(s):new t(s.name,s.times,s.values,s.interpolation)}var ni={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(this.files[s]=t)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},Mo=class{constructor(t,e,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],p=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},vp=new Mo,Ke=class{constructor(t){this.manager=t!==void 0?t:vp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Ke.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ui={},md=class extends Error{constructor(t,e){super(t),this.response=e}},Xn=class extends Ke{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=ni.get(`file:${t}`);if(r!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0),r;if(Ui[t]!==void 0){Ui[t].push({onLoad:e,onProgress:n,onError:i});return}Ui[t]=[],Ui[t].push({onLoad:e,onProgress:n,onError:i});let o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Ui[t],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,p=d!==0,x=0,g=new ReadableStream({start(m){v();function v(){u.read().then(({done:_,value:y})=>{if(_)m.close();else{x+=y.byteLength;let M=new ProgressEvent("progress",{lengthComputable:p,loaded:x,total:d});for(let S=0,w=h.length;S<w;S++){let A=h[S];A.onProgress&&A.onProgress(M)}m.enqueue(y),v()}},_=>{m.error(_)})}}});return new Response(g)}else throw new md(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(p=>d.decode(p))}}}).then(c=>{ni.add(`file:${t}`,c);let h=Ui[t];delete Ui[t];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{let h=Ui[t];if(h===void 0)throw this.manager.itemError(t),c;delete Ui[t];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Gh=class extends Ke{constructor(t){super(t)}load(t,e,n,i){let r=this,o=new Xn(this.manager);o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(t,function(a){try{e(r.parse(JSON.parse(a)))}catch(l){i?i(l):console.error(l),r.manager.itemError(t)}},n,i)}parse(t){let e=[];for(let n=0;n<t.length;n++){let i=ps.parse(t[n]);e.push(i)}return e}},Hh=class extends Ke{constructor(t){super(t)}load(t,e,n,i){let r=this,o=[],a=new $s,l=new Xn(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(r.withCredentials);let c=0;function h(u){l.load(t[u],function(f){let d=r.parse(f,!0);o[u]={width:d.width,height:d.height,format:d.format,mipmaps:d.mipmaps},c+=1,c===6&&(d.mipmapCount===1&&(a.minFilter=Fe),a.image=o,a.format=d.format,a.needsUpdate=!0,e&&e(a))},n,i)}if(Array.isArray(t))for(let u=0,f=t.length;u<f;++u)h(u);else l.load(t,function(u){let f=r.parse(u,!0);if(f.isCubemap){let d=f.mipmaps.length/f.mipmapCount;for(let p=0;p<d;p++){o[p]={mipmaps:[]};for(let x=0;x<f.mipmapCount;x++)o[p].mipmaps.push(f.mipmaps[p*f.mipmapCount+x]),o[p].format=f.format,o[p].width=f.width,o[p].height=f.height}a.image=o}else a.image.width=f.width,a.image.height=f.height,a.mipmaps=f.mipmaps;f.mipmapCount===1&&(a.minFilter=Fe),a.format=f.format,a.needsUpdate=!0,e&&e(a)},n,i);return a}},Vr=new WeakMap,ms=class extends Ke{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=ni.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let u=Vr.get(o);u===void 0&&(u=[],Vr.set(o,u)),u.push({onLoad:e,onError:i})}return o}let a=Kr("img");function l(){h(),e&&e(this);let u=Vr.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}Vr.delete(this),r.manager.itemEnd(t)}function c(u){h(),i&&i(u),ni.remove(`image:${t}`);let f=Vr.get(this)||[];for(let d=0;d<f.length;d++){let p=f[d];p.onError&&p.onError(u)}Vr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),ni.add(`image:${t}`,a),r.manager.itemStart(t),a.src=t,a}},Wh=class extends Ke{constructor(t){super(t)}load(t,e,n,i){let r=new ls;r.colorSpace=Ve;let o=new ms(this.manager);o.setCrossOrigin(this.crossOrigin),o.setPath(this.path);let a=0;function l(c){o.load(t[c],function(h){r.images[c]=h,a++,a===6&&(r.needsUpdate=!0,e&&e(r))},void 0,i)}for(let c=0;c<t.length;++c)l(c);return r}},Xh=class extends Ke{constructor(t){super(t)}load(t,e,n,i){let r=this,o=new fn,a=new Xn(this.manager);return a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(r.withCredentials),a.load(t,function(l){let c;try{c=r.parse(l)}catch(h){if(i!==void 0)i(h);else{console.error(h);return}}c.image!==void 0?o.image=c.image:c.data!==void 0&&(o.image.width=c.width,o.image.height=c.height,o.image.data=c.data),o.wrapS=c.wrapS!==void 0?c.wrapS:un,o.wrapT=c.wrapT!==void 0?c.wrapT:un,o.magFilter=c.magFilter!==void 0?c.magFilter:Fe,o.minFilter=c.minFilter!==void 0?c.minFilter:Fe,o.anisotropy=c.anisotropy!==void 0?c.anisotropy:1,c.colorSpace!==void 0&&(o.colorSpace=c.colorSpace),c.flipY!==void 0&&(o.flipY=c.flipY),c.format!==void 0&&(o.format=c.format),c.type!==void 0&&(o.type=c.type),c.mipmaps!==void 0&&(o.mipmaps=c.mipmaps,o.minFilter=Fn),c.mipmapCount===1&&(o.minFilter=Fe),c.generateMipmaps!==void 0&&(o.generateMipmaps=c.generateMipmaps),o.needsUpdate=!0,e&&e(o,c)},n,i),o}},qh=class extends Ke{constructor(t){super(t)}load(t,e,n,i){let r=new ke,o=new ms(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,i),r}},oi=class extends ue{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new _t(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},al=class extends oi{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ue.DEFAULT_UP),this.updateMatrix(),this.groundColor=new _t(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},nd=new Ht,im=new P,sm=new P,ll=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new vt(512,512),this.mapType=qn,this.map=null,this.mapPass=null,this.matrix=new Ht,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Oi,this._frameExtents=new vt(1,1),this._viewportCount=1,this._viewports=[new le(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;im.setFromMatrixPosition(t.matrixWorld),e.position.copy(im),sm.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(sm),e.updateMatrixWorld(),nd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(nd,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(nd)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},gd=class extends ll{constructor(){super(new Ue(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=Os*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||i!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=i,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},cl=class extends oi{constructor(t,e,n=0,i=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ue.DEFAULT_UP),this.updateMatrix(),this.target=new ue,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new gd}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},rm=new Ht,ra=new P,id=new P,xd=class extends ll{constructor(){super(new Ue(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new vt(4,2),this._viewportCount=6,this._viewports=[new le(2,1,1,1),new le(0,1,1,1),new le(3,1,1,1),new le(1,1,1,1),new le(3,0,1,1),new le(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),ra.setFromMatrixPosition(t.matrixWorld),n.position.copy(ra),id.copy(n.position),id.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(id),n.updateMatrixWorld(),i.makeTranslation(-ra.x,-ra.y,-ra.z),rm.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(rm,n.coordinateSystem,n.reversedDepth)}},hl=class extends oi{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new xd}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},tr=class extends Ws{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},yd=class extends ll{constructor(){super(new tr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ul=class extends oi{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ue.DEFAULT_UP),this.updateMatrix(),this.target=new ue,this.shadow=new yd}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},fl=class extends oi{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}},dl=class extends oi{constructor(t,e,n=10,i=10){super(t,e),this.isRectAreaLight=!0,this.type="RectAreaLight",this.width=n,this.height=i}get power(){return this.intensity*this.width*this.height*Math.PI}set power(t){this.intensity=t/(this.width*this.height*Math.PI)}copy(t){return super.copy(t),this.width=t.width,this.height=t.height,this}toJSON(t){let e=super.toJSON(t);return e.object.width=this.width,e.object.height=this.height,e}},pl=class{constructor(){this.isSphericalHarmonics3=!0,this.coefficients=[];for(let t=0;t<9;t++)this.coefficients.push(new P)}set(t){for(let e=0;e<9;e++)this.coefficients[e].copy(t[e]);return this}zero(){for(let t=0;t<9;t++)this.coefficients[t].set(0,0,0);return this}getAt(t,e){let n=t.x,i=t.y,r=t.z,o=this.coefficients;return e.copy(o[0]).multiplyScalar(.282095),e.addScaledVector(o[1],.488603*i),e.addScaledVector(o[2],.488603*r),e.addScaledVector(o[3],.488603*n),e.addScaledVector(o[4],1.092548*(n*i)),e.addScaledVector(o[5],1.092548*(i*r)),e.addScaledVector(o[6],.315392*(3*r*r-1)),e.addScaledVector(o[7],1.092548*(n*r)),e.addScaledVector(o[8],.546274*(n*n-i*i)),e}getIrradianceAt(t,e){let n=t.x,i=t.y,r=t.z,o=this.coefficients;return e.copy(o[0]).multiplyScalar(.886227),e.addScaledVector(o[1],2*.511664*i),e.addScaledVector(o[2],2*.511664*r),e.addScaledVector(o[3],2*.511664*n),e.addScaledVector(o[4],2*.429043*n*i),e.addScaledVector(o[5],2*.429043*i*r),e.addScaledVector(o[6],.743125*r*r-.247708),e.addScaledVector(o[7],2*.429043*n*r),e.addScaledVector(o[8],.429043*(n*n-i*i)),e}add(t){for(let e=0;e<9;e++)this.coefficients[e].add(t.coefficients[e]);return this}addScaledSH(t,e){for(let n=0;n<9;n++)this.coefficients[n].addScaledVector(t.coefficients[n],e);return this}scale(t){for(let e=0;e<9;e++)this.coefficients[e].multiplyScalar(t);return this}lerp(t,e){for(let n=0;n<9;n++)this.coefficients[n].lerp(t.coefficients[n],e);return this}equals(t){for(let e=0;e<9;e++)if(!this.coefficients[e].equals(t.coefficients[e]))return!1;return!0}copy(t){return this.set(t.coefficients)}clone(){return new this.constructor().copy(this)}fromArray(t,e=0){let n=this.coefficients;for(let i=0;i<9;i++)n[i].fromArray(t,e+i*3);return this}toArray(t=[],e=0){let n=this.coefficients;for(let i=0;i<9;i++)n[i].toArray(t,e+i*3);return t}static getBasisAt(t,e){let n=t.x,i=t.y,r=t.z;e[0]=.282095,e[1]=.488603*i,e[2]=.488603*r,e[3]=.488603*n,e[4]=1.092548*n*i,e[5]=1.092548*i*r,e[6]=.315392*(3*r*r-1),e[7]=1.092548*n*r,e[8]=.546274*(n*n-i*i)}},ml=class extends oi{constructor(t=new pl,e=1){super(void 0,e),this.isLightProbe=!0,this.sh=t}copy(t){return super.copy(t),this.sh.copy(t.sh),this}fromJSON(t){return this.intensity=t.intensity,this.sh.fromArray(t.sh),this}toJSON(t){let e=super.toJSON(t);return e.object.sh=this.sh.toArray(),e}},gl=class s extends Ke{constructor(t){super(t),this.textures={}}load(t,e,n,i){let r=this,o=new Xn(r.manager);o.setPath(r.path),o.setRequestHeader(r.requestHeader),o.setWithCredentials(r.withCredentials),o.load(t,function(a){try{e(r.parse(JSON.parse(a)))}catch(l){i?i(l):console.error(l),r.manager.itemError(t)}},n,i)}parse(t){let e=this.textures;function n(r){return e[r]===void 0&&console.warn("THREE.MaterialLoader: Undefined texture",r),e[r]}let i=this.createMaterialFromType(t.type);if(t.uuid!==void 0&&(i.uuid=t.uuid),t.name!==void 0&&(i.name=t.name),t.color!==void 0&&i.color!==void 0&&i.color.setHex(t.color),t.roughness!==void 0&&(i.roughness=t.roughness),t.metalness!==void 0&&(i.metalness=t.metalness),t.sheen!==void 0&&(i.sheen=t.sheen),t.sheenColor!==void 0&&(i.sheenColor=new _t().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(i.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&i.emissive!==void 0&&i.emissive.setHex(t.emissive),t.specular!==void 0&&i.specular!==void 0&&i.specular.setHex(t.specular),t.specularIntensity!==void 0&&(i.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&i.specularColor!==void 0&&i.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(i.shininess=t.shininess),t.clearcoat!==void 0&&(i.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(i.dispersion=t.dispersion),t.iridescence!==void 0&&(i.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(i.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(i.transmission=t.transmission),t.thickness!==void 0&&(i.thickness=t.thickness),t.attenuationDistance!==void 0&&(i.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&i.attenuationColor!==void 0&&i.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(i.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(i.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(i.fog=t.fog),t.flatShading!==void 0&&(i.flatShading=t.flatShading),t.blending!==void 0&&(i.blending=t.blending),t.combine!==void 0&&(i.combine=t.combine),t.side!==void 0&&(i.side=t.side),t.shadowSide!==void 0&&(i.shadowSide=t.shadowSide),t.opacity!==void 0&&(i.opacity=t.opacity),t.transparent!==void 0&&(i.transparent=t.transparent),t.alphaTest!==void 0&&(i.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(i.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(i.depthFunc=t.depthFunc),t.depthTest!==void 0&&(i.depthTest=t.depthTest),t.depthWrite!==void 0&&(i.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(i.colorWrite=t.colorWrite),t.blendSrc!==void 0&&(i.blendSrc=t.blendSrc),t.blendDst!==void 0&&(i.blendDst=t.blendDst),t.blendEquation!==void 0&&(i.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(i.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(i.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(i.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&i.blendColor!==void 0&&i.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(i.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(i.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(i.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(i.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(i.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(i.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(i.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(i.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(i.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(i.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(i.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(i.rotation=t.rotation),t.linewidth!==void 0&&(i.linewidth=t.linewidth),t.dashSize!==void 0&&(i.dashSize=t.dashSize),t.gapSize!==void 0&&(i.gapSize=t.gapSize),t.scale!==void 0&&(i.scale=t.scale),t.polygonOffset!==void 0&&(i.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(i.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(i.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(i.dithering=t.dithering),t.alphaToCoverage!==void 0&&(i.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(i.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(i.forceSinglePass=t.forceSinglePass),t.visible!==void 0&&(i.visible=t.visible),t.toneMapped!==void 0&&(i.toneMapped=t.toneMapped),t.userData!==void 0&&(i.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?i.vertexColors=t.vertexColors>0:i.vertexColors=t.vertexColors),t.uniforms!==void 0)for(let r in t.uniforms){let o=t.uniforms[r];switch(i.uniforms[r]={},o.type){case"t":i.uniforms[r].value=n(o.value);break;case"c":i.uniforms[r].value=new _t().setHex(o.value);break;case"v2":i.uniforms[r].value=new vt().fromArray(o.value);break;case"v3":i.uniforms[r].value=new P().fromArray(o.value);break;case"v4":i.uniforms[r].value=new le().fromArray(o.value);break;case"m3":i.uniforms[r].value=new $t().fromArray(o.value);break;case"m4":i.uniforms[r].value=new Ht().fromArray(o.value);break;default:i.uniforms[r].value=o.value}}if(t.defines!==void 0&&(i.defines=t.defines),t.vertexShader!==void 0&&(i.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(i.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(i.glslVersion=t.glslVersion),t.extensions!==void 0)for(let r in t.extensions)i.extensions[r]=t.extensions[r];if(t.lights!==void 0&&(i.lights=t.lights),t.clipping!==void 0&&(i.clipping=t.clipping),t.size!==void 0&&(i.size=t.size),t.sizeAttenuation!==void 0&&(i.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(i.map=n(t.map)),t.matcap!==void 0&&(i.matcap=n(t.matcap)),t.alphaMap!==void 0&&(i.alphaMap=n(t.alphaMap)),t.bumpMap!==void 0&&(i.bumpMap=n(t.bumpMap)),t.bumpScale!==void 0&&(i.bumpScale=t.bumpScale),t.normalMap!==void 0&&(i.normalMap=n(t.normalMap)),t.normalMapType!==void 0&&(i.normalMapType=t.normalMapType),t.normalScale!==void 0){let r=t.normalScale;Array.isArray(r)===!1&&(r=[r,r]),i.normalScale=new vt().fromArray(r)}return t.displacementMap!==void 0&&(i.displacementMap=n(t.displacementMap)),t.displacementScale!==void 0&&(i.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(i.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(i.roughnessMap=n(t.roughnessMap)),t.metalnessMap!==void 0&&(i.metalnessMap=n(t.metalnessMap)),t.emissiveMap!==void 0&&(i.emissiveMap=n(t.emissiveMap)),t.emissiveIntensity!==void 0&&(i.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(i.specularMap=n(t.specularMap)),t.specularIntensityMap!==void 0&&(i.specularIntensityMap=n(t.specularIntensityMap)),t.specularColorMap!==void 0&&(i.specularColorMap=n(t.specularColorMap)),t.envMap!==void 0&&(i.envMap=n(t.envMap)),t.envMapRotation!==void 0&&i.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(i.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(i.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(i.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(i.lightMap=n(t.lightMap)),t.lightMapIntensity!==void 0&&(i.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(i.aoMap=n(t.aoMap)),t.aoMapIntensity!==void 0&&(i.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(i.gradientMap=n(t.gradientMap)),t.clearcoatMap!==void 0&&(i.clearcoatMap=n(t.clearcoatMap)),t.clearcoatRoughnessMap!==void 0&&(i.clearcoatRoughnessMap=n(t.clearcoatRoughnessMap)),t.clearcoatNormalMap!==void 0&&(i.clearcoatNormalMap=n(t.clearcoatNormalMap)),t.clearcoatNormalScale!==void 0&&(i.clearcoatNormalScale=new vt().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(i.iridescenceMap=n(t.iridescenceMap)),t.iridescenceThicknessMap!==void 0&&(i.iridescenceThicknessMap=n(t.iridescenceThicknessMap)),t.transmissionMap!==void 0&&(i.transmissionMap=n(t.transmissionMap)),t.thicknessMap!==void 0&&(i.thicknessMap=n(t.thicknessMap)),t.anisotropyMap!==void 0&&(i.anisotropyMap=n(t.anisotropyMap)),t.sheenColorMap!==void 0&&(i.sheenColorMap=n(t.sheenColorMap)),t.sheenRoughnessMap!==void 0&&(i.sheenRoughnessMap=n(t.sheenRoughnessMap)),i}setTextures(t){return this.textures=t,this}createMaterialFromType(t){return s.createMaterialFromType(t)}static createMaterialFromType(t){let e={ShadowMaterial:Ja,SpriteMaterial:no,RawShaderMaterial:Ka,ShaderMaterial:We,PointsMaterial:so,MeshPhysicalMaterial:ja,MeshStandardMaterial:go,MeshPhongMaterial:Qa,MeshToonMaterial:tl,MeshNormalMaterial:el,MeshLambertMaterial:Un,MeshDepthMaterial:xo,MeshDistanceMaterial:yo,MeshBasicMaterial:on,MeshMatcapMaterial:nl,LineDashedMaterial:il,LineBasicMaterial:Je,Material:He};return new e[t]}},bo=class{static extractUrlBase(t){let e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}},xl=class extends Wt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}},yl=class extends Ke{constructor(t){super(t)}load(t,e,n,i){let r=this,o=new Xn(r.manager);o.setPath(r.path),o.setRequestHeader(r.requestHeader),o.setWithCredentials(r.withCredentials),o.load(t,function(a){try{e(r.parse(JSON.parse(a)))}catch(l){i?i(l):console.error(l),r.manager.itemError(t)}},n,i)}parse(t){let e={},n={};function i(d,p){if(e[p]!==void 0)return e[p];let g=d.interleavedBuffers[p],m=r(d,g.buffer),v=Wr(g.type,m),_=new Ys(v,g.stride);return _.uuid=g.uuid,e[p]=_,_}function r(d,p){if(n[p]!==void 0)return n[p];let g=d.arrayBuffers[p],m=new Uint32Array(g).buffer;return n[p]=m,m}let o=t.isInstancedBufferGeometry?new xl:new Wt,a=t.data.index;if(a!==void 0){let d=Wr(a.type,a.array);o.setIndex(new ie(d,1))}let l=t.data.attributes;for(let d in l){let p=l[d],x;if(p.isInterleavedBufferAttribute){let g=i(t.data,p.data);x=new cs(g,p.itemSize,p.offset,p.normalized)}else{let g=Wr(p.type,p.array),m=p.isInstancedBufferAttribute?yi:ie;x=new m(g,p.itemSize,p.normalized)}p.name!==void 0&&(x.name=p.name),p.usage!==void 0&&x.setUsage(p.usage),o.setAttribute(d,x)}let c=t.data.morphAttributes;if(c)for(let d in c){let p=c[d],x=[];for(let g=0,m=p.length;g<m;g++){let v=p[g],_;if(v.isInterleavedBufferAttribute){let y=i(t.data,v.data);_=new cs(y,v.itemSize,v.offset,v.normalized)}else{let y=Wr(v.type,v.array);_=new ie(y,v.itemSize,v.normalized)}v.name!==void 0&&(_.name=v.name),x.push(_)}o.morphAttributes[d]=x}t.data.morphTargetsRelative&&(o.morphTargetsRelative=!0);let u=t.data.groups||t.data.drawcalls||t.data.offsets;if(u!==void 0)for(let d=0,p=u.length;d!==p;++d){let x=u[d];o.addGroup(x.start,x.count,x.materialIndex)}let f=t.data.boundingSphere;return f!==void 0&&(o.boundingSphere=new Ne().fromJSON(f)),t.name&&(o.name=t.name),t.userData&&(o.userData=t.userData),o}},Yh=class extends Ke{constructor(t){super(t)}load(t,e,n,i){let r=this,o=this.path===""?bo.extractUrlBase(t):this.path;this.resourcePath=this.resourcePath||o;let a=new Xn(this.manager);a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(t,function(l){let c=null;try{c=JSON.parse(l)}catch(u){i!==void 0&&i(u),console.error("THREE:ObjectLoader: Can't parse "+t+".",u.message);return}let h=c.metadata;if(h===void 0||h.type===void 0||h.type.toLowerCase()==="geometry"){i!==void 0&&i(new Error("THREE.ObjectLoader: Can't load "+t)),console.error("THREE.ObjectLoader: Can't load "+t);return}r.parse(c,e)},n,i)}async loadAsync(t,e){let n=this,i=this.path===""?bo.extractUrlBase(t):this.path;this.resourcePath=this.resourcePath||i;let r=new Xn(this.manager);r.setPath(this.path),r.setRequestHeader(this.requestHeader),r.setWithCredentials(this.withCredentials);let o=await r.loadAsync(t,e),a=JSON.parse(o),l=a.metadata;if(l===void 0||l.type===void 0||l.type.toLowerCase()==="geometry")throw new Error("THREE.ObjectLoader: Can't load "+t);return await n.parseAsync(a)}parse(t,e){let n=this.parseAnimations(t.animations),i=this.parseShapes(t.shapes),r=this.parseGeometries(t.geometries,i),o=this.parseImages(t.images,function(){e!==void 0&&e(c)}),a=this.parseTextures(t.textures,o),l=this.parseMaterials(t.materials,a),c=this.parseObject(t.object,r,l,a,n),h=this.parseSkeletons(t.skeletons,c);if(this.bindSkeletons(c,h),this.bindLightTargets(c),e!==void 0){let u=!1;for(let f in o)if(o[f].data instanceof HTMLImageElement){u=!0;break}u===!1&&e(c)}return c}async parseAsync(t){let e=this.parseAnimations(t.animations),n=this.parseShapes(t.shapes),i=this.parseGeometries(t.geometries,n),r=await this.parseImagesAsync(t.images),o=this.parseTextures(t.textures,r),a=this.parseMaterials(t.materials,o),l=this.parseObject(t.object,i,a,o,e),c=this.parseSkeletons(t.skeletons,l);return this.bindSkeletons(l,c),this.bindLightTargets(l),l}parseShapes(t){let e={};if(t!==void 0)for(let n=0,i=t.length;n<i;n++){let r=new mi().fromJSON(t[n]);e[r.uuid]=r}return e}parseSkeletons(t,e){let n={},i={};if(e.traverse(function(r){r.isBone&&(i[r.uuid]=r)}),t!==void 0)for(let r=0,o=t.length;r<o;r++){let a=new Sa().fromJSON(t[r],i);n[a.uuid]=a}return n}parseGeometries(t,e){let n={};if(t!==void 0){let i=new yl;for(let r=0,o=t.length;r<o;r++){let a,l=t[r];switch(l.type){case"BufferGeometry":case"InstancedBufferGeometry":a=i.parse(l);break;default:l.type in nm?a=nm[l.type].fromJSON(l,e):console.warn(`THREE.ObjectLoader: Unsupported geometry type "${l.type}"`)}a.uuid=l.uuid,l.name!==void 0&&(a.name=l.name),l.userData!==void 0&&(a.userData=l.userData),n[l.uuid]=a}}return n}parseMaterials(t,e){let n={},i={};if(t!==void 0){let r=new gl;r.setTextures(e);for(let o=0,a=t.length;o<a;o++){let l=t[o];n[l.uuid]===void 0&&(n[l.uuid]=r.parse(l)),i[l.uuid]=n[l.uuid]}}return i}parseAnimations(t){let e={};if(t!==void 0)for(let n=0;n<t.length;n++){let i=t[n],r=ps.parse(i);e[r.uuid]=r}return e}parseImages(t,e){let n=this,i={},r;function o(l){return n.manager.itemStart(l),r.load(l,function(){n.manager.itemEnd(l)},void 0,function(){n.manager.itemError(l),n.manager.itemEnd(l)})}function a(l){if(typeof l=="string"){let c=l,h=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(c)?c:n.resourcePath+c;return o(h)}else return l.data?{data:Wr(l.type,l.data),width:l.width,height:l.height}:null}if(t!==void 0&&t.length>0){let l=new Mo(e);r=new ms(l),r.setCrossOrigin(this.crossOrigin);for(let c=0,h=t.length;c<h;c++){let u=t[c],f=u.url;if(Array.isArray(f)){let d=[];for(let p=0,x=f.length;p<x;p++){let g=f[p],m=a(g);m!==null&&(m instanceof HTMLImageElement?d.push(m):d.push(new fn(m.data,m.width,m.height)))}i[u.uuid]=new ei(d)}else{let d=a(u.url);i[u.uuid]=new ei(d)}}}return i}async parseImagesAsync(t){let e=this,n={},i;async function r(o){if(typeof o=="string"){let a=o,l=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(a)?a:e.resourcePath+a;return await i.loadAsync(l)}else return o.data?{data:Wr(o.type,o.data),width:o.width,height:o.height}:null}if(t!==void 0&&t.length>0){i=new ms(this.manager),i.setCrossOrigin(this.crossOrigin);for(let o=0,a=t.length;o<a;o++){let l=t[o],c=l.url;if(Array.isArray(c)){let h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u],p=await r(d);p!==null&&(p instanceof HTMLImageElement?h.push(p):h.push(new fn(p.data,p.width,p.height)))}n[l.uuid]=new ei(h)}else{let h=await r(l.url);n[l.uuid]=new ei(h)}}}return n}parseTextures(t,e){function n(r,o){return typeof r=="number"?r:(console.warn("THREE.ObjectLoader.parseTexture: Constant should be in numeric form.",r),o[r])}let i={};if(t!==void 0)for(let r=0,o=t.length;r<o;r++){let a=t[r];a.image===void 0&&console.warn('THREE.ObjectLoader: No "image" specified for',a.uuid),e[a.image]===void 0&&console.warn("THREE.ObjectLoader: Undefined image",a.image);let l=e[a.image],c=l.data,h;Array.isArray(c)?(h=new ls,c.length===6&&(h.needsUpdate=!0)):(c&&c.data?h=new fn:h=new ke,c&&(h.needsUpdate=!0)),h.source=l,h.uuid=a.uuid,a.name!==void 0&&(h.name=a.name),a.mapping!==void 0&&(h.mapping=n(a.mapping,ov)),a.channel!==void 0&&(h.channel=a.channel),a.offset!==void 0&&h.offset.fromArray(a.offset),a.repeat!==void 0&&h.repeat.fromArray(a.repeat),a.center!==void 0&&h.center.fromArray(a.center),a.rotation!==void 0&&(h.rotation=a.rotation),a.wrap!==void 0&&(h.wrapS=n(a.wrap[0],om),h.wrapT=n(a.wrap[1],om)),a.format!==void 0&&(h.format=a.format),a.internalFormat!==void 0&&(h.internalFormat=a.internalFormat),a.type!==void 0&&(h.type=a.type),a.colorSpace!==void 0&&(h.colorSpace=a.colorSpace),a.minFilter!==void 0&&(h.minFilter=n(a.minFilter,am)),a.magFilter!==void 0&&(h.magFilter=n(a.magFilter,am)),a.anisotropy!==void 0&&(h.anisotropy=a.anisotropy),a.flipY!==void 0&&(h.flipY=a.flipY),a.generateMipmaps!==void 0&&(h.generateMipmaps=a.generateMipmaps),a.premultiplyAlpha!==void 0&&(h.premultiplyAlpha=a.premultiplyAlpha),a.unpackAlignment!==void 0&&(h.unpackAlignment=a.unpackAlignment),a.compareFunction!==void 0&&(h.compareFunction=a.compareFunction),a.userData!==void 0&&(h.userData=a.userData),i[a.uuid]=h}return i}parseObject(t,e,n,i,r){let o;function a(f){return e[f]===void 0&&console.warn("THREE.ObjectLoader: Undefined geometry",f),e[f]}function l(f){if(f!==void 0){if(Array.isArray(f)){let d=[];for(let p=0,x=f.length;p<x;p++){let g=f[p];n[g]===void 0&&console.warn("THREE.ObjectLoader: Undefined material",g),d.push(n[g])}return d}return n[f]===void 0&&console.warn("THREE.ObjectLoader: Undefined material",f),n[f]}}function c(f){return i[f]===void 0&&console.warn("THREE.ObjectLoader: Undefined texture",f),i[f]}let h,u;switch(t.type){case"Scene":o=new qs,t.background!==void 0&&(Number.isInteger(t.background)?o.background=new _t(t.background):o.background=c(t.background)),t.environment!==void 0&&(o.environment=c(t.environment)),t.fog!==void 0&&(t.fog.type==="Fog"?o.fog=new va(t.fog.color,t.fog.near,t.fog.far):t.fog.type==="FogExp2"&&(o.fog=new ya(t.fog.color,t.fog.density)),t.fog.name!==""&&(o.fog.name=t.fog.name)),t.backgroundBlurriness!==void 0&&(o.backgroundBlurriness=t.backgroundBlurriness),t.backgroundIntensity!==void 0&&(o.backgroundIntensity=t.backgroundIntensity),t.backgroundRotation!==void 0&&o.backgroundRotation.fromArray(t.backgroundRotation),t.environmentIntensity!==void 0&&(o.environmentIntensity=t.environmentIntensity),t.environmentRotation!==void 0&&o.environmentRotation.fromArray(t.environmentRotation);break;case"PerspectiveCamera":o=new Ue(t.fov,t.aspect,t.near,t.far),t.focus!==void 0&&(o.focus=t.focus),t.zoom!==void 0&&(o.zoom=t.zoom),t.filmGauge!==void 0&&(o.filmGauge=t.filmGauge),t.filmOffset!==void 0&&(o.filmOffset=t.filmOffset),t.view!==void 0&&(o.view=Object.assign({},t.view));break;case"OrthographicCamera":o=new tr(t.left,t.right,t.top,t.bottom,t.near,t.far),t.zoom!==void 0&&(o.zoom=t.zoom),t.view!==void 0&&(o.view=Object.assign({},t.view));break;case"AmbientLight":o=new fl(t.color,t.intensity);break;case"DirectionalLight":o=new ul(t.color,t.intensity),o.target=t.target||"";break;case"PointLight":o=new hl(t.color,t.intensity,t.distance,t.decay);break;case"RectAreaLight":o=new dl(t.color,t.intensity,t.width,t.height);break;case"SpotLight":o=new cl(t.color,t.intensity,t.distance,t.angle,t.penumbra,t.decay),o.target=t.target||"";break;case"HemisphereLight":o=new al(t.color,t.groundColor,t.intensity);break;case"LightProbe":o=new ml().fromJSON(t);break;case"SkinnedMesh":h=a(t.geometry),u=l(t.material),o=new ba(h,u),t.bindMode!==void 0&&(o.bindMode=t.bindMode),t.bindMatrix!==void 0&&o.bindMatrix.fromArray(t.bindMatrix),t.skeleton!==void 0&&(o.skeleton=t.skeleton);break;case"Mesh":h=a(t.geometry),u=l(t.material),o=new ce(h,u);break;case"InstancedMesh":h=a(t.geometry),u=l(t.material);let f=t.count,d=t.instanceMatrix,p=t.instanceColor;o=new Zs(h,u,f),o.instanceMatrix=new yi(new Float32Array(d.array),16),p!==void 0&&(o.instanceColor=new yi(new Float32Array(p.array),p.itemSize));break;case"BatchedMesh":h=a(t.geometry),u=l(t.material),o=new Ta(t.maxInstanceCount,t.maxVertexCount,t.maxIndexCount,u),o.geometry=h,o.perObjectFrustumCulled=t.perObjectFrustumCulled,o.sortObjects=t.sortObjects,o._drawRanges=t.drawRanges,o._reservedRanges=t.reservedRanges,o._geometryInfo=t.geometryInfo.map(x=>{let g=null,m=null;return x.boundingBox!==void 0&&(g=new Ge().fromJSON(x.boundingBox)),x.boundingSphere!==void 0&&(m=new Ne().fromJSON(x.boundingSphere)),{...x,boundingBox:g,boundingSphere:m}}),o._instanceInfo=t.instanceInfo,o._availableInstanceIds=t._availableInstanceIds,o._availableGeometryIds=t._availableGeometryIds,o._nextIndexStart=t.nextIndexStart,o._nextVertexStart=t.nextVertexStart,o._geometryCount=t.geometryCount,o._maxInstanceCount=t.maxInstanceCount,o._maxVertexCount=t.maxVertexCount,o._maxIndexCount=t.maxIndexCount,o._geometryInitialized=t.geometryInitialized,o._matricesTexture=c(t.matricesTexture.uuid),o._indirectTexture=c(t.indirectTexture.uuid),t.colorsTexture!==void 0&&(o._colorsTexture=c(t.colorsTexture.uuid)),t.boundingSphere!==void 0&&(o.boundingSphere=new Ne().fromJSON(t.boundingSphere)),t.boundingBox!==void 0&&(o.boundingBox=new Ge().fromJSON(t.boundingBox));break;case"LOD":o=new Ma;break;case"Line":o=new ii(a(t.geometry),l(t.material));break;case"LineLoop":o=new Aa(a(t.geometry),l(t.material));break;case"LineSegments":o=new Dn(a(t.geometry),l(t.material));break;case"PointCloud":case"Points":o=new Ea(a(t.geometry),l(t.material));break;case"Sprite":o=new _a(l(t.material));break;case"Group":o=new _n;break;case"Bone":o=new io;break;default:o=new ue}if(o.uuid=t.uuid,t.name!==void 0&&(o.name=t.name),t.matrix!==void 0?(o.matrix.fromArray(t.matrix),t.matrixAutoUpdate!==void 0&&(o.matrixAutoUpdate=t.matrixAutoUpdate),o.matrixAutoUpdate&&o.matrix.decompose(o.position,o.quaternion,o.scale)):(t.position!==void 0&&o.position.fromArray(t.position),t.rotation!==void 0&&o.rotation.fromArray(t.rotation),t.quaternion!==void 0&&o.quaternion.fromArray(t.quaternion),t.scale!==void 0&&o.scale.fromArray(t.scale)),t.up!==void 0&&o.up.fromArray(t.up),t.castShadow!==void 0&&(o.castShadow=t.castShadow),t.receiveShadow!==void 0&&(o.receiveShadow=t.receiveShadow),t.shadow&&(t.shadow.intensity!==void 0&&(o.shadow.intensity=t.shadow.intensity),t.shadow.bias!==void 0&&(o.shadow.bias=t.shadow.bias),t.shadow.normalBias!==void 0&&(o.shadow.normalBias=t.shadow.normalBias),t.shadow.radius!==void 0&&(o.shadow.radius=t.shadow.radius),t.shadow.mapSize!==void 0&&o.shadow.mapSize.fromArray(t.shadow.mapSize),t.shadow.camera!==void 0&&(o.shadow.camera=this.parseObject(t.shadow.camera))),t.visible!==void 0&&(o.visible=t.visible),t.frustumCulled!==void 0&&(o.frustumCulled=t.frustumCulled),t.renderOrder!==void 0&&(o.renderOrder=t.renderOrder),t.userData!==void 0&&(o.userData=t.userData),t.layers!==void 0&&(o.layers.mask=t.layers),t.children!==void 0){let f=t.children;for(let d=0;d<f.length;d++)o.add(this.parseObject(f[d],e,n,i,r))}if(t.animations!==void 0){let f=t.animations;for(let d=0;d<f.length;d++){let p=f[d];o.animations.push(r[p])}}if(t.type==="LOD"){t.autoUpdate!==void 0&&(o.autoUpdate=t.autoUpdate);let f=t.levels;for(let d=0;d<f.length;d++){let p=f[d],x=o.getObjectByProperty("uuid",p.object);x!==void 0&&o.addLevel(x,p.distance,p.hysteresis)}}return o}bindSkeletons(t,e){Object.keys(e).length!==0&&t.traverse(function(n){if(n.isSkinnedMesh===!0&&n.skeleton!==void 0){let i=e[n.skeleton];i===void 0?console.warn("THREE.ObjectLoader: No skeleton found with UUID:",n.skeleton):n.bind(i,n.bindMatrix)}})}bindLightTargets(t){t.traverse(function(e){if(e.isDirectionalLight||e.isSpotLight){let n=e.target,i=t.getObjectByProperty("uuid",n);i!==void 0?e.target=i:e.target=new ue}})}},ov={UVMapping:Pl,CubeReflectionMapping:Si,CubeRefractionMapping:Hi,EquirectangularReflectionMapping:To,EquirectangularRefractionMapping:Ao,CubeUVReflectionMapping:er},om={RepeatWrapping:xi,ClampToEdgeWrapping:un,MirroredRepeatWrapping:qr},am={NearestFilter:$e,NearestMipmapNearestFilter:Fu,NearestMipmapLinearFilter:nr,LinearFilter:Fe,LinearMipmapNearestFilter:Eo,LinearMipmapLinearFilter:Fn},sd=new WeakMap,Zh=class extends Ke{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(t){return this.options=t,this}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=ni.get(`image-bitmap:${t}`);if(o!==void 0){if(r.manager.itemStart(t),o.then){o.then(c=>{if(sd.has(o)===!0)i&&i(sd.get(o)),r.manager.itemError(t),r.manager.itemEnd(t);else return e&&e(c),r.manager.itemEnd(t),c});return}return setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(t,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return ni.add(`image-bitmap:${t}`,c),e&&e(c),r.manager.itemEnd(t),c}).catch(function(c){i&&i(c),sd.set(l,c),ni.remove(`image-bitmap:${t}`),r.manager.itemError(t),r.manager.itemEnd(t)});ni.add(`image-bitmap:${t}`,l),r.manager.itemStart(t)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},xh,So=class{static getContext(){return xh===void 0&&(xh=new(window.AudioContext||window.webkitAudioContext)),xh}static setContext(t){xh=t}},$h=class extends Ke{constructor(t){super(t)}load(t,e,n,i){let r=this,o=new Xn(this.manager);o.setResponseType("arraybuffer"),o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(t,function(l){try{let c=l.slice(0);So.getContext().decodeAudioData(c,function(u){e(u)}).catch(a)}catch(c){a(c)}},n,i);function a(l){i?i(l):console.error(l),r.manager.itemError(t)}}},lm=new Ht,cm=new Ht,Rs=new Ht,Jh=class{constructor(){this.type="StereoCamera",this.aspect=1,this.eyeSep=.064,this.cameraL=new Ue,this.cameraL.layers.enable(1),this.cameraL.matrixAutoUpdate=!1,this.cameraR=new Ue,this.cameraR.layers.enable(2),this.cameraR.matrixAutoUpdate=!1,this._cache={focus:null,fov:null,aspect:null,near:null,far:null,zoom:null,eyeSep:null}}update(t){let e=this._cache;if(e.focus!==t.focus||e.fov!==t.fov||e.aspect!==t.aspect*this.aspect||e.near!==t.near||e.far!==t.far||e.zoom!==t.zoom||e.eyeSep!==this.eyeSep){e.focus=t.focus,e.fov=t.fov,e.aspect=t.aspect*this.aspect,e.near=t.near,e.far=t.far,e.zoom=t.zoom,e.eyeSep=this.eyeSep,Rs.copy(t.projectionMatrix);let i=e.eyeSep/2,r=i*e.near/e.focus,o=e.near*Math.tan(Ns*e.fov*.5)/e.zoom,a,l;cm.elements[12]=-i,lm.elements[12]=i,a=-o*e.aspect+r,l=o*e.aspect+r,Rs.elements[0]=2*e.near/(l-a),Rs.elements[8]=(l+a)/(l-a),this.cameraL.projectionMatrix.copy(Rs),a=-o*e.aspect-r,l=o*e.aspect-r,Rs.elements[0]=2*e.near/(l-a),Rs.elements[8]=(l+a)/(l-a),this.cameraR.projectionMatrix.copy(Rs)}this.cameraL.matrixWorld.copy(t.matrixWorld).multiply(cm),this.cameraR.matrixWorld.copy(t.matrixWorld).multiply(lm)}},vl=class extends Ue{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}},_l=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}},Is=new P,rd=new Ee,av=new P,Ps=new P,Ls=new P,Kh=class extends ue{constructor(){super(),this.type="AudioListener",this.context=So.getContext(),this.gain=this.context.createGain(),this.gain.connect(this.context.destination),this.filter=null,this.timeDelta=0,this._clock=new _l}getInput(){return this.gain}removeFilter(){return this.filter!==null&&(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination),this.gain.connect(this.context.destination),this.filter=null),this}getFilter(){return this.filter}setFilter(t){return this.filter!==null?(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination)):this.gain.disconnect(this.context.destination),this.filter=t,this.gain.connect(this.filter),this.filter.connect(this.context.destination),this}getMasterVolume(){return this.gain.gain.value}setMasterVolume(t){return this.gain.gain.setTargetAtTime(t,this.context.currentTime,.01),this}updateMatrixWorld(t){super.updateMatrixWorld(t);let e=this.context.listener;if(this.timeDelta=this._clock.getDelta(),this.matrixWorld.decompose(Is,rd,av),Ps.set(0,0,-1).applyQuaternion(rd),Ls.set(0,1,0).applyQuaternion(rd),e.positionX){let n=this.context.currentTime+this.timeDelta;e.positionX.linearRampToValueAtTime(Is.x,n),e.positionY.linearRampToValueAtTime(Is.y,n),e.positionZ.linearRampToValueAtTime(Is.z,n),e.forwardX.linearRampToValueAtTime(Ps.x,n),e.forwardY.linearRampToValueAtTime(Ps.y,n),e.forwardZ.linearRampToValueAtTime(Ps.z,n),e.upX.linearRampToValueAtTime(Ls.x,n),e.upY.linearRampToValueAtTime(Ls.y,n),e.upZ.linearRampToValueAtTime(Ls.z,n)}else e.setPosition(Is.x,Is.y,Is.z),e.setOrientation(Ps.x,Ps.y,Ps.z,Ls.x,Ls.y,Ls.z)}},Ml=class extends ue{constructor(t){super(),this.type="Audio",this.listener=t,this.context=t.context,this.gain=this.context.createGain(),this.gain.connect(t.getInput()),this.autoplay=!1,this.buffer=null,this.detune=0,this.loop=!1,this.loopStart=0,this.loopEnd=0,this.offset=0,this.duration=void 0,this.playbackRate=1,this.isPlaying=!1,this.hasPlaybackControl=!0,this.source=null,this.sourceType="empty",this._startedAt=0,this._progress=0,this._connected=!1,this.filters=[]}getOutput(){return this.gain}setNodeSource(t){return this.hasPlaybackControl=!1,this.sourceType="audioNode",this.source=t,this.connect(),this}setMediaElementSource(t){return this.hasPlaybackControl=!1,this.sourceType="mediaNode",this.source=this.context.createMediaElementSource(t),this.connect(),this}setMediaStreamSource(t){return this.hasPlaybackControl=!1,this.sourceType="mediaStreamNode",this.source=this.context.createMediaStreamSource(t),this.connect(),this}setBuffer(t){return this.buffer=t,this.sourceType="buffer",this.autoplay&&this.play(),this}play(t=0){if(this.isPlaying===!0){console.warn("THREE.Audio: Audio is already playing.");return}if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}this._startedAt=this.context.currentTime+t;let e=this.context.createBufferSource();return e.buffer=this.buffer,e.loop=this.loop,e.loopStart=this.loopStart,e.loopEnd=this.loopEnd,e.onended=this.onEnded.bind(this),e.start(this._startedAt,this._progress+this.offset,this.duration),this.isPlaying=!0,this.source=e,this.setDetune(this.detune),this.setPlaybackRate(this.playbackRate),this.connect()}pause(){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.isPlaying===!0&&(this._progress+=Math.max(this.context.currentTime-this._startedAt,0)*this.playbackRate,this.loop===!0&&(this._progress=this._progress%(this.duration||this.buffer.duration)),this.source.stop(),this.source.onended=null,this.isPlaying=!1),this}stop(t=0){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this._progress=0,this.source!==null&&(this.source.stop(this.context.currentTime+t),this.source.onended=null),this.isPlaying=!1,this}connect(){if(this.filters.length>0){this.source.connect(this.filters[0]);for(let t=1,e=this.filters.length;t<e;t++)this.filters[t-1].connect(this.filters[t]);this.filters[this.filters.length-1].connect(this.getOutput())}else this.source.connect(this.getOutput());return this._connected=!0,this}disconnect(){if(this._connected!==!1){if(this.filters.length>0){this.source.disconnect(this.filters[0]);for(let t=1,e=this.filters.length;t<e;t++)this.filters[t-1].disconnect(this.filters[t]);this.filters[this.filters.length-1].disconnect(this.getOutput())}else this.source.disconnect(this.getOutput());return this._connected=!1,this}}getFilters(){return this.filters}setFilters(t){return t||(t=[]),this._connected===!0?(this.disconnect(),this.filters=t.slice(),this.connect()):this.filters=t.slice(),this}setDetune(t){return this.detune=t,this.isPlaying===!0&&this.source.detune!==void 0&&this.source.detune.setTargetAtTime(this.detune,this.context.currentTime,.01),this}getDetune(){return this.detune}getFilter(){return this.getFilters()[0]}setFilter(t){return this.setFilters(t?[t]:[])}setPlaybackRate(t){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.playbackRate=t,this.isPlaying===!0&&this.source.playbackRate.setTargetAtTime(this.playbackRate,this.context.currentTime,.01),this}getPlaybackRate(){return this.playbackRate}onEnded(){this.isPlaying=!1,this._progress=0}getLoop(){return this.hasPlaybackControl===!1?(console.warn("THREE.Audio: this Audio has no playback control."),!1):this.loop}setLoop(t){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.loop=t,this.isPlaying===!0&&(this.source.loop=this.loop),this}setLoopStart(t){return this.loopStart=t,this}setLoopEnd(t){return this.loopEnd=t,this}getVolume(){return this.gain.gain.value}setVolume(t){return this.gain.gain.setTargetAtTime(t,this.context.currentTime,.01),this}copy(t,e){return super.copy(t,e),t.sourceType!=="buffer"?(console.warn("THREE.Audio: Audio source type cannot be copied."),this):(this.autoplay=t.autoplay,this.buffer=t.buffer,this.detune=t.detune,this.loop=t.loop,this.loopStart=t.loopStart,this.loopEnd=t.loopEnd,this.offset=t.offset,this.duration=t.duration,this.playbackRate=t.playbackRate,this.hasPlaybackControl=t.hasPlaybackControl,this.sourceType=t.sourceType,this.filters=t.filters.slice(),this)}clone(t){return new this.constructor(this.listener).copy(this,t)}},Ds=new P,hm=new Ee,lv=new P,Us=new P,jh=class extends Ml{constructor(t){super(t),this.panner=this.context.createPanner(),this.panner.panningModel="HRTF",this.panner.connect(this.gain)}connect(){return super.connect(),this.panner.connect(this.gain),this}disconnect(){return super.disconnect(),this.panner.disconnect(this.gain),this}getOutput(){return this.panner}getRefDistance(){return this.panner.refDistance}setRefDistance(t){return this.panner.refDistance=t,this}getRolloffFactor(){return this.panner.rolloffFactor}setRolloffFactor(t){return this.panner.rolloffFactor=t,this}getDistanceModel(){return this.panner.distanceModel}setDistanceModel(t){return this.panner.distanceModel=t,this}getMaxDistance(){return this.panner.maxDistance}setMaxDistance(t){return this.panner.maxDistance=t,this}setDirectionalCone(t,e,n){return this.panner.coneInnerAngle=t,this.panner.coneOuterAngle=e,this.panner.coneOuterGain=n,this}updateMatrixWorld(t){if(super.updateMatrixWorld(t),this.hasPlaybackControl===!0&&this.isPlaying===!1)return;this.matrixWorld.decompose(Ds,hm,lv),Us.set(0,0,1).applyQuaternion(hm);let e=this.panner;if(e.positionX){let n=this.context.currentTime+this.listener.timeDelta;e.positionX.linearRampToValueAtTime(Ds.x,n),e.positionY.linearRampToValueAtTime(Ds.y,n),e.positionZ.linearRampToValueAtTime(Ds.z,n),e.orientationX.linearRampToValueAtTime(Us.x,n),e.orientationY.linearRampToValueAtTime(Us.y,n),e.orientationZ.linearRampToValueAtTime(Us.z,n)}else e.setPosition(Ds.x,Ds.y,Ds.z),e.setOrientation(Us.x,Us.y,Us.z)}},Qh=class{constructor(t,e=2048){this.analyser=t.context.createAnalyser(),this.analyser.fftSize=e,this.data=new Uint8Array(this.analyser.frequencyBinCount),t.getOutput().connect(this.analyser)}getFrequencyData(){return this.analyser.getByteFrequencyData(this.data),this.data}getAverageFrequency(){let t=0,e=this.getFrequencyData();for(let n=0;n<e.length;n++)t+=e[n];return t/e.length}},bl=class{constructor(t,e,n){this.binding=t,this.valueSize=n;let i,r,o;switch(e){case"quaternion":i=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(t,e){let n=this.buffer,i=this.valueSize,r=t*i+i,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==i;++a)n[r+a]=n[a];o=e}else{o+=e;let a=e/o;this._mixBufferRegion(n,r,0,a,i)}this.cumulativeWeight=o}accumulateAdditive(t){let e=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(e,i,0,t,n),this.cumulativeWeightAdditive+=t}apply(t){let e=this.valueSize,n=this.buffer,i=t*e+e,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=e*this._origIndex;this._mixBufferRegion(n,i,l,1-r,e)}o>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*e,1,e);for(let l=e,c=e+e;l!==c;++l)if(n[l]!==n[l+e]){a.setValue(n,i);break}}saveOriginalState(){let t=this.binding,e=this.buffer,n=this.valueSize,i=n*this._origIndex;t.getValue(e,i);for(let r=n,o=i;r!==o;++r)e[r]=e[i+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let t=this.valueSize*3;this.binding.setValue(this.buffer,t)}_setAdditiveIdentityNumeric(){let t=this._addIndex*this.valueSize,e=t+this.valueSize;for(let n=t;n<e;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let t=this._origIndex*this.valueSize,e=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[e+n]=this.buffer[t+n]}_select(t,e,n,i,r){if(i>=.5)for(let o=0;o!==r;++o)t[e+o]=t[n+o]}_slerp(t,e,n,i){Ee.slerpFlat(t,e,t,e,t,n,i)}_slerpAdditive(t,e,n,i,r){let o=this._workIndex*r;Ee.multiplyQuaternionsFlat(t,o,t,e,t,n),Ee.slerpFlat(t,e,t,e,t,o,i)}_lerp(t,e,n,i,r){let o=1-i;for(let a=0;a!==r;++a){let l=e+a;t[l]=t[l]*o+t[n+a]*i}}_lerpAdditive(t,e,n,i,r){for(let o=0;o!==r;++o){let a=e+o;t[a]=t[a]+t[n+o]*i}}},_p="\\[\\]\\.:\\/",cv=new RegExp("["+_p+"]","g"),Mp="[^"+_p+"]",hv="[^"+_p.replace("\\.","")+"]",uv=/((?:WC+[\/:])*)/.source.replace("WC",Mp),fv=/(WCOD+)?/.source.replace("WCOD",hv),dv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Mp),pv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Mp),mv=new RegExp("^"+uv+fv+dv+pv+"$"),gv=["material","materials","bones","map"],vd=class{constructor(t,e,n){let i=n||me.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},me=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(cv,"")}static parseTrackName(t){let e=mv.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);gv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[i];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};me.Composite=vd;me.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};me.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};me.prototype.GetterByBindingType=[me.prototype._getValue_direct,me.prototype._getValue_array,me.prototype._getValue_arrayElement,me.prototype._getValue_toArray];me.prototype.SetterByBindingTypeAndVersioning=[[me.prototype._setValue_direct,me.prototype._setValue_direct_setNeedsUpdate,me.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[me.prototype._setValue_array,me.prototype._setValue_array_setNeedsUpdate,me.prototype._setValue_array_setMatrixWorldNeedsUpdate],[me.prototype._setValue_arrayElement,me.prototype._setValue_arrayElement_setNeedsUpdate,me.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[me.prototype._setValue_fromArray,me.prototype._setValue_fromArray_setNeedsUpdate,me.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var tu=class{constructor(){this.isAnimationObjectGroup=!0,this.uuid=In(),this._objects=Array.prototype.slice.call(arguments),this.nCachedObjects_=0;let t={};this._indicesByUUID=t;for(let n=0,i=arguments.length;n!==i;++n)t[arguments[n].uuid]=n;this._paths=[],this._parsedPaths=[],this._bindings=[],this._bindingsIndicesByPath={};let e=this;this.stats={objects:{get total(){return e._objects.length},get inUse(){return this.total-e.nCachedObjects_}},get bindingsPerObject(){return e._bindings.length}}}add(){let t=this._objects,e=this._indicesByUUID,n=this._paths,i=this._parsedPaths,r=this._bindings,o=r.length,a,l=t.length,c=this.nCachedObjects_;for(let h=0,u=arguments.length;h!==u;++h){let f=arguments[h],d=f.uuid,p=e[d];if(p===void 0){p=l++,e[d]=p,t.push(f);for(let x=0,g=o;x!==g;++x)r[x].push(new me(f,n[x],i[x]))}else if(p<c){a=t[p];let x=--c,g=t[x];e[g.uuid]=p,t[p]=g,e[d]=x,t[x]=f;for(let m=0,v=o;m!==v;++m){let _=r[m],y=_[x],M=_[p];_[p]=y,M===void 0&&(M=new me(f,n[m],i[m])),_[x]=M}}else t[p]!==a&&console.error("THREE.AnimationObjectGroup: Different objects with the same UUID detected. Clean the caches or recreate your infrastructure when reloading scenes.")}this.nCachedObjects_=c}remove(){let t=this._objects,e=this._indicesByUUID,n=this._bindings,i=n.length,r=this.nCachedObjects_;for(let o=0,a=arguments.length;o!==a;++o){let l=arguments[o],c=l.uuid,h=e[c];if(h!==void 0&&h>=r){let u=r++,f=t[u];e[f.uuid]=h,t[h]=f,e[c]=u,t[u]=l;for(let d=0,p=i;d!==p;++d){let x=n[d],g=x[u],m=x[h];x[h]=g,x[u]=m}}}this.nCachedObjects_=r}uncache(){let t=this._objects,e=this._indicesByUUID,n=this._bindings,i=n.length,r=this.nCachedObjects_,o=t.length;for(let a=0,l=arguments.length;a!==l;++a){let c=arguments[a],h=c.uuid,u=e[h];if(u!==void 0)if(delete e[h],u<r){let f=--r,d=t[f],p=--o,x=t[p];e[d.uuid]=u,t[u]=d,e[x.uuid]=f,t[f]=x,t.pop();for(let g=0,m=i;g!==m;++g){let v=n[g],_=v[f],y=v[p];v[u]=_,v[f]=y,v.pop()}}else{let f=--o,d=t[f];f>0&&(e[d.uuid]=u),t[u]=d,t.pop();for(let p=0,x=i;p!==x;++p){let g=n[p];g[u]=g[f],g.pop()}}}this.nCachedObjects_=r}subscribe_(t,e){let n=this._bindingsIndicesByPath,i=n[t],r=this._bindings;if(i!==void 0)return r[i];let o=this._paths,a=this._parsedPaths,l=this._objects,c=l.length,h=this.nCachedObjects_,u=new Array(c);i=r.length,n[t]=i,o.push(t),a.push(e),r.push(u);for(let f=h,d=l.length;f!==d;++f){let p=l[f];u[f]=new me(p,t,e)}return u}unsubscribe_(t){let e=this._bindingsIndicesByPath,n=e[t];if(n!==void 0){let i=this._paths,r=this._parsedPaths,o=this._bindings,a=o.length-1,l=o[a],c=t[a];e[c]=n,o[n]=l,o.pop(),r[n]=r[a],r.pop(),i[n]=i[a],i.pop()}}},Sl=class{constructor(t,e,n=null,i=e.blendMode){this._mixer=t,this._clip=e,this._localRoot=n,this.blendMode=i;let r=e.tracks,o=r.length,a=new Array(o),l={endingStart:is,endingEnd:is};for(let c=0;c!==o;++c){let h=r[c].createInterpolant(null);a[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=tp,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(t){return this._startTime=t,this}setLoop(t,e){return this.loop=t,this.repetitions=e,this}setEffectiveWeight(t){return this.weight=t,this._effectiveWeight=this.enabled?t:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(t){return this._scheduleFading(t,0,1)}fadeOut(t){return this._scheduleFading(t,1,0)}crossFadeFrom(t,e,n=!1){if(t.fadeOut(e),this.fadeIn(e),n===!0){let i=this._clip.duration,r=t._clip.duration,o=r/i,a=i/r;t.warp(1,o,e),this.warp(a,1,e)}return this}crossFadeTo(t,e,n=!1){return t.crossFadeFrom(this,e,n)}stopFading(){let t=this._weightInterpolant;return t!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}setEffectiveTimeScale(t){return this.timeScale=t,this._effectiveTimeScale=this.paused?0:t,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(t){return this.timeScale=this._clip.duration/t,this.stopWarping()}syncWith(t){return this.time=t.time,this.timeScale=t.timeScale,this.stopWarping()}halt(t){return this.warp(this._effectiveTimeScale,0,t)}warp(t,e,n){let i=this._mixer,r=i.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=i._lendControlInterpolant(),this._timeScaleInterpolant=a);let l=a.parameterPositions,c=a.sampleValues;return l[0]=r,l[1]=r+n,c[0]=t/o,c[1]=e/o,this}stopWarping(){let t=this._timeScaleInterpolant;return t!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(t,e,n,i){if(!this.enabled){this._updateWeight(t);return}let r=this._startTime;if(r!==null){let l=(t-r)*n;l<0||n===0?e=0:(this._startTime=null,e=n*l)}e*=this._updateTimeScale(t);let o=this._updateTime(e),a=this._updateWeight(t);if(a>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case Hu:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(o),c[h].accumulateAdditive(a);break;case fc:default:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(o),c[h].accumulate(i,a)}}}_updateWeight(t){let e=0;if(this.enabled){e=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(t)[0];e*=i,t>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=e,e}_updateTimeScale(t){let e=0;if(!this.paused){e=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let i=n.evaluate(t)[0];e*=i,t>n.parameterPositions[1]&&(this.stopWarping(),e===0?this.paused=!0:this.timeScale=e)}}return this._effectiveTimeScale=e,e}_updateTime(t){let e=this._clip.duration,n=this.loop,i=this.time+t,r=this._loopCount,o=n===ep;if(t===0)return r===-1?i:o&&(r&1)===1?e-i:i;if(n===Qd){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));t:{if(i>=e)i=e;else if(i<0)i=0;else{this.time=i;break t}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:t<0?-1:1})}}else{if(r===-1&&(t>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),i>=e||i<0){let a=Math.floor(i/e);i-=e*a,r+=Math.abs(a);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=t>0?e:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:t>0?1:-1});else{if(l===1){let c=t<0;this._setEndings(c,!c,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=i;if(o&&(r&1)===1)return e-i}return i}_setEndings(t,e,n){let i=this._interpolantSettings;n?(i.endingStart=ss,i.endingEnd=ss):(t?i.endingStart=this.zeroSlopeAtStart?ss:is:i.endingStart=Zr,e?i.endingEnd=this.zeroSlopeAtEnd?ss:is:i.endingEnd=Zr)}_scheduleFading(t,e,n){let i=this._mixer,r=i.time,o=this._weightInterpolant;o===null&&(o=i._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,l=o.sampleValues;return a[0]=r,l[0]=e,a[1]=r+t,l[1]=n,this}},xv=new Float32Array(1),eu=class extends Pn{constructor(t){super(),this._root=t,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(t,e){let n=t._localRoot||this._root,i=t._clip.tracks,r=i.length,o=t._propertyBindings,a=t._interpolants,l=n.uuid,c=this._bindingsByRootAndName,h=c[l];h===void 0&&(h={},c[l]=h);for(let u=0;u!==r;++u){let f=i[u],d=f.name,p=h[d];if(p!==void 0)++p.referenceCount,o[u]=p;else{if(p=o[u],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,l,d));continue}let x=e&&e._propertyBindings[u].binding.parsedPath;p=new bl(me.create(n,d,x),f.ValueTypeName,f.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,l,d),o[u]=p}a[u].resultBuffer=p.buffer}}_activateAction(t){if(!this._isActiveAction(t)){if(t._cacheIndex===null){let n=(t._localRoot||this._root).uuid,i=t._clip.uuid,r=this._actionsByClip[i];this._bindAction(t,r&&r.knownActions[0]),this._addInactiveAction(t,i,n)}let e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){let r=e[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(t)}}_deactivateAction(t){if(this._isActiveAction(t)){let e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){let r=e[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(t)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let t=this;this.stats={actions:{get total(){return t._actions.length},get inUse(){return t._nActiveActions}},bindings:{get total(){return t._bindings.length},get inUse(){return t._nActiveBindings}},controlInterpolants:{get total(){return t._controlInterpolants.length},get inUse(){return t._nActiveControlInterpolants}}}}_isActiveAction(t){let e=t._cacheIndex;return e!==null&&e<this._nActiveActions}_addInactiveAction(t,e,n){let i=this._actions,r=this._actionsByClip,o=r[e];if(o===void 0)o={knownActions:[t],actionByRoot:{}},t._byClipCacheIndex=0,r[e]=o;else{let a=o.knownActions;t._byClipCacheIndex=a.length,a.push(t)}t._cacheIndex=i.length,i.push(t),o.actionByRoot[n]=t}_removeInactiveAction(t){let e=this._actions,n=e[e.length-1],i=t._cacheIndex;n._cacheIndex=i,e[i]=n,e.pop(),t._cacheIndex=null;let r=t._clip.uuid,o=this._actionsByClip,a=o[r],l=a.knownActions,c=l[l.length-1],h=t._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),t._byClipCacheIndex=null;let u=a.actionByRoot,f=(t._localRoot||this._root).uuid;delete u[f],l.length===0&&delete o[r],this._removeInactiveBindingsForAction(t)}_removeInactiveBindingsForAction(t){let e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){let r=e[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(t){let e=this._actions,n=t._cacheIndex,i=this._nActiveActions++,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_takeBackAction(t){let e=this._actions,n=t._cacheIndex,i=--this._nActiveActions,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_addInactiveBinding(t,e,n){let i=this._bindingsByRootAndName,r=this._bindings,o=i[e];o===void 0&&(o={},i[e]=o),o[n]=t,t._cacheIndex=r.length,r.push(t)}_removeInactiveBinding(t){let e=this._bindings,n=t.binding,i=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o[i],l=e[e.length-1],c=t._cacheIndex;l._cacheIndex=c,e[c]=l,e.pop(),delete a[r],Object.keys(a).length===0&&delete o[i]}_lendBinding(t){let e=this._bindings,n=t._cacheIndex,i=this._nActiveBindings++,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_takeBackBinding(t){let e=this._bindings,n=t._cacheIndex,i=--this._nActiveBindings,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_lendControlInterpolant(){let t=this._controlInterpolants,e=this._nActiveControlInterpolants++,n=t[e];return n===void 0&&(n=new vo(new Float32Array(2),new Float32Array(2),1,xv),n.__cacheIndex=e,t[e]=n),n}_takeBackControlInterpolant(t){let e=this._controlInterpolants,n=t.__cacheIndex,i=--this._nActiveControlInterpolants,r=e[i];t.__cacheIndex=i,e[i]=t,r.__cacheIndex=n,e[n]=r}clipAction(t,e,n){let i=e||this._root,r=i.uuid,o=typeof t=="string"?ps.findByName(i,t):t,a=o!==null?o.uuid:t,l=this._actionsByClip[a],c=null;if(n===void 0&&(o!==null?n=o.blendMode:n=fc),l!==void 0){let u=l.actionByRoot[r];if(u!==void 0&&u.blendMode===n)return u;c=l.knownActions[0],o===null&&(o=c._clip)}if(o===null)return null;let h=new Sl(this,o,e,n);return this._bindAction(h,c),this._addInactiveAction(h,a,r),h}existingAction(t,e){let n=e||this._root,i=n.uuid,r=typeof t=="string"?ps.findByName(n,t):t,o=r?r.uuid:t,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[i]||null}stopAllAction(){let t=this._actions,e=this._nActiveActions;for(let n=e-1;n>=0;--n)t[n].stop();return this}update(t){t*=this.timeScale;let e=this._actions,n=this._nActiveActions,i=this.time+=t,r=Math.sign(t),o=this._accuIndex^=1;for(let c=0;c!==n;++c)e[c]._update(i,t,r,o);let a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(o);return this}setTime(t){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0;return this.update(t)}getRoot(){return this._root}uncacheClip(t){let e=this._actions,n=t.uuid,i=this._actionsByClip,r=i[n];if(r!==void 0){let o=r.knownActions;for(let a=0,l=o.length;a!==l;++a){let c=o[a];this._deactivateAction(c);let h=c._cacheIndex,u=e[e.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,e[h]=u,e.pop(),this._removeInactiveBindingsForAction(c)}delete i[n]}}uncacheRoot(t){let e=t.uuid,n=this._actionsByClip;for(let o in n){let a=n[o].actionByRoot,l=a[e];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}let i=this._bindingsByRootAndName,r=i[e];if(r!==void 0)for(let o in r){let a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(t,e){let n=this.existingAction(t,e);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}},nu=class extends Qr{constructor(t=1,e=1,n=1,i={}){super(t,e,i),this.isRenderTarget3D=!0,this.depth=n,this.texture=new Vs(null,t,e,n),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}},iu=class s{constructor(t){this.value=t}clone(){return new s(this.value.clone===void 0?this.value:this.value.clone())}},yv=0,su=class extends Pn{constructor(){super(),this.isUniformsGroup=!0,Object.defineProperty(this,"id",{value:yv++}),this.name="",this.usage=Jr,this.uniforms=[]}add(t){return this.uniforms.push(t),this}remove(t){let e=this.uniforms.indexOf(t);return e!==-1&&this.uniforms.splice(e,1),this}setName(t){return this.name=t,this}setUsage(t){return this.usage=t,this}dispose(){this.dispatchEvent({type:"dispose"})}copy(t){this.name=t.name,this.usage=t.usage;let e=t.uniforms;this.uniforms.length=0;for(let n=0,i=e.length;n<i;n++){let r=Array.isArray(e[n])?e[n]:[e[n]];for(let o=0;o<r.length;o++)this.uniforms.push(r[o].clone())}return this}clone(){return new this.constructor().copy(this)}},ru=class extends Ys{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}},ou=class{constructor(t,e,n,i,r,o=!1){this.isGLBufferAttribute=!0,this.name="",this.buffer=t,this.type=e,this.itemSize=n,this.elementSize=i,this.count=r,this.normalized=o,this.version=0}set needsUpdate(t){t===!0&&this.version++}setBuffer(t){return this.buffer=t,this}setType(t,e){return this.type=t,this.elementSize=e,this}setItemSize(t){return this.itemSize=t,this}setCount(t){return this.count=t,this}},um=new Ht,au=class{constructor(t,e,n=0,i=1/0){this.ray=new ki(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new Gs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return um.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(um),this}intersectObject(t,e=!0,n=[]){return _d(t,this,n,e),n.sort(fm),n}intersectObjects(t,e=!0,n=[]){for(let i=0,r=t.length;i<r;i++)_d(t[i],this,n,e);return n.sort(fm),n}};function fm(s,t){return s.distance-t.distance}function _d(s,t,e,n){let i=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let o=0,a=r.length;o<a;o++)_d(r[o],t,e,!0)}}var lu=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=vv.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function vv(){this._document.hidden===!1&&this.reset()}var cu=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Yt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Yt(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},hu=class{constructor(t=1,e=0,n=0){this.radius=t,this.theta=e,this.y=n}set(t,e,n){return this.radius=t,this.theta=e,this.y=n,this}copy(t){return this.radius=t.radius,this.theta=t.theta,this.y=t.y,this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+n*n),this.theta=Math.atan2(t,n),this.y=e,this}clone(){return new this.constructor().copy(this)}},uu=class s{constructor(t,e,n,i){s.prototype.isMatrix2=!0,this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}},dm=new vt,fu=class{constructor(t=new vt(1/0,1/0),e=new vt(-1/0,-1/0)){this.isBox2=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=dm.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(t){return this.isEmpty()?t.set(0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,dm).distanceTo(t)}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},pm=new P,yh=new P,Gr=new P,Hr=new P,od=new P,_v=new P,Mv=new P,du=class{constructor(t=new P,e=new P){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){pm.subVectors(t,this.start),yh.subVectors(this.end,this.start);let n=yh.dot(yh),r=yh.dot(pm)/n;return e&&(r=Yt(r,0,1)),r}closestPointToPoint(t,e,n){let i=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(i).add(this.start)}distanceSqToLine3(t,e=_v,n=Mv){let i=10000000000000001e-32,r,o,a=this.start,l=t.start,c=this.end,h=t.end;Gr.subVectors(c,a),Hr.subVectors(h,l),od.subVectors(a,l);let u=Gr.dot(Gr),f=Hr.dot(Hr),d=Hr.dot(od);if(u<=i&&f<=i)return e.copy(a),n.copy(l),e.sub(n),e.dot(e);if(u<=i)r=0,o=d/f,o=Yt(o,0,1);else{let p=Gr.dot(od);if(f<=i)o=0,r=Yt(-p/u,0,1);else{let x=Gr.dot(Hr),g=u*f-x*x;g!==0?r=Yt((x*d-p*f)/g,0,1):r=0,o=(x*r+d)/f,o<0?(o=0,r=Yt(-p/u,0,1)):o>1&&(o=1,r=Yt((x-p)/u,0,1))}}return e.copy(a).add(Gr.multiplyScalar(r)),n.copy(l).add(Hr.multiplyScalar(o)),e.sub(n),e.dot(e)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}},mm=new P,pu=class extends ue{constructor(t,e){super(),this.light=t,this.matrixAutoUpdate=!1,this.color=e,this.type="SpotLightHelper";let n=new Wt,i=[0,0,0,0,0,1,0,0,0,1,0,1,0,0,0,-1,0,1,0,0,0,0,1,1,0,0,0,0,-1,1];for(let o=0,a=1,l=32;o<l;o++,a++){let c=o/l*Math.PI*2,h=a/l*Math.PI*2;i.push(Math.cos(c),Math.sin(c),1,Math.cos(h),Math.sin(h),1)}n.setAttribute("position",new Lt(i,3));let r=new Je({fog:!1,toneMapped:!1});this.cone=new Dn(n,r),this.add(this.cone),this.update()}dispose(){this.cone.geometry.dispose(),this.cone.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),this.parent?(this.parent.updateWorldMatrix(!0),this.matrix.copy(this.parent.matrixWorld).invert().multiply(this.light.matrixWorld)):this.matrix.copy(this.light.matrixWorld),this.matrixWorld.copy(this.light.matrixWorld);let t=this.light.distance?this.light.distance:1e3,e=t*Math.tan(this.light.angle);this.cone.scale.set(e,e,t),mm.setFromMatrixPosition(this.light.target.matrixWorld),this.cone.lookAt(mm),this.color!==void 0?this.cone.material.color.set(this.color):this.cone.material.color.copy(this.light.color)}},es=new P,vh=new Ht,ad=new Ht,mu=class extends Dn{constructor(t){let e=mg(t),n=new Wt,i=[],r=[];for(let c=0;c<e.length;c++){let h=e[c];h.parent&&h.parent.isBone&&(i.push(0,0,0),i.push(0,0,0),r.push(0,0,0),r.push(0,0,0))}n.setAttribute("position",new Lt(i,3)),n.setAttribute("color",new Lt(r,3));let o=new Je({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0});super(n,o),this.isSkeletonHelper=!0,this.type="SkeletonHelper",this.root=t,this.bones=e,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1;let a=new _t(255),l=new _t(65280);this.setColors(a,l)}updateMatrixWorld(t){let e=this.bones,n=this.geometry,i=n.getAttribute("position");ad.copy(this.root.matrixWorld).invert();for(let r=0,o=0;r<e.length;r++){let a=e[r];a.parent&&a.parent.isBone&&(vh.multiplyMatrices(ad,a.matrixWorld),es.setFromMatrixPosition(vh),i.setXYZ(o,es.x,es.y,es.z),vh.multiplyMatrices(ad,a.parent.matrixWorld),es.setFromMatrixPosition(vh),i.setXYZ(o+1,es.x,es.y,es.z),o+=2)}n.getAttribute("position").needsUpdate=!0,super.updateMatrixWorld(t)}setColors(t,e){let i=this.geometry.getAttribute("color");for(let r=0;r<i.count;r+=2)i.setXYZ(r,t.r,t.g,t.b),i.setXYZ(r+1,e.r,e.g,e.b);return i.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}};function mg(s){let t=[];s.isBone===!0&&t.push(s);for(let e=0;e<s.children.length;e++)t.push(...mg(s.children[e]));return t}var gu=class extends ce{constructor(t,e,n){let i=new ri(e,4,2),r=new on({wireframe:!0,fog:!1,toneMapped:!1});super(i,r),this.light=t,this.color=n,this.type="PointLightHelper",this.matrix=this.light.matrixWorld,this.matrixAutoUpdate=!1,this.update()}dispose(){this.geometry.dispose(),this.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.color!==void 0?this.material.color.set(this.color):this.material.color.copy(this.light.color)}},bv=new P,gm=new _t,xm=new _t,xu=class extends ue{constructor(t,e,n){super(),this.light=t,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="HemisphereLightHelper";let i=new mo(e);i.rotateY(Math.PI*.5),this.material=new on({wireframe:!0,fog:!1,toneMapped:!1}),this.color===void 0&&(this.material.vertexColors=!0);let r=i.getAttribute("position"),o=new Float32Array(r.count*3);i.setAttribute("color",new ie(o,3)),this.add(new ce(i,this.material)),this.update()}dispose(){this.children[0].geometry.dispose(),this.children[0].material.dispose()}update(){let t=this.children[0];if(this.color!==void 0)this.material.color.set(this.color);else{let e=t.geometry.getAttribute("color");gm.copy(this.light.color),xm.copy(this.light.groundColor);for(let n=0,i=e.count;n<i;n++){let r=n<i/2?gm:xm;e.setXYZ(n,r.r,r.g,r.b)}e.needsUpdate=!0}this.light.updateWorldMatrix(!0,!1),t.lookAt(bv.setFromMatrixPosition(this.light.matrixWorld).negate())}},yu=class extends Dn{constructor(t=10,e=10,n=4473924,i=8947848){n=new _t(n),i=new _t(i);let r=e/2,o=t/e,a=t/2,l=[],c=[];for(let f=0,d=0,p=-a;f<=e;f++,p+=o){l.push(-a,0,p,a,0,p),l.push(p,0,-a,p,0,a);let x=f===r?n:i;x.toArray(c,d),d+=3,x.toArray(c,d),d+=3,x.toArray(c,d),d+=3,x.toArray(c,d),d+=3}let h=new Wt;h.setAttribute("position",new Lt(l,3)),h.setAttribute("color",new Lt(c,3));let u=new Je({vertexColors:!0,toneMapped:!1});super(h,u),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}},vu=class extends Dn{constructor(t=10,e=16,n=8,i=64,r=4473924,o=8947848){r=new _t(r),o=new _t(o);let a=[],l=[];if(e>1)for(let u=0;u<e;u++){let f=u/e*(Math.PI*2),d=Math.sin(f)*t,p=Math.cos(f)*t;a.push(0,0,0),a.push(d,0,p);let x=u&1?r:o;l.push(x.r,x.g,x.b),l.push(x.r,x.g,x.b)}for(let u=0;u<n;u++){let f=u&1?r:o,d=t-t/n*u;for(let p=0;p<i;p++){let x=p/i*(Math.PI*2),g=Math.sin(x)*d,m=Math.cos(x)*d;a.push(g,0,m),l.push(f.r,f.g,f.b),x=(p+1)/i*(Math.PI*2),g=Math.sin(x)*d,m=Math.cos(x)*d,a.push(g,0,m),l.push(f.r,f.g,f.b)}}let c=new Wt;c.setAttribute("position",new Lt(a,3)),c.setAttribute("color",new Lt(l,3));let h=new Je({vertexColors:!0,toneMapped:!1});super(c,h),this.type="PolarGridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}},ym=new P,_h=new P,vm=new P,_u=class extends ue{constructor(t,e,n){super(),this.light=t,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="DirectionalLightHelper",e===void 0&&(e=1);let i=new Wt;i.setAttribute("position",new Lt([-e,e,0,e,e,0,e,-e,0,-e,-e,0,-e,e,0],3));let r=new Je({fog:!1,toneMapped:!1});this.lightPlane=new ii(i,r),this.add(this.lightPlane),i=new Wt,i.setAttribute("position",new Lt([0,0,0,0,0,1],3)),this.targetLine=new ii(i,r),this.add(this.targetLine),this.update()}dispose(){this.lightPlane.geometry.dispose(),this.lightPlane.material.dispose(),this.targetLine.geometry.dispose(),this.targetLine.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),ym.setFromMatrixPosition(this.light.matrixWorld),_h.setFromMatrixPosition(this.light.target.matrixWorld),vm.subVectors(_h,ym),this.lightPlane.lookAt(_h),this.color!==void 0?(this.lightPlane.material.color.set(this.color),this.targetLine.material.color.set(this.color)):(this.lightPlane.material.color.copy(this.light.color),this.targetLine.material.color.copy(this.light.color)),this.targetLine.lookAt(_h),this.targetLine.scale.z=vm.length()}},Mh=new P,De=new Ws,Mu=class extends Dn{constructor(t){let e=new Wt,n=new Je({color:16777215,vertexColors:!0,toneMapped:!1}),i=[],r=[],o={};a("n1","n2"),a("n2","n4"),a("n4","n3"),a("n3","n1"),a("f1","f2"),a("f2","f4"),a("f4","f3"),a("f3","f1"),a("n1","f1"),a("n2","f2"),a("n3","f3"),a("n4","f4"),a("p","n1"),a("p","n2"),a("p","n3"),a("p","n4"),a("u1","u2"),a("u2","u3"),a("u3","u1"),a("c","t"),a("p","c"),a("cn1","cn2"),a("cn3","cn4"),a("cf1","cf2"),a("cf3","cf4");function a(p,x){l(p),l(x)}function l(p){i.push(0,0,0),r.push(0,0,0),o[p]===void 0&&(o[p]=[]),o[p].push(i.length/3-1)}e.setAttribute("position",new Lt(i,3)),e.setAttribute("color",new Lt(r,3)),super(e,n),this.type="CameraHelper",this.camera=t,this.camera.updateProjectionMatrix&&this.camera.updateProjectionMatrix(),this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.pointMap=o,this.update();let c=new _t(16755200),h=new _t(16711680),u=new _t(43775),f=new _t(16777215),d=new _t(3355443);this.setColors(c,h,u,f,d)}setColors(t,e,n,i,r){let a=this.geometry.getAttribute("color");return a.setXYZ(0,t.r,t.g,t.b),a.setXYZ(1,t.r,t.g,t.b),a.setXYZ(2,t.r,t.g,t.b),a.setXYZ(3,t.r,t.g,t.b),a.setXYZ(4,t.r,t.g,t.b),a.setXYZ(5,t.r,t.g,t.b),a.setXYZ(6,t.r,t.g,t.b),a.setXYZ(7,t.r,t.g,t.b),a.setXYZ(8,t.r,t.g,t.b),a.setXYZ(9,t.r,t.g,t.b),a.setXYZ(10,t.r,t.g,t.b),a.setXYZ(11,t.r,t.g,t.b),a.setXYZ(12,t.r,t.g,t.b),a.setXYZ(13,t.r,t.g,t.b),a.setXYZ(14,t.r,t.g,t.b),a.setXYZ(15,t.r,t.g,t.b),a.setXYZ(16,t.r,t.g,t.b),a.setXYZ(17,t.r,t.g,t.b),a.setXYZ(18,t.r,t.g,t.b),a.setXYZ(19,t.r,t.g,t.b),a.setXYZ(20,t.r,t.g,t.b),a.setXYZ(21,t.r,t.g,t.b),a.setXYZ(22,t.r,t.g,t.b),a.setXYZ(23,t.r,t.g,t.b),a.setXYZ(24,e.r,e.g,e.b),a.setXYZ(25,e.r,e.g,e.b),a.setXYZ(26,e.r,e.g,e.b),a.setXYZ(27,e.r,e.g,e.b),a.setXYZ(28,e.r,e.g,e.b),a.setXYZ(29,e.r,e.g,e.b),a.setXYZ(30,e.r,e.g,e.b),a.setXYZ(31,e.r,e.g,e.b),a.setXYZ(32,n.r,n.g,n.b),a.setXYZ(33,n.r,n.g,n.b),a.setXYZ(34,n.r,n.g,n.b),a.setXYZ(35,n.r,n.g,n.b),a.setXYZ(36,n.r,n.g,n.b),a.setXYZ(37,n.r,n.g,n.b),a.setXYZ(38,i.r,i.g,i.b),a.setXYZ(39,i.r,i.g,i.b),a.setXYZ(40,r.r,r.g,r.b),a.setXYZ(41,r.r,r.g,r.b),a.setXYZ(42,r.r,r.g,r.b),a.setXYZ(43,r.r,r.g,r.b),a.setXYZ(44,r.r,r.g,r.b),a.setXYZ(45,r.r,r.g,r.b),a.setXYZ(46,r.r,r.g,r.b),a.setXYZ(47,r.r,r.g,r.b),a.setXYZ(48,r.r,r.g,r.b),a.setXYZ(49,r.r,r.g,r.b),a.needsUpdate=!0,this}update(){let t=this.geometry,e=this.pointMap,n=1,i=1,r,o;if(De.projectionMatrixInverse.copy(this.camera.projectionMatrixInverse),this.camera.reversedDepth===!0)r=1,o=0;else if(this.camera.coordinateSystem===vn)r=-1,o=1;else if(this.camera.coordinateSystem===ks)r=0,o=1;else throw new Error("THREE.CameraHelper.update(): Invalid coordinate system: "+this.camera.coordinateSystem);Be("c",e,t,De,0,0,r),Be("t",e,t,De,0,0,o),Be("n1",e,t,De,-n,-i,r),Be("n2",e,t,De,n,-i,r),Be("n3",e,t,De,-n,i,r),Be("n4",e,t,De,n,i,r),Be("f1",e,t,De,-n,-i,o),Be("f2",e,t,De,n,-i,o),Be("f3",e,t,De,-n,i,o),Be("f4",e,t,De,n,i,o),Be("u1",e,t,De,n*.7,i*1.1,r),Be("u2",e,t,De,-n*.7,i*1.1,r),Be("u3",e,t,De,0,i*2,r),Be("cf1",e,t,De,-n,0,o),Be("cf2",e,t,De,n,0,o),Be("cf3",e,t,De,0,-i,o),Be("cf4",e,t,De,0,i,o),Be("cn1",e,t,De,-n,0,r),Be("cn2",e,t,De,n,0,r),Be("cn3",e,t,De,0,-i,r),Be("cn4",e,t,De,0,i,r),t.getAttribute("position").needsUpdate=!0}dispose(){this.geometry.dispose(),this.material.dispose()}};function Be(s,t,e,n,i,r,o){Mh.set(i,r,o).unproject(n);let a=t[s];if(a!==void 0){let l=e.getAttribute("position");for(let c=0,h=a.length;c<h;c++)l.setXYZ(a[c],Mh.x,Mh.y,Mh.z)}}var bh=new Ge,bu=class extends Dn{constructor(t,e=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=new Float32Array(24),r=new Wt;r.setIndex(new ie(n,1)),r.setAttribute("position",new ie(i,3)),super(r,new Je({color:e,toneMapped:!1})),this.object=t,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(){if(this.object!==void 0&&bh.setFromObject(this.object),bh.isEmpty())return;let t=bh.min,e=bh.max,n=this.geometry.attributes.position,i=n.array;i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=t.x,i[4]=e.y,i[5]=e.z,i[6]=t.x,i[7]=t.y,i[8]=e.z,i[9]=e.x,i[10]=t.y,i[11]=e.z,i[12]=e.x,i[13]=e.y,i[14]=t.z,i[15]=t.x,i[16]=e.y,i[17]=t.z,i[18]=t.x,i[19]=t.y,i[20]=t.z,i[21]=e.x,i[22]=t.y,i[23]=t.z,n.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(t){return this.object=t,this.update(),this}copy(t,e){return super.copy(t,e),this.object=t.object,this}dispose(){this.geometry.dispose(),this.material.dispose()}},Su=class extends Dn{constructor(t,e=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],r=new Wt;r.setIndex(new ie(n,1)),r.setAttribute("position",new Lt(i,3)),super(r,new Je({color:e,toneMapped:!1})),this.box=t,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(t){let e=this.box;e.isEmpty()||(e.getCenter(this.position),e.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(t))}dispose(){this.geometry.dispose(),this.material.dispose()}},wu=class extends ii{constructor(t,e=1,n=16776960){let i=n,r=[1,-1,0,-1,1,0,-1,-1,0,1,1,0,-1,1,0,-1,-1,0,1,-1,0,1,1,0],o=new Wt;o.setAttribute("position",new Lt(r,3)),o.computeBoundingSphere(),super(o,new Je({color:i,toneMapped:!1})),this.type="PlaneHelper",this.plane=t,this.size=e;let a=[1,1,0,-1,1,0,-1,-1,0,1,1,0,-1,-1,0,1,-1,0],l=new Wt;l.setAttribute("position",new Lt(a,3)),l.computeBoundingSphere(),this.add(new ce(l,new on({color:i,opacity:.2,transparent:!0,depthWrite:!1,toneMapped:!1})))}updateMatrixWorld(t){this.position.set(0,0,0),this.scale.set(.5*this.size,.5*this.size,1),this.lookAt(this.plane.normal),this.translateZ(-this.plane.constant),super.updateMatrixWorld(t)}dispose(){this.geometry.dispose(),this.material.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}},_m=new P,Sh,ld,Tu=class extends ue{constructor(t=new P(0,0,1),e=new P(0,0,0),n=1,i=16776960,r=n*.2,o=r*.2){super(),this.type="ArrowHelper",Sh===void 0&&(Sh=new Wt,Sh.setAttribute("position",new Lt([0,0,0,0,1,0],3)),ld=new ao(.5,1,5,1),ld.translate(0,-.5,0)),this.position.copy(e),this.line=new ii(Sh,new Je({color:i,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new ce(ld,new on({color:i,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(t),this.setLength(n,r,o)}setDirection(t){if(t.y>.99999)this.quaternion.set(0,0,0,1);else if(t.y<-.99999)this.quaternion.set(1,0,0,0);else{_m.set(t.z,0,-t.x).normalize();let e=Math.acos(t.y);this.quaternion.setFromAxisAngle(_m,e)}}setLength(t,e=t*.2,n=e*.2){this.line.scale.set(1,Math.max(1e-4,t-e),1),this.line.updateMatrix(),this.cone.scale.set(n,e,n),this.cone.position.y=t,this.cone.updateMatrix()}setColor(t){this.line.material.color.set(t),this.cone.material.color.set(t)}copy(t){return super.copy(t,!1),this.line.copy(t.line),this.cone.copy(t.cone),this}dispose(){this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}},Au=class extends Dn{constructor(t=1){let e=[0,0,0,t,0,0,0,0,0,0,t,0,0,0,0,0,0,t],n=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],i=new Wt;i.setAttribute("position",new Lt(e,3)),i.setAttribute("color",new Lt(n,3));let r=new Je({vertexColors:!0,toneMapped:!1});super(i,r),this.type="AxesHelper"}setColors(t,e,n){let i=new _t,r=this.geometry.attributes.color.array;return i.set(t),i.toArray(r,0),i.toArray(r,3),i.set(e),i.toArray(r,6),i.toArray(r,9),i.set(n),i.toArray(r,12),i.toArray(r,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}},Eu=class{constructor(){this.type="ShapePath",this.color=new _t,this.subPaths=[],this.currentPath=null}moveTo(t,e){return this.currentPath=new Ks,this.subPaths.push(this.currentPath),this.currentPath.moveTo(t,e),this}lineTo(t,e){return this.currentPath.lineTo(t,e),this}quadraticCurveTo(t,e,n,i){return this.currentPath.quadraticCurveTo(t,e,n,i),this}bezierCurveTo(t,e,n,i,r,o){return this.currentPath.bezierCurveTo(t,e,n,i,r,o),this}splineThru(t){return this.currentPath.splineThru(t),this}toShapes(t){function e(m){let v=[];for(let _=0,y=m.length;_<y;_++){let M=m[_],S=new mi;S.curves=M.curves,v.push(S)}return v}function n(m,v){let _=v.length,y=!1;for(let M=_-1,S=0;S<_;M=S++){let w=v[M],A=v[S],b=A.x-w.x,E=A.y-w.y;if(Math.abs(E)>Number.EPSILON){if(E<0&&(w=v[S],b=-b,A=v[M],E=-E),m.y<w.y||m.y>A.y)continue;if(m.y===w.y){if(m.x===w.x)return!0}else{let R=E*(m.x-w.x)-b*(m.y-w.y);if(R===0)return!0;if(R<0)continue;y=!y}}else{if(m.y!==w.y)continue;if(A.x<=m.x&&m.x<=w.x||w.x<=m.x&&m.x<=A.x)return!0}}return y}let i=Wn.isClockWise,r=this.subPaths;if(r.length===0)return[];let o,a,l,c=[];if(r.length===1)return a=r[0],l=new mi,l.curves=a.curves,c.push(l),c;let h=!i(r[0].getPoints());h=t?!h:h;let u=[],f=[],d=[],p=0,x;f[p]=void 0,d[p]=[];for(let m=0,v=r.length;m<v;m++)a=r[m],x=a.getPoints(),o=i(x),o=t?!o:o,o?(!h&&f[p]&&p++,f[p]={s:new mi,p:x},f[p].s.curves=a.curves,h&&p++,d[p]=[]):d[p].push({h:a,p:x[0]});if(!f[0])return e(r);if(f.length>1){let m=!1,v=0;for(let _=0,y=f.length;_<y;_++)u[_]=[];for(let _=0,y=f.length;_<y;_++){let M=d[_];for(let S=0;S<M.length;S++){let w=M[S],A=!0;for(let b=0;b<f.length;b++)n(w.p,f[b].p)&&(_!==b&&v++,A?(A=!1,u[b].push(w)):m=!0);A&&u[_].push(w)}}v>0&&m===!1&&(d=u)}let g;for(let m=0,v=f.length;m<v;m++){l=f[m].s,c.push(l),g=d[m];for(let _=0,y=g.length;_<y;_++)l.holes.push(g[_].h)}return c}},Cu=class extends Pn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){if(t===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function Sv(s,t){let e=s.image&&s.image.width?s.image.width/s.image.height:1;return e>t?(s.repeat.x=1,s.repeat.y=e/t,s.offset.x=0,s.offset.y=(1-s.repeat.y)/2):(s.repeat.x=t/e,s.repeat.y=1,s.offset.x=(1-s.repeat.x)/2,s.offset.y=0),s}function wv(s,t){let e=s.image&&s.image.width?s.image.width/s.image.height:1;return e>t?(s.repeat.x=t/e,s.repeat.y=1,s.offset.x=(1-s.repeat.x)/2,s.offset.y=0):(s.repeat.x=1,s.repeat.y=e/t,s.offset.x=0,s.offset.y=(1-s.repeat.y)/2),s}function Tv(s){return s.repeat.x=1,s.repeat.y=1,s.offset.x=0,s.offset.y=0,s}function Yu(s,t,e,n){let i=Av(n);switch(e){case zu:return s*t;case Fl:return s*t/i.components*i.byteLength;case Co:return s*t/i.components*i.byteLength;case Gu:return s*t*2/i.components*i.byteLength;case Nl:return s*t*2/i.components*i.byteLength;case Vu:return s*t*3/i.components*i.byteLength;case rn:return s*t*4/i.components*i.byteLength;case Bl:return s*t*4/i.components*i.byteLength;case Ro:case Io:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Po:case Lo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ol:case Vl:return Math.max(s,16)*Math.max(t,8)/4;case kl:case zl:return Math.max(s,8)*Math.max(t,8)/2;case Gl:case Hl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Wl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Xl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ql:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Yl:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Zl:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case $l:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Jl:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Kl:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case jl:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Ql:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case tc:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case ec:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case nc:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case ic:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case sc:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case rc:case oc:case ac:return Math.ceil(s/4)*Math.ceil(t/4)*16;case lc:case cc:return Math.ceil(s/4)*Math.ceil(t/4)*8;case hc:case uc:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Av(s){switch(s){case qn:case Nu:return{byteLength:1,components:1};case ir:case Bu:case sr:return{byteLength:2,components:1};case Dl:case Ul:return{byteLength:2,components:4};case wi:case Ll:case dn:return{byteLength:4,components:1};case ku:case Ou:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}var Ru=class{static contain(t,e){return Sv(t,e)}static cover(t,e){return wv(t,e)}static fill(t){return Tv(t)}static getByteLength(t,e,n,i){return Yu(t,e,n,i)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Og(){let s=null,t=!1,e=null,n=null;function i(r,o){e(r,o),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Ev(s){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=s.createBuffer();s.bindBuffer(l,f),s.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=s.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=s.SHORT;else if(c instanceof Uint32Array)d=s.UNSIGNED_INT;else if(c instanceof Int32Array)d=s.INT;else if(c instanceof Int8Array)d=s.BYTE;else if(c instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(s.bindBuffer(c,a),u.length===0)s.bufferSubData(c,0,h);else{u.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<u.length;d++){let p=u[f],x=u[d];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,p=u.length;d<p;d++){let x=u[d];s.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(s.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}var Cv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Rv=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Iv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Pv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Lv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Dv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Uv=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Fv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Nv=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Bv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,kv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ov=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,zv=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Vv=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Gv=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Hv=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Wv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Xv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,qv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Yv=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Zv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,$v=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Jv=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Kv=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,jv=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Qv=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,t_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,e_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,n_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,i_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,s_="gl_FragColor = linearToOutputTexel( gl_FragColor );",r_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,o_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,a_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,l_=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,c_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,h_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,u_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,f_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,d_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,p_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,m_=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,g_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,x_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,y_=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,v_=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,__=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,M_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,b_=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,S_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,w_=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,T_=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,A_=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,E_=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,C_=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,R_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,I_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,P_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,L_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,D_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,U_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,F_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,N_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,B_=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,k_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,O_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,z_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,V_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,G_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,H_=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,W_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,X_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,q_=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Y_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Z_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,J_=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,K_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,j_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Q_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,tM=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,eM=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,nM=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,iM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,sM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,rM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,oM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,aM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,lM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,cM=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,hM=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,uM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,fM=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,dM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,pM=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,mM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,gM=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,xM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,yM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,vM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,_M=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,MM=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,bM=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,SM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,wM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,TM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,AM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,EM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,CM=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,RM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,IM=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,PM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,LM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,DM=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,UM=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,FM=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,NM=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,BM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,kM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,OM=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,zM=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,VM=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,GM=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,HM=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,WM=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,XM=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,qM=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,YM=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,ZM=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,$M=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,JM=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,KM=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,jM=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,QM=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,t2=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,e2=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,n2=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,i2=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,s2=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,r2=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,o2=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Qt={alphahash_fragment:Cv,alphahash_pars_fragment:Rv,alphamap_fragment:Iv,alphamap_pars_fragment:Pv,alphatest_fragment:Lv,alphatest_pars_fragment:Dv,aomap_fragment:Uv,aomap_pars_fragment:Fv,batching_pars_vertex:Nv,batching_vertex:Bv,begin_vertex:kv,beginnormal_vertex:Ov,bsdfs:zv,iridescence_fragment:Vv,bumpmap_pars_fragment:Gv,clipping_planes_fragment:Hv,clipping_planes_pars_fragment:Wv,clipping_planes_pars_vertex:Xv,clipping_planes_vertex:qv,color_fragment:Yv,color_pars_fragment:Zv,color_pars_vertex:$v,color_vertex:Jv,common:Kv,cube_uv_reflection_fragment:jv,defaultnormal_vertex:Qv,displacementmap_pars_vertex:t_,displacementmap_vertex:e_,emissivemap_fragment:n_,emissivemap_pars_fragment:i_,colorspace_fragment:s_,colorspace_pars_fragment:r_,envmap_fragment:o_,envmap_common_pars_fragment:a_,envmap_pars_fragment:l_,envmap_pars_vertex:c_,envmap_physical_pars_fragment:__,envmap_vertex:h_,fog_vertex:u_,fog_pars_vertex:f_,fog_fragment:d_,fog_pars_fragment:p_,gradientmap_pars_fragment:m_,lightmap_pars_fragment:g_,lights_lambert_fragment:x_,lights_lambert_pars_fragment:y_,lights_pars_begin:v_,lights_toon_fragment:M_,lights_toon_pars_fragment:b_,lights_phong_fragment:S_,lights_phong_pars_fragment:w_,lights_physical_fragment:T_,lights_physical_pars_fragment:A_,lights_fragment_begin:E_,lights_fragment_maps:C_,lights_fragment_end:R_,logdepthbuf_fragment:I_,logdepthbuf_pars_fragment:P_,logdepthbuf_pars_vertex:L_,logdepthbuf_vertex:D_,map_fragment:U_,map_pars_fragment:F_,map_particle_fragment:N_,map_particle_pars_fragment:B_,metalnessmap_fragment:k_,metalnessmap_pars_fragment:O_,morphinstance_vertex:z_,morphcolor_vertex:V_,morphnormal_vertex:G_,morphtarget_pars_vertex:H_,morphtarget_vertex:W_,normal_fragment_begin:X_,normal_fragment_maps:q_,normal_pars_fragment:Y_,normal_pars_vertex:Z_,normal_vertex:$_,normalmap_pars_fragment:J_,clearcoat_normal_fragment_begin:K_,clearcoat_normal_fragment_maps:j_,clearcoat_pars_fragment:Q_,iridescence_pars_fragment:tM,opaque_fragment:eM,packing:nM,premultiplied_alpha_fragment:iM,project_vertex:sM,dithering_fragment:rM,dithering_pars_fragment:oM,roughnessmap_fragment:aM,roughnessmap_pars_fragment:lM,shadowmap_pars_fragment:cM,shadowmap_pars_vertex:hM,shadowmap_vertex:uM,shadowmask_pars_fragment:fM,skinbase_vertex:dM,skinning_pars_vertex:pM,skinning_vertex:mM,skinnormal_vertex:gM,specularmap_fragment:xM,specularmap_pars_fragment:yM,tonemapping_fragment:vM,tonemapping_pars_fragment:_M,transmission_fragment:MM,transmission_pars_fragment:bM,uv_pars_fragment:SM,uv_pars_vertex:wM,uv_vertex:TM,worldpos_vertex:AM,background_vert:EM,background_frag:CM,backgroundCube_vert:RM,backgroundCube_frag:IM,cube_vert:PM,cube_frag:LM,depth_vert:DM,depth_frag:UM,distanceRGBA_vert:FM,distanceRGBA_frag:NM,equirect_vert:BM,equirect_frag:kM,linedashed_vert:OM,linedashed_frag:zM,meshbasic_vert:VM,meshbasic_frag:GM,meshlambert_vert:HM,meshlambert_frag:WM,meshmatcap_vert:XM,meshmatcap_frag:qM,meshnormal_vert:YM,meshnormal_frag:ZM,meshphong_vert:$M,meshphong_frag:JM,meshphysical_vert:KM,meshphysical_frag:jM,meshtoon_vert:QM,meshtoon_frag:t2,points_vert:e2,points_frag:n2,shadow_vert:i2,shadow_frag:s2,sprite_vert:r2,sprite_frag:o2},Ft={common:{diffuse:{value:new _t(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $t}},envmap:{envMap:{value:null},envMapRotation:{value:new $t},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $t},normalScale:{value:new vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new _t(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new _t(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0},uvTransform:{value:new $t}},sprite:{diffuse:{value:new _t(16777215)},opacity:{value:1},center:{value:new vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}}},li={basic:{uniforms:an([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:an([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new _t(0)}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:an([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new _t(0)},specular:{value:new _t(1118481)},shininess:{value:30}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:an([Ft.common,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.roughnessmap,Ft.metalnessmap,Ft.fog,Ft.lights,{emissive:{value:new _t(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:an([Ft.common,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.gradientmap,Ft.fog,Ft.lights,{emissive:{value:new _t(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:an([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:an([Ft.points,Ft.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:an([Ft.common,Ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:an([Ft.common,Ft.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:an([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:an([Ft.sprite,Ft.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new $t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $t}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distanceRGBA:{uniforms:an([Ft.common,Ft.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distanceRGBA_vert,fragmentShader:Qt.distanceRGBA_frag},shadow:{uniforms:an([Ft.lights,Ft.fog,{color:{value:new _t(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};li.physical={uniforms:an([li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $t},clearcoatNormalScale:{value:new vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $t},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $t},sheen:{value:0},sheenColor:{value:new _t(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $t},transmissionSamplerSize:{value:new vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $t},attenuationDistance:{value:0},attenuationColor:{value:new _t(0)},specularColor:{value:new _t(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $t},anisotropyVector:{value:new vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $t}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};var Zu={r:0,b:0,g:0},lr=new Mn,a2=new Ht;function l2(s,t,e,n,i,r,o){let a=new _t(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function p(_){let y=_.isScene===!0?_.background:null;return y&&y.isTexture&&(y=(_.backgroundBlurriness>0?e:t).get(y)),y}function x(_){let y=!1,M=p(_);M===null?m(a,l):M&&M.isColor&&(m(M,1),y=!0);let S=s.xr.getEnvironmentBlendMode();S==="additive"?n.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(_,y){let M=p(y);M&&(M.isCubeTexture||M.mapping===er)?(h===void 0&&(h=new ce(new bn(1,1,1),new We({name:"BackgroundCubeMaterial",uniforms:ar(li.backgroundCube.uniforms),vertexShader:li.backgroundCube.vertexShader,fragmentShader:li.backgroundCube.fragmentShader,side:Ce,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,w,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),lr.copy(y.backgroundRotation),lr.x*=-1,lr.y*=-1,lr.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(lr.y*=-1,lr.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(a2.makeRotationFromEuler(lr)),h.material.toneMapped=oe.getTransfer(M.colorSpace)!==ge,(u!==M||f!==M.version||d!==s.toneMapping)&&(h.material.needsUpdate=!0,u=M,f=M.version,d=s.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new ce(new Gi(2,2),new We({name:"BackgroundMaterial",uniforms:ar(li.background.uniforms),vertexShader:li.background.vertexShader,fragmentShader:li.background.fragmentShader,side:gi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=oe.getTransfer(M.colorSpace)!==ge,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||f!==M.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,u=M,f=M.version,d=s.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function m(_,y){_.getRGB(Zu,mp(s)),n.buffers.color.setClear(Zu.r,Zu.g,Zu.b,y,o)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,y=1){a.set(_),l=y,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,m(a,l)},render:x,addToRenderList:g,dispose:v}}function c2(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null),r=i,o=!1;function a(E,R,L,Y,V){let G=!1,z=u(Y,L,R);r!==z&&(r=z,c(r.object)),G=d(E,Y,L,V),G&&p(E,Y,L,V),V!==null&&t.update(V,s.ELEMENT_ARRAY_BUFFER),(G||o)&&(o=!1,y(E,R,L,Y),V!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return s.createVertexArray()}function c(E){return s.bindVertexArray(E)}function h(E){return s.deleteVertexArray(E)}function u(E,R,L){let Y=L.wireframe===!0,V=n[E.id];V===void 0&&(V={},n[E.id]=V);let G=V[R.id];G===void 0&&(G={},V[R.id]=G);let z=G[Y];return z===void 0&&(z=f(l()),G[Y]=z),z}function f(E){let R=[],L=[],Y=[];for(let V=0;V<e;V++)R[V]=0,L[V]=0,Y[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:L,attributeDivisors:Y,object:E,attributes:{},index:null}}function d(E,R,L,Y){let V=r.attributes,G=R.attributes,z=0,W=L.getAttributes();for(let U in W)if(W[U].location>=0){let j=V[U],et=G[U];if(et===void 0&&(U==="instanceMatrix"&&E.instanceMatrix&&(et=E.instanceMatrix),U==="instanceColor"&&E.instanceColor&&(et=E.instanceColor)),j===void 0||j.attribute!==et||et&&j.data!==et.data)return!0;z++}return r.attributesNum!==z||r.index!==Y}function p(E,R,L,Y){let V={},G=R.attributes,z=0,W=L.getAttributes();for(let U in W)if(W[U].location>=0){let j=G[U];j===void 0&&(U==="instanceMatrix"&&E.instanceMatrix&&(j=E.instanceMatrix),U==="instanceColor"&&E.instanceColor&&(j=E.instanceColor));let et={};et.attribute=j,j&&j.data&&(et.data=j.data),V[U]=et,z++}r.attributes=V,r.attributesNum=z,r.index=Y}function x(){let E=r.newAttributes;for(let R=0,L=E.length;R<L;R++)E[R]=0}function g(E){m(E,0)}function m(E,R){let L=r.newAttributes,Y=r.enabledAttributes,V=r.attributeDivisors;L[E]=1,Y[E]===0&&(s.enableVertexAttribArray(E),Y[E]=1),V[E]!==R&&(s.vertexAttribDivisor(E,R),V[E]=R)}function v(){let E=r.newAttributes,R=r.enabledAttributes;for(let L=0,Y=R.length;L<Y;L++)R[L]!==E[L]&&(s.disableVertexAttribArray(L),R[L]=0)}function _(E,R,L,Y,V,G,z){z===!0?s.vertexAttribIPointer(E,R,L,V,G):s.vertexAttribPointer(E,R,L,Y,V,G)}function y(E,R,L,Y){x();let V=Y.attributes,G=L.getAttributes(),z=R.defaultAttributeValues;for(let W in G){let U=G[W];if(U.location>=0){let Z=V[W];if(Z===void 0&&(W==="instanceMatrix"&&E.instanceMatrix&&(Z=E.instanceMatrix),W==="instanceColor"&&E.instanceColor&&(Z=E.instanceColor)),Z!==void 0){let j=Z.normalized,et=Z.itemSize,ct=t.get(Z);if(ct===void 0)continue;let xt=ct.buffer,X=ct.type,K=ct.bytesPerElement,F=X===s.INT||X===s.UNSIGNED_INT||Z.gpuType===Ll;if(Z.isInterleavedBufferAttribute){let D=Z.data,$=D.stride,Q=Z.offset;if(D.isInstancedInterleavedBuffer){for(let st=0;st<U.locationSize;st++)m(U.location+st,D.meshPerAttribute);E.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=D.meshPerAttribute*D.count)}else for(let st=0;st<U.locationSize;st++)g(U.location+st);s.bindBuffer(s.ARRAY_BUFFER,xt);for(let st=0;st<U.locationSize;st++)_(U.location+st,et/U.locationSize,X,j,$*K,(Q+et/U.locationSize*st)*K,F)}else{if(Z.isInstancedBufferAttribute){for(let D=0;D<U.locationSize;D++)m(U.location+D,Z.meshPerAttribute);E.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let D=0;D<U.locationSize;D++)g(U.location+D);s.bindBuffer(s.ARRAY_BUFFER,xt);for(let D=0;D<U.locationSize;D++)_(U.location+D,et/U.locationSize,X,j,et*K,et/U.locationSize*D*K,F)}}else if(z!==void 0){let j=z[W];if(j!==void 0)switch(j.length){case 2:s.vertexAttrib2fv(U.location,j);break;case 3:s.vertexAttrib3fv(U.location,j);break;case 4:s.vertexAttrib4fv(U.location,j);break;default:s.vertexAttrib1fv(U.location,j)}}}}v()}function M(){A();for(let E in n){let R=n[E];for(let L in R){let Y=R[L];for(let V in Y)h(Y[V].object),delete Y[V];delete R[L]}delete n[E]}}function S(E){if(n[E.id]===void 0)return;let R=n[E.id];for(let L in R){let Y=R[L];for(let V in Y)h(Y[V].object),delete Y[V];delete R[L]}delete n[E.id]}function w(E){for(let R in n){let L=n[R];if(L[E.id]===void 0)continue;let Y=L[E.id];for(let V in Y)h(Y[V].object),delete Y[V];delete L[E.id]}}function A(){b(),o=!0,r!==i&&(r=i,c(r.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:A,resetDefaultState:b,dispose:M,releaseStatesOfGeometry:S,releaseStatesOfProgram:w,initAttributes:x,enableAttribute:g,disableUnusedAttributes:v}}function h2(s,t,e){let n;function i(c){n=c}function r(c,h){s.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(s.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let p=0;p<u;p++)d+=h[p];e.update(d,n,1)}function l(c,h,u,f){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<c.length;p++)o(c[p],h[p],f[p]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let p=0;for(let x=0;x<u;x++)p+=h[x]*f[x];e.update(p,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function u2(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let w=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(w){return!(w!==rn&&n.convert(w)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){let A=w===sr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==qn&&n.convert(w)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==dn&&!A)}function l(w){if(w==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),_=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),M=p>0,S=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:v,maxVaryings:_,maxFragmentUniforms:y,vertexTextures:M,maxSamples:S}}function f2(s){let t=this,e=null,n=0,i=!1,r=!1,o=new Qn,a=new $t,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,m=s.get(u);if(!i||p===null||p.length===0||r&&!g)r?h(null):c();else{let v=r?0:n,_=v*4,y=m.clippingState||null;l.value=y,y=h(p,f,_,d);for(let M=0;M!==_;++M)y[M]=e[M];m.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,p){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=l.value,p!==!0||g===null){let m=d+x*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(g===null||g.length<m)&&(g=new Float32Array(m));for(let _=0,y=d;_!==x;++_,y+=4)o.copy(u[_]).applyMatrix4(v,a),o.normal.toArray(g,y),g[y+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function d2(s){let t=new WeakMap;function e(o,a){return a===To?o.mapping=Si:a===Ao&&(o.mapping=Hi),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===To||a===Ao)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new xa(l.height);return c.fromEquirectangularTexture(s,o),t.set(o,c),o.addEventListener("dispose",i),e(c.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Fo=4,gg=[.125,.215,.35,.446,.526,.582],ur=20,bp=new tr,xg=new _t,Sp=null,wp=0,Tp=0,Ap=!1,hr=(1+Math.sqrt(5))/2,Uo=1/hr,yg=[new P(-hr,Uo,0),new P(hr,Uo,0),new P(-Uo,0,hr),new P(Uo,0,hr),new P(0,hr,-Uo),new P(0,hr,Uo),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],p2=new P,pc=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100,r={}){let{size:o=256,position:a=p2}=r;Sp=this._renderer.getRenderTarget(),wp=this._renderer.getActiveCubeFace(),Tp=this._renderer.getActiveMipmapLevel(),Ap=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,i,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Mg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_g(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Sp,wp,Tp),this._renderer.xr.enabled=Ap,t.scissorTest=!1,$u(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Si||t.mapping===Hi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Sp=this._renderer.getRenderTarget(),wp=this._renderer.getActiveCubeFace(),Tp=this._renderer.getActiveMipmapLevel(),Ap=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Fe,minFilter:Fe,generateMipmaps:!1,type:sr,format:rn,colorSpace:as,depthBuffer:!1},i=vg(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=vg(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=m2(r)),this._blurMaterial=g2(r,t,e)}return i}_compileMaterial(t){let e=new ce(this._lodPlanes[0],t);this._renderer.compile(e,bp)}_sceneToCubeUV(t,e,n,i,r){let l=new Ue(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(xg),u.toneMapping=bi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null));let x=new on({name:"PMREM.Background",side:Ce,depthWrite:!1,depthTest:!1}),g=new ce(new bn,x),m=!1,v=t.background;v?v.isColor&&(x.color.copy(v),t.background=null,m=!0):(x.color.copy(xg),m=!0);for(let _=0;_<6;_++){let y=_%3;y===0?(l.up.set(0,c[_],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[_],r.y,r.z)):y===1?(l.up.set(0,0,c[_]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[_],r.z)):(l.up.set(0,c[_],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[_]));let M=this._cubeSize;$u(i,y*M,_>2?M:0,M,M),u.setRenderTarget(i),m&&u.render(g,l),u.render(t,l)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=v}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===Si||t.mapping===Hi;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Mg()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=_g());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new ce(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;$u(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,bp)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=yg[(i-r-1)%yg.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",r),this._halfBlur(o,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ce(this._lodPlanes[i],c),f=c.uniforms,d=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*ur-1),x=r/p,g=isFinite(r)?1+Math.floor(h*x):ur;g>ur&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ur}`);let m=[],v=0;for(let w=0;w<ur;++w){let A=w/x,b=Math.exp(-A*A/2);m.push(b),w===0?v+=b:w<g&&(v+=2*b)}for(let w=0;w<m.length;w++)m[w]=m[w]/v;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:_}=this;f.dTheta.value=p,f.mipInt.value=_-n;let y=this._sizeLods[i],M=3*y*(i>_-Fo?i-_+Fo:0),S=4*(this._cubeSize-y);$u(e,M,S,3*y,2*y),l.setRenderTarget(e),l.render(u,bp)}};function m2(s){let t=[],e=[],n=[],i=s,r=s-Fo+1+gg.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);e.push(a);let l=1/a;o>s-Fo?l=gg[o-s+Fo-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,p=6,x=3,g=2,m=1,v=new Float32Array(x*p*d),_=new Float32Array(g*p*d),y=new Float32Array(m*p*d);for(let S=0;S<d;S++){let w=S%3*2/3-1,A=S>2?0:-1,b=[w,A,0,w+2/3,A,0,w+2/3,A+1,0,w,A,0,w+2/3,A+1,0,w,A+1,0];v.set(b,x*p*S),_.set(f,g*p*S);let E=[S,S,S,S,S,S];y.set(E,m*p*S)}let M=new Wt;M.setAttribute("position",new ie(v,x)),M.setAttribute("uv",new ie(_,g)),M.setAttribute("faceIndex",new ie(y,m)),t.push(M),i>Fo&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function vg(s,t,e){let n=new Ln(s,t,e);return n.texture.mapping=er,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function $u(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function g2(s,t,e){let n=new Float32Array(ur),i=new P(0,1,0);return new We({name:"SphericalGaussianBlur",defines:{n:ur,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Np(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function _g(){return new We({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Np(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function Mg(){return new We({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Np(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function Np(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function x2(s){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===To||l===Ao,h=l===Si||l===Hi;if(c||h){let u=t.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new pc(s)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&i(d)?(e===null&&(e=new pc(s)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function i(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function y2(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&jr("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function v2(s,t,e,n){let i={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let p in f.attributes)t.remove(f.attributes[p]);f.removeEventListener("dispose",o),delete i[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,e.memory.geometries++),f}function l(u){let f=u.attributes;for(let d in f)t.update(f[d],s.ARRAY_BUFFER)}function c(u){let f=[],d=u.index,p=u.attributes.position,x=0;if(d!==null){let v=d.array;x=d.version;for(let _=0,y=v.length;_<y;_+=3){let M=v[_+0],S=v[_+1],w=v[_+2];f.push(M,S,S,w,w,M)}}else if(p!==void 0){let v=p.array;x=p.version;for(let _=0,y=v.length/3-1;_<y;_+=3){let M=_+0,S=_+1,w=_+2;f.push(M,S,S,w,w,M)}}else return;let g=new(dp(f)?eo:to)(f,1);g.version=x;let m=r.get(u);m&&t.remove(m),r.set(u,g)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function _2(s,t,e){let n;function i(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){s.drawElements(n,d,r,f*o),e.update(d,n,1)}function c(f,d,p){p!==0&&(s.drawElementsInstanced(n,d,r,f*o,p),e.update(d,n,p))}function h(f,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,p);let g=0;for(let m=0;m<p;m++)g+=d[m];e.update(g,n,1)}function u(f,d,p,x){if(p===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<f.length;m++)c(f[m]/o,d[m],x[m]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,x,0,p);let m=0;for(let v=0;v<p;v++)m+=d[v]*x[v];e.update(m,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function M2(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function b2(s,t,e){let n=new WeakMap,i=new le;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let b=function(){w.dispose(),n.delete(a),a.removeEventListener("dispose",b)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],_=0;d===!0&&(_=1),p===!0&&(_=2),x===!0&&(_=3);let y=a.attributes.position.count*_,M=1;y>t.maxTextureSize&&(M=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let S=new Float32Array(y*M*4*u),w=new zs(S,y,M,u);w.type=dn,w.needsUpdate=!0;let A=_*4;for(let E=0;E<u;E++){let R=g[E],L=m[E],Y=v[E],V=y*M*4*E;for(let G=0;G<R.count;G++){let z=G*A;d===!0&&(i.fromBufferAttribute(R,G),S[V+z+0]=i.x,S[V+z+1]=i.y,S[V+z+2]=i.z,S[V+z+3]=0),p===!0&&(i.fromBufferAttribute(L,G),S[V+z+4]=i.x,S[V+z+5]=i.y,S[V+z+6]=i.z,S[V+z+7]=0),x===!0&&(i.fromBufferAttribute(Y,G),S[V+z+8]=i.x,S[V+z+9]=i.y,S[V+z+10]=i.z,S[V+z+11]=Y.itemSize===4?i.w:1)}}f={count:u,texture:w,size:new vt(y,M)},n.set(a,f),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function S2(s,t,e,n){let i=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(i.get(u)!==c&&(t.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;i.get(f)!==c&&(f.update(),i.set(f,c))}return u}function o(){i=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var zg=new ke,bg=new ro(1,1),Vg=new zs,Gg=new Vs,Hg=new ls,Sg=[],wg=[],Tg=new Float32Array(16),Ag=new Float32Array(9),Eg=new Float32Array(4);function Bo(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=Sg[i];if(r===void 0&&(r=new Float32Array(i),Sg[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function Xe(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function qe(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Ku(s,t){let e=wg[t];e===void 0&&(e=new Int32Array(t),wg[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function w2(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function T2(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;s.uniform2fv(this.addr,t),qe(e,t)}}function A2(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Xe(e,t))return;s.uniform3fv(this.addr,t),qe(e,t)}}function E2(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;s.uniform4fv(this.addr,t),qe(e,t)}}function C2(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,n))return;Eg.set(n),s.uniformMatrix2fv(this.addr,!1,Eg),qe(e,n)}}function R2(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,n))return;Ag.set(n),s.uniformMatrix3fv(this.addr,!1,Ag),qe(e,n)}}function I2(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,n))return;Tg.set(n),s.uniformMatrix4fv(this.addr,!1,Tg),qe(e,n)}}function P2(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function L2(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;s.uniform2iv(this.addr,t),qe(e,t)}}function D2(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;s.uniform3iv(this.addr,t),qe(e,t)}}function U2(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;s.uniform4iv(this.addr,t),qe(e,t)}}function F2(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function N2(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;s.uniform2uiv(this.addr,t),qe(e,t)}}function B2(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;s.uniform3uiv(this.addr,t),qe(e,t)}}function k2(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;s.uniform4uiv(this.addr,t),qe(e,t)}}function O2(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(bg.compareFunction=Wu,r=bg):r=zg,e.setTexture2D(t||r,i)}function z2(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Gg,i)}function V2(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Hg,i)}function G2(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Vg,i)}function H2(s){switch(s){case 5126:return w2;case 35664:return T2;case 35665:return A2;case 35666:return E2;case 35674:return C2;case 35675:return R2;case 35676:return I2;case 5124:case 35670:return P2;case 35667:case 35671:return L2;case 35668:case 35672:return D2;case 35669:case 35673:return U2;case 5125:return F2;case 36294:return N2;case 36295:return B2;case 36296:return k2;case 35678:case 36198:case 36298:case 36306:case 35682:return O2;case 35679:case 36299:case 36307:return z2;case 35680:case 36300:case 36308:case 36293:return V2;case 36289:case 36303:case 36311:case 36292:return G2}}function W2(s,t){s.uniform1fv(this.addr,t)}function X2(s,t){let e=Bo(t,this.size,2);s.uniform2fv(this.addr,e)}function q2(s,t){let e=Bo(t,this.size,3);s.uniform3fv(this.addr,e)}function Y2(s,t){let e=Bo(t,this.size,4);s.uniform4fv(this.addr,e)}function Z2(s,t){let e=Bo(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function $2(s,t){let e=Bo(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function J2(s,t){let e=Bo(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function K2(s,t){s.uniform1iv(this.addr,t)}function j2(s,t){s.uniform2iv(this.addr,t)}function Q2(s,t){s.uniform3iv(this.addr,t)}function tb(s,t){s.uniform4iv(this.addr,t)}function eb(s,t){s.uniform1uiv(this.addr,t)}function nb(s,t){s.uniform2uiv(this.addr,t)}function ib(s,t){s.uniform3uiv(this.addr,t)}function sb(s,t){s.uniform4uiv(this.addr,t)}function rb(s,t,e){let n=this.cache,i=t.length,r=Ku(e,i);Xe(n,r)||(s.uniform1iv(this.addr,r),qe(n,r));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||zg,r[o])}function ob(s,t,e){let n=this.cache,i=t.length,r=Ku(e,i);Xe(n,r)||(s.uniform1iv(this.addr,r),qe(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||Gg,r[o])}function ab(s,t,e){let n=this.cache,i=t.length,r=Ku(e,i);Xe(n,r)||(s.uniform1iv(this.addr,r),qe(n,r));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||Hg,r[o])}function lb(s,t,e){let n=this.cache,i=t.length,r=Ku(e,i);Xe(n,r)||(s.uniform1iv(this.addr,r),qe(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||Vg,r[o])}function cb(s){switch(s){case 5126:return W2;case 35664:return X2;case 35665:return q2;case 35666:return Y2;case 35674:return Z2;case 35675:return $2;case 35676:return J2;case 5124:case 35670:return K2;case 35667:case 35671:return j2;case 35668:case 35672:return Q2;case 35669:case 35673:return tb;case 5125:return eb;case 36294:return nb;case 36295:return ib;case 36296:return sb;case 35678:case 36198:case 36298:case 36306:case 35682:return rb;case 35679:case 36299:case 36307:return ob;case 35680:case 36300:case 36308:case 36293:return ab;case 36289:case 36303:case 36311:case 36292:return lb}}var Cp=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=H2(e.type)}},Rp=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=cb(e.type)}},Ip=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(t,e[a.id],n)}}},Ep=/(\w+)(\])?(\[|\.)?/g;function Cg(s,t){s.seq.push(t),s.map[t.id]=t}function hb(s,t,e){let n=s.name,i=n.length;for(Ep.lastIndex=0;;){let r=Ep.exec(n),o=Ep.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){Cg(e,c===void 0?new Cp(a,s,t):new Rp(a,s,t));break}else{let u=e.map[a];u===void 0&&(u=new Ip(a),Cg(e,u)),e=u}}}var No=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=t.getActiveUniform(e,i),o=t.getUniformLocation(e,r.name);hb(r,o,this)}}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function Rg(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var ub=37297,fb=0;function db(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Ig=new $t;function pb(s){oe._getMatrix(Ig,oe.workingColorSpace,s);let t=`mat3( ${Ig.elements.map(e=>e.toFixed(4))} )`;switch(oe.getTransfer(s)){case $r:return[t,"LinearTransferOETF"];case ge:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Pg(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+db(s.getShaderSource(t),a)}else return r}function mb(s,t){let e=pb(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function gb(s,t){let e;switch(t){case Xd:e="Linear";break;case qd:e="Reinhard";break;case Yd:e="Cineon";break;case Zd:e="ACESFilmic";break;case Jd:e="AgX";break;case Kd:e="Neutral";break;case $d:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ju=new P;function xb(){oe.getLuminanceCoefficients(Ju);let s=Ju.x.toFixed(4),t=Ju.y.toFixed(4),e=Ju.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function yb(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(dc).join(`
`)}function vb(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function _b(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function dc(s){return s!==""}function Lg(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Dg(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Mb=/^[ \t]*#include +<([\w\d./]+)>/gm;function Pp(s){return s.replace(Mb,Sb)}var bb=new Map;function Sb(s,t){let e=Qt[t];if(e===void 0){let n=bb.get(t);if(n!==void 0)e=Qt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Pp(e)}var wb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ug(s){return s.replace(wb,Tb)}function Tb(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Fg(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Ab(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Pu?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===wd?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===ai&&(t="SHADOWMAP_TYPE_VSM"),t}function Eb(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Si:case Hi:t="ENVMAP_TYPE_CUBE";break;case er:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Cb(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Hi:t="ENVMAP_MODE_REFRACTION";break}return t}function Rb(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case wo:t="ENVMAP_BLENDING_MULTIPLY";break;case Hd:t="ENVMAP_BLENDING_MIX";break;case Wd:t="ENVMAP_BLENDING_ADD";break}return t}function Ib(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Pb(s,t,e,n){let i=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Ab(e),c=Eb(e),h=Cb(e),u=Rb(e),f=Ib(e),d=yb(e),p=vb(r),x=i.createProgram(),g,m,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(dc).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(dc).join(`
`),m.length>0&&(m+=`
`)):(g=[Fg(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(dc).join(`
`),m=[Fg(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==bi?"#define TONE_MAPPING":"",e.toneMapping!==bi?Qt.tonemapping_pars_fragment:"",e.toneMapping!==bi?gb("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,mb("linearToOutputTexel",e.outputColorSpace),xb(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(dc).join(`
`)),o=Pp(o),o=Lg(o,e),o=Dg(o,e),a=Pp(a),a=Lg(a,e),a=Dg(a,e),o=Ug(o),a=Ug(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===qu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===qu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=v+g+o,y=v+m+a,M=Rg(i,i.VERTEX_SHADER,_),S=Rg(i,i.FRAGMENT_SHADER,y);i.attachShader(x,M),i.attachShader(x,S),e.index0AttributeName!==void 0?i.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function w(R){if(s.debug.checkShaderErrors){let L=i.getProgramInfoLog(x)||"",Y=i.getShaderInfoLog(M)||"",V=i.getShaderInfoLog(S)||"",G=L.trim(),z=Y.trim(),W=V.trim(),U=!0,Z=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(U=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,x,M,S);else{let j=Pg(i,M,"vertex"),et=Pg(i,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+G+`
`+j+`
`+et)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(z===""||W==="")&&(Z=!1);Z&&(R.diagnostics={runnable:U,programLog:G,vertexShader:{log:z,prefix:g},fragmentShader:{log:W,prefix:m}})}i.deleteShader(M),i.deleteShader(S),A=new No(i,x),b=_b(i,x)}let A;this.getUniforms=function(){return A===void 0&&w(this),A};let b;this.getAttributes=function(){return b===void 0&&w(this),b};let E=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(x,ub)),E},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=fb++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=M,this.fragmentShader=S,this}var Lb=0,Lp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Dp(t),e.set(t,n)),n}},Dp=class{constructor(t){this.id=Lb++,this.code=t,this.usedTimes=0}};function Db(s,t,e,n,i,r,o){let a=new Gs,l=new Lp,c=new Set,h=[],u=i.logarithmicDepthBuffer,f=i.vertexTextures,d=i.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return c.add(b),b===0?"uv":`uv${b}`}function g(b,E,R,L,Y){let V=L.fog,G=Y.geometry,z=b.isMeshStandardMaterial?L.environment:null,W=(b.isMeshStandardMaterial?e:t).get(b.envMap||z),U=W&&W.mapping===er?W.image.height:null,Z=p[b.type];b.precision!==null&&(d=i.getMaxPrecision(b.precision),d!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));let j=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,et=j!==void 0?j.length:0,ct=0;G.morphAttributes.position!==void 0&&(ct=1),G.morphAttributes.normal!==void 0&&(ct=2),G.morphAttributes.color!==void 0&&(ct=3);let xt,X,K,F;if(Z){let pe=li[Z];xt=pe.vertexShader,X=pe.fragmentShader}else xt=b.vertexShader,X=b.fragmentShader,l.update(b),K=l.getVertexShaderID(b),F=l.getFragmentShaderID(b);let D=s.getRenderTarget(),$=s.state.buffers.depth.getReversed(),Q=Y.isInstancedMesh===!0,st=Y.isBatchedMesh===!0,gt=!!b.map,bt=!!b.matcap,B=!!W,dt=!!b.aoMap,ut=!!b.lightMap,lt=!!b.bumpMap,ot=!!b.normalMap,wt=!!b.displacementMap,Tt=!!b.emissiveMap,Et=!!b.metalnessMap,Vt=!!b.roughnessMap,O=b.anisotropy>0,C=b.clearcoat>0,T=b.dispersion>0,k=b.iridescence>0,H=b.sheen>0,J=b.transmission>0,N=O&&!!b.anisotropyMap,nt=C&&!!b.clearcoatMap,at=C&&!!b.clearcoatNormalMap,yt=C&&!!b.clearcoatRoughnessMap,mt=k&&!!b.iridescenceMap,rt=k&&!!b.iridescenceThicknessMap,pt=H&&!!b.sheenColorMap,Ut=H&&!!b.sheenRoughnessMap,Pt=!!b.specularMap,It=!!b.specularColorMap,St=!!b.specularIntensityMap,q=J&&!!b.transmissionMap,At=J&&!!b.thicknessMap,Dt=!!b.gradientMap,kt=!!b.alphaMap,Ct=b.alphaTest>0,Mt=!!b.alphaHash,zt=!!b.extensions,Kt=bi;b.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(Kt=s.toneMapping);let Me={shaderID:Z,shaderType:b.type,shaderName:b.name,vertexShader:xt,fragmentShader:X,defines:b.defines,customVertexShaderID:K,customFragmentShaderID:F,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:st,batchingColor:st&&Y._colorsTexture!==null,instancing:Q,instancingColor:Q&&Y.instanceColor!==null,instancingMorph:Q&&Y.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:D===null?s.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:as,alphaToCoverage:!!b.alphaToCoverage,map:gt,matcap:bt,envMap:B,envMapMode:B&&W.mapping,envMapCubeUVHeight:U,aoMap:dt,lightMap:ut,bumpMap:lt,normalMap:ot,displacementMap:f&&wt,emissiveMap:Tt,normalMapObjectSpace:ot&&b.normalMapType===sp,normalMapTangentSpace:ot&&b.normalMapType===Wi,metalnessMap:Et,roughnessMap:Vt,anisotropy:O,anisotropyMap:N,clearcoat:C,clearcoatMap:nt,clearcoatNormalMap:at,clearcoatRoughnessMap:yt,dispersion:T,iridescence:k,iridescenceMap:mt,iridescenceThicknessMap:rt,sheen:H,sheenColorMap:pt,sheenRoughnessMap:Ut,specularMap:Pt,specularColorMap:It,specularIntensityMap:St,transmission:J,transmissionMap:q,thicknessMap:At,gradientMap:Dt,opaque:b.transparent===!1&&b.blending===rs&&b.alphaToCoverage===!1,alphaMap:kt,alphaTest:Ct,alphaHash:Mt,combine:b.combine,mapUv:gt&&x(b.map.channel),aoMapUv:dt&&x(b.aoMap.channel),lightMapUv:ut&&x(b.lightMap.channel),bumpMapUv:lt&&x(b.bumpMap.channel),normalMapUv:ot&&x(b.normalMap.channel),displacementMapUv:wt&&x(b.displacementMap.channel),emissiveMapUv:Tt&&x(b.emissiveMap.channel),metalnessMapUv:Et&&x(b.metalnessMap.channel),roughnessMapUv:Vt&&x(b.roughnessMap.channel),anisotropyMapUv:N&&x(b.anisotropyMap.channel),clearcoatMapUv:nt&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:at&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:yt&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:mt&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:rt&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:pt&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:Ut&&x(b.sheenRoughnessMap.channel),specularMapUv:Pt&&x(b.specularMap.channel),specularColorMapUv:It&&x(b.specularColorMap.channel),specularIntensityMapUv:St&&x(b.specularIntensityMap.channel),transmissionMapUv:q&&x(b.transmissionMap.channel),thicknessMapUv:At&&x(b.thicknessMap.channel),alphaMapUv:kt&&x(b.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(ot||O),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:Y.isPoints===!0&&!!G.attributes.uv&&(gt||kt),fog:!!V,useFog:b.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:$,skinning:Y.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:et,morphTextureStride:ct,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:s.shadowMap.enabled&&R.length>0,shadowMapType:s.shadowMap.type,toneMapping:Kt,decodeVideoTexture:gt&&b.map.isVideoTexture===!0&&oe.getTransfer(b.map.colorSpace)===ge,decodeVideoTextureEmissive:Tt&&b.emissiveMap.isVideoTexture===!0&&oe.getTransfer(b.emissiveMap.colorSpace)===ge,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===je,flipSided:b.side===Ce,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:zt&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(zt&&b.extensions.multiDraw===!0||st)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Me.vertexUv1s=c.has(1),Me.vertexUv2s=c.has(2),Me.vertexUv3s=c.has(3),c.clear(),Me}function m(b){let E=[];if(b.shaderID?E.push(b.shaderID):(E.push(b.customVertexShaderID),E.push(b.customFragmentShaderID)),b.defines!==void 0)for(let R in b.defines)E.push(R),E.push(b.defines[R]);return b.isRawShaderMaterial===!1&&(v(E,b),_(E,b),E.push(s.outputColorSpace)),E.push(b.customProgramCacheKey),E.join()}function v(b,E){b.push(E.precision),b.push(E.outputColorSpace),b.push(E.envMapMode),b.push(E.envMapCubeUVHeight),b.push(E.mapUv),b.push(E.alphaMapUv),b.push(E.lightMapUv),b.push(E.aoMapUv),b.push(E.bumpMapUv),b.push(E.normalMapUv),b.push(E.displacementMapUv),b.push(E.emissiveMapUv),b.push(E.metalnessMapUv),b.push(E.roughnessMapUv),b.push(E.anisotropyMapUv),b.push(E.clearcoatMapUv),b.push(E.clearcoatNormalMapUv),b.push(E.clearcoatRoughnessMapUv),b.push(E.iridescenceMapUv),b.push(E.iridescenceThicknessMapUv),b.push(E.sheenColorMapUv),b.push(E.sheenRoughnessMapUv),b.push(E.specularMapUv),b.push(E.specularColorMapUv),b.push(E.specularIntensityMapUv),b.push(E.transmissionMapUv),b.push(E.thicknessMapUv),b.push(E.combine),b.push(E.fogExp2),b.push(E.sizeAttenuation),b.push(E.morphTargetsCount),b.push(E.morphAttributeCount),b.push(E.numDirLights),b.push(E.numPointLights),b.push(E.numSpotLights),b.push(E.numSpotLightMaps),b.push(E.numHemiLights),b.push(E.numRectAreaLights),b.push(E.numDirLightShadows),b.push(E.numPointLightShadows),b.push(E.numSpotLightShadows),b.push(E.numSpotLightShadowsWithMaps),b.push(E.numLightProbes),b.push(E.shadowMapType),b.push(E.toneMapping),b.push(E.numClippingPlanes),b.push(E.numClipIntersection),b.push(E.depthPacking)}function _(b,E){a.disableAll(),E.supportsVertexTextures&&a.enable(0),E.instancing&&a.enable(1),E.instancingColor&&a.enable(2),E.instancingMorph&&a.enable(3),E.matcap&&a.enable(4),E.envMap&&a.enable(5),E.normalMapObjectSpace&&a.enable(6),E.normalMapTangentSpace&&a.enable(7),E.clearcoat&&a.enable(8),E.iridescence&&a.enable(9),E.alphaTest&&a.enable(10),E.vertexColors&&a.enable(11),E.vertexAlphas&&a.enable(12),E.vertexUv1s&&a.enable(13),E.vertexUv2s&&a.enable(14),E.vertexUv3s&&a.enable(15),E.vertexTangents&&a.enable(16),E.anisotropy&&a.enable(17),E.alphaHash&&a.enable(18),E.batching&&a.enable(19),E.dispersion&&a.enable(20),E.batchingColor&&a.enable(21),E.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),b.push(a.mask)}function y(b){let E=p[b.type],R;if(E){let L=li[E];R=gp.clone(L.uniforms)}else R=b.uniforms;return R}function M(b,E){let R;for(let L=0,Y=h.length;L<Y;L++){let V=h[L];if(V.cacheKey===E){R=V,++R.usedTimes;break}}return R===void 0&&(R=new Pb(s,E,b,r),h.push(R)),R}function S(b){if(--b.usedTimes===0){let E=h.indexOf(b);h[E]=h[h.length-1],h.pop(),b.destroy()}}function w(b){l.remove(b)}function A(){l.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:y,acquireProgram:M,releaseProgram:S,releaseShaderCache:w,programs:h,dispose:A}}function Ub(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function Fb(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Ng(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Bg(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(u,f,d,p,x,g){let m=s[t];return m===void 0?(m={id:u.id,object:u,geometry:f,material:d,groupOrder:p,renderOrder:u.renderOrder,z:x,group:g},s[t]=m):(m.id=u.id,m.object=u,m.geometry=f,m.material=d,m.groupOrder=p,m.renderOrder=u.renderOrder,m.z=x,m.group=g),t++,m}function a(u,f,d,p,x,g){let m=o(u,f,d,p,x,g);d.transmission>0?n.push(m):d.transparent===!0?i.push(m):e.push(m)}function l(u,f,d,p,x,g){let m=o(u,f,d,p,x,g);d.transmission>0?n.unshift(m):d.transparent===!0?i.unshift(m):e.unshift(m)}function c(u,f){e.length>1&&e.sort(u||Fb),n.length>1&&n.sort(f||Ng),i.length>1&&i.sort(f||Ng)}function h(){for(let u=t,f=s.length;u<f;u++){let d=s[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:a,unshift:l,finish:h,sort:c}}function Nb(){let s=new WeakMap;function t(n,i){let r=s.get(n),o;return r===void 0?(o=new Bg,s.set(n,[o])):i>=r.length?(o=new Bg,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function Bb(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new P,color:new _t};break;case"SpotLight":e={position:new P,direction:new P,color:new _t,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new _t,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new _t,groundColor:new _t};break;case"RectAreaLight":e={color:new _t,position:new P,halfWidth:new P,halfHeight:new P};break}return s[t.id]=e,e}}}function kb(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var Ob=0;function zb(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Vb(s){let t=new Bb,e=kb(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new P);let i=new P,r=new Ht,o=new Ht;function a(c){let h=0,u=0,f=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let d=0,p=0,x=0,g=0,m=0,v=0,_=0,y=0,M=0,S=0,w=0;c.sort(zb);for(let b=0,E=c.length;b<E;b++){let R=c[b],L=R.color,Y=R.intensity,V=R.distance,G=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=L.r*Y,u+=L.g*Y,f+=L.b*Y;else if(R.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(R.sh.coefficients[z],Y);w++}else if(R.isDirectionalLight){let z=t.get(R);if(z.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let W=R.shadow,U=e.get(R);U.shadowIntensity=W.intensity,U.shadowBias=W.bias,U.shadowNormalBias=W.normalBias,U.shadowRadius=W.radius,U.shadowMapSize=W.mapSize,n.directionalShadow[d]=U,n.directionalShadowMap[d]=G,n.directionalShadowMatrix[d]=R.shadow.matrix,v++}n.directional[d]=z,d++}else if(R.isSpotLight){let z=t.get(R);z.position.setFromMatrixPosition(R.matrixWorld),z.color.copy(L).multiplyScalar(Y),z.distance=V,z.coneCos=Math.cos(R.angle),z.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),z.decay=R.decay,n.spot[x]=z;let W=R.shadow;if(R.map&&(n.spotLightMap[M]=R.map,M++,W.updateMatrices(R),R.castShadow&&S++),n.spotLightMatrix[x]=W.matrix,R.castShadow){let U=e.get(R);U.shadowIntensity=W.intensity,U.shadowBias=W.bias,U.shadowNormalBias=W.normalBias,U.shadowRadius=W.radius,U.shadowMapSize=W.mapSize,n.spotShadow[x]=U,n.spotShadowMap[x]=G,y++}x++}else if(R.isRectAreaLight){let z=t.get(R);z.color.copy(L).multiplyScalar(Y),z.halfWidth.set(R.width*.5,0,0),z.halfHeight.set(0,R.height*.5,0),n.rectArea[g]=z,g++}else if(R.isPointLight){let z=t.get(R);if(z.color.copy(R.color).multiplyScalar(R.intensity),z.distance=R.distance,z.decay=R.decay,R.castShadow){let W=R.shadow,U=e.get(R);U.shadowIntensity=W.intensity,U.shadowBias=W.bias,U.shadowNormalBias=W.normalBias,U.shadowRadius=W.radius,U.shadowMapSize=W.mapSize,U.shadowCameraNear=W.camera.near,U.shadowCameraFar=W.camera.far,n.pointShadow[p]=U,n.pointShadowMap[p]=G,n.pointShadowMatrix[p]=R.shadow.matrix,_++}n.point[p]=z,p++}else if(R.isHemisphereLight){let z=t.get(R);z.skyColor.copy(R.color).multiplyScalar(Y),z.groundColor.copy(R.groundColor).multiplyScalar(Y),n.hemi[m]=z,m++}}g>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ft.LTC_FLOAT_1,n.rectAreaLTC2=Ft.LTC_FLOAT_2):(n.rectAreaLTC1=Ft.LTC_HALF_1,n.rectAreaLTC2=Ft.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let A=n.hash;(A.directionalLength!==d||A.pointLength!==p||A.spotLength!==x||A.rectAreaLength!==g||A.hemiLength!==m||A.numDirectionalShadows!==v||A.numPointShadows!==_||A.numSpotShadows!==y||A.numSpotMaps!==M||A.numLightProbes!==w)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=y+M-S,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=w,A.directionalLength=d,A.pointLength=p,A.spotLength=x,A.rectAreaLength=g,A.hemiLength=m,A.numDirectionalShadows=v,A.numPointShadows=_,A.numSpotShadows=y,A.numSpotMaps=M,A.numLightProbes=w,n.version=Ob++)}function l(c,h){let u=0,f=0,d=0,p=0,x=0,g=h.matrixWorldInverse;for(let m=0,v=c.length;m<v;m++){let _=c[m];if(_.isDirectionalLight){let y=n.directional[u];y.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(g),u++}else if(_.isSpotLight){let y=n.spot[d];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(g),d++}else if(_.isRectAreaLight){let y=n.rectArea[p];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(g),o.identity(),r.copy(_.matrixWorld),r.premultiply(g),o.extractRotation(r),y.halfWidth.set(_.width*.5,0,0),y.halfHeight.set(0,_.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),p++}else if(_.isPointLight){let y=n.point[f];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(g),f++}else if(_.isHemisphereLight){let y=n.hemi[x];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(g),x++}}}return{setup:a,setupView:l,state:n}}function kg(s){let t=new Vb(s),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Gb(s){let t=new WeakMap;function e(i,r=0){let o=t.get(i),a;return o===void 0?(a=new kg(s),t.set(i,[a])):r>=o.length?(a=new kg(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Hb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Wb=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Xb(s,t,e){let n=new Oi,i=new vt,r=new vt,o=new le,a=new xo({depthPacking:ip}),l=new yo,c={},h=e.maxTextureSize,u={[gi]:Ce,[Ce]:gi,[je]:je},f=new We({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new vt},radius:{value:4}},vertexShader:Hb,fragmentShader:Wb}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new Wt;p.setAttribute("position",new ie(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ce(p,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Pu;let m=this.type;this.render=function(S,w,A){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;let b=s.getRenderTarget(),E=s.getActiveCubeFace(),R=s.getActiveMipmapLevel(),L=s.state;L.setBlending(Mi),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let Y=m!==ai&&this.type===ai,V=m===ai&&this.type!==ai;for(let G=0,z=S.length;G<z;G++){let W=S[G],U=W.shadow;if(U===void 0){console.warn("THREE.WebGLShadowMap:",W,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;i.copy(U.mapSize);let Z=U.getFrameExtents();if(i.multiply(Z),r.copy(U.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/Z.x),i.x=r.x*Z.x,U.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/Z.y),i.y=r.y*Z.y,U.mapSize.y=r.y)),U.map===null||Y===!0||V===!0){let et=this.type!==ai?{minFilter:$e,magFilter:$e}:{};U.map!==null&&U.map.dispose(),U.map=new Ln(i.x,i.y,et),U.map.texture.name=W.name+".shadowMap",U.camera.updateProjectionMatrix()}s.setRenderTarget(U.map),s.clear();let j=U.getViewportCount();for(let et=0;et<j;et++){let ct=U.getViewport(et);o.set(r.x*ct.x,r.y*ct.y,r.x*ct.z,r.y*ct.w),L.viewport(o),U.updateMatrices(W,et),n=U.getFrustum(),y(w,A,U.camera,W,this.type)}U.isPointLightShadow!==!0&&this.type===ai&&v(U,A),U.needsUpdate=!1}m=this.type,g.needsUpdate=!1,s.setRenderTarget(b,E,R)};function v(S,w){let A=t.update(x);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Ln(i.x,i.y)),f.uniforms.shadow_pass.value=S.map.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,s.setRenderTarget(S.mapPass),s.clear(),s.renderBufferDirect(w,null,A,f,x,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,s.setRenderTarget(S.map),s.clear(),s.renderBufferDirect(w,null,A,d,x,null)}function _(S,w,A,b){let E=null,R=A.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(R!==void 0)E=R;else if(E=A.isPointLight===!0?l:a,s.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){let L=E.uuid,Y=w.uuid,V=c[L];V===void 0&&(V={},c[L]=V);let G=V[Y];G===void 0&&(G=E.clone(),V[Y]=G,w.addEventListener("dispose",M)),E=G}if(E.visible=w.visible,E.wireframe=w.wireframe,b===ai?E.side=w.shadowSide!==null?w.shadowSide:w.side:E.side=w.shadowSide!==null?w.shadowSide:u[w.side],E.alphaMap=w.alphaMap,E.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,E.map=w.map,E.clipShadows=w.clipShadows,E.clippingPlanes=w.clippingPlanes,E.clipIntersection=w.clipIntersection,E.displacementMap=w.displacementMap,E.displacementScale=w.displacementScale,E.displacementBias=w.displacementBias,E.wireframeLinewidth=w.wireframeLinewidth,E.linewidth=w.linewidth,A.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let L=s.properties.get(E);L.light=A}return E}function y(S,w,A,b,E){if(S.visible===!1)return;if(S.layers.test(w.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&E===ai)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,S.matrixWorld);let Y=t.update(S),V=S.material;if(Array.isArray(V)){let G=Y.groups;for(let z=0,W=G.length;z<W;z++){let U=G[z],Z=V[U.materialIndex];if(Z&&Z.visible){let j=_(S,Z,b,E);S.onBeforeShadow(s,S,w,A,Y,j,U),s.renderBufferDirect(A,null,Y,j,S,U),S.onAfterShadow(s,S,w,A,Y,j,U)}}}else if(V.visible){let G=_(S,V,b,E);S.onBeforeShadow(s,S,w,A,Y,G,null),s.renderBufferDirect(A,null,Y,G,S,null),S.onAfterShadow(s,S,w,A,Y,G,null)}}let L=S.children;for(let Y=0,V=L.length;Y<V;Y++)y(L[Y],w,A,b,E)}function M(S){S.target.removeEventListener("dispose",M);for(let A in c){let b=c[A],E=S.target.uuid;E in b&&(b[E].dispose(),delete b[E])}}}var qb={[wl]:Tl,[Al]:Rl,[El]:Il,[os]:Cl,[Tl]:wl,[Rl]:Al,[Il]:El,[Cl]:os};function Yb(s,t){function e(){let q=!1,At=new le,Dt=null,kt=new le(0,0,0,0);return{setMask:function(Ct){Dt!==Ct&&!q&&(s.colorMask(Ct,Ct,Ct,Ct),Dt=Ct)},setLocked:function(Ct){q=Ct},setClear:function(Ct,Mt,zt,Kt,Me){Me===!0&&(Ct*=Kt,Mt*=Kt,zt*=Kt),At.set(Ct,Mt,zt,Kt),kt.equals(At)===!1&&(s.clearColor(Ct,Mt,zt,Kt),kt.copy(At))},reset:function(){q=!1,Dt=null,kt.set(-1,0,0,0)}}}function n(){let q=!1,At=!1,Dt=null,kt=null,Ct=null;return{setReversed:function(Mt){if(At!==Mt){let zt=t.get("EXT_clip_control");Mt?zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.ZERO_TO_ONE_EXT):zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.NEGATIVE_ONE_TO_ONE_EXT),At=Mt;let Kt=Ct;Ct=null,this.setClear(Kt)}},getReversed:function(){return At},setTest:function(Mt){Mt?D(s.DEPTH_TEST):$(s.DEPTH_TEST)},setMask:function(Mt){Dt!==Mt&&!q&&(s.depthMask(Mt),Dt=Mt)},setFunc:function(Mt){if(At&&(Mt=qb[Mt]),kt!==Mt){switch(Mt){case wl:s.depthFunc(s.NEVER);break;case Tl:s.depthFunc(s.ALWAYS);break;case Al:s.depthFunc(s.LESS);break;case os:s.depthFunc(s.LEQUAL);break;case El:s.depthFunc(s.EQUAL);break;case Cl:s.depthFunc(s.GEQUAL);break;case Rl:s.depthFunc(s.GREATER);break;case Il:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}kt=Mt}},setLocked:function(Mt){q=Mt},setClear:function(Mt){Ct!==Mt&&(At&&(Mt=1-Mt),s.clearDepth(Mt),Ct=Mt)},reset:function(){q=!1,Dt=null,kt=null,Ct=null,At=!1}}}function i(){let q=!1,At=null,Dt=null,kt=null,Ct=null,Mt=null,zt=null,Kt=null,Me=null;return{setTest:function(pe){q||(pe?D(s.STENCIL_TEST):$(s.STENCIL_TEST))},setMask:function(pe){At!==pe&&!q&&(s.stencilMask(pe),At=pe)},setFunc:function(pe,Ci,fi){(Dt!==pe||kt!==Ci||Ct!==fi)&&(s.stencilFunc(pe,Ci,fi),Dt=pe,kt=Ci,Ct=fi)},setOp:function(pe,Ci,fi){(Mt!==pe||zt!==Ci||Kt!==fi)&&(s.stencilOp(pe,Ci,fi),Mt=pe,zt=Ci,Kt=fi)},setLocked:function(pe){q=pe},setClear:function(pe){Me!==pe&&(s.clearStencil(pe),Me=pe)},reset:function(){q=!1,At=null,Dt=null,kt=null,Ct=null,Mt=null,zt=null,Kt=null,Me=null}}}let r=new e,o=new n,a=new i,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],p=null,x=!1,g=null,m=null,v=null,_=null,y=null,M=null,S=null,w=new _t(0,0,0),A=0,b=!1,E=null,R=null,L=null,Y=null,V=null,G=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,W=0,U=s.getParameter(s.VERSION);U.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(U)[1]),z=W>=1):U.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),z=W>=2);let Z=null,j={},et=s.getParameter(s.SCISSOR_BOX),ct=s.getParameter(s.VIEWPORT),xt=new le().fromArray(et),X=new le().fromArray(ct);function K(q,At,Dt,kt){let Ct=new Uint8Array(4),Mt=s.createTexture();s.bindTexture(q,Mt),s.texParameteri(q,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(q,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let zt=0;zt<Dt;zt++)q===s.TEXTURE_3D||q===s.TEXTURE_2D_ARRAY?s.texImage3D(At,0,s.RGBA,1,1,kt,0,s.RGBA,s.UNSIGNED_BYTE,Ct):s.texImage2D(At+zt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Ct);return Mt}let F={};F[s.TEXTURE_2D]=K(s.TEXTURE_2D,s.TEXTURE_2D,1),F[s.TEXTURE_CUBE_MAP]=K(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),F[s.TEXTURE_2D_ARRAY]=K(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),F[s.TEXTURE_3D]=K(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),D(s.DEPTH_TEST),o.setFunc(os),lt(!1),ot(Iu),D(s.CULL_FACE),dt(Mi);function D(q){h[q]!==!0&&(s.enable(q),h[q]=!0)}function $(q){h[q]!==!1&&(s.disable(q),h[q]=!1)}function Q(q,At){return u[q]!==At?(s.bindFramebuffer(q,At),u[q]=At,q===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=At),q===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=At),!0):!1}function st(q,At){let Dt=d,kt=!1;if(q){Dt=f.get(At),Dt===void 0&&(Dt=[],f.set(At,Dt));let Ct=q.textures;if(Dt.length!==Ct.length||Dt[0]!==s.COLOR_ATTACHMENT0){for(let Mt=0,zt=Ct.length;Mt<zt;Mt++)Dt[Mt]=s.COLOR_ATTACHMENT0+Mt;Dt.length=Ct.length,kt=!0}}else Dt[0]!==s.BACK&&(Dt[0]=s.BACK,kt=!0);kt&&s.drawBuffers(Dt)}function gt(q){return p!==q?(s.useProgram(q),p=q,!0):!1}let bt={[Bi]:s.FUNC_ADD,[Ad]:s.FUNC_SUBTRACT,[Ed]:s.FUNC_REVERSE_SUBTRACT};bt[Cd]=s.MIN,bt[Rd]=s.MAX;let B={[Id]:s.ZERO,[Pd]:s.ONE,[Ld]:s.SRC_COLOR,[fa]:s.SRC_ALPHA,[kd]:s.SRC_ALPHA_SATURATE,[Nd]:s.DST_COLOR,[Ud]:s.DST_ALPHA,[Dd]:s.ONE_MINUS_SRC_COLOR,[da]:s.ONE_MINUS_SRC_ALPHA,[Bd]:s.ONE_MINUS_DST_COLOR,[Fd]:s.ONE_MINUS_DST_ALPHA,[Od]:s.CONSTANT_COLOR,[zd]:s.ONE_MINUS_CONSTANT_COLOR,[Vd]:s.CONSTANT_ALPHA,[Gd]:s.ONE_MINUS_CONSTANT_ALPHA};function dt(q,At,Dt,kt,Ct,Mt,zt,Kt,Me,pe){if(q===Mi){x===!0&&($(s.BLEND),x=!1);return}if(x===!1&&(D(s.BLEND),x=!0),q!==Td){if(q!==g||pe!==b){if((m!==Bi||y!==Bi)&&(s.blendEquation(s.FUNC_ADD),m=Bi,y=Bi),pe)switch(q){case rs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Lu:s.blendFunc(s.ONE,s.ONE);break;case Du:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Uu:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}else switch(q){case rs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Lu:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Du:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Uu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}v=null,_=null,M=null,S=null,w.set(0,0,0),A=0,g=q,b=pe}return}Ct=Ct||At,Mt=Mt||Dt,zt=zt||kt,(At!==m||Ct!==y)&&(s.blendEquationSeparate(bt[At],bt[Ct]),m=At,y=Ct),(Dt!==v||kt!==_||Mt!==M||zt!==S)&&(s.blendFuncSeparate(B[Dt],B[kt],B[Mt],B[zt]),v=Dt,_=kt,M=Mt,S=zt),(Kt.equals(w)===!1||Me!==A)&&(s.blendColor(Kt.r,Kt.g,Kt.b,Me),w.copy(Kt),A=Me),g=q,b=!1}function ut(q,At){q.side===je?$(s.CULL_FACE):D(s.CULL_FACE);let Dt=q.side===Ce;At&&(Dt=!Dt),lt(Dt),q.blending===rs&&q.transparent===!1?dt(Mi):dt(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),o.setFunc(q.depthFunc),o.setTest(q.depthTest),o.setMask(q.depthWrite),r.setMask(q.colorWrite);let kt=q.stencilWrite;a.setTest(kt),kt&&(a.setMask(q.stencilWriteMask),a.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),a.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),Tt(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?D(s.SAMPLE_ALPHA_TO_COVERAGE):$(s.SAMPLE_ALPHA_TO_COVERAGE)}function lt(q){E!==q&&(q?s.frontFace(s.CW):s.frontFace(s.CCW),E=q)}function ot(q){q!==bd?(D(s.CULL_FACE),q!==R&&(q===Iu?s.cullFace(s.BACK):q===Sd?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):$(s.CULL_FACE),R=q}function wt(q){q!==L&&(z&&s.lineWidth(q),L=q)}function Tt(q,At,Dt){q?(D(s.POLYGON_OFFSET_FILL),(Y!==At||V!==Dt)&&(s.polygonOffset(At,Dt),Y=At,V=Dt)):$(s.POLYGON_OFFSET_FILL)}function Et(q){q?D(s.SCISSOR_TEST):$(s.SCISSOR_TEST)}function Vt(q){q===void 0&&(q=s.TEXTURE0+G-1),Z!==q&&(s.activeTexture(q),Z=q)}function O(q,At,Dt){Dt===void 0&&(Z===null?Dt=s.TEXTURE0+G-1:Dt=Z);let kt=j[Dt];kt===void 0&&(kt={type:void 0,texture:void 0},j[Dt]=kt),(kt.type!==q||kt.texture!==At)&&(Z!==Dt&&(s.activeTexture(Dt),Z=Dt),s.bindTexture(q,At||F[q]),kt.type=q,kt.texture=At)}function C(){let q=j[Z];q!==void 0&&q.type!==void 0&&(s.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function T(){try{s.compressedTexImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function k(){try{s.compressedTexImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function H(){try{s.texSubImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function J(){try{s.texSubImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function N(){try{s.compressedTexSubImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function nt(){try{s.compressedTexSubImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function at(){try{s.texStorage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function yt(){try{s.texStorage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function mt(){try{s.texImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function rt(){try{s.texImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function pt(q){xt.equals(q)===!1&&(s.scissor(q.x,q.y,q.z,q.w),xt.copy(q))}function Ut(q){X.equals(q)===!1&&(s.viewport(q.x,q.y,q.z,q.w),X.copy(q))}function Pt(q,At){let Dt=c.get(At);Dt===void 0&&(Dt=new WeakMap,c.set(At,Dt));let kt=Dt.get(q);kt===void 0&&(kt=s.getUniformBlockIndex(At,q.name),Dt.set(q,kt))}function It(q,At){let kt=c.get(At).get(q);l.get(At)!==kt&&(s.uniformBlockBinding(At,kt,q.__bindingPointIndex),l.set(At,kt))}function St(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},Z=null,j={},u={},f=new WeakMap,d=[],p=null,x=!1,g=null,m=null,v=null,_=null,y=null,M=null,S=null,w=new _t(0,0,0),A=0,b=!1,E=null,R=null,L=null,Y=null,V=null,xt.set(0,0,s.canvas.width,s.canvas.height),X.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:D,disable:$,bindFramebuffer:Q,drawBuffers:st,useProgram:gt,setBlending:dt,setMaterial:ut,setFlipSided:lt,setCullFace:ot,setLineWidth:wt,setPolygonOffset:Tt,setScissorTest:Et,activeTexture:Vt,bindTexture:O,unbindTexture:C,compressedTexImage2D:T,compressedTexImage3D:k,texImage2D:mt,texImage3D:rt,updateUBOMapping:Pt,uniformBlockBinding:It,texStorage2D:at,texStorage3D:yt,texSubImage2D:H,texSubImage3D:J,compressedTexSubImage2D:N,compressedTexSubImage3D:nt,scissor:pt,viewport:Ut,reset:St}}function Zb(s,t,e,n,i,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new vt,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(C,T){return d?new OffscreenCanvas(C,T):Kr("canvas")}function x(C,T,k){let H=1,J=O(C);if((J.width>k||J.height>k)&&(H=k/Math.max(J.width,J.height)),H<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let N=Math.floor(H*J.width),nt=Math.floor(H*J.height);u===void 0&&(u=p(N,nt));let at=T?p(N,nt):u;return at.width=N,at.height=nt,at.getContext("2d").drawImage(C,0,0,N,nt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+N+"x"+nt+")."),at}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),C;return C}function g(C){return C.generateMipmaps}function m(C){s.generateMipmap(C)}function v(C){return C.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?s.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function _(C,T,k,H,J=!1){if(C!==null){if(s[C]!==void 0)return s[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let N=T;if(T===s.RED&&(k===s.FLOAT&&(N=s.R32F),k===s.HALF_FLOAT&&(N=s.R16F),k===s.UNSIGNED_BYTE&&(N=s.R8)),T===s.RED_INTEGER&&(k===s.UNSIGNED_BYTE&&(N=s.R8UI),k===s.UNSIGNED_SHORT&&(N=s.R16UI),k===s.UNSIGNED_INT&&(N=s.R32UI),k===s.BYTE&&(N=s.R8I),k===s.SHORT&&(N=s.R16I),k===s.INT&&(N=s.R32I)),T===s.RG&&(k===s.FLOAT&&(N=s.RG32F),k===s.HALF_FLOAT&&(N=s.RG16F),k===s.UNSIGNED_BYTE&&(N=s.RG8)),T===s.RG_INTEGER&&(k===s.UNSIGNED_BYTE&&(N=s.RG8UI),k===s.UNSIGNED_SHORT&&(N=s.RG16UI),k===s.UNSIGNED_INT&&(N=s.RG32UI),k===s.BYTE&&(N=s.RG8I),k===s.SHORT&&(N=s.RG16I),k===s.INT&&(N=s.RG32I)),T===s.RGB_INTEGER&&(k===s.UNSIGNED_BYTE&&(N=s.RGB8UI),k===s.UNSIGNED_SHORT&&(N=s.RGB16UI),k===s.UNSIGNED_INT&&(N=s.RGB32UI),k===s.BYTE&&(N=s.RGB8I),k===s.SHORT&&(N=s.RGB16I),k===s.INT&&(N=s.RGB32I)),T===s.RGBA_INTEGER&&(k===s.UNSIGNED_BYTE&&(N=s.RGBA8UI),k===s.UNSIGNED_SHORT&&(N=s.RGBA16UI),k===s.UNSIGNED_INT&&(N=s.RGBA32UI),k===s.BYTE&&(N=s.RGBA8I),k===s.SHORT&&(N=s.RGBA16I),k===s.INT&&(N=s.RGBA32I)),T===s.RGB&&(k===s.UNSIGNED_INT_5_9_9_9_REV&&(N=s.RGB9_E5),k===s.UNSIGNED_INT_10F_11F_11F_REV&&(N=s.R11F_G11F_B10F)),T===s.RGBA){let nt=J?$r:oe.getTransfer(H);k===s.FLOAT&&(N=s.RGBA32F),k===s.HALF_FLOAT&&(N=s.RGBA16F),k===s.UNSIGNED_BYTE&&(N=nt===ge?s.SRGB8_ALPHA8:s.RGBA8),k===s.UNSIGNED_SHORT_4_4_4_4&&(N=s.RGBA4),k===s.UNSIGNED_SHORT_5_5_5_1&&(N=s.RGB5_A1)}return(N===s.R16F||N===s.R32F||N===s.RG16F||N===s.RG32F||N===s.RGBA16F||N===s.RGBA32F)&&t.get("EXT_color_buffer_float"),N}function y(C,T){let k;return C?T===null||T===wi||T===rr?k=s.DEPTH24_STENCIL8:T===dn?k=s.DEPTH32F_STENCIL8:T===ir&&(k=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===wi||T===rr?k=s.DEPTH_COMPONENT24:T===dn?k=s.DEPTH_COMPONENT32F:T===ir&&(k=s.DEPTH_COMPONENT16),k}function M(C,T){return g(C)===!0||C.isFramebufferTexture&&C.minFilter!==$e&&C.minFilter!==Fe?Math.log2(Math.max(T.width,T.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?T.mipmaps.length:1}function S(C){let T=C.target;T.removeEventListener("dispose",S),A(T),T.isVideoTexture&&h.delete(T)}function w(C){let T=C.target;T.removeEventListener("dispose",w),E(T)}function A(C){let T=n.get(C);if(T.__webglInit===void 0)return;let k=C.source,H=f.get(k);if(H){let J=H[T.__cacheKey];J.usedTimes--,J.usedTimes===0&&b(C),Object.keys(H).length===0&&f.delete(k)}n.remove(C)}function b(C){let T=n.get(C);s.deleteTexture(T.__webglTexture);let k=C.source,H=f.get(k);delete H[T.__cacheKey],o.memory.textures--}function E(C){let T=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let H=0;H<6;H++){if(Array.isArray(T.__webglFramebuffer[H]))for(let J=0;J<T.__webglFramebuffer[H].length;J++)s.deleteFramebuffer(T.__webglFramebuffer[H][J]);else s.deleteFramebuffer(T.__webglFramebuffer[H]);T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer[H])}else{if(Array.isArray(T.__webglFramebuffer))for(let H=0;H<T.__webglFramebuffer.length;H++)s.deleteFramebuffer(T.__webglFramebuffer[H]);else s.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&s.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let H=0;H<T.__webglColorRenderbuffer.length;H++)T.__webglColorRenderbuffer[H]&&s.deleteRenderbuffer(T.__webglColorRenderbuffer[H]);T.__webglDepthRenderbuffer&&s.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let k=C.textures;for(let H=0,J=k.length;H<J;H++){let N=n.get(k[H]);N.__webglTexture&&(s.deleteTexture(N.__webglTexture),o.memory.textures--),n.remove(k[H])}n.remove(C)}let R=0;function L(){R=0}function Y(){let C=R;return C>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+i.maxTextures),R+=1,C}function V(C){let T=[];return T.push(C.wrapS),T.push(C.wrapT),T.push(C.wrapR||0),T.push(C.magFilter),T.push(C.minFilter),T.push(C.anisotropy),T.push(C.internalFormat),T.push(C.format),T.push(C.type),T.push(C.generateMipmaps),T.push(C.premultiplyAlpha),T.push(C.flipY),T.push(C.unpackAlignment),T.push(C.colorSpace),T.join()}function G(C,T){let k=n.get(C);if(C.isVideoTexture&&Et(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&k.__version!==C.version){let H=C.image;if(H===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(H.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{F(k,C,T);return}}else C.isExternalTexture&&(k.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,k.__webglTexture,s.TEXTURE0+T)}function z(C,T){let k=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&k.__version!==C.version){F(k,C,T);return}e.bindTexture(s.TEXTURE_2D_ARRAY,k.__webglTexture,s.TEXTURE0+T)}function W(C,T){let k=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&k.__version!==C.version){F(k,C,T);return}e.bindTexture(s.TEXTURE_3D,k.__webglTexture,s.TEXTURE0+T)}function U(C,T){let k=n.get(C);if(C.version>0&&k.__version!==C.version){D(k,C,T);return}e.bindTexture(s.TEXTURE_CUBE_MAP,k.__webglTexture,s.TEXTURE0+T)}let Z={[xi]:s.REPEAT,[un]:s.CLAMP_TO_EDGE,[qr]:s.MIRRORED_REPEAT},j={[$e]:s.NEAREST,[Fu]:s.NEAREST_MIPMAP_NEAREST,[nr]:s.NEAREST_MIPMAP_LINEAR,[Fe]:s.LINEAR,[Eo]:s.LINEAR_MIPMAP_NEAREST,[Fn]:s.LINEAR_MIPMAP_LINEAR},et={[rp]:s.NEVER,[up]:s.ALWAYS,[op]:s.LESS,[Wu]:s.LEQUAL,[ap]:s.EQUAL,[hp]:s.GEQUAL,[lp]:s.GREATER,[cp]:s.NOTEQUAL};function ct(C,T){if(T.type===dn&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===Fe||T.magFilter===Eo||T.magFilter===nr||T.magFilter===Fn||T.minFilter===Fe||T.minFilter===Eo||T.minFilter===nr||T.minFilter===Fn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(C,s.TEXTURE_WRAP_S,Z[T.wrapS]),s.texParameteri(C,s.TEXTURE_WRAP_T,Z[T.wrapT]),(C===s.TEXTURE_3D||C===s.TEXTURE_2D_ARRAY)&&s.texParameteri(C,s.TEXTURE_WRAP_R,Z[T.wrapR]),s.texParameteri(C,s.TEXTURE_MAG_FILTER,j[T.magFilter]),s.texParameteri(C,s.TEXTURE_MIN_FILTER,j[T.minFilter]),T.compareFunction&&(s.texParameteri(C,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(C,s.TEXTURE_COMPARE_FUNC,et[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===$e||T.minFilter!==nr&&T.minFilter!==Fn||T.type===dn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let k=t.get("EXT_texture_filter_anisotropic");s.texParameterf(C,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,i.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function xt(C,T){let k=!1;C.__webglInit===void 0&&(C.__webglInit=!0,T.addEventListener("dispose",S));let H=T.source,J=f.get(H);J===void 0&&(J={},f.set(H,J));let N=V(T);if(N!==C.__cacheKey){J[N]===void 0&&(J[N]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,k=!0),J[N].usedTimes++;let nt=J[C.__cacheKey];nt!==void 0&&(J[C.__cacheKey].usedTimes--,nt.usedTimes===0&&b(T)),C.__cacheKey=N,C.__webglTexture=J[N].texture}return k}function X(C,T,k){return Math.floor(Math.floor(C/k)/T)}function K(C,T,k,H){let N=C.updateRanges;if(N.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,T.width,T.height,k,H,T.data);else{N.sort((rt,pt)=>rt.start-pt.start);let nt=0;for(let rt=1;rt<N.length;rt++){let pt=N[nt],Ut=N[rt],Pt=pt.start+pt.count,It=X(Ut.start,T.width,4),St=X(pt.start,T.width,4);Ut.start<=Pt+1&&It===St&&X(Ut.start+Ut.count-1,T.width,4)===It?pt.count=Math.max(pt.count,Ut.start+Ut.count-pt.start):(++nt,N[nt]=Ut)}N.length=nt+1;let at=s.getParameter(s.UNPACK_ROW_LENGTH),yt=s.getParameter(s.UNPACK_SKIP_PIXELS),mt=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,T.width);for(let rt=0,pt=N.length;rt<pt;rt++){let Ut=N[rt],Pt=Math.floor(Ut.start/4),It=Math.ceil(Ut.count/4),St=Pt%T.width,q=Math.floor(Pt/T.width),At=It,Dt=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,St),s.pixelStorei(s.UNPACK_SKIP_ROWS,q),e.texSubImage2D(s.TEXTURE_2D,0,St,q,At,Dt,k,H,T.data)}C.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,at),s.pixelStorei(s.UNPACK_SKIP_PIXELS,yt),s.pixelStorei(s.UNPACK_SKIP_ROWS,mt)}}function F(C,T,k){let H=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(H=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(H=s.TEXTURE_3D);let J=xt(C,T),N=T.source;e.bindTexture(H,C.__webglTexture,s.TEXTURE0+k);let nt=n.get(N);if(N.version!==nt.__version||J===!0){e.activeTexture(s.TEXTURE0+k);let at=oe.getPrimaries(oe.workingColorSpace),yt=T.colorSpace===Ti?null:oe.getPrimaries(T.colorSpace),mt=T.colorSpace===Ti||at===yt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,mt);let rt=x(T.image,!1,i.maxTextureSize);rt=Vt(T,rt);let pt=r.convert(T.format,T.colorSpace),Ut=r.convert(T.type),Pt=_(T.internalFormat,pt,Ut,T.colorSpace,T.isVideoTexture);ct(H,T);let It,St=T.mipmaps,q=T.isVideoTexture!==!0,At=nt.__version===void 0||J===!0,Dt=N.dataReady,kt=M(T,rt);if(T.isDepthTexture)Pt=y(T.format===or,T.type),At&&(q?e.texStorage2D(s.TEXTURE_2D,1,Pt,rt.width,rt.height):e.texImage2D(s.TEXTURE_2D,0,Pt,rt.width,rt.height,0,pt,Ut,null));else if(T.isDataTexture)if(St.length>0){q&&At&&e.texStorage2D(s.TEXTURE_2D,kt,Pt,St[0].width,St[0].height);for(let Ct=0,Mt=St.length;Ct<Mt;Ct++)It=St[Ct],q?Dt&&e.texSubImage2D(s.TEXTURE_2D,Ct,0,0,It.width,It.height,pt,Ut,It.data):e.texImage2D(s.TEXTURE_2D,Ct,Pt,It.width,It.height,0,pt,Ut,It.data);T.generateMipmaps=!1}else q?(At&&e.texStorage2D(s.TEXTURE_2D,kt,Pt,rt.width,rt.height),Dt&&K(T,rt,pt,Ut)):e.texImage2D(s.TEXTURE_2D,0,Pt,rt.width,rt.height,0,pt,Ut,rt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){q&&At&&e.texStorage3D(s.TEXTURE_2D_ARRAY,kt,Pt,St[0].width,St[0].height,rt.depth);for(let Ct=0,Mt=St.length;Ct<Mt;Ct++)if(It=St[Ct],T.format!==rn)if(pt!==null)if(q){if(Dt)if(T.layerUpdates.size>0){let zt=Yu(It.width,It.height,T.format,T.type);for(let Kt of T.layerUpdates){let Me=It.data.subarray(Kt*zt/It.data.BYTES_PER_ELEMENT,(Kt+1)*zt/It.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Ct,0,0,Kt,It.width,It.height,1,pt,Me)}T.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Ct,0,0,0,It.width,It.height,rt.depth,pt,It.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Ct,Pt,It.width,It.height,rt.depth,0,It.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else q?Dt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,Ct,0,0,0,It.width,It.height,rt.depth,pt,Ut,It.data):e.texImage3D(s.TEXTURE_2D_ARRAY,Ct,Pt,It.width,It.height,rt.depth,0,pt,Ut,It.data)}else{q&&At&&e.texStorage2D(s.TEXTURE_2D,kt,Pt,St[0].width,St[0].height);for(let Ct=0,Mt=St.length;Ct<Mt;Ct++)It=St[Ct],T.format!==rn?pt!==null?q?Dt&&e.compressedTexSubImage2D(s.TEXTURE_2D,Ct,0,0,It.width,It.height,pt,It.data):e.compressedTexImage2D(s.TEXTURE_2D,Ct,Pt,It.width,It.height,0,It.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):q?Dt&&e.texSubImage2D(s.TEXTURE_2D,Ct,0,0,It.width,It.height,pt,Ut,It.data):e.texImage2D(s.TEXTURE_2D,Ct,Pt,It.width,It.height,0,pt,Ut,It.data)}else if(T.isDataArrayTexture)if(q){if(At&&e.texStorage3D(s.TEXTURE_2D_ARRAY,kt,Pt,rt.width,rt.height,rt.depth),Dt)if(T.layerUpdates.size>0){let Ct=Yu(rt.width,rt.height,T.format,T.type);for(let Mt of T.layerUpdates){let zt=rt.data.subarray(Mt*Ct/rt.data.BYTES_PER_ELEMENT,(Mt+1)*Ct/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Mt,rt.width,rt.height,1,pt,Ut,zt)}T.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,pt,Ut,rt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Pt,rt.width,rt.height,rt.depth,0,pt,Ut,rt.data);else if(T.isData3DTexture)q?(At&&e.texStorage3D(s.TEXTURE_3D,kt,Pt,rt.width,rt.height,rt.depth),Dt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,pt,Ut,rt.data)):e.texImage3D(s.TEXTURE_3D,0,Pt,rt.width,rt.height,rt.depth,0,pt,Ut,rt.data);else if(T.isFramebufferTexture){if(At)if(q)e.texStorage2D(s.TEXTURE_2D,kt,Pt,rt.width,rt.height);else{let Ct=rt.width,Mt=rt.height;for(let zt=0;zt<kt;zt++)e.texImage2D(s.TEXTURE_2D,zt,Pt,Ct,Mt,0,pt,Ut,null),Ct>>=1,Mt>>=1}}else if(St.length>0){if(q&&At){let Ct=O(St[0]);e.texStorage2D(s.TEXTURE_2D,kt,Pt,Ct.width,Ct.height)}for(let Ct=0,Mt=St.length;Ct<Mt;Ct++)It=St[Ct],q?Dt&&e.texSubImage2D(s.TEXTURE_2D,Ct,0,0,pt,Ut,It):e.texImage2D(s.TEXTURE_2D,Ct,Pt,pt,Ut,It);T.generateMipmaps=!1}else if(q){if(At){let Ct=O(rt);e.texStorage2D(s.TEXTURE_2D,kt,Pt,Ct.width,Ct.height)}Dt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,pt,Ut,rt)}else e.texImage2D(s.TEXTURE_2D,0,Pt,pt,Ut,rt);g(T)&&m(H),nt.__version=N.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function D(C,T,k){if(T.image.length!==6)return;let H=xt(C,T),J=T.source;e.bindTexture(s.TEXTURE_CUBE_MAP,C.__webglTexture,s.TEXTURE0+k);let N=n.get(J);if(J.version!==N.__version||H===!0){e.activeTexture(s.TEXTURE0+k);let nt=oe.getPrimaries(oe.workingColorSpace),at=T.colorSpace===Ti?null:oe.getPrimaries(T.colorSpace),yt=T.colorSpace===Ti||nt===at?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,yt);let mt=T.isCompressedTexture||T.image[0].isCompressedTexture,rt=T.image[0]&&T.image[0].isDataTexture,pt=[];for(let Mt=0;Mt<6;Mt++)!mt&&!rt?pt[Mt]=x(T.image[Mt],!0,i.maxCubemapSize):pt[Mt]=rt?T.image[Mt].image:T.image[Mt],pt[Mt]=Vt(T,pt[Mt]);let Ut=pt[0],Pt=r.convert(T.format,T.colorSpace),It=r.convert(T.type),St=_(T.internalFormat,Pt,It,T.colorSpace),q=T.isVideoTexture!==!0,At=N.__version===void 0||H===!0,Dt=J.dataReady,kt=M(T,Ut);ct(s.TEXTURE_CUBE_MAP,T);let Ct;if(mt){q&&At&&e.texStorage2D(s.TEXTURE_CUBE_MAP,kt,St,Ut.width,Ut.height);for(let Mt=0;Mt<6;Mt++){Ct=pt[Mt].mipmaps;for(let zt=0;zt<Ct.length;zt++){let Kt=Ct[zt];T.format!==rn?Pt!==null?q?Dt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,zt,0,0,Kt.width,Kt.height,Pt,Kt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,zt,St,Kt.width,Kt.height,0,Kt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):q?Dt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,zt,0,0,Kt.width,Kt.height,Pt,It,Kt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,zt,St,Kt.width,Kt.height,0,Pt,It,Kt.data)}}}else{if(Ct=T.mipmaps,q&&At){Ct.length>0&&kt++;let Mt=O(pt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,kt,St,Mt.width,Mt.height)}for(let Mt=0;Mt<6;Mt++)if(rt){q?Dt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,pt[Mt].width,pt[Mt].height,Pt,It,pt[Mt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,St,pt[Mt].width,pt[Mt].height,0,Pt,It,pt[Mt].data);for(let zt=0;zt<Ct.length;zt++){let Me=Ct[zt].image[Mt].image;q?Dt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,zt+1,0,0,Me.width,Me.height,Pt,It,Me.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,zt+1,St,Me.width,Me.height,0,Pt,It,Me.data)}}else{q?Dt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,Pt,It,pt[Mt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,St,Pt,It,pt[Mt]);for(let zt=0;zt<Ct.length;zt++){let Kt=Ct[zt];q?Dt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,zt+1,0,0,Pt,It,Kt.image[Mt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,zt+1,St,Pt,It,Kt.image[Mt])}}}g(T)&&m(s.TEXTURE_CUBE_MAP),N.__version=J.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function $(C,T,k,H,J,N){let nt=r.convert(k.format,k.colorSpace),at=r.convert(k.type),yt=_(k.internalFormat,nt,at,k.colorSpace),mt=n.get(T),rt=n.get(k);if(rt.__renderTarget=T,!mt.__hasExternalTextures){let pt=Math.max(1,T.width>>N),Ut=Math.max(1,T.height>>N);J===s.TEXTURE_3D||J===s.TEXTURE_2D_ARRAY?e.texImage3D(J,N,yt,pt,Ut,T.depth,0,nt,at,null):e.texImage2D(J,N,yt,pt,Ut,0,nt,at,null)}e.bindFramebuffer(s.FRAMEBUFFER,C),Tt(T)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,H,J,rt.__webglTexture,0,wt(T)):(J===s.TEXTURE_2D||J>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,H,J,rt.__webglTexture,N),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Q(C,T,k){if(s.bindRenderbuffer(s.RENDERBUFFER,C),T.depthBuffer){let H=T.depthTexture,J=H&&H.isDepthTexture?H.type:null,N=y(T.stencilBuffer,J),nt=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,at=wt(T);Tt(T)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,at,N,T.width,T.height):k?s.renderbufferStorageMultisample(s.RENDERBUFFER,at,N,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,N,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,nt,s.RENDERBUFFER,C)}else{let H=T.textures;for(let J=0;J<H.length;J++){let N=H[J],nt=r.convert(N.format,N.colorSpace),at=r.convert(N.type),yt=_(N.internalFormat,nt,at,N.colorSpace),mt=wt(T);k&&Tt(T)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,mt,yt,T.width,T.height):Tt(T)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,mt,yt,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,yt,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function st(C,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,C),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let H=n.get(T.depthTexture);H.__renderTarget=T,(!H.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),G(T.depthTexture,0);let J=H.__webglTexture,N=wt(T);if(T.depthTexture.format===Bs)Tt(T)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,J,0,N):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,J,0);else if(T.depthTexture.format===or)Tt(T)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,J,0,N):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function gt(C){let T=n.get(C),k=C.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==C.depthTexture){let H=C.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),H){let J=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,H.removeEventListener("dispose",J)};H.addEventListener("dispose",J),T.__depthDisposeCallback=J}T.__boundDepthTexture=H}if(C.depthTexture&&!T.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");let H=C.texture.mipmaps;H&&H.length>0?st(T.__webglFramebuffer[0],C):st(T.__webglFramebuffer,C)}else if(k){T.__webglDepthbuffer=[];for(let H=0;H<6;H++)if(e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[H]),T.__webglDepthbuffer[H]===void 0)T.__webglDepthbuffer[H]=s.createRenderbuffer(),Q(T.__webglDepthbuffer[H],C,!1);else{let J=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,N=T.__webglDepthbuffer[H];s.bindRenderbuffer(s.RENDERBUFFER,N),s.framebufferRenderbuffer(s.FRAMEBUFFER,J,s.RENDERBUFFER,N)}}else{let H=C.texture.mipmaps;if(H&&H.length>0?e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=s.createRenderbuffer(),Q(T.__webglDepthbuffer,C,!1);else{let J=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,N=T.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,N),s.framebufferRenderbuffer(s.FRAMEBUFFER,J,s.RENDERBUFFER,N)}}e.bindFramebuffer(s.FRAMEBUFFER,null)}function bt(C,T,k){let H=n.get(C);T!==void 0&&$(H.__webglFramebuffer,C,C.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),k!==void 0&&gt(C)}function B(C){let T=C.texture,k=n.get(C),H=n.get(T);C.addEventListener("dispose",w);let J=C.textures,N=C.isWebGLCubeRenderTarget===!0,nt=J.length>1;if(nt||(H.__webglTexture===void 0&&(H.__webglTexture=s.createTexture()),H.__version=T.version,o.memory.textures++),N){k.__webglFramebuffer=[];for(let at=0;at<6;at++)if(T.mipmaps&&T.mipmaps.length>0){k.__webglFramebuffer[at]=[];for(let yt=0;yt<T.mipmaps.length;yt++)k.__webglFramebuffer[at][yt]=s.createFramebuffer()}else k.__webglFramebuffer[at]=s.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){k.__webglFramebuffer=[];for(let at=0;at<T.mipmaps.length;at++)k.__webglFramebuffer[at]=s.createFramebuffer()}else k.__webglFramebuffer=s.createFramebuffer();if(nt)for(let at=0,yt=J.length;at<yt;at++){let mt=n.get(J[at]);mt.__webglTexture===void 0&&(mt.__webglTexture=s.createTexture(),o.memory.textures++)}if(C.samples>0&&Tt(C)===!1){k.__webglMultisampledFramebuffer=s.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let at=0;at<J.length;at++){let yt=J[at];k.__webglColorRenderbuffer[at]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,k.__webglColorRenderbuffer[at]);let mt=r.convert(yt.format,yt.colorSpace),rt=r.convert(yt.type),pt=_(yt.internalFormat,mt,rt,yt.colorSpace,C.isXRRenderTarget===!0),Ut=wt(C);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ut,pt,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+at,s.RENDERBUFFER,k.__webglColorRenderbuffer[at])}s.bindRenderbuffer(s.RENDERBUFFER,null),C.depthBuffer&&(k.__webglDepthRenderbuffer=s.createRenderbuffer(),Q(k.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(N){e.bindTexture(s.TEXTURE_CUBE_MAP,H.__webglTexture),ct(s.TEXTURE_CUBE_MAP,T);for(let at=0;at<6;at++)if(T.mipmaps&&T.mipmaps.length>0)for(let yt=0;yt<T.mipmaps.length;yt++)$(k.__webglFramebuffer[at][yt],C,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+at,yt);else $(k.__webglFramebuffer[at],C,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+at,0);g(T)&&m(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(nt){for(let at=0,yt=J.length;at<yt;at++){let mt=J[at],rt=n.get(mt),pt=s.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(pt=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(pt,rt.__webglTexture),ct(pt,mt),$(k.__webglFramebuffer,C,mt,s.COLOR_ATTACHMENT0+at,pt,0),g(mt)&&m(pt)}e.unbindTexture()}else{let at=s.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(at=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(at,H.__webglTexture),ct(at,T),T.mipmaps&&T.mipmaps.length>0)for(let yt=0;yt<T.mipmaps.length;yt++)$(k.__webglFramebuffer[yt],C,T,s.COLOR_ATTACHMENT0,at,yt);else $(k.__webglFramebuffer,C,T,s.COLOR_ATTACHMENT0,at,0);g(T)&&m(at),e.unbindTexture()}C.depthBuffer&&gt(C)}function dt(C){let T=C.textures;for(let k=0,H=T.length;k<H;k++){let J=T[k];if(g(J)){let N=v(C),nt=n.get(J).__webglTexture;e.bindTexture(N,nt),m(N),e.unbindTexture()}}}let ut=[],lt=[];function ot(C){if(C.samples>0){if(Tt(C)===!1){let T=C.textures,k=C.width,H=C.height,J=s.COLOR_BUFFER_BIT,N=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,nt=n.get(C),at=T.length>1;if(at)for(let mt=0;mt<T.length;mt++)e.bindFramebuffer(s.FRAMEBUFFER,nt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+mt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,nt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+mt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,nt.__webglMultisampledFramebuffer);let yt=C.texture.mipmaps;yt&&yt.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,nt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,nt.__webglFramebuffer);for(let mt=0;mt<T.length;mt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(J|=s.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(J|=s.STENCIL_BUFFER_BIT)),at){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,nt.__webglColorRenderbuffer[mt]);let rt=n.get(T[mt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,rt,0)}s.blitFramebuffer(0,0,k,H,0,0,k,H,J,s.NEAREST),l===!0&&(ut.length=0,lt.length=0,ut.push(s.COLOR_ATTACHMENT0+mt),C.depthBuffer&&C.resolveDepthBuffer===!1&&(ut.push(N),lt.push(N),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,lt)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ut))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),at)for(let mt=0;mt<T.length;mt++){e.bindFramebuffer(s.FRAMEBUFFER,nt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+mt,s.RENDERBUFFER,nt.__webglColorRenderbuffer[mt]);let rt=n.get(T[mt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,nt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+mt,s.TEXTURE_2D,rt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,nt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){let T=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[T])}}}function wt(C){return Math.min(i.maxSamples,C.samples)}function Tt(C){let T=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Et(C){let T=o.render.frame;h.get(C)!==T&&(h.set(C,T),C.update())}function Vt(C,T){let k=C.colorSpace,H=C.format,J=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||k!==as&&k!==Ti&&(oe.getTransfer(k)===ge?(H!==rn||J!==qn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),T}function O(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Y,this.resetTextureUnits=L,this.setTexture2D=G,this.setTexture2DArray=z,this.setTexture3D=W,this.setTextureCube=U,this.rebindTextures=bt,this.setupRenderTarget=B,this.updateRenderTargetMipmap=dt,this.updateMultisampleRenderTarget=ot,this.setupDepthRenderbuffer=gt,this.setupFrameBufferTexture=$,this.useMultisampledRTT=Tt}function Wg(s,t){function e(n,i=Ti){let r,o=oe.getTransfer(i);if(n===qn)return s.UNSIGNED_BYTE;if(n===Dl)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Ul)return s.UNSIGNED_SHORT_5_5_5_1;if(n===ku)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Ou)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Nu)return s.BYTE;if(n===Bu)return s.SHORT;if(n===ir)return s.UNSIGNED_SHORT;if(n===Ll)return s.INT;if(n===wi)return s.UNSIGNED_INT;if(n===dn)return s.FLOAT;if(n===sr)return s.HALF_FLOAT;if(n===zu)return s.ALPHA;if(n===Vu)return s.RGB;if(n===rn)return s.RGBA;if(n===Bs)return s.DEPTH_COMPONENT;if(n===or)return s.DEPTH_STENCIL;if(n===Fl)return s.RED;if(n===Co)return s.RED_INTEGER;if(n===Gu)return s.RG;if(n===Nl)return s.RG_INTEGER;if(n===Bl)return s.RGBA_INTEGER;if(n===Ro||n===Io||n===Po||n===Lo)if(o===ge)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ro)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ro)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Io)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Po)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Lo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===kl||n===Ol||n===zl||n===Vl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===kl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ol)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===zl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Vl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Gl||n===Hl||n===Wl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Gl||n===Hl)return o===ge?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Wl)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Xl||n===ql||n===Yl||n===Zl||n===$l||n===Jl||n===Kl||n===jl||n===Ql||n===tc||n===ec||n===nc||n===ic||n===sc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Xl)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ql)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Yl)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Zl)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===$l)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Jl)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Kl)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===jl)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ql)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===tc)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ec)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===nc)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ic)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===sc)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===rc||n===oc||n===ac)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===rc)return o===ge?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===oc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ac)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===lc||n===cc||n===hc||n===uc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===lc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===cc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===hc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===uc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===rr?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var $b=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Jb=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Up=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new oo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new We({vertexShader:$b,fragmentShader:Jb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ce(new Gi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Fp=class extends Pn{constructor(t,e){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,p=null,x=typeof XRWebGLBinding<"u",g=new Up,m={},v=e.getContextAttributes(),_=null,y=null,M=[],S=[],w=new vt,A=null,b=new Ue;b.viewport=new le;let E=new Ue;E.viewport=new le;let R=[b,E],L=new vl,Y=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(F){let D=M[F];return D===void 0&&(D=new Xs,M[F]=D),D.getTargetRaySpace()},this.getControllerGrip=function(F){let D=M[F];return D===void 0&&(D=new Xs,M[F]=D),D.getGripSpace()},this.getHand=function(F){let D=M[F];return D===void 0&&(D=new Xs,M[F]=D),D.getHandSpace()};function G(F){let D=S.indexOf(F.inputSource);if(D===-1)return;let $=M[D];$!==void 0&&($.update(F.inputSource,F.frame,c||o),$.dispatchEvent({type:F.type,data:F.inputSource}))}function z(){i.removeEventListener("select",G),i.removeEventListener("selectstart",G),i.removeEventListener("selectend",G),i.removeEventListener("squeeze",G),i.removeEventListener("squeezestart",G),i.removeEventListener("squeezeend",G),i.removeEventListener("end",z),i.removeEventListener("inputsourceschange",W);for(let F=0;F<M.length;F++){let D=S[F];D!==null&&(S[F]=null,M[F].disconnect(D))}Y=null,V=null,g.reset();for(let F in m)delete m[F];t.setRenderTarget(_),d=null,f=null,u=null,i=null,y=null,K.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(F){r=F,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(F){a=F,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(F){c=F},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(i,e)),u},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(F){if(i=F,i!==null){if(_=t.getRenderTarget(),i.addEventListener("select",G),i.addEventListener("selectstart",G),i.addEventListener("selectend",G),i.addEventListener("squeeze",G),i.addEventListener("squeezestart",G),i.addEventListener("squeezeend",G),i.addEventListener("end",z),i.addEventListener("inputsourceschange",W),v.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(w),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let $=null,Q=null,st=null;v.depth&&(st=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,$=v.stencil?or:Bs,Q=v.stencil?rr:wi);let gt={colorFormat:e.RGBA8,depthFormat:st,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(gt),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new Ln(f.textureWidth,f.textureHeight,{format:rn,type:qn,depthTexture:new ro(f.textureWidth,f.textureHeight,Q,void 0,void 0,void 0,void 0,void 0,void 0,$),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let $={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,e,$),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Ln(d.framebufferWidth,d.framebufferHeight,{format:rn,type:qn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),K.setContext(i),K.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function W(F){for(let D=0;D<F.removed.length;D++){let $=F.removed[D],Q=S.indexOf($);Q>=0&&(S[Q]=null,M[Q].disconnect($))}for(let D=0;D<F.added.length;D++){let $=F.added[D],Q=S.indexOf($);if(Q===-1){for(let gt=0;gt<M.length;gt++)if(gt>=S.length){S.push($),Q=gt;break}else if(S[gt]===null){S[gt]=$,Q=gt;break}if(Q===-1)break}let st=M[Q];st&&st.connect($)}}let U=new P,Z=new P;function j(F,D,$){U.setFromMatrixPosition(D.matrixWorld),Z.setFromMatrixPosition($.matrixWorld);let Q=U.distanceTo(Z),st=D.projectionMatrix.elements,gt=$.projectionMatrix.elements,bt=st[14]/(st[10]-1),B=st[14]/(st[10]+1),dt=(st[9]+1)/st[5],ut=(st[9]-1)/st[5],lt=(st[8]-1)/st[0],ot=(gt[8]+1)/gt[0],wt=bt*lt,Tt=bt*ot,Et=Q/(-lt+ot),Vt=Et*-lt;if(D.matrixWorld.decompose(F.position,F.quaternion,F.scale),F.translateX(Vt),F.translateZ(Et),F.matrixWorld.compose(F.position,F.quaternion,F.scale),F.matrixWorldInverse.copy(F.matrixWorld).invert(),st[10]===-1)F.projectionMatrix.copy(D.projectionMatrix),F.projectionMatrixInverse.copy(D.projectionMatrixInverse);else{let O=bt+Et,C=B+Et,T=wt-Vt,k=Tt+(Q-Vt),H=dt*B/C*O,J=ut*B/C*O;F.projectionMatrix.makePerspective(T,k,H,J,O,C),F.projectionMatrixInverse.copy(F.projectionMatrix).invert()}}function et(F,D){D===null?F.matrixWorld.copy(F.matrix):F.matrixWorld.multiplyMatrices(D.matrixWorld,F.matrix),F.matrixWorldInverse.copy(F.matrixWorld).invert()}this.updateCamera=function(F){if(i===null)return;let D=F.near,$=F.far;g.texture!==null&&(g.depthNear>0&&(D=g.depthNear),g.depthFar>0&&($=g.depthFar)),L.near=E.near=b.near=D,L.far=E.far=b.far=$,(Y!==L.near||V!==L.far)&&(i.updateRenderState({depthNear:L.near,depthFar:L.far}),Y=L.near,V=L.far),L.layers.mask=F.layers.mask|6,b.layers.mask=L.layers.mask&3,E.layers.mask=L.layers.mask&5;let Q=F.parent,st=L.cameras;et(L,Q);for(let gt=0;gt<st.length;gt++)et(st[gt],Q);st.length===2?j(L,b,E):L.projectionMatrix.copy(b.projectionMatrix),ct(F,L,Q)};function ct(F,D,$){$===null?F.matrix.copy(D.matrixWorld):(F.matrix.copy($.matrixWorld),F.matrix.invert(),F.matrix.multiply(D.matrixWorld)),F.matrix.decompose(F.position,F.quaternion,F.scale),F.updateMatrixWorld(!0),F.projectionMatrix.copy(D.projectionMatrix),F.projectionMatrixInverse.copy(D.projectionMatrixInverse),F.isPerspectiveCamera&&(F.fov=Os*2*Math.atan(1/F.projectionMatrix.elements[5]),F.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(F){l=F,f!==null&&(f.fixedFoveation=F),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=F)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(L)},this.getCameraTexture=function(F){return m[F]};let xt=null;function X(F,D){if(h=D.getViewerPose(c||o),p=D,h!==null){let $=h.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let Q=!1;$.length!==L.cameras.length&&(L.cameras.length=0,Q=!0);for(let B=0;B<$.length;B++){let dt=$[B],ut=null;if(d!==null)ut=d.getViewport(dt);else{let ot=u.getViewSubImage(f,dt);ut=ot.viewport,B===0&&(t.setRenderTargetTextures(y,ot.colorTexture,ot.depthStencilTexture),t.setRenderTarget(y))}let lt=R[B];lt===void 0&&(lt=new Ue,lt.layers.enable(B),lt.viewport=new le,R[B]=lt),lt.matrix.fromArray(dt.transform.matrix),lt.matrix.decompose(lt.position,lt.quaternion,lt.scale),lt.projectionMatrix.fromArray(dt.projectionMatrix),lt.projectionMatrixInverse.copy(lt.projectionMatrix).invert(),lt.viewport.set(ut.x,ut.y,ut.width,ut.height),B===0&&(L.matrix.copy(lt.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Q===!0&&L.cameras.push(lt)}let st=i.enabledFeatures;if(st&&st.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let B=u.getDepthInformation($[0]);B&&B.isValid&&B.texture&&g.init(B,i.renderState)}if(st&&st.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let B=0;B<$.length;B++){let dt=$[B].camera;if(dt){let ut=m[dt];ut||(ut=new oo,m[dt]=ut);let lt=u.getCameraImage(dt);ut.sourceTexture=lt}}}}for(let $=0;$<M.length;$++){let Q=S[$],st=M[$];Q!==null&&st!==void 0&&st.update(Q,D,c||o)}xt&&xt(F,D),D.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:D}),p=null}let K=new Og;K.setAnimationLoop(X),this.setAnimationLoop=function(F){xt=F},this.dispose=function(){}}},cr=new Mn,Kb=new Ht;function jb(s,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,mp(s)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function i(g,m,v,_,y){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m)):m.isMeshStandardMaterial?(r(g,m),f(g,m),m.isMeshPhysicalMaterial&&d(g,m,y)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,v,_):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Ce&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Ce&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let v=t.get(m),_=v.envMap,y=v.envMapRotation;_&&(g.envMap.value=_,cr.copy(y),cr.x*=-1,cr.y*=-1,cr.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(cr.y*=-1,cr.z*=-1),g.envMapRotation.value.setFromMatrix4(Kb.makeRotationFromEuler(cr)),g.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,v,_){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*v,g.scale.value=_*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,v){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Ce&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let v=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Qb(s,t,e,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,_){let y=_.program;n.uniformBlockBinding(v,y)}function c(v,_){let y=i[v.id];y===void 0&&(p(v),y=h(v),i[v.id]=y,v.addEventListener("dispose",g));let M=_.program;n.updateUBOMapping(v,M);let S=t.render.frame;r[v.id]!==S&&(f(v),r[v.id]=S)}function h(v){let _=u();v.__bindingPointIndex=_;let y=s.createBuffer(),M=v.__size,S=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,M,S),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,_,y),y}function u(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){let _=i[v.id],y=v.uniforms,M=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,_);for(let S=0,w=y.length;S<w;S++){let A=Array.isArray(y[S])?y[S]:[y[S]];for(let b=0,E=A.length;b<E;b++){let R=A[b];if(d(R,S,b,M)===!0){let L=R.__offset,Y=Array.isArray(R.value)?R.value:[R.value],V=0;for(let G=0;G<Y.length;G++){let z=Y[G],W=x(z);typeof z=="number"||typeof z=="boolean"?(R.__data[0]=z,s.bufferSubData(s.UNIFORM_BUFFER,L+V,R.__data)):z.isMatrix3?(R.__data[0]=z.elements[0],R.__data[1]=z.elements[1],R.__data[2]=z.elements[2],R.__data[3]=0,R.__data[4]=z.elements[3],R.__data[5]=z.elements[4],R.__data[6]=z.elements[5],R.__data[7]=0,R.__data[8]=z.elements[6],R.__data[9]=z.elements[7],R.__data[10]=z.elements[8],R.__data[11]=0):(z.toArray(R.__data,V),V+=W.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,L,R.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(v,_,y,M){let S=v.value,w=_+"_"+y;if(M[w]===void 0)return typeof S=="number"||typeof S=="boolean"?M[w]=S:M[w]=S.clone(),!0;{let A=M[w];if(typeof S=="number"||typeof S=="boolean"){if(A!==S)return M[w]=S,!0}else if(A.equals(S)===!1)return A.copy(S),!0}return!1}function p(v){let _=v.uniforms,y=0,M=16;for(let w=0,A=_.length;w<A;w++){let b=Array.isArray(_[w])?_[w]:[_[w]];for(let E=0,R=b.length;E<R;E++){let L=b[E],Y=Array.isArray(L.value)?L.value:[L.value];for(let V=0,G=Y.length;V<G;V++){let z=Y[V],W=x(z),U=y%M,Z=U%W.boundary,j=U+Z;y+=Z,j!==0&&M-j<W.storage&&(y+=M-j),L.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=y,y+=W.storage}}}let S=y%M;return S>0&&(y+=M-S),v.__size=y,v.__cache={},this}function x(v){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=48,_.storage=48):v.isMatrix4?(_.boundary=64,_.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),_}function g(v){let _=v.target;_.removeEventListener("dispose",g);let y=o.indexOf(_.__bindingPointIndex);o.splice(y,1),s.deleteBuffer(i[_.id]),delete i[_.id],delete r[_.id]}function m(){for(let v in i)s.deleteBuffer(i[v]);o=[],i={},r={}}return{bind:l,update:c,dispose:m}}var mc=class{constructor(t={}){let{canvas:e=pp(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let p=new Uint32Array(4),x=new Int32Array(4),g=null,m=null,v=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=bi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,M=!1;this._outputColorSpace=Ve;let S=0,w=0,A=null,b=-1,E=null,R=new le,L=new le,Y=null,V=new _t(0),G=0,z=e.width,W=e.height,U=1,Z=null,j=null,et=new le(0,0,z,W),ct=new le(0,0,z,W),xt=!1,X=new Oi,K=!1,F=!1,D=new Ht,$=new P,Q=new le,st={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},gt=!1;function bt(){return A===null?U:1}let B=n;function dt(I,tt){return e.getContext(I,tt)}try{let I={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",Dt,!1),e.addEventListener("webglcontextrestored",kt,!1),e.addEventListener("webglcontextcreationerror",Ct,!1),B===null){let tt="webgl2";if(B=dt(tt,I),B===null)throw dt(tt)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let ut,lt,ot,wt,Tt,Et,Vt,O,C,T,k,H,J,N,nt,at,yt,mt,rt,pt,Ut,Pt,It,St;function q(){ut=new y2(B),ut.init(),Pt=new Wg(B,ut),lt=new u2(B,ut,t,Pt),ot=new Yb(B,ut),lt.reversedDepthBuffer&&f&&ot.buffers.depth.setReversed(!0),wt=new M2(B),Tt=new Ub,Et=new Zb(B,ut,ot,Tt,lt,Pt,wt),Vt=new d2(y),O=new x2(y),C=new Ev(B),It=new c2(B,C),T=new v2(B,C,wt,It),k=new S2(B,T,C,wt),rt=new b2(B,lt,Et),at=new f2(Tt),H=new Db(y,Vt,O,ut,lt,It,at),J=new jb(y,Tt),N=new Nb,nt=new Gb(ut),mt=new l2(y,Vt,O,ot,k,d,l),yt=new Xb(y,k,lt),St=new Qb(B,wt,lt,ot),pt=new h2(B,ut,wt),Ut=new _2(B,ut,wt),wt.programs=H.programs,y.capabilities=lt,y.extensions=ut,y.properties=Tt,y.renderLists=N,y.shadowMap=yt,y.state=ot,y.info=wt}q();let At=new Fp(y,B);this.xr=At,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let I=ut.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=ut.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(I){I!==void 0&&(U=I,this.setSize(z,W,!1))},this.getSize=function(I){return I.set(z,W)},this.setSize=function(I,tt,ht=!0){if(At.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=I,W=tt,e.width=Math.floor(I*U),e.height=Math.floor(tt*U),ht===!0&&(e.style.width=I+"px",e.style.height=tt+"px"),this.setViewport(0,0,I,tt)},this.getDrawingBufferSize=function(I){return I.set(z*U,W*U).floor()},this.setDrawingBufferSize=function(I,tt,ht){z=I,W=tt,U=ht,e.width=Math.floor(I*ht),e.height=Math.floor(tt*ht),this.setViewport(0,0,I,tt)},this.getCurrentViewport=function(I){return I.copy(R)},this.getViewport=function(I){return I.copy(et)},this.setViewport=function(I,tt,ht,ft){I.isVector4?et.set(I.x,I.y,I.z,I.w):et.set(I,tt,ht,ft),ot.viewport(R.copy(et).multiplyScalar(U).round())},this.getScissor=function(I){return I.copy(ct)},this.setScissor=function(I,tt,ht,ft){I.isVector4?ct.set(I.x,I.y,I.z,I.w):ct.set(I,tt,ht,ft),ot.scissor(L.copy(ct).multiplyScalar(U).round())},this.getScissorTest=function(){return xt},this.setScissorTest=function(I){ot.setScissorTest(xt=I)},this.setOpaqueSort=function(I){Z=I},this.setTransparentSort=function(I){j=I},this.getClearColor=function(I){return I.copy(mt.getClearColor())},this.setClearColor=function(){mt.setClearColor(...arguments)},this.getClearAlpha=function(){return mt.getClearAlpha()},this.setClearAlpha=function(){mt.setClearAlpha(...arguments)},this.clear=function(I=!0,tt=!0,ht=!0){let ft=0;if(I){let it=!1;if(A!==null){let Rt=A.texture.format;it=Rt===Bl||Rt===Nl||Rt===Co}if(it){let Rt=A.texture.type,Nt=Rt===qn||Rt===wi||Rt===ir||Rt===rr||Rt===Dl||Rt===Ul,Ot=mt.getClearColor(),Bt=mt.getClearAlpha(),qt=Ot.r,Zt=Ot.g,Gt=Ot.b;Nt?(p[0]=qt,p[1]=Zt,p[2]=Gt,p[3]=Bt,B.clearBufferuiv(B.COLOR,0,p)):(x[0]=qt,x[1]=Zt,x[2]=Gt,x[3]=Bt,B.clearBufferiv(B.COLOR,0,x))}else ft|=B.COLOR_BUFFER_BIT}tt&&(ft|=B.DEPTH_BUFFER_BIT),ht&&(ft|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(ft)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Dt,!1),e.removeEventListener("webglcontextrestored",kt,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),mt.dispose(),N.dispose(),nt.dispose(),Tt.dispose(),Vt.dispose(),O.dispose(),k.dispose(),It.dispose(),St.dispose(),H.dispose(),At.dispose(),At.removeEventListener("sessionstart",fi),At.removeEventListener("sessionend",l0),Ms.stop()};function Dt(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function kt(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let I=wt.autoReset,tt=yt.enabled,ht=yt.autoUpdate,ft=yt.needsUpdate,it=yt.type;q(),wt.autoReset=I,yt.enabled=tt,yt.autoUpdate=ht,yt.needsUpdate=ft,yt.type=it}function Ct(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function Mt(I){let tt=I.target;tt.removeEventListener("dispose",Mt),zt(tt)}function zt(I){Kt(I),Tt.remove(I)}function Kt(I){let tt=Tt.get(I).programs;tt!==void 0&&(tt.forEach(function(ht){H.releaseProgram(ht)}),I.isShaderMaterial&&H.releaseShaderCache(I))}this.renderBufferDirect=function(I,tt,ht,ft,it,Rt){tt===null&&(tt=st);let Nt=it.isMesh&&it.matrixWorld.determinant()<0,Ot=E1(I,tt,ht,ft,it);ot.setMaterial(ft,Nt);let Bt=ht.index,qt=1;if(ft.wireframe===!0){if(Bt=T.getWireframeAttribute(ht),Bt===void 0)return;qt=2}let Zt=ht.drawRange,Gt=ht.attributes.position,se=Zt.start*qt,ye=(Zt.start+Zt.count)*qt;Rt!==null&&(se=Math.max(se,Rt.start*qt),ye=Math.min(ye,(Rt.start+Rt.count)*qt)),Bt!==null?(se=Math.max(se,0),ye=Math.min(ye,Bt.count)):Gt!=null&&(se=Math.max(se,0),ye=Math.min(ye,Gt.count));let Le=ye-se;if(Le<0||Le===1/0)return;It.setup(it,ft,Ot,ht,Bt);let Se,ve=pt;if(Bt!==null&&(Se=C.get(Bt),ve=Ut,ve.setIndex(Se)),it.isMesh)ft.wireframe===!0?(ot.setLineWidth(ft.wireframeLinewidth*bt()),ve.setMode(B.LINES)):ve.setMode(B.TRIANGLES);else if(it.isLine){let Xt=ft.linewidth;Xt===void 0&&(Xt=1),ot.setLineWidth(Xt*bt()),it.isLineSegments?ve.setMode(B.LINES):it.isLineLoop?ve.setMode(B.LINE_LOOP):ve.setMode(B.LINE_STRIP)}else it.isPoints?ve.setMode(B.POINTS):it.isSprite&&ve.setMode(B.TRIANGLES);if(it.isBatchedMesh)if(it._multiDrawInstances!==null)jr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ve.renderMultiDrawInstances(it._multiDrawStarts,it._multiDrawCounts,it._multiDrawCount,it._multiDrawInstances);else if(ut.get("WEBGL_multi_draw"))ve.renderMultiDraw(it._multiDrawStarts,it._multiDrawCounts,it._multiDrawCount);else{let Xt=it._multiDrawStarts,we=it._multiDrawCounts,he=it._multiDrawCount,An=Bt?C.get(Bt).bytesPerElement:1,Sr=Tt.get(ft).currentProgram.getUniforms();for(let En=0;En<he;En++)Sr.setValue(B,"_gl_DrawID",En),ve.render(Xt[En]/An,we[En])}else if(it.isInstancedMesh)ve.renderInstances(se,Le,it.count);else if(ht.isInstancedBufferGeometry){let Xt=ht._maxInstanceCount!==void 0?ht._maxInstanceCount:1/0,we=Math.min(ht.instanceCount,Xt);ve.renderInstances(se,Le,we)}else ve.render(se,Le)};function Me(I,tt,ht){I.transparent===!0&&I.side===je&&I.forceSinglePass===!1?(I.side=Ce,I.needsUpdate=!0,Fc(I,tt,ht),I.side=gi,I.needsUpdate=!0,Fc(I,tt,ht),I.side=je):Fc(I,tt,ht)}this.compile=function(I,tt,ht=null){ht===null&&(ht=I),m=nt.get(ht),m.init(tt),_.push(m),ht.traverseVisible(function(it){it.isLight&&it.layers.test(tt.layers)&&(m.pushLight(it),it.castShadow&&m.pushShadow(it))}),I!==ht&&I.traverseVisible(function(it){it.isLight&&it.layers.test(tt.layers)&&(m.pushLight(it),it.castShadow&&m.pushShadow(it))}),m.setupLights();let ft=new Set;return I.traverse(function(it){if(!(it.isMesh||it.isPoints||it.isLine||it.isSprite))return;let Rt=it.material;if(Rt)if(Array.isArray(Rt))for(let Nt=0;Nt<Rt.length;Nt++){let Ot=Rt[Nt];Me(Ot,ht,it),ft.add(Ot)}else Me(Rt,ht,it),ft.add(Rt)}),m=_.pop(),ft},this.compileAsync=function(I,tt,ht=null){let ft=this.compile(I,tt,ht);return new Promise(it=>{function Rt(){if(ft.forEach(function(Nt){Tt.get(Nt).currentProgram.isReady()&&ft.delete(Nt)}),ft.size===0){it(I);return}setTimeout(Rt,10)}ut.get("KHR_parallel_shader_compile")!==null?Rt():setTimeout(Rt,10)})};let pe=null;function Ci(I){pe&&pe(I)}function fi(){Ms.stop()}function l0(){Ms.start()}let Ms=new Og;Ms.setAnimationLoop(Ci),typeof self<"u"&&Ms.setContext(self),this.setAnimationLoop=function(I){pe=I,At.setAnimationLoop(I),I===null?Ms.stop():Ms.start()},At.addEventListener("sessionstart",fi),At.addEventListener("sessionend",l0),this.render=function(I,tt){if(tt!==void 0&&tt.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),tt.parent===null&&tt.matrixWorldAutoUpdate===!0&&tt.updateMatrixWorld(),At.enabled===!0&&At.isPresenting===!0&&(At.cameraAutoUpdate===!0&&At.updateCamera(tt),tt=At.getCamera()),I.isScene===!0&&I.onBeforeRender(y,I,tt,A),m=nt.get(I,_.length),m.init(tt),_.push(m),D.multiplyMatrices(tt.projectionMatrix,tt.matrixWorldInverse),X.setFromProjectionMatrix(D,vn,tt.reversedDepth),F=this.localClippingEnabled,K=at.init(this.clippingPlanes,F),g=N.get(I,v.length),g.init(),v.push(g),At.enabled===!0&&At.isPresenting===!0){let Rt=y.xr.getDepthSensingMesh();Rt!==null&&Sf(Rt,tt,-1/0,y.sortObjects)}Sf(I,tt,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(Z,j),gt=At.enabled===!1||At.isPresenting===!1||At.hasDepthSensing()===!1,gt&&mt.addToRenderList(g,I),this.info.render.frame++,K===!0&&at.beginShadows();let ht=m.state.shadowsArray;yt.render(ht,I,tt),K===!0&&at.endShadows(),this.info.autoReset===!0&&this.info.reset();let ft=g.opaque,it=g.transmissive;if(m.setupLights(),tt.isArrayCamera){let Rt=tt.cameras;if(it.length>0)for(let Nt=0,Ot=Rt.length;Nt<Ot;Nt++){let Bt=Rt[Nt];h0(ft,it,I,Bt)}gt&&mt.render(I);for(let Nt=0,Ot=Rt.length;Nt<Ot;Nt++){let Bt=Rt[Nt];c0(g,I,Bt,Bt.viewport)}}else it.length>0&&h0(ft,it,I,tt),gt&&mt.render(I),c0(g,I,tt);A!==null&&w===0&&(Et.updateMultisampleRenderTarget(A),Et.updateRenderTargetMipmap(A)),I.isScene===!0&&I.onAfterRender(y,I,tt),It.resetDefaultState(),b=-1,E=null,_.pop(),_.length>0?(m=_[_.length-1],K===!0&&at.setGlobalState(y.clippingPlanes,m.state.camera)):m=null,v.pop(),v.length>0?g=v[v.length-1]:g=null};function Sf(I,tt,ht,ft){if(I.visible===!1)return;if(I.layers.test(tt.layers)){if(I.isGroup)ht=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(tt);else if(I.isLight)m.pushLight(I),I.castShadow&&m.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||X.intersectsSprite(I)){ft&&Q.setFromMatrixPosition(I.matrixWorld).applyMatrix4(D);let Nt=k.update(I),Ot=I.material;Ot.visible&&g.push(I,Nt,Ot,ht,Q.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||X.intersectsObject(I))){let Nt=k.update(I),Ot=I.material;if(ft&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),Q.copy(I.boundingSphere.center)):(Nt.boundingSphere===null&&Nt.computeBoundingSphere(),Q.copy(Nt.boundingSphere.center)),Q.applyMatrix4(I.matrixWorld).applyMatrix4(D)),Array.isArray(Ot)){let Bt=Nt.groups;for(let qt=0,Zt=Bt.length;qt<Zt;qt++){let Gt=Bt[qt],se=Ot[Gt.materialIndex];se&&se.visible&&g.push(I,Nt,se,ht,Q.z,Gt)}}else Ot.visible&&g.push(I,Nt,Ot,ht,Q.z,null)}}let Rt=I.children;for(let Nt=0,Ot=Rt.length;Nt<Ot;Nt++)Sf(Rt[Nt],tt,ht,ft)}function c0(I,tt,ht,ft){let it=I.opaque,Rt=I.transmissive,Nt=I.transparent;m.setupLightsView(ht),K===!0&&at.setGlobalState(y.clippingPlanes,ht),ft&&ot.viewport(R.copy(ft)),it.length>0&&Uc(it,tt,ht),Rt.length>0&&Uc(Rt,tt,ht),Nt.length>0&&Uc(Nt,tt,ht),ot.buffers.depth.setTest(!0),ot.buffers.depth.setMask(!0),ot.buffers.color.setMask(!0),ot.setPolygonOffset(!1)}function h0(I,tt,ht,ft){if((ht.isScene===!0?ht.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[ft.id]===void 0&&(m.state.transmissionRenderTarget[ft.id]=new Ln(1,1,{generateMipmaps:!0,type:ut.has("EXT_color_buffer_half_float")||ut.has("EXT_color_buffer_float")?sr:qn,minFilter:Fn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:oe.workingColorSpace}));let Rt=m.state.transmissionRenderTarget[ft.id],Nt=ft.viewport||R;Rt.setSize(Nt.z*y.transmissionResolutionScale,Nt.w*y.transmissionResolutionScale);let Ot=y.getRenderTarget(),Bt=y.getActiveCubeFace(),qt=y.getActiveMipmapLevel();y.setRenderTarget(Rt),y.getClearColor(V),G=y.getClearAlpha(),G<1&&y.setClearColor(16777215,.5),y.clear(),gt&&mt.render(ht);let Zt=y.toneMapping;y.toneMapping=bi;let Gt=ft.viewport;if(ft.viewport!==void 0&&(ft.viewport=void 0),m.setupLightsView(ft),K===!0&&at.setGlobalState(y.clippingPlanes,ft),Uc(I,ht,ft),Et.updateMultisampleRenderTarget(Rt),Et.updateRenderTargetMipmap(Rt),ut.has("WEBGL_multisampled_render_to_texture")===!1){let se=!1;for(let ye=0,Le=tt.length;ye<Le;ye++){let Se=tt[ye],ve=Se.object,Xt=Se.geometry,we=Se.material,he=Se.group;if(we.side===je&&ve.layers.test(ft.layers)){let An=we.side;we.side=Ce,we.needsUpdate=!0,u0(ve,ht,ft,Xt,we,he),we.side=An,we.needsUpdate=!0,se=!0}}se===!0&&(Et.updateMultisampleRenderTarget(Rt),Et.updateRenderTargetMipmap(Rt))}y.setRenderTarget(Ot,Bt,qt),y.setClearColor(V,G),Gt!==void 0&&(ft.viewport=Gt),y.toneMapping=Zt}function Uc(I,tt,ht){let ft=tt.isScene===!0?tt.overrideMaterial:null;for(let it=0,Rt=I.length;it<Rt;it++){let Nt=I[it],Ot=Nt.object,Bt=Nt.geometry,qt=Nt.group,Zt=Nt.material;Zt.allowOverride===!0&&ft!==null&&(Zt=ft),Ot.layers.test(ht.layers)&&u0(Ot,tt,ht,Bt,Zt,qt)}}function u0(I,tt,ht,ft,it,Rt){I.onBeforeRender(y,tt,ht,ft,it,Rt),I.modelViewMatrix.multiplyMatrices(ht.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),it.onBeforeRender(y,tt,ht,ft,I,Rt),it.transparent===!0&&it.side===je&&it.forceSinglePass===!1?(it.side=Ce,it.needsUpdate=!0,y.renderBufferDirect(ht,tt,ft,it,I,Rt),it.side=gi,it.needsUpdate=!0,y.renderBufferDirect(ht,tt,ft,it,I,Rt),it.side=je):y.renderBufferDirect(ht,tt,ft,it,I,Rt),I.onAfterRender(y,tt,ht,ft,it,Rt)}function Fc(I,tt,ht){tt.isScene!==!0&&(tt=st);let ft=Tt.get(I),it=m.state.lights,Rt=m.state.shadowsArray,Nt=it.state.version,Ot=H.getParameters(I,it.state,Rt,tt,ht),Bt=H.getProgramCacheKey(Ot),qt=ft.programs;ft.environment=I.isMeshStandardMaterial?tt.environment:null,ft.fog=tt.fog,ft.envMap=(I.isMeshStandardMaterial?O:Vt).get(I.envMap||ft.environment),ft.envMapRotation=ft.environment!==null&&I.envMap===null?tt.environmentRotation:I.envMapRotation,qt===void 0&&(I.addEventListener("dispose",Mt),qt=new Map,ft.programs=qt);let Zt=qt.get(Bt);if(Zt!==void 0){if(ft.currentProgram===Zt&&ft.lightsStateVersion===Nt)return d0(I,Ot),Zt}else Ot.uniforms=H.getUniforms(I),I.onBeforeCompile(Ot,y),Zt=H.acquireProgram(Ot,Bt),qt.set(Bt,Zt),ft.uniforms=Ot.uniforms;let Gt=ft.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Gt.clippingPlanes=at.uniform),d0(I,Ot),ft.needsLights=R1(I),ft.lightsStateVersion=Nt,ft.needsLights&&(Gt.ambientLightColor.value=it.state.ambient,Gt.lightProbe.value=it.state.probe,Gt.directionalLights.value=it.state.directional,Gt.directionalLightShadows.value=it.state.directionalShadow,Gt.spotLights.value=it.state.spot,Gt.spotLightShadows.value=it.state.spotShadow,Gt.rectAreaLights.value=it.state.rectArea,Gt.ltc_1.value=it.state.rectAreaLTC1,Gt.ltc_2.value=it.state.rectAreaLTC2,Gt.pointLights.value=it.state.point,Gt.pointLightShadows.value=it.state.pointShadow,Gt.hemisphereLights.value=it.state.hemi,Gt.directionalShadowMap.value=it.state.directionalShadowMap,Gt.directionalShadowMatrix.value=it.state.directionalShadowMatrix,Gt.spotShadowMap.value=it.state.spotShadowMap,Gt.spotLightMatrix.value=it.state.spotLightMatrix,Gt.spotLightMap.value=it.state.spotLightMap,Gt.pointShadowMap.value=it.state.pointShadowMap,Gt.pointShadowMatrix.value=it.state.pointShadowMatrix),ft.currentProgram=Zt,ft.uniformsList=null,Zt}function f0(I){if(I.uniformsList===null){let tt=I.currentProgram.getUniforms();I.uniformsList=No.seqWithValue(tt.seq,I.uniforms)}return I.uniformsList}function d0(I,tt){let ht=Tt.get(I);ht.outputColorSpace=tt.outputColorSpace,ht.batching=tt.batching,ht.batchingColor=tt.batchingColor,ht.instancing=tt.instancing,ht.instancingColor=tt.instancingColor,ht.instancingMorph=tt.instancingMorph,ht.skinning=tt.skinning,ht.morphTargets=tt.morphTargets,ht.morphNormals=tt.morphNormals,ht.morphColors=tt.morphColors,ht.morphTargetsCount=tt.morphTargetsCount,ht.numClippingPlanes=tt.numClippingPlanes,ht.numIntersection=tt.numClipIntersection,ht.vertexAlphas=tt.vertexAlphas,ht.vertexTangents=tt.vertexTangents,ht.toneMapping=tt.toneMapping}function E1(I,tt,ht,ft,it){tt.isScene!==!0&&(tt=st),Et.resetTextureUnits();let Rt=tt.fog,Nt=ft.isMeshStandardMaterial?tt.environment:null,Ot=A===null?y.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:as,Bt=(ft.isMeshStandardMaterial?O:Vt).get(ft.envMap||Nt),qt=ft.vertexColors===!0&&!!ht.attributes.color&&ht.attributes.color.itemSize===4,Zt=!!ht.attributes.tangent&&(!!ft.normalMap||ft.anisotropy>0),Gt=!!ht.morphAttributes.position,se=!!ht.morphAttributes.normal,ye=!!ht.morphAttributes.color,Le=bi;ft.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Le=y.toneMapping);let Se=ht.morphAttributes.position||ht.morphAttributes.normal||ht.morphAttributes.color,ve=Se!==void 0?Se.length:0,Xt=Tt.get(ft),we=m.state.lights;if(K===!0&&(F===!0||I!==E)){let ln=I===E&&ft.id===b;at.setState(ft,I,ln)}let he=!1;ft.version===Xt.__version?(Xt.needsLights&&Xt.lightsStateVersion!==we.state.version||Xt.outputColorSpace!==Ot||it.isBatchedMesh&&Xt.batching===!1||!it.isBatchedMesh&&Xt.batching===!0||it.isBatchedMesh&&Xt.batchingColor===!0&&it.colorTexture===null||it.isBatchedMesh&&Xt.batchingColor===!1&&it.colorTexture!==null||it.isInstancedMesh&&Xt.instancing===!1||!it.isInstancedMesh&&Xt.instancing===!0||it.isSkinnedMesh&&Xt.skinning===!1||!it.isSkinnedMesh&&Xt.skinning===!0||it.isInstancedMesh&&Xt.instancingColor===!0&&it.instanceColor===null||it.isInstancedMesh&&Xt.instancingColor===!1&&it.instanceColor!==null||it.isInstancedMesh&&Xt.instancingMorph===!0&&it.morphTexture===null||it.isInstancedMesh&&Xt.instancingMorph===!1&&it.morphTexture!==null||Xt.envMap!==Bt||ft.fog===!0&&Xt.fog!==Rt||Xt.numClippingPlanes!==void 0&&(Xt.numClippingPlanes!==at.numPlanes||Xt.numIntersection!==at.numIntersection)||Xt.vertexAlphas!==qt||Xt.vertexTangents!==Zt||Xt.morphTargets!==Gt||Xt.morphNormals!==se||Xt.morphColors!==ye||Xt.toneMapping!==Le||Xt.morphTargetsCount!==ve)&&(he=!0):(he=!0,Xt.__version=ft.version);let An=Xt.currentProgram;he===!0&&(An=Fc(ft,tt,it));let Sr=!1,En=!1,Yo=!1,Te=An.getUniforms(),Vn=Xt.uniforms;if(ot.useProgram(An.program)&&(Sr=!0,En=!0,Yo=!0),ft.id!==b&&(b=ft.id,En=!0),Sr||E!==I){ot.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),Te.setValue(B,"projectionMatrix",I.projectionMatrix),Te.setValue(B,"viewMatrix",I.matrixWorldInverse);let gn=Te.map.cameraPosition;gn!==void 0&&gn.setValue(B,$.setFromMatrixPosition(I.matrixWorld)),lt.logarithmicDepthBuffer&&Te.setValue(B,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(ft.isMeshPhongMaterial||ft.isMeshToonMaterial||ft.isMeshLambertMaterial||ft.isMeshBasicMaterial||ft.isMeshStandardMaterial||ft.isShaderMaterial)&&Te.setValue(B,"isOrthographic",I.isOrthographicCamera===!0),E!==I&&(E=I,En=!0,Yo=!0)}if(it.isSkinnedMesh){Te.setOptional(B,it,"bindMatrix"),Te.setOptional(B,it,"bindMatrixInverse");let ln=it.skeleton;ln&&(ln.boneTexture===null&&ln.computeBoneTexture(),Te.setValue(B,"boneTexture",ln.boneTexture,Et))}it.isBatchedMesh&&(Te.setOptional(B,it,"batchingTexture"),Te.setValue(B,"batchingTexture",it._matricesTexture,Et),Te.setOptional(B,it,"batchingIdTexture"),Te.setValue(B,"batchingIdTexture",it._indirectTexture,Et),Te.setOptional(B,it,"batchingColorTexture"),it._colorsTexture!==null&&Te.setValue(B,"batchingColorTexture",it._colorsTexture,Et));let Gn=ht.morphAttributes;if((Gn.position!==void 0||Gn.normal!==void 0||Gn.color!==void 0)&&rt.update(it,ht,An),(En||Xt.receiveShadow!==it.receiveShadow)&&(Xt.receiveShadow=it.receiveShadow,Te.setValue(B,"receiveShadow",it.receiveShadow)),ft.isMeshGouraudMaterial&&ft.envMap!==null&&(Vn.envMap.value=Bt,Vn.flipEnvMap.value=Bt.isCubeTexture&&Bt.isRenderTargetTexture===!1?-1:1),ft.isMeshStandardMaterial&&ft.envMap===null&&tt.environment!==null&&(Vn.envMapIntensity.value=tt.environmentIntensity),En&&(Te.setValue(B,"toneMappingExposure",y.toneMappingExposure),Xt.needsLights&&C1(Vn,Yo),Rt&&ft.fog===!0&&J.refreshFogUniforms(Vn,Rt),J.refreshMaterialUniforms(Vn,ft,U,W,m.state.transmissionRenderTarget[I.id]),No.upload(B,f0(Xt),Vn,Et)),ft.isShaderMaterial&&ft.uniformsNeedUpdate===!0&&(No.upload(B,f0(Xt),Vn,Et),ft.uniformsNeedUpdate=!1),ft.isSpriteMaterial&&Te.setValue(B,"center",it.center),Te.setValue(B,"modelViewMatrix",it.modelViewMatrix),Te.setValue(B,"normalMatrix",it.normalMatrix),Te.setValue(B,"modelMatrix",it.matrixWorld),ft.isShaderMaterial||ft.isRawShaderMaterial){let ln=ft.uniformsGroups;for(let gn=0,wf=ln.length;gn<wf;gn++){let bs=ln[gn];St.update(bs,An),St.bind(bs,An)}}return An}function C1(I,tt){I.ambientLightColor.needsUpdate=tt,I.lightProbe.needsUpdate=tt,I.directionalLights.needsUpdate=tt,I.directionalLightShadows.needsUpdate=tt,I.pointLights.needsUpdate=tt,I.pointLightShadows.needsUpdate=tt,I.spotLights.needsUpdate=tt,I.spotLightShadows.needsUpdate=tt,I.rectAreaLights.needsUpdate=tt,I.hemisphereLights.needsUpdate=tt}function R1(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(I,tt,ht){let ft=Tt.get(I);ft.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,ft.__autoAllocateDepthBuffer===!1&&(ft.__useRenderToTexture=!1),Tt.get(I.texture).__webglTexture=tt,Tt.get(I.depthTexture).__webglTexture=ft.__autoAllocateDepthBuffer?void 0:ht,ft.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,tt){let ht=Tt.get(I);ht.__webglFramebuffer=tt,ht.__useDefaultFramebuffer=tt===void 0};let I1=B.createFramebuffer();this.setRenderTarget=function(I,tt=0,ht=0){A=I,S=tt,w=ht;let ft=!0,it=null,Rt=!1,Nt=!1;if(I){let Bt=Tt.get(I);if(Bt.__useDefaultFramebuffer!==void 0)ot.bindFramebuffer(B.FRAMEBUFFER,null),ft=!1;else if(Bt.__webglFramebuffer===void 0)Et.setupRenderTarget(I);else if(Bt.__hasExternalTextures)Et.rebindTextures(I,Tt.get(I.texture).__webglTexture,Tt.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let Gt=I.depthTexture;if(Bt.__boundDepthTexture!==Gt){if(Gt!==null&&Tt.has(Gt)&&(I.width!==Gt.image.width||I.height!==Gt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Et.setupDepthRenderbuffer(I)}}let qt=I.texture;(qt.isData3DTexture||qt.isDataArrayTexture||qt.isCompressedArrayTexture)&&(Nt=!0);let Zt=Tt.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(Zt[tt])?it=Zt[tt][ht]:it=Zt[tt],Rt=!0):I.samples>0&&Et.useMultisampledRTT(I)===!1?it=Tt.get(I).__webglMultisampledFramebuffer:Array.isArray(Zt)?it=Zt[ht]:it=Zt,R.copy(I.viewport),L.copy(I.scissor),Y=I.scissorTest}else R.copy(et).multiplyScalar(U).floor(),L.copy(ct).multiplyScalar(U).floor(),Y=xt;if(ht!==0&&(it=I1),ot.bindFramebuffer(B.FRAMEBUFFER,it)&&ft&&ot.drawBuffers(I,it),ot.viewport(R),ot.scissor(L),ot.setScissorTest(Y),Rt){let Bt=Tt.get(I.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Bt.__webglTexture,ht)}else if(Nt){let Bt=tt;for(let qt=0;qt<I.textures.length;qt++){let Zt=Tt.get(I.textures[qt]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+qt,Zt.__webglTexture,ht,Bt)}}else if(I!==null&&ht!==0){let Bt=Tt.get(I.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Bt.__webglTexture,ht)}b=-1},this.readRenderTargetPixels=function(I,tt,ht,ft,it,Rt,Nt,Ot=0){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Bt=Tt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Nt!==void 0&&(Bt=Bt[Nt]),Bt){ot.bindFramebuffer(B.FRAMEBUFFER,Bt);try{let qt=I.textures[Ot],Zt=qt.format,Gt=qt.type;if(!lt.textureFormatReadable(Zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!lt.textureTypeReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}tt>=0&&tt<=I.width-ft&&ht>=0&&ht<=I.height-it&&(I.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Ot),B.readPixels(tt,ht,ft,it,Pt.convert(Zt),Pt.convert(Gt),Rt))}finally{let qt=A!==null?Tt.get(A).__webglFramebuffer:null;ot.bindFramebuffer(B.FRAMEBUFFER,qt)}}},this.readRenderTargetPixelsAsync=async function(I,tt,ht,ft,it,Rt,Nt,Ot=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Bt=Tt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Nt!==void 0&&(Bt=Bt[Nt]),Bt)if(tt>=0&&tt<=I.width-ft&&ht>=0&&ht<=I.height-it){ot.bindFramebuffer(B.FRAMEBUFFER,Bt);let qt=I.textures[Ot],Zt=qt.format,Gt=qt.type;if(!lt.textureFormatReadable(Zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!lt.textureTypeReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let se=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,se),B.bufferData(B.PIXEL_PACK_BUFFER,Rt.byteLength,B.STREAM_READ),I.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Ot),B.readPixels(tt,ht,ft,it,Pt.convert(Zt),Pt.convert(Gt),0);let ye=A!==null?Tt.get(A).__webglFramebuffer:null;ot.bindFramebuffer(B.FRAMEBUFFER,ye);let Le=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await og(B,Le,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,se),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Rt),B.deleteBuffer(se),B.deleteSync(Le),Rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,tt=null,ht=0){let ft=Math.pow(2,-ht),it=Math.floor(I.image.width*ft),Rt=Math.floor(I.image.height*ft),Nt=tt!==null?tt.x:0,Ot=tt!==null?tt.y:0;Et.setTexture2D(I,0),B.copyTexSubImage2D(B.TEXTURE_2D,ht,0,0,Nt,Ot,it,Rt),ot.unbindTexture()};let P1=B.createFramebuffer(),L1=B.createFramebuffer();this.copyTextureToTexture=function(I,tt,ht=null,ft=null,it=0,Rt=null){Rt===null&&(it!==0?(jr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Rt=it,it=0):Rt=0);let Nt,Ot,Bt,qt,Zt,Gt,se,ye,Le,Se=I.isCompressedTexture?I.mipmaps[Rt]:I.image;if(ht!==null)Nt=ht.max.x-ht.min.x,Ot=ht.max.y-ht.min.y,Bt=ht.isBox3?ht.max.z-ht.min.z:1,qt=ht.min.x,Zt=ht.min.y,Gt=ht.isBox3?ht.min.z:0;else{let Gn=Math.pow(2,-it);Nt=Math.floor(Se.width*Gn),Ot=Math.floor(Se.height*Gn),I.isDataArrayTexture?Bt=Se.depth:I.isData3DTexture?Bt=Math.floor(Se.depth*Gn):Bt=1,qt=0,Zt=0,Gt=0}ft!==null?(se=ft.x,ye=ft.y,Le=ft.z):(se=0,ye=0,Le=0);let ve=Pt.convert(tt.format),Xt=Pt.convert(tt.type),we;tt.isData3DTexture?(Et.setTexture3D(tt,0),we=B.TEXTURE_3D):tt.isDataArrayTexture||tt.isCompressedArrayTexture?(Et.setTexture2DArray(tt,0),we=B.TEXTURE_2D_ARRAY):(Et.setTexture2D(tt,0),we=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,tt.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,tt.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,tt.unpackAlignment);let he=B.getParameter(B.UNPACK_ROW_LENGTH),An=B.getParameter(B.UNPACK_IMAGE_HEIGHT),Sr=B.getParameter(B.UNPACK_SKIP_PIXELS),En=B.getParameter(B.UNPACK_SKIP_ROWS),Yo=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,Se.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Se.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,qt),B.pixelStorei(B.UNPACK_SKIP_ROWS,Zt),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Gt);let Te=I.isDataArrayTexture||I.isData3DTexture,Vn=tt.isDataArrayTexture||tt.isData3DTexture;if(I.isDepthTexture){let Gn=Tt.get(I),ln=Tt.get(tt),gn=Tt.get(Gn.__renderTarget),wf=Tt.get(ln.__renderTarget);ot.bindFramebuffer(B.READ_FRAMEBUFFER,gn.__webglFramebuffer),ot.bindFramebuffer(B.DRAW_FRAMEBUFFER,wf.__webglFramebuffer);for(let bs=0;bs<Bt;bs++)Te&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Tt.get(I).__webglTexture,it,Gt+bs),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Tt.get(tt).__webglTexture,Rt,Le+bs)),B.blitFramebuffer(qt,Zt,Nt,Ot,se,ye,Nt,Ot,B.DEPTH_BUFFER_BIT,B.NEAREST);ot.bindFramebuffer(B.READ_FRAMEBUFFER,null),ot.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(it!==0||I.isRenderTargetTexture||Tt.has(I)){let Gn=Tt.get(I),ln=Tt.get(tt);ot.bindFramebuffer(B.READ_FRAMEBUFFER,P1),ot.bindFramebuffer(B.DRAW_FRAMEBUFFER,L1);for(let gn=0;gn<Bt;gn++)Te?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Gn.__webglTexture,it,Gt+gn):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Gn.__webglTexture,it),Vn?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ln.__webglTexture,Rt,Le+gn):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,ln.__webglTexture,Rt),it!==0?B.blitFramebuffer(qt,Zt,Nt,Ot,se,ye,Nt,Ot,B.COLOR_BUFFER_BIT,B.NEAREST):Vn?B.copyTexSubImage3D(we,Rt,se,ye,Le+gn,qt,Zt,Nt,Ot):B.copyTexSubImage2D(we,Rt,se,ye,qt,Zt,Nt,Ot);ot.bindFramebuffer(B.READ_FRAMEBUFFER,null),ot.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Vn?I.isDataTexture||I.isData3DTexture?B.texSubImage3D(we,Rt,se,ye,Le,Nt,Ot,Bt,ve,Xt,Se.data):tt.isCompressedArrayTexture?B.compressedTexSubImage3D(we,Rt,se,ye,Le,Nt,Ot,Bt,ve,Se.data):B.texSubImage3D(we,Rt,se,ye,Le,Nt,Ot,Bt,ve,Xt,Se):I.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Rt,se,ye,Nt,Ot,ve,Xt,Se.data):I.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Rt,se,ye,Se.width,Se.height,ve,Se.data):B.texSubImage2D(B.TEXTURE_2D,Rt,se,ye,Nt,Ot,ve,Xt,Se);B.pixelStorei(B.UNPACK_ROW_LENGTH,he),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,An),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Sr),B.pixelStorei(B.UNPACK_SKIP_ROWS,En),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Yo),Rt===0&&tt.generateMipmaps&&B.generateMipmap(we),ot.unbindTexture()},this.initRenderTarget=function(I){Tt.get(I).__webglFramebuffer===void 0&&Et.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?Et.setTextureCube(I,0):I.isData3DTexture?Et.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?Et.setTexture2DArray(I,0):Et.setTexture2D(I,0),ot.unbindTexture()},this.resetState=function(){S=0,w=0,A=null,ot.reset(),It.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=oe._getDrawingBufferColorSpace(t),e.unpackColorSpace=oe._getUnpackColorSpace()}};function Xg(s){let t=s.grid,e=s.values.length,n=s.values[0].length,i=new Float32Array(e*n);s.values.forEach((c,h)=>c.forEach((u,f)=>i[h*n+f]=u/10));let r=(c,h)=>i[Math.min(e-1,Math.max(0,h))*n+Math.min(n-1,Math.max(0,c))];function o(c,h){let u=(c-t.west)/t.step,f=(t.north-h)/t.step,d=Math.floor(u),p=Math.floor(f),x=u-d,g=f-p,m=r(d,p),v=r(d+1,p),_=r(d,p+1),y=r(d+1,p+1);return m*(1-x)*(1-g)+v*x*(1-g)+_*(1-x)*g+y*x*g}function a(c,h){let u=(c-t.west)/t.step,f=(h-t.north)/t.step,d=Math.floor(u),p=Math.floor(f),x=u-d,g=f-p,m=-p,v=r(d,m),_=r(d+1,m),y=r(d,m-1),M=r(d+1,m-1);return x>=g?v+x*(_-v)+g*(M-_):v+g*(y-v)+x*(M-y)}let l={west:t.west,north:t.north,east:t.west+(n-1)*t.step,south:t.north-(e-1)*t.step};return{height:o,surface:a,step:t.step,west:t.west,north:t.north,bounds:l,min:s.min_ft,max:s.max_ft}}var gs=(s,t)=>[Math.floor(s/1e3),Math.floor(t/1e3)],xs=(s,t)=>s+"_"+t;function ju(s,t,e){let n=[],[i,r]=gs(s-e,t-e),[o,a]=gs(s+e,t+e);for(let l=i;l<=o;l++)for(let c=r;c<=a;c++){let h=Math.max(l*1e3-s,0,s-(l+1)*1e3),u=Math.max(c*1e3-t,0,t-(c+1)*1e3),f=Math.hypot(h,u);f<=e&&n.push({i:l,j:c,key:xs(l,c),d:f})}return n.sort((l,c)=>l.d-c.d||l.i-c.i||l.j-c.j)}var tS=["illustrated","geometry"];function Bp(s,t,e,n={place:"medford-square",heading_deg:0}){let i=new URLSearchParams(String(s||"").replace(/^\?/,"")),r=tS.includes(i.get("mode"))?i.get("mode"):"illustrated",o=i.get("city")!=="0",a=String(t||"").replace(/^#/,"").split(",").map(Number),l=e.find(u=>u.key===n.place)||e[0],c={x:l.point[0]/10,y:l.point[1]/10,heading:n.heading_deg||0,place:l.key},h=e.find(u=>"#"+u.key===t);return h?c={x:h.point[0]/10,y:h.point[1]/10,heading:0,place:h.key}:a.length>=2&&a.slice(0,2).every(Number.isFinite)&&(c={x:a[0],y:a[1],heading:Number.isFinite(a[2])?(a[2]%360+360)%360:0,place:null}),{mode:r,city:o,...c}}function qg(s){let t=new URLSearchParams;s.mode!=="illustrated"&&t.set("mode",s.mode),s.city||t.set("city","0");let e=t.toString(),n=(Math.round(s.heading)%360+360)%360;return(e?"?"+e:"")+"#"+s.x.toFixed(1)+","+s.y.toFixed(1)+","+n}function Yg(s,t,e){let n=!1;for(let i of e)for(let r=0,o=i.length-2;r<i.length;o=r,r+=2){let a=i[r],l=i[r+1],c=i[o],h=i[o+1];l>t!=h>t&&s<(c-a)*(t-l)/(h-l)+a&&(n=!n)}return n}function Zg(s,t,e){return s.p.filter(n=>n[3].some(i=>Yg(t,e,i)))}function $g(s){let t=s.trim().split(/\r?\n/),e=t[0].split(","),n=e.indexOf("source_row"),i=e.indexOf("height_ft"),r=e.indexOf("struct_id"),o=new Map;for(let a=1;a<t.length;a++){let l=t[a].split(",");l[i]!==""&&Number(l[i])>0&&o.set(Number(l[n]),{ft:Number(l[i]),struct:l[r]})}return o}function Jg(s){let t=s.fields,e=s.strings,n=c=>t.indexOf(c),[i,r,o,a,l]=["OBJECTID","east","north","Common_Name","Diameter_at_Breast_Height"].map(n);return s.trees.map(c=>{let h=c[a]==null?"":e[c[a]],u=/^vacant site/i.test(h)?"vacant":/^stump/i.test(h)?"stump":"tree";return{id:c[i],x:c[r]/10,y:c[o]/10,name:h,kind:u,dbh:l>=0&&c[l]>0?c[l]:0}})}function ys(s,t,e){for(let n of s){let i=1/0,r=1/0,o=-1/0,a=-1/0,l=typeof n.g[0]=="number"?[n.g]:n.g;for(let d of l)for(let p=0;p<d.length;p+=2)d[p]<i&&(i=d[p]),d[p]>o&&(o=d[p]),d[p+1]<r&&(r=d[p+1]),d[p+1]>a&&(a=d[p+1]);let[c,h]=gs(i/10,r/10),[u,f]=gs(o/10,a/10);for(let d=c;d<=u;d++)for(let p=h;p<=f;p++){let x=xs(d,p);t.has(x)||t.set(x,[]),t.get(x).push({layer:e,f:n})}}return t}function gc(s){if(!s.length)return{frames:0,median:null,p95:null};let t=[...s].sort((n,i)=>n-i),e=n=>t[Math.min(t.length-1,Math.floor(n*t.length))];return{frames:t.length,median:+e(.5).toFixed(2),p95:+e(.95).toFixed(2)}}function ko(s,t,e,n){let i=s*10,r=t*10,o=e*10;for(let a of n){let l=a.bbox;if(!(s<l[0]-e||s>l[2]+e||t<l[1]-e||t>l[3]+e))for(let c of a.rings){if(Yg(i,r,c))return a;for(let h of c)for(let u=0,f=h.length-2;u<h.length;f=u,u+=2){let d=h[f],p=h[f+1],x=h[u]-d,g=h[u+1]-p,m=Math.max(0,Math.min(1,((i-d)*x+(r-p)*g)/(x*x+g*g||1)));if(Math.hypot(d+m*x-i,p+m*g-r)<o)return a}}}return null}function Kg(s,t,e,n,i,r){return ko(s,t,i,r)?[s+e,t+n]:ko(s+e,t+n,i,r)?ko(s+e,t,i,r)?ko(s,t+n,i,r)?[s,t]:[s,t+n]:[s+e,t]:[s+e,t+n]}var kp={MassGIS:"MassGIS structures and parcels",City:"City of Medford GIS (reuse terms unconfirmed)",OSM:"(c) OpenStreetMap contributors",MBTA:"MBTA schedule feed (approximate)",USGS:"USGS 3DEP terrain"},jg={motorway:44,trunk:40,primary:40,secondary:34,tertiary:30,unclassified:24,residential:24,living_street:20,service:12,track:10,busway:12};function Yn(s){let t=parseFloat(s.width);if(Number.isFinite(t)&&t>2&&t<40)return t*3.2808;let e=String(s.highway||"").replace(/_link$/,"");return jg[e]||0}var eS=s=>s.tags&&jg[String(s.tags.highway||"").replace(/_link$/,"")]!==void 0&&!/^(proposed|construction)$/.test(s.tags.highway),nS=s=>s.kind==="tree",iS=s=>s.kind!=="tree",sS={name:"geometry",background:"#e4e6e8",ground:"#d7d4ca",groundSource:"USGS",passes:[{layer:"osm:parks",kind:"fill",color:"#f6d3b0",source:"OSM"},{layer:"city:parks-rec",kind:"outline",color:"#2f8f8a",width:1.5,source:"City"},{layer:"city:open-space",kind:"outline",color:"#2f8f8a",width:1.5,source:"City"},{layer:"city:cemeteries",kind:"outline",color:"#2f8f8a",width:1.5,source:"City"},{layer:"city:recreation",kind:"outline",color:"#3aa39d",width:1,source:"City"},{layer:"osm:water",kind:"fill",color:"#f2b98a",source:"OSM"},{layer:"city:ponds",kind:"fill",color:"#7cbfc0",source:"City"},{layer:"city:mystic-river",kind:"fill",color:"#7cbfc0",source:"City"},{layer:"city:streams",kind:"line",color:"#4fa7a8",width:3,source:"City"},{layer:"city:driveways",kind:"fill",color:"#a9d4d0",source:"City"},{layer:"city:sidewalks",kind:"fill",color:"#6fbab4",source:"City"},{layer:"city:bridges",kind:"fill",color:"#0d4f6b88",source:"City"},{layer:"city:bridges",kind:"outline",color:"#0d4f6b",width:2.5,source:"City"},{layer:"city:trails",kind:"line",color:"#2f8f8a",width:1.5,dash:[6,4],source:"City"},{layer:"city:asphalt-paint",kind:"line",color:"#0e5652",width:1,source:"City"},{layer:"massgis:parcels",kind:"lot",color:"#3f4f73",width:.9,source:"MassGIS"},{layer:"osm:paths",kind:"line",color:"#e9a15c",width:1.2,source:"OSM"},{layer:"osm:sidewalks",kind:"line",color:"#e48a3a",width:1.6,source:"OSM"},{layer:"osm:water-line",kind:"line",color:"#f2b98a",width:3,source:"OSM"},{layer:"osm:streets",kind:"line",color:"#c8571a",width:2.2,source:"OSM"},{layer:"osm:crossings-line",kind:"line",color:"#a83c0c",width:1.4,source:"OSM"},{layer:"mbta:bus",kind:"line",color:"#a479c2",width:1.6,source:"MBTA"},{layer:"mbta:rail",kind:"line",color:"#6d2f94",width:3.5,source:"MBTA"},{layer:"mbta:stops",kind:"dot",color:"#6d2f94",radius:2.5,source:"MBTA"},{layer:"osm:crossings",kind:"dot",color:"#a83c0c",radius:2,source:"OSM"},{layer:"osm:signals",kind:"dot",color:"#6e1f00",radius:3,source:"OSM"},{layer:"city:trees",kind:"dot",color:"#0b4a47",radius:1.6,filter:nS,source:"City"},{layer:"city:trees",kind:"ring",color:"#0b4a47",radius:1.6,width:.5,filter:iS,source:"City"}],building:{wall:"#c5cad4",roof:"#a3abba",slab:"#efebe0",slabRoof:"#f4f1e8",slabEdge:"#4b4336"},fog:[900,2100],light:{hemi:2.2,sun:1.6}},rS={name:"illustrated",background:"#bcd3e2",ground:"#a8b68c",groundIllustration:"ground colour",passes:[{layer:"osm:parks",kind:"fill",color:"#93ad72",source:"OSM",illustration:"park colour"},{layer:"city:parks-rec",kind:"fill",color:"#93ad72",source:"City",illustration:"park colour"},{layer:"city:open-space",kind:"fill",color:"#8ea86e",source:"City",illustration:"park colour"},{layer:"city:cemeteries",kind:"fill",color:"#9bb27c",source:"City",illustration:"park colour"},{layer:"city:recreation",kind:"fill",color:"#a5b98b",source:"City",illustration:"field colour"},{layer:"osm:water",kind:"fill",color:"#7fa9c2",source:"OSM",illustration:"water colour"},{layer:"city:ponds",kind:"fill",color:"#7fa9c2",source:"City",illustration:"water colour"},{layer:"city:mystic-river",kind:"fill",color:"#7fa9c2",source:"City",illustration:"water colour"},{layer:"city:streams",kind:"line",color:"#7fa9c2",width:4,source:"City",illustration:"water colour"},{layer:"osm:water-line",kind:"line",color:"#7fa9c2",width:4,source:"OSM",illustration:"water colour"},{layer:"osm:streets",kind:"road",color:"#6c6e72",filter:eS,source:"OSM",illustration:"street width (class default where OpenStreetMap maps none)"},{layer:"city:driveways",kind:"fill",color:"#9c9890",source:"City",illustration:"paving colour"},{layer:"city:sidewalks",kind:"fill",color:"#cfcbc2",raise:.5,source:"City",illustration:"paving colour and kerb height"},{layer:"osm:sidewalks",kind:"line",color:"#cfcbc2",width:5,source:"OSM",illustration:"sidewalk width"},{layer:"osm:paths",kind:"line",color:"#c9b99a",width:4,source:"OSM",illustration:"path width"},{layer:"city:bridges",kind:"fill",color:"#8d8a84",source:"City",illustration:"deck colour"},{layer:"city:bridges",kind:"outline",color:"#0d4f6b",width:2,source:"City"},{layer:"city:trails",kind:"line",color:"#b9a67f",width:3,source:"City",illustration:"trail width"},{layer:"osm:crossings-line",kind:"line",color:"#e9e5da",width:6,source:"OSM",illustration:"crossing width"},{layer:"city:asphalt-paint",kind:"line",color:"#f4f1e6",width:1,source:"City"},{layer:"massgis:parcels",kind:"lot",color:"#4a5a7a55",width:.6,source:"MassGIS"},{layer:"mbta:bus",kind:"line",color:"#a479c288",width:.8,source:"MBTA"},{layer:"mbta:rail",kind:"line",color:"#6d2f94",width:3,source:"MBTA"},{layer:"mbta:stops",kind:"dot",color:"#6d2f94",radius:2,source:"MBTA"},{layer:"osm:crossings",kind:"dot",color:"#f4f1e6",radius:2,source:"OSM"},{layer:"osm:signals",kind:"dot",color:"#3b3b3b",radius:2.5,source:"OSM"}],building:{walls:["#d9ccb6","#cbb79c","#bba78f","#e2d8c6","#aaa59b","#c08a68","#d3c2a3","#b9b2a4"],roof:"#77706a",edge:"#5e5750",slab:"#efebe0",slabRoof:"#f4f1e8",slabEdge:"#4b4336"},illustrations:["sky and clouds","sunlight and shadows","ground colour","surface colours and textures","street widths","kerb lines and height","paint line width","wall colours","roof edge band","window rhythm","signal posts","tree canopies","signal mast arms, heads and phases at mapped OpenStreetMap signals","street lamps and utility poles (Medford maps none)","street-name blades (names from OpenStreetMap)","parked and moving vehicles","people on the sidewalks","bus stop poles at MBTA stop points","buses on MBTA route shapes and trains on MBTA lines (not live positions)","hydrants, litter bins and bus stop benches"],fog:[700,2e3],light:{hemi:1.9,sun:2.2}},Qg={geometry:sS,illustrated:rS};function tx(s){return s=Math.imul(s^2654435769,2246822507),s^=s>>>13,Math.imul(s,3266489909)>>>0}function aS(s){let t=0;for(let e=0,n=s.length-2;e<s.length;n=e,e+=2)t+=s[n]*s[e+1]-s[e]*s[n+1];return t/2}function lS(s,t,e){let n=1/0,i=-1/0,r=0,o=0,a=0;for(let u of s[5]){let f=u[0];for(let d=0;d<f.length;d+=2){let p=e(f[d]/10,f[d+1]/10);n=Math.min(n,p),i=Math.max(i,p),r+=f[d],o+=f[d+1],a++}}let l=t?t.get(s[0]):void 0,c=n-.3;if(!l)return{base:c,top:i+1.5,height:null};let h=Math.max(e(r/a/10,o/a/10)+l.ft,c+2);return{base:c,top:h,height:l.ft}}function ex(s,t,e,n,i,r={}){let o=[],a=[],l=[],c=[],h=[],u=[],f=[],p=new s.Color,x=i.name==="illustrated",g=0,m=(w,A,b)=>o.push(w,A,-b),v=(w,A)=>{p.set(w);for(let b=0;b<A;b++)a.push(p.r,p.g,p.b)};for(let w of t.b){let A=lS(w,e,n);l.push(g);let b=1/0,E=1/0,R=-1/0,L=-1/0;for(let W of w[5])for(let U=0;U<W[0].length;U+=2)b=Math.min(b,W[0][U]/10),R=Math.max(R,W[0][U]/10),E=Math.min(E,W[0][U+1]/10),L=Math.max(L,W[0][U+1]/10);c.push({row:w[0],struct:w[1],imageryDate:w[2],imagery:w[3],type:w[4],...A,bbox:[b,E,R,L],rings:w[5]});let Y=A.height!==null,V=i.building,G=Y?x?V.walls[tx(w[0])%V.walls.length]:V.wall:V.slab,z=Y?V.roof:V.slabRoof;for(let W of w[5]){for(let et of W){let ct=x&&Y&&A.top-A.base>4?.8:0;for(let xt=0,X=et.length-2;xt<et.length;X=xt,xt+=2){let K=et[X]/10,F=et[X+1]/10,D=et[xt]/10,$=et[xt+1]/10,Q=A.top-ct;m(K,A.base,F),m(D,A.base,$),m(D,Q,$),m(K,A.base,F),m(D,Q,$),m(K,Q,F),v(G,6),g+=2,ct&&(m(K,Q,F),m(D,Q,$),m(D,A.top,$),m(K,Q,F),m(D,A.top,$),m(K,A.top,F),v(V.edge,6),g+=2),Y||f.push(K,A.top+.05,-F,D,A.top+.05,-$)}}let U=[],Z=[];W.forEach((et,ct)=>{let xt=[];for(let X=0;X<et.length;X+=2)xt.push(new s.Vector2(et[X]/10,et[X+1]/10));ct?Z.push(xt):U.push(...xt)});let j=U.concat(...Z);for(let et of s.ShapeUtils.triangulateShape(U,Z)){for(let ct of et)m(j[ct].x,A.top,j[ct].y);v(z,3),g++}if(x&&Y&&A.height>=8){let et=W[0],ct=aS(et)>0?1:-1,xt=A.top-A.height+.6,X=A.top-.8-.2,K=Math.max(1,Math.round(A.height/10.5));for(let F=0,D=et.length-2;F<et.length;D=F,F+=2){let $=et[D]/10,Q=et[D+1]/10,st=et[F]/10,gt=et[F+1]/10,bt=Math.hypot(st-$,gt-Q);if(bt<6||X-xt<5)continue;let B=ct*(gt-Q)/bt*.2,dt=-ct*(st-$)/bt*.2,ut=[$+B,Q+dt],lt=[st+B,gt+dt],ot=Math.max(1,Math.round(bt/9));h.push(ut[0],xt,-ut[1],lt[0],xt,-lt[1],lt[0],X,-lt[1],ut[0],xt,-ut[1],lt[0],X,-lt[1],ut[0],X,-ut[1]),u.push(0,0,ot,0,ot,K,0,0,ot,K,0,K)}}}}let _=new s.BufferGeometry;_.setAttribute("position",new s.Float32BufferAttribute(o,3)),_.setAttribute("color",new s.Float32BufferAttribute(a,3)),_.computeVertexNormals(),_.computeBoundingSphere();let y=new s.Mesh(_,r.material||new s.MeshLambertMaterial({vertexColors:!0,side:s.DoubleSide}));y.name="structures "+t.tile.join("_"),y.userData={source:"MassGIS",heights:e?"City":null,kind:"structures",starts:l,records:c},x&&(y.userData.illustration="wall colours and roof edge band");let M=null;if(f.length){let w=new s.BufferGeometry;w.setAttribute("position",new s.Float32BufferAttribute(f,3)),M=new s.LineSegments(w,r.edgeMaterial||new s.LineBasicMaterial({color:i.building.slabEdge})),M.name="height not mapped "+t.tile.join("_"),M.userData={source:"MassGIS",kind:"no-height outline"},M.raycast=()=>{}}let S=null;if(h.length){let w=new s.BufferGeometry;w.setAttribute("position",new s.Float32BufferAttribute(h,3)),w.setAttribute("uv",new s.Float32BufferAttribute(u,2)),S=new s.Mesh(w,r.windowMaterial||new s.MeshBasicMaterial({color:3424334})),S.name="window rhythm "+t.tile.join("_"),S.userData={illustration:"window rhythm",kind:"windows"},S.raycast=()=>{}}return{mesh:y,windows:S,outlines:M,starts:l,records:c}}function nx(s,t,e,n,i,r,o){let a=Math.round(1e3/i),l=[],c=[],h=[];for(let d=0;d<=a;d++)for(let p=0;p<=a;p++){let x=t*1e3+p*i,g=e*1e3+d*i;l.push(x,n(x,g),-g),c.push(p/a,d/a)}for(let d=0;d<a;d++)for(let p=0;p<a;p++){let x=d*(a+1)+p,g=x+1,m=x+a+1,v=m+1;h.push(x,g,v,x,v,m)}let u=new s.BufferGeometry;u.setAttribute("position",new s.Float32BufferAttribute(l,3)),u.setAttribute("uv",new s.Float32BufferAttribute(c,2)),u.setIndex(h),u.computeVertexNormals(),u.computeBoundingSphere();let f=new s.Mesh(u,new s.MeshLambertMaterial(r?{map:r}:{color:o.ground}));return f.name="ground "+t+"_"+e,f.userData={source:"USGS",kind:"ground",tile:[t,e]},o.groundIllustration&&(f.userData.illustration="ground and surface colours"),f}function ix(s,t,e){let n=t.filter(u=>u.kind==="tree");if(!n.length)return null;let i=new s.Group;i.name="tree canopies",i.userData={illustration:"tree canopies",source:"City"};let r=new s.InstancedMesh(new s.IcosahedronGeometry(1,1),new s.MeshLambertMaterial({color:6258501,flatShading:!0}),n.length),o=new s.InstancedMesh(new s.CylinderGeometry(.5,.7,1,6),new s.MeshLambertMaterial({color:7034435}),n.length),a=new s.Matrix4,l=new s.Quaternion,c=new s.Vector3,h=new s.Vector3;n.forEach((u,f)=>{let d=e(u.x,u.y),p=7+tx(u.id)%5;a.compose(h.set(u.x,d+9+p*.8,-u.y),l,c.set(p,p*.85,p)),r.setMatrixAt(f,a),a.compose(h.set(u.x,d+5,-u.y),l,c.set(1,10,1)),o.setMatrixAt(f,a)});for(let u of[r,o])u.userData={illustration:"tree canopies"},u.raycast=()=>{},i.add(u);return i}function sx(s,t,e){let n=new s.Group;n.name="stations",n.userData={source:"MBTA",approximate:!0};let i=new s.MeshLambertMaterial({color:7155604});for(let r of t){let o=e(r.point[0],r.point[1]),a=new s.Mesh(new s.BoxGeometry(1,14,1),i);a.position.set(r.point[0],o+7,-r.point[1]);let l=new s.Mesh(new s.BoxGeometry(6,3,.6),i);l.position.set(r.point[0],o+14,-r.point[1]);for(let c of[a,l])c.userData={source:"MBTA",kind:"station",station:r,approximate:!0},n.add(c)}return n}function rx(s){let t=[];return s.traverseVisible(e=>{e.userData&&e.userData.illustration&&t.push([e.name,e.userData.illustration])}),t}function ox(s,t,e,n){let i=[];if(t.position.length){let r=new s.BufferGeometry;r.setAttribute("position",new s.Float32BufferAttribute(t.position,3)),r.setAttribute("color",new s.Float32BufferAttribute(t.color,4)),r.computeVertexNormals(),r.computeBoundingSphere();let o=new s.Mesh(r,new s.MeshLambertMaterial({vertexColors:!0,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}));o.name="mapped ground "+n.join("_"),o.renderOrder=1,o.userData={kind:"overlay",sources:[...new Set(t.passes.map(a=>a.source))],passes:t.passes},e.name==="illustrated"&&(o.userData.illustration="ground and surface colours"),o.raycast=()=>{},i.push(o)}if(t.kerbs.length){let r=new s.BufferGeometry;r.setAttribute("position",new s.Float32BufferAttribute(t.kerbs,3)),r.computeVertexNormals();let o=new s.Mesh(r,new s.MeshLambertMaterial({color:12170410,side:s.DoubleSide}));o.name="kerbs "+n.join("_"),o.userData={illustration:"kerb height"},o.raycast=()=>{},i.push(o)}return i}var cS=180/Math.PI;function ax(s,t={}){if(!Array.isArray(s))throw new TypeError("paths must be an array");let e=t.nodeTolerance??1,n=t.headingLookahead??30,i=t.uTurnDegrees??150,r=t.sameStreetBias??60,o=t.maxHops??1e4,a=s.length,l=new Array(a),c=new Array(a),h=new Array(a),u=new Array(a),f=new Float64Array(a),d=new Uint8Array(a),p=new Int32Array(a),x=new Int32Array(a),g=1/0,m=1/0,v=-1/0,_=-1/0;for(let X=0;X<a;X++){let K=Array.isArray(s[X])?s[X]:[],F=K[1];h[X]=K[0]==null?"":String(K[0]),u[X]=h[X].trim().toLowerCase(),d[X]=K[2]?1:0;let D=F&&typeof F.length=="number"?F.length>>1:0,$=new Float64Array(D*2);for(let bt=0;bt<D*2;bt++){let B=+F[bt];if(!Number.isFinite(B)){D=0;break}$[bt]=B/10}let Q=new Float64Array(Math.max(D,1)),st=-1,gt=-1;for(let bt=1;bt<D;bt++){let B=Math.hypot($[2*bt]-$[2*bt-2],$[2*bt+1]-$[2*bt-1]);Q[bt]=Q[bt-1]+B,B>0&&(st<0&&(st=bt-1),gt=bt-1)}if(l[X]=D?$:new Float64Array(0),c[X]=Q,f[X]=D?Q[D-1]:0,p[X]=st,x[X]=gt,f[X]>0)for(let bt=0;bt<D;bt++){let B=$[2*bt],dt=$[2*bt+1];B<g&&(g=B),B>v&&(v=B),dt<m&&(m=dt),dt>_&&(_=dt)}}function y(X,K,F){let D=c[X],$=l[X].length>>1,Q=0,st=$-1;if(F>0){for(;Q<st;){let gt=Q+st+1>>1;D[gt]<=K?Q=gt:st=gt-1}return Q>x[X]?x[X]:Q}for(;Q<st;){let gt=Q+st>>1;D[gt]>=K?st=gt:Q=gt+1}return Q-1<p[X]?p[X]:Q-1}function M(X,K,F){let D=y(X,K,1),$=c[X],Q=l[X],st=(K-$[D])/($[D+1]-$[D]);return F[0]=Q[2*D]+st*(Q[2*D+2]-Q[2*D]),F[1]=Q[2*D+1]+st*(Q[2*D+3]-Q[2*D+1]),F}let S=new Int32Array(2*a).fill(-1),w=new Float64Array(4*a),A=[];{let X=new Map,K=[0,0],F=[0,0];for(let D=0;D<a;D++){if(!(f[D]>0))continue;let $=s[D],Q=$[1],st=l[D].length>>1;for(let gt=0;gt<2;gt++){let bt=$[3+gt],B=l[D][gt?2*st-2:0],dt=l[D][gt?2*st-1:1],ut=bt==null||bt===""?"p"+Q[gt?2*st-2:0]+","+Q[gt?2*st-1:1]:"n"+bt,lt=X.get(ut);if(lt===void 0&&(lt=A.length,A.push({x:B,y:dt,ends:[]}),X.set(ut,lt)),Math.hypot(A[lt].x-B,A[lt].y-dt)>e)continue;A[lt].ends.push(2*D+gt),S[2*D+gt]=lt;let ot=Math.min(n,f[D]);M(D,gt?f[D]:0,K),M(D,gt?f[D]-ot:ot,F);let wt=Math.hypot(F[0]-K[0],F[1]-K[1])||1;w[4*D+2*gt]=(F[0]-K[0])/wt,w[4*D+2*gt+1]=(F[1]-K[1])/wt}}}let b=(X,K,F,D)=>-Math.atan2(X*D-K*F,X*F+K*D)*cS;function E(X,K){let F=S[2*X+K];if(F<0)return[];let D=-w[4*X+2*K],$=-w[4*X+2*K+1],Q=[];for(let st of A[F].ends){if(st===2*X+K)continue;let gt=st>>1,bt=st&1,B=b(D,$,w[2*st],w[2*st+1]);Math.abs(B)>i||Q.push({i:gt,d:bt?f[gt]:0,dir:bt?-1:1,angle:B})}return Q}function R(X,K){let F=null,D=1/0;for(let $ of E(X,K)){let Q=Math.abs($.angle);u[X]&&u[$.i]===u[X]||(Q+=r),d[$.i]!==d[X]&&(Q+=5),Q<D&&(D=Q,F=$)}return F}function L(X){let K=X&&X.i;if(!Number.isInteger(K)||K<0||K>=a)throw new RangeError("bad path index: "+K);let F=+X.d;return F>0||(F=0),F>f[K]&&(F=f[K]),{i:K,d:F,dir:X.dir<0?-1:1}}let Y=t.cellSize??200,V=()=>Math.floor((v-g)/Y)+1,G=()=>Math.floor((_-m)/Y)+1;if(g!==1/0)for(;V()*G()>4e6;)Y*=2;let z=g===1/0?0:V(),W=g===1/0?0:G(),U=new Array(z*W);for(let X=0;X<a;X++){if(!(f[X]>0))continue;let K=l[X],F=c[X];for(let D=p[X];D<=x[X];D++){if(F[D+1]===F[D])continue;let $=K[2*D],Q=K[2*D+1],st=K[2*D+2],gt=K[2*D+3],bt=Math.floor((Math.min($,st)-g)/Y),B=Math.floor((Math.max($,st)-g)/Y),dt=Math.floor((Math.min(Q,gt)-m)/Y),ut=Math.floor((Math.max(Q,gt)-m)/Y);for(let lt=bt;lt<=B;lt++)for(let ot=dt;ot<=ut;ot++){let wt=ot*z+lt;(U[wt]||(U[wt]=[])).push(X,D)}}}function Z(X,K,F={}){if(!z||!Number.isFinite(X)||!Number.isFinite(K))return null;let D=F.maxDist??1/0,$=Math.floor((X-g)/Y),Q=Math.floor((K-m)/Y),st=Math.max(Math.abs($),Math.abs($-z+1),Math.abs(Q),Math.abs(Q-W+1)),gt=1/0,bt=-1,B=0,dt=0,ut=(ot,wt)=>{if(ot<0||wt<0||ot>=z||wt>=W)return;let Tt=U[wt*z+ot];if(Tt)for(let Et=0;Et<Tt.length;Et+=2){let Vt=Tt[Et],O=Tt[Et+1],C=l[Vt],T=C[2*O],k=C[2*O+1],H=C[2*O+2]-T,J=C[2*O+3]-k,N=H*H+J*J,nt=((X-T)*H+(K-k)*J)/N;nt=nt<0?0:nt>1?1:nt;let at=Math.hypot(T+nt*H-X,k+nt*J-K);(at<gt||at===gt&&Vt<bt)&&(gt=at,bt=Vt,dt=O,B=c[Vt][O]+nt*(c[Vt][O+1]-c[Vt][O]))}};for(let ot=0;ot<=st;ot++){if(ot===0)ut($,Q);else for(let wt=-ot;wt<=ot;wt++)ut($+wt,Q-ot),ut($+wt,Q+ot),wt>-ot&&wt<ot&&(ut($-ot,Q+wt),ut($+ot,Q+wt));if(gt<=ot*Y||ot*Y>D)break}if(bt<0||gt>D)return null;let lt=1;if(F.dx!=null||F.dy!=null){let ot=l[bt];lt=(ot[2*dt+2]-ot[2*dt])*(F.dx||0)+(ot[2*dt+3]-ot[2*dt+1])*(F.dy||0)<0?-1:1}return{i:bt,d:B,dir:lt,dist:gt}}function j(X){let{i:K,d:F,dir:D}=L(X),$=l[K];if(!(f[K]>0))return{x:$.length?$[0]:NaN,y:$.length?$[1]:NaN,dx:0,dy:0,name:h[K]};let Q=y(K,F,D),st=c[K],gt=st[Q+1]-st[Q],bt=(F-st[Q])/gt,B=$[2*Q+2]-$[2*Q],dt=$[2*Q+3]-$[2*Q+1];return{x:$[2*Q]+bt*B,y:$[2*Q+1]+bt*dt,dx:D*B/gt,dy:D*dt/gt,name:h[K]}}function et(X,K){let{i:F,d:D,dir:$}=L(X);if(K=+K,!K||!(f[F]>0))return{i:F,d:D,dir:$};if(K<0){let st=et({i:F,d:D,dir:-$},-K);return{i:st.i,d:st.d,dir:-st.dir}}let Q=K;for(let st=0;;st++){let gt=$>0?f[F]-D:D;if(Q<=gt)return D+=$*Q,{i:F,d:D<0?0:D>f[F]?f[F]:D,dir:$};Q-=gt,D=$>0?f[F]:0;let bt=st<o?R(F,$>0?1:0):null;if(!bt)return{i:F,d:D,dir:$};F=bt.i,D=bt.d,$=bt.dir}}function ct(X,{maxAhead:K=5280,limit:F=3}={}){let{i:D,d:$,dir:Q}=L(X),st=[],gt=new Set;if(!(f[D]>0))return st;let bt=0;for(let B=0;B<o&&st.length<F;B++){bt+=Q>0?f[D]-$:$;let dt=Q>0?1:0;if(bt>K||gt.has(2*D+dt))break;gt.add(2*D+dt);let ut=E(D,dt);if(!ut.length)break;ut.length>1&&st.push(ut.slice().sort((lt,ot)=>lt.angle-ot.angle).map(lt=>({pos:{i:lt.i,d:lt.d,dir:lt.dir},name:h[lt.i],angle:Math.round(lt.angle*10)/10+0,major:!!d[lt.i],distance:bt}))),{i:D,d:$,dir:Q}=ut.length===1?ut[0]:R(D,dt)}return st}function xt(X,{maxAhead:K=600}={}){return ct(X,{maxAhead:K,limit:1})[0]??[]}return{nearest:Z,sample:j,advance:et,turns:xt,junctions:ct}}var xc={roads:"road surface widened from OpenStreetMap centerlines",curbs:"kerbs along City sidewalk edges beside a street",markings:"paint line width",footpaths:"path width",walksFromLines:"sidewalk width from OpenStreetMap lines"},hS=/^(motorway|trunk|primary|secondary)(_link)?$/,cx=s=>s.kind==="line"&&Yn(s.tags||{})>0&&!/^(proposed|construction|raceway)$/.test(s.tags.highway),fr=s=>typeof s[0]=="number"?[s]:s;function uS(s){let t=s.length;return t>4&&s[0]===s[t-2]&&s[1]===s[t-1]?s.slice(0,t-2):s}function lx(s,t,e){let n=!1;for(let i=0,r=e.length-2;i<e.length;r=i,i+=2)e[i+1]>t!=e[r+1]>t&&s<(e[r]-e[i])*(t-e[i+1])/(e[r+1]-e[i+1])+e[i]&&(n=!n);return n}function fS(s){let t=s.map(uS).filter(i=>i.length>=6);if(t.length<2)return t.map(i=>[i]);let e=t.map((i,r)=>t.reduce((o,a,l)=>o+(l!==r&&lx(i[0],i[1],a)?1:0),0)),n=t.filter((i,r)=>e[r]%2===0).map(i=>[i]);return t.forEach((i,r)=>{if(e[r]%2===0)return;let o=n.find(a=>lx(i[0],i[1],a[0]));o&&o.push(i)}),n}function dS(s,t,e){let n=[];for(let i=0;i<8;i++)n.push(Math.round(s+e*Math.cos(i*Math.PI/4)),Math.round(t+e*Math.sin(i*Math.PI/4)));return[n]}function Qu(s,t,e=!0){let n=[],i=t*5;for(let r=2;r<s.length;r+=2){let o=s[r-2],a=s[r-1],l=s[r],c=s[r+1],h=Math.hypot(l-o,c-a);if(h<1)continue;let u=-(c-a)/h*i,f=(l-o)/h*i;n.push([[o+u,a+f,o-u,a-f,l-u,c-f,l+u,c+f].map(Math.round)])}if(e&&t>1.5)for(let r=0;r<s.length;r+=2)n.push(dS(s[r],s[r+1],i));return n}function pS(s){let e=new Map;for(let{line:n,half:i}of s)for(let r=2;r<n.length;r+=2){let o=[n[r-2],n[r-1],n[r],n[r+1],i],a=Math.floor(Math.min(o[0],o[2])/500),l=Math.floor(Math.max(o[0],o[2])/500),c=Math.floor(Math.min(o[1],o[3])/500),h=Math.floor(Math.max(o[1],o[3])/500);for(let u=a;u<=l;u++)for(let f=c;f<=h;f++){let d=u+","+f;e.has(d)||e.set(d,[]),e.get(d).push(o)}}return{edge(n,i){let r=1/0,o=Math.floor(n/500),a=Math.floor(i/500);for(let l=o-1;l<=o+1;l++)for(let c=a-1;c<=a+1;c++)for(let[h,u,f,d,p]of e.get(l+","+c)||[]){let x=f-h,g=d-u,m=Math.max(0,Math.min(1,((n-h)*x+(i-u)*g)/(x*x+g*g||1)));r=Math.min(r,Math.hypot(h+m*x-n,u+m*g-i)-p)}return r}}}function mS(s,t,e=9){let n=[];for(let i of s){let r=i[0],o=r.length/2,a=null,l=()=>{a&&a.length>=4&&n.push(a),a=null};for(let c=0;c<o;c++){let h=r[2*c],u=r[2*c+1],f=r[(2*c+2)%r.length],d=r[(2*c+3)%r.length];t.edge((h+f)/2,(u+d)/2)<=e*10&&Math.hypot(f-h,d-u)>=3?(a||(a=[h,u]),a.push(f,d)):l()}l()}return n}function gS(s){let t=s.filter(cx).flatMap(o=>fr(o.g).map(a=>({f:o,line:a}))),e=new Map;for(let{line:o}of t)for(let a=0;a<o.length;a+=2){let l=o[a]+","+o[a+1];e.set(l,(e.get(l)||0)+(a===0||a===o.length-2?2:1))}let n=new Map,i=(o,a)=>{let l=o+","+a;return n.has(l)||n.set(l,n.size+1),n.get(l)},r=[];for(let{f:o,line:a}of t){let l=o.tags.name||"",c=hS.test(o.tags.highway)?1:0,h=0;for(let u=2;u<a.length;u+=2){if(!(u===a.length-2)&&e.get(a[u]+","+a[u+1])<2)continue;let d=a.slice(h,u+2);d.length>=4&&r.push([l,d,c,i(d[0],d[1]),i(d[d.length-2],d[d.length-1])]),h=u}}return r}function hx(s,t=[]){let e=h=>s[h]||[],n=e("city:sidewalks").length>0,i=h=>h.flatMap(u=>e(u).filter(f=>f.kind!=="line"&&f.kind!=="point").flatMap(f=>fS(fr(f.g)))),r=e("osm:streets").filter(cx),o=r.flatMap(h=>fr(h.g).flatMap(u=>Qu(u,Yn(h.tags)))),a=pS(r.flatMap(h=>fr(h.g).map(u=>({line:u,half:Yn(h.tags)*5})))),l=n?i(["city:sidewalks"]):e("osm:sidewalks").flatMap(h=>fr(h.g).flatMap(u=>Qu(u,5))),c={roads:xc.roads,markings:xc.markings,footpaths:xc.footpaths};return n?c.curbs=xc.curbs:c.walks=xc.walksFromLines,{roads:o,walks:l,drives:i(["city:driveways"]),parking:[],footpaths:e("osm:paths").filter(h=>h.kind==="line"&&h.tags.highway!=="steps").flatMap(h=>fr(h.g).flatMap(u=>Qu(u,5))),lawns:i(["osm:parks","city:parks-rec","city:open-space","city:cemeteries","city:recreation"]),islands:[],markings:e("city:asphalt-paint").flatMap(h=>fr(h.g).flatMap(u=>Qu(u,.5,!1))),curbs:n?mS(l,a):[],paths:gS(e("osm:streets")),lights:[],water:i(["osm:water","city:ponds","city:mystic-river"]),trees:t.filter(h=>h.kind==="tree").map(h=>[Math.round(h.x*10),Math.round(h.y*10),h.dbh||0]),illustration:c}}var ux="../../";async function vs(s){let t=await fetch(ux+s);if(!t.ok)throw new Error(s+" "+t.status);if(!s.endsWith(".gz"))return t.json();let e=await new Response(t.body.pipeThrough(new DecompressionStream("gzip"))).text();return JSON.parse(e)}async function xS(s){let t=await fetch(ux+s);if(!t.ok)throw new Error(s+" "+t.status);return t.text()}function yS(s,t){let n=(i,r,o=[0,0])=>(o[0]=(s.surface(i+2,r)-s.surface(i-2,r))/4,o[1]=(s.surface(i,r+2)-s.surface(i,r-2))/4,o);return{enabled:!0,data:{grid:{west:s.west,north:s.north}},elevationAt:(i,r)=>s.surface(i,r),slopeAt:n,normalAt(i,r,o){let[a,l]=n(i,r);return(o||t()).set(-a,1,l).normalize()}}}function fx(s){let t={manifest:null,terrain:null,viewerTerrain:null,layers:{},items:new Map,heights:null,trees:[],stations:[],boundary:null,streets:null,nav:null,tiles:new Map};return t.load=async()=>{t.manifest=await vs("data/medford/walk/manifest.json");let e=Object.fromEntries(t.manifest.layers.map(n=>[n.key,n]));return t.terrain=Xg(await vs(e.terrain.path)),t.viewerTerrain=yS(t.terrain,()=>new s.THREE.Vector3),t},t.loadLayers=async e=>{let n=t.manifest,i=new Map,r={},o=null,a=[],l=null,c=[],h=n.osm.layers.map(async f=>{let d=await vs(f.path);if(f.key==="boundary")return void(o=d.features.flatMap(g=>g.g));r["osm:"+f.key]=d.features;let p=d.features.filter(g=>g.kind==="line"&&(f.key==="water"||f.key==="crossings")),x=d.features.filter(g=>!p.includes(g));ys(x,i,"osm:"+f.key),ys(p,i,"osm:"+f.key+"-line")}),u=Object.fromEntries(n.layers.map(f=>[f.key,f]));return h.push(vs(u["service-shapes"].path).then(f=>{ys(f.shapes.map(d=>({g:d.line.flat().map(p=>Math.round(p*10)),route:d.route})),i,"mbta:rail"),a=f.stations})),h.push(vs(u["bus-routes"].path).then(f=>{let d=[];for(let p of f.routes)for(let x of p.patterns)x.typicality==="typical"&&d.push({g:x.line.flat().map(g=>Math.round(g*10)),route:p.name});ys(d,i,"mbta:bus"),ys(f.stops.map(p=>({g:p.point.map(x=>Math.round(x*10)),stop:p})),i,"mbta:stops")})),e&&n.city&&(h.push(...n.city.layers.map(async f=>{let d=(await vs(f.path)).features;r["city:"+f.key]=d,ys(d,i,"city:"+f.key)})),h.push(xS(n.city.heights.path).then(f=>l=$g(f))),h.push(vs(n.city.trees.path).then(f=>{c=Jg(f),ys(c.map(d=>({g:[d.x*10,d.y*10],kind:d.kind,tree:d})),i,"city:trees")}))),await Promise.all(h),Object.assign(t,{layers:r,items:i,boundary:o,stations:a,heights:l,trees:c}),t.streets=hx(r,c),t.nav=t.streets.paths.length?ax(t.streets.paths):null,t},t.walkTile=e=>{if(t.tiles.has(e))return t.tiles.get(e);let n=t.manifest.tiles.find(r=>xs(...r.tile)===e),i=n?vs("data/medford/walk/"+n.file):Promise.resolve({tile:e.split("_").map(Number),b:[],p:[]});return t.tiles.set(e,i),i},t.radius=e=>(s.phone()?1400:2e3)*(e==="illustrated"?.75:1),t.level=(e,n)=>n==="geometry"&&e<=(s.phone()?200:320)?3:e<=900?2:1,t.plan=(e,n,i,r)=>{let o=t.radius(i),a=t.terrain.bounds,l=ju(e,n,o).filter(u=>(u.i+1)*1e3>a.west&&u.i*1e3<a.east&&(u.j+1)*1e3>a.south&&u.j*1e3<a.north).map(u=>({...u,level:t.level(u.d,i)})),c=new Set(l.map(u=>u.key)),h=[...r].filter(u=>{let[f,d]=u.split("_").map(Number);return!c.has(u)&&Math.hypot((f+.5)*1e3-e,(d+.5)*1e3-n)>o+900});return{wanted:l,drop:h}},t}function Op(s){let t;do t=s.next();while(!t.done);return t.value}function Gp(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=px(s,0,i,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=SS(s,t,r,e)),s.length>80*e){a=s[0],l=s[1];let h=a,u=l;for(let f=e;f<i;f+=e){let d=s[f],p=s[f+1];d<a&&(a=d),p<l&&(l=p),d>h&&(h=d),p>u&&(u=p)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return vc(r,o,e,a,l,c,0),o}function px(s,t,e,n,i){let r;if(i===US(s,t,e,n)>0)for(let o=t;o<e;o+=n)r=dx(o/n|0,s[o],s[o+1],r);else for(let o=e-n;o>=t;o-=n)r=dx(o/n|0,s[o],s[o+1],r);return r&&Oo(r,r.next)&&(Mc(r),r=r.next),r}function dr(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(Oo(e,e.next)||Re(e.prev,e,e.next)===0)){if(Mc(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function vc(s,t,e,n,i,r,o){if(!s)return;!o&&r&&CS(s,n,i,r);let a=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?_S(s,n,i,r):vS(s)){t.push(l.i,s.i,c.i),Mc(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=MS(dr(s),t),vc(s,t,e,n,i,r,2)):o===2&&bS(s,t,e,n,i,r):vc(dr(s),t,e,n,i,r,1);break}}}function vS(s){let t=s.prev,e=s,n=s.next;if(Re(t,e,n)>=0)return!1;let i=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(i,r,o),u=Math.min(a,l,c),f=Math.max(i,r,o),d=Math.max(a,l,c),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&yc(i,a,r,l,o,c,p.x,p.y)&&Re(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function _S(s,t,e,n){let i=s.prev,r=s,o=s.next;if(Re(i,r,o)>=0)return!1;let a=i.x,l=r.x,c=o.x,h=i.y,u=r.y,f=o.y,d=Math.min(a,l,c),p=Math.min(h,u,f),x=Math.max(a,l,c),g=Math.max(h,u,f),m=zp(d,p,t,e,n),v=zp(x,g,t,e,n),_=s.prevZ,y=s.nextZ;for(;_&&_.z>=m&&y&&y.z<=v;){if(_.x>=d&&_.x<=x&&_.y>=p&&_.y<=g&&_!==i&&_!==o&&yc(a,h,l,u,c,f,_.x,_.y)&&Re(_.prev,_,_.next)>=0||(_=_.prevZ,y.x>=d&&y.x<=x&&y.y>=p&&y.y<=g&&y!==i&&y!==o&&yc(a,h,l,u,c,f,y.x,y.y)&&Re(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;_&&_.z>=m;){if(_.x>=d&&_.x<=x&&_.y>=p&&_.y<=g&&_!==i&&_!==o&&yc(a,h,l,u,c,f,_.x,_.y)&&Re(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;y&&y.z<=v;){if(y.x>=d&&y.x<=x&&y.y>=p&&y.y<=g&&y!==i&&y!==o&&yc(a,h,l,u,c,f,y.x,y.y)&&Re(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function MS(s,t){let e=s;do{let n=e.prev,i=e.next.next;!Oo(n,i)&&gx(n,e,e.next,i)&&_c(n,i)&&_c(i,n)&&(t.push(n.i,e.i,i.i),Mc(e),Mc(e.next),e=s=i),e=e.next}while(e!==s);return dr(e)}function bS(s,t,e,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&PS(o,a)){let l=xx(o,a);o=dr(o,o.next),l=dr(l,l.next),vc(o,t,e,n,i,r,0),vc(l,t,e,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function SS(s,t,e,n){let i=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:s.length,c=px(s,a,l,n,!1);c===c.next&&(c.steiner=!0),i.push(IS(c))}i.sort(wS);for(let r=0;r<i.length;r++)e=TS(i[r],e);return e}function wS(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function TS(s,t){let e=AS(s,t);if(!e)return t;let n=xx(e,s);return dr(n,n.next),dr(e,e.next)}function AS(s,t){let e=t,n=s.x,i=s.y,r=-1/0,o;if(Oo(s,e))return e;do{if(Oo(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let u=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&mx(i<c?n:r,i,l,c,i<c?r:n,i,e.x,e.y)){let u=Math.abs(i-e.y)/(n-e.x);_c(e,s)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&ES(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function ES(s,t){return Re(s.prev,s,t.prev)<0&&Re(t.next,s,s.next)<0}function CS(s,t,e,n){let i=s;do i.z===0&&(i.z=zp(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,RS(i)}function RS(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,e*=2}while(t>1);return s}function zp(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function IS(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function mx(s,t,e,n,i,r,o,a){return(i-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(i-o)*(n-a)}function yc(s,t,e,n,i,r,o,a){return!(s===o&&t===a)&&mx(s,t,e,n,i,r,o,a)}function PS(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!LS(s,t)&&(_c(s,t)&&_c(t,s)&&DS(s,t)&&(Re(s.prev,s,t.prev)||Re(s,t.prev,t))||Oo(s,t)&&Re(s.prev,s,s.next)>0&&Re(t.prev,t,t.next)>0)}function Re(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Oo(s,t){return s.x===t.x&&s.y===t.y}function gx(s,t,e,n){let i=ef(Re(s,t,e)),r=ef(Re(s,t,n)),o=ef(Re(e,n,s)),a=ef(Re(e,n,t));return!!(i!==r&&o!==a||i===0&&tf(s,e,t)||r===0&&tf(s,n,t)||o===0&&tf(e,s,n)||a===0&&tf(e,t,n))}function tf(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function ef(s){return s>0?1:s<0?-1:0}function LS(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&gx(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function _c(s,t){return Re(s.prev,s,s.next)<0?Re(s,t,s.next)>=0&&Re(s,s.prev,t)>=0:Re(s,t,s.prev)<0||Re(s,s.next,t)<0}function DS(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function xx(s,t){let e=Vp(s.i,s.x,s.y),n=Vp(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function dx(s,t,e,n){let i=Vp(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Mc(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Vp(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function US(s,t,e,n){let i=0;for(let r=t,o=e-n;r<e;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var t3=new _t(15592156),e3=new _t(16762454),n3=new _t(11051153),i3=new _t(8682864);var FS=512,r3=FS-1;var Hp=new WeakMap;function yx(s){if(Hp.has(s))return Hp.get(s);let t=0,e=0;for(let r=0;r<s.length;r+=2){let o=(r+2)%s.length,a=s[o]-s[r],l=s[o+1]-s[r+1],c=a*a+l*l;if(!c)continue;let h=a*a-l*l,u=2*a*l;t+=(h*h-u*u)/c,e+=2*h*u/c}let n=Math.atan2(e,t)/4,i=[Math.cos(n),Math.sin(n)];return Hp.set(s,i),i}var vx=new WeakMap,M3=2*Math.PI,NS=new _t(16777215);var pr=class{constructor(t){this.f=t,this.pos=[],this.uv=[],this.rgb=[],this.ix=[]}point(t,e,n,i){if(this.pos.push(t,n,-e),this.types&&this.types.push(this.kind||0),this.ink)this.uv.push(0,this.paint?2:0);else if(this.axis){let[r,o]=this.axis;this.uv.push((t*r+e*o)/this.f.w,(e*r-t*o)/this.f.h)}else this.uv.push(t/this.f.w,e/this.f.h);return this.rgb.push(i.r,i.g,i.b),this.pos.length/3-1}quad(t,e,n,i,r,o,a){let l=this.point(...t,r);if(this.point(...e,r),this.point(...n,r),this.point(...i,r),o!==void 0)for(let c=0;c<4;c++)this.uv[(l+c)*2]=c===0||c===3?o:a,this.uv[(l+c)*2+1]=this.relief?-1+this.pos[(l+c)*3+1]:1;this.ix.push(l,l+1,l+2,l,l+2,l+3)}plane(t,e,n=NS,i){let r=vx.get(t);if(!r){let a=[],l=[];for(let c of t){a.length&&l.push(a.length/2);for(let h of c)a.push(h)}r=Gp(a,l,2),vx.set(t,r)}this.alignSlabs&&(this.axis=i??yx(t[0]));let o=this.pos.length/3;for(let a of t)for(let l=0;l<a.length;l+=2)this.point(a[l]*.1,a[l+1]*.1,e,n);for(let a of r)this.ix.push(o+a)}mount(t,e,n=!1){if(!this.ix.length)return;let i=new Wt;i.setAttribute("position",new Lt(this.pos,3)),i.setAttribute("uv",new Lt(this.uv,2)),i.setAttribute("color",new Lt(this.rgb,3)),this.types&&i.setAttribute("pavingType",new Lt(this.types,1)),i.setIndex(this.ix),i.computeVertexNormals();let r=new ce(i,this.f.mat);r.name=e,r.receiveShadow=!0,r.castShadow=n,t.add(r)}},_x=new _t(12828082),Mx=new _t(10327950);function bx(s,t){let e=t[0]/10,n=t[1]/10,i=0,r=0,o=0,a;for(let l=0;l<t.length;l+=2){let c=r,h=o;if(l+2<t.length){let x=t[l+2]/10-e,g=t[l+3]/10-n,m=Math.hypot(x,g)||1;c=-g/m,h=x/m,l===0&&(r=c,o=h)}let u=Math.max(.72,1+c*r+h*o),f=(r+c)*.26/u,d=(o+h)*.26/u,p=s.ink?[[e-f,n-d,-.05],[e-f,n-d,.38],[e-f*.84,n-d*.84,.429],[e+f*.84,n+d*.84,.429],[e+f,n+d,.38],[e+f,n+d,-.05]]:[[e-f,n-d,-.05],[e-f,n-d,.415],[e+f,n+d,.415],[e+f,n+d,-.05]];if(a&&s.ink){let x=i+Math.hypot(e-t[l-2]/10,n-t[l-1]/10);for(let g=0;g<5;g++)s.quad(a[g],p[g],p[g+1],a[g+1],g===0||g===4?Mx:_x,i,x);i=x}else if(a)for(let x=0;x<3;x++)s.quad(a[x],p[x],p[x+1],a[x+1],x===1?_x:Mx);a=p,e=t[l+2]/10,n=t[l+3]/10,r=c,o=h}}var b3=new _t(5266272),S3=new _t(8950678),w3=new _t(12041920),T3=new _t(16773838),A3=new _t(11906722);var bc=`
// streetSky: shared daylight sky + window reflection lookup. Linear RGB in/out. Y up, world space.
float oc_hash(vec2 p){vec3 q=fract(vec3(p.xyx)*0.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float oc_noise(vec2 p){vec2 i=floor(p);vec2 f=fract(p);vec2 u=f*f*(3.0-2.0*f);
 float a=oc_hash(i),b=oc_hash(i+vec2(1.0,0.0)),c=oc_hash(i+vec2(0.0,1.0)),d=oc_hash(i+vec2(1.0,1.0));
 return mix(mix(a,b,u.x),mix(c,d,u.x),u.y);}
float oc_lum(vec3 c){return dot(c,vec3(0.2126,0.7152,0.0722));}
vec3 streetSky(vec3 dir,vec3 sunDir,vec3 high,vec3 low){
 dir=normalize(dir);sunDir=normalize(sunDir);
 float h=dir.y;float g=max(dot(dir,sunDir),0.0);float sunUp=clamp(sunDir.y,0.0,1.0);
 vec3 col=mix(low,high,pow(clamp(h,0.0,1.0),0.45));
 col=mix(col,low*0.55,(1.0-smoothstep(-0.25,0.0,h)));
 float haze=exp(-abs(h)*9.0);
 vec3 hazeCol=mix(low,vec3(oc_lum(low)),0.35)*1.08;
 col=mix(col,hazeCol,haze*0.55);
 col+=low*(pow(g,8.0)*0.35+pow(g,64.0)*0.8)*(0.4+0.6*sunUp);
 vec2 uv=clamp(dir.xz/(max(h,0.0)+0.18),vec2(-40.0),vec2(40.0));
 float n=oc_noise(uv*1.3)*0.55+oc_noise(uv*2.9+vec2(17.0,3.0))*0.30+oc_noise(uv*6.1+vec2(-5.0,11.0))*0.15;
 float c1=smoothstep(0.52,0.78,n);
 float c2=smoothstep(0.60,0.85,oc_noise(uv*0.6+vec2(41.0,-9.0)))*0.5;
 float cov=clamp(c1+c2*(1.0-c1),0.0,1.0)*smoothstep(0.02,0.12,h)*(1.0-haze*0.6);
 float lm=max(max(low.r,low.g),low.b);
 vec3 cloudLit=mix(low,vec3(lm),0.6)*1.05*(0.75+0.25*sunUp)+low*pow(g,4.0)*0.32;
 vec3 cloudShade=mix(low,high,0.3)*0.7;
 col=mix(col,mix(cloudShade,cloudLit,smoothstep(0.55,0.85,n)),cov*0.85);
 return max(col,vec3(0.0));
}
// Mobile fallback: gradient, haze, sun rim, one broad cloud layer (one noise call).
vec3 streetSkyLite(vec3 dir,vec3 sunDir,vec3 high,vec3 low){
 dir=normalize(dir);sunDir=normalize(sunDir);
 float h=dir.y;float g=max(dot(dir,sunDir),0.0);float sunUp=clamp(sunDir.y,0.0,1.0);
 vec3 col=mix(low,high,sqrt(clamp(h,0.0,1.0)));
 col=mix(col,low*0.55,(1.0-smoothstep(-0.25,0.0,h)));
 float haze=exp(-abs(h)*9.0);
 col=mix(col,low*1.05,haze*0.5);
 col+=low*pow(g,8.0)*0.35*(0.4+0.6*sunUp);
 vec2 uv=clamp(dir.xz/(max(h,0.0)+0.18),vec2(-12.0),vec2(12.0));
 float cov=smoothstep(0.55,0.8,oc_noise(uv*1.1))*smoothstep(0.02,0.12,h)*0.6;
 col=mix(col,vec3(1.0),cov);
 return max(col,vec3(0.0));
}
// Dome-only depth and misty halo (OC188). streetSky and streetSkyLite above are unchanged,
// so window reflections keep their look. Same cloud field and projection as streetSky.
float oc_cloudDensity(vec2 uv){return oc_noise(uv*1.3)*0.55+oc_noise(uv*2.9+vec2(17.0,3.0))*0.30+oc_noise(uv*6.1+vec2(-5.0,11.0))*0.15;}
vec3 streetSkyDepth(vec3 dir,vec3 sunDir,vec3 high,vec3 low,vec3 halo,float mist,bool lite){
 vec3 col=lite?streetSkyLite(dir,sunDir,high,low):streetSky(dir,sunDir,high,low);
 dir=normalize(dir);sunDir=normalize(sunDir);
 float h=dir.y;float g=max(dot(dir,sunDir),0.0);
 if(!lite){
  vec2 uv=clamp(dir.xz/(max(h,0.0)+0.18),vec2(-40.0),vec2(40.0));
  float n=oc_cloudDensity(uv);
  vec2 toSun=sunDir.xz/max(length(sunDir.xz),1e-3);
  float shade=clamp((oc_cloudDensity(uv+toSun*0.22)-n)*4.0,-1.0,1.0);
  float cov=smoothstep(0.52,0.78,n)*smoothstep(0.02,0.12,h)*(1.0-exp(-abs(h)*9.0)*0.6);
  col*=1.0-cov*(0.10*smoothstep(0.55,0.9,n)+0.14*max(shade,0.0));
  col+=low*cov*0.18*max(-shade,0.0)*(0.5+0.5*g);
 }
 float lobe=pow(g,mix(48.0,10.0,mist))*0.30+pow(g,3.0)*0.10;
 col+=halo*mist*lobe*mix(0.2,1.0,smoothstep(0.0,0.10,h));
 return max(col,vec3(0.0));
}
`,Sx=`
varying vec3 ray;
uniform vec3 towardSun, towardMoon, high, low, halo, horizon;
uniform float cloudBias, nightFactor, mist, dusk, veil;
uniform vec2 cloudShift;
uniform bool lite;
${bc}
void main(){
  vec3 dir = normalize(ray);
  float h = max(0.,dir.y);
  float g = max(0.,dot(dir,towardSun));
  float daylight = 1. - nightFactor;
  float sun = daylight * (1. - smoothstep(.08,.47,cloudBias)) * (1. - dusk);
  vec3 sky = mix(low,high,sqrt(h));
  vec2 uv = dir.xz / (h + .18) - cloudShift;
  float n = 0.;
  if (cloudBias > -.5) n = lite ? oc_noise(uv*1.1) : oc_cloudDensity(uv);
  float density = smoothstep(.40,.64,n + cloudBias);
  float cover = density * smoothstep(.015,.16,h);
  float rim = 4. * density * (1. - density);
  float sunset = sun * (1. - smoothstep(.05,.34,towardSun.y));
  vec3 shade = mix(high,low,.58)*.76;
  vec3 lit = mix(low,vec3(1.),(.46 - .24*dusk)*daylight*(1.-.72*sunset));
  vec3 cloud = mix(shade,lit,smoothstep(.32,.84,n));
  // Thin edges catch the sun. Low light washes the undersides in peach.
  float facing = g*g;
  cloud += halo * sun * facing*facing * (.12 + .48*rim);
  float underside = (1. - smoothstep(.36,.8,n)) * (1. - .65*h);
  cloud += vec3(1.,.34,.12) * sunset * (.12 + .54*facing) * (underside + .35*rim);
  sky = mix(sky,cloud,cover * .94);
  sky += sun * halo * ((.35 + mist*.21)*pow(g,4.) + 1.3*pow(g,90.)) * (1. - .82*cover);
  sky += sun * (1.-cover) * vec3(1.,.9,.63) * smoothstep(.99990,.99997,g);

  if (nightFactor > 0. && cloudBias < .45 && veil < 1.) {
    float clearSky = nightFactor * (1.-cover) * (1.-veil);
    vec2 grid = dir.xz * (96. / (1. + h));
    float seed = oc_hash(floor(grid));
    vec2 point = fract(grid) - .2 - .6*fract(seed*vec2(73.,289.));
    float radius = clamp(length(fwidth(grid)),.025,.18);
    float bright = smoothstep(.995,1.,seed);
    float r = length(point)/radius;
    float star = 1. - smoothstep(.1,.76 + .48*bright,r);
    float light = smoothstep(.93,.99,seed) * (.19 + .81*bright);
    float glint = .08 * bright * (1.-smoothstep(.5,2.4,r));
    sky += mix(vec3(.58,.73,1.),vec3(1.,.93,.78),bright)
         * (star*light + glint) * smoothstep(.09,.42,h) * clearSky;

    // Chord distance keeps the disc round across the dome, including the seam.
    float d = length(dir-towardMoon);
    float aa = max(.0004,.6*fwidth(d));
    float disc = 1. - smoothstep(.018-aa,.018+aa,d);
    float glow = .12/(1. + 850.*d*d) + .038/(1. + 60.*d*d);
    sky += vec3(.61,.76,1.) * glow * clearSky;
    vec3 pearl = mix(vec3(1.,.96,.81),vec3(.69,.78,.94),smoothstep(.004,.02,d));
    sky = mix(sky,pearl,disc*clearSky);
  }
  sky = mix(sky,horizon,veil*(1. - smoothstep(0.,.48,h)));
  gl_FragColor = vec4(sky,1.);
  #include <colorspace_fragment>
  // Break up wide gradient bands without a separate noise texture.
  gl_FragColor.rgb += (fract(dot(gl_FragCoord.xy,vec2(.75488,.56984))) - .5) / 255.;
}
`;var BS=`
float ocHash(float n){ return fract(sin(n*12.9898+4.1414)*43758.5453); }
// Four fixed choices per room, worked out once per window wherever possible.
vec4 ocDice(float seed){ return vec4(ocHash(seed),ocHash(seed+1.7),ocHash(seed+3.1),ocHash(seed+5.3)); }
`,wx=`
${BS}
uniform float ocDay, ocGlow;
float ocHash2(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
float ocBox(vec2 p, vec2 a, vec2 b, float s){
  vec2 q = smoothstep(a-s,a+s,p)*(1.-smoothstep(b-s,b+s,p));
  return q.x*q.y;
}
vec3 ocGoods(float n){
  return n<.22 ? vec3(.52,.17,.09) : n<.42 ? vec3(.66,.56,.38) : n<.58 ? vec3(.17,.27,.18)
    : n<.74 ? vec3(.62,.39,.11) : n<.88 ? vec3(.12,.21,.30) : vec3(.70,.66,.58);
}
vec3 ocRoom(vec2 p, vec3 d, vec4 room, vec4 pane, vec4 dice, vec3 sunIn, bool lite){
  float W = room.x*.5, H = room.y, seed = room.z;
  bool shop = room.w>.5 && room.w<1.5, office = room.w>1.5;
  float a = dice.x, b = dice.y, c = dice.z, e = dice.w;
  float D = shop ? 13.+3.*a : 9.5+3.*a;
  // One screen pixel in feet at the glass. Fine detail dissolves before it can shimmer.
  float px = length(d)*.0011, soft = px+.015, far = smoothstep(.08,.34,px);
  d = vec3(abs(d.x)<1e-3 ? 1e-3 : d.x, abs(d.y)<1e-3 ? 1e-3 : d.y, max(abs(d.z),1e-2));
  p = vec2(clamp(p.x,.02-W,W-.02),clamp(p.y,.02,H-.02));
  float tx = ((d.x>0. ? W : -W)-p.x)/d.x, ty = ((d.y>0. ? H : 0.)-p.y)/d.y, tz = D/d.z;
  float t = min(tx,min(ty,tz));
  vec3 q = vec3(p,0.)+d*t;
  bool back = t==tz, flat_ = t==ty;
  vec3 paint = shop
    ? (a<.3 ? vec3(.60,.50,.35) : a<.55 ? vec3(.33,.28,.19) : a<.78 ? vec3(.50,.25,.15) : vec3(.27,.27,.30))
    : (a<.26 ? vec3(.62,.51,.35) : a<.46 ? vec3(.44,.43,.32) : a<.62 ? vec3(.28,.37,.45) : a<.8 ? vec3(.58,.33,.23) : vec3(.62,.56,.46));
  if (office) paint = mix(vec3(.50,.48,.43),vec3(.34,.41,.45),step(.5,a));
  vec3 col, glowing = vec3(0.);
  float lit = step(shop ? .06 : office ? .60-.25*ocGlow : .72-.36*ocGlow, b);
  if (flat_) {
    if (d.y>0.) {
      col = vec3(.60,.56,.48);
      if (shop || office) {
        float strip = 1.-smoothstep(.10,.16+soft,abs(fract(q.z/3.6+.2)-.5)*3.6);
        strip *= 1.-smoothstep(.38,.40+soft,abs(fract(q.x/5.+.5)-.5));
        glowing = vec3(1.,.86,.62)*strip*lit*(.32+.5*ocGlow);
      }
    } else {
      float board = fract(q.x*1.35);
      col = (shop ? vec3(.30,.19,.11) : vec3(.36,.20,.10))*mix(.84+.16*smoothstep(.0,.09,board)*(1.-smoothstep(.93,1.,board)),.96,far);
      if (!shop) { vec2 r = (q.xz-vec2(0.,D*.45))/vec2(W*.72,D*.3); col = mix(col,ocGoods(c)*.8,step(dot(r,r),1.)); }
    }
  } else {
    float s = back ? q.x : q.z;
    col = paint*(back ? 1. : .78);
    if (shop) {
      // Stocked shelves run around the room. Shapes only, no labels.
      // Small stock, broad stock, or a cafe wall with a long board above panelling.
      float stock = floor(e*3.);
      vec2 unit = stock<1. ? vec2(.62,1.3) : vec2(1.45,1.9);
      vec2 g = vec2(s,q.y-.5)/unit, id = floor(g), f = fract(g);
      float n = ocHash2(id+seed), stocked = step(.5,q.y)*step(q.y,.5+unit.y*floor((min(H-2.9,8.)-.5)/unit.y));
      float item = step(f.y,.34+.46*n)*step(.10,f.x)*step(f.x,.90)*step(.14,ocHash2(id+seed+9.));
      vec3 shelf = mix(paint*.40,mix(ocGoods(fract(n*2.3+c)),paint,.22)*(.78+.3*n),item);
      if (stock>1.) {
        stocked = 0.;
        col = mix(col,vec3(.24,.14,.08)*(.8+.2*step(.08,fract(s/1.6))),step(q.y,3.6));
        col = mix(col,vec3(.045,.05,.045),(back ? 1. : 0.)*ocBox(vec2(s,q.y),vec2(-W*.62,4.6),vec2(W*.62,7.3),soft));
        float line = step(.45,fract(q.y*2.6))*step(abs(s),W*.54)*step(4.9,q.y)*step(q.y,7.)*step(.3,ocHash2(floor(vec2(s*1.7,q.y*2.6))+seed));
        col = mix(col,vec3(.46,.42,.34),(back ? .6 : 0.)*line*(1.-far));
      }
      shelf = mix(shelf,vec3(.42,.27,.15),step(.93,f.y));
      col = mix(col,mix(shelf,vec3(.34,.25,.16),far),stocked);
    } else {
      col = mix(col,mix(paint*.62,vec3(.66,.61,.52),.55),step(q.y,.55)); // baseboard
      if (back && !office) {
        float px0 = (c-.5)*W;
        col = mix(col,vec3(.62,.55,.42),ocBox(q.xy,vec2(px0-1.25,4.5),vec2(px0+1.25,6.7),soft));
        col = mix(col,ocGoods(e)*.8,ocBox(q.xy,vec2(px0-1.02,4.73),vec2(px0+1.02,6.47),soft));
      } else if (!back) {
        // An inner doorway on the side wall is the strongest cue as it swings past.
        col = mix(col,vec3(.60,.54,.44),ocBox(vec2(q.z,q.y),vec2(D*.52,0.),vec2(D*.52+3.4,7.1),soft));
        col = mix(col,vec3(.06,.05,.05),ocBox(vec2(q.z,q.y),vec2(D*.52+.3,0.),vec2(D*.52+3.1,6.8),soft));
      }
    }
  }
  // Soft contact shade where the walls, floor and ceiling meet.
  vec3 gap = vec3(W-abs(q.x),min(q.y,H-q.y),D-q.z);
  float corner = gap.x+gap.y+gap.z-max(gap.x,max(gap.y,gap.z))-min(gap.x,min(gap.y,gap.z));
  col *= .42+.58*smoothstep(0.,1.9,corner);

  vec3 hit = q;
  // Past roughly 110 feet the furniture is only a few pixels across, so it is left out.
  if (!lite && px<.12) {
    if (shop) {
      // A long counter, then pendants nearer the glass.
      float z1 = 5.4+1.6*c, t1 = z1/d.z;
      vec2 r = p+d.xy*t1;
      float side = c<.5 ? -1. : 1.;
      float x = r.x*side;
      float body = ocBox(vec2(x,r.y),vec2(-W*.15,-1.),vec2(W*.86,3.25),soft);
      vec2 g = vec2(floor(x/.85),0.);
      float n = ocHash2(g+seed);
      float ware = step(3.2,r.y)*step(r.y,3.35+1.1*n)*step(.14,fract(x/.85))*step(-W*.1,x)*step(x,W*.8)*(1.-far)*step(.25,n);
      if (t1<t && body+ware>.01) {
        vec3 front = mix(vec3(.26,.15,.08),vec3(.60,.50,.36),smoothstep(2.98,3.04,r.y));
        front *= .8+.2*step(.06,fract(x/1.9));
        col = mix(col,ware>.5 ? ocGoods(fract(n*5.1)) : front,max(body,ware));
        hit = mix(hit,vec3(r,z1),step(.5,max(body,ware)));
      }
      float z2 = 3.1, t2 = z2/d.z;
      r = p+d.xy*t2;
      float cell = clamp(floor(r.x/3.3+.5),-floor((W-.7)/3.3),floor((W-.7)/3.3));
      vec2 l = vec2(r.x-cell*3.3,r.y-min(H-2.5,7.15));
      if (t2<t && r.y<H) {
        float cord = (1.-smoothstep(.02,.03+soft,abs(l.x)))*step(.2,l.y)*(1.-far);
        col *= 1.-.7*cord;
        float shade = ocBox(vec2(abs(l.x)+max(l.y,0.)*.75,l.y),vec2(-1.,-.26),vec2(.52,.3),soft);
        col = mix(col,vec3(.10,.09,.08),shade*step(-.12,l.y));
        glowing = mix(glowing,vec3(1.,.80,.50)*(.62+.75*ocGlow)*lit,shade*(1.-step(-.12,l.y)));
        glowing += vec3(1.,.58,.24)*lit*(.05+.16*ocGlow)*exp(-1.5*length(l+vec2(0.,.2)));
      }
    } else {
      // Sofa or desk line, with a lamp standing beside it.
      float z1 = D*.62, t1 = z1/d.z;
      vec2 r = p+d.xy*t1;
      float sx = (e-.5)*W*.7, lx = sx+(c<.5 ? -1. : 1.)*min(W*.55,3.1);
      if (t1<t) {
        float seat = max(ocBox(r,vec2(sx-2.5,-1.),vec2(sx+2.5,office ? 2.5 : 2.75),.05+soft),
                         office ? ocBox(r,vec2(sx-.9,2.4),vec2(sx+.9,3.9),soft) : ocBox(r,vec2(sx-2.95,-1.),vec2(sx+2.95,1.95),.1+soft));
        col = mix(col,office ? vec3(.22,.20,.18) : ocGoods(fract(c*3.7))*.62,seat);
        hit = mix(hit,vec3(r,z1),step(.5,seat));
        if (!office) {
          float pole = ocBox(r,vec2(lx-.05,0.),vec2(lx+.05,4.9),soft*.6);
          col = mix(col,vec3(.08,.06,.05),pole*(1.-far));
          vec2 l = r-vec2(lx,5.25);
          float shade = ocBox(vec2(abs(l.x)+l.y*.32,l.y),vec2(-2.,-.55),vec2(.72,.55),soft);
          col = mix(col,vec3(.62,.52,.36),shade);
          glowing = mix(glowing,vec3(1.,.70,.36)*(.42+.85*ocGlow)*lit,shade*lit);
          glowing += vec3(1.,.55,.22)*lit*(.03+.2*ocGlow)*exp(-.75*length(l));
        }
      }
    }
  }
  // Daylight dies away from the window. Lamps carry the depth of the room after dusk.
  float reach = exp(-hit.z*(shop ? .12 : .19));
  vec3 lampAt = shop ? vec3(clamp(hit.x,1.-W,W-1.),min(H-2.5,7.),clamp(hit.z,2.5,9.)) : vec3((e-.5)*W*.7+(c<.5 ? -1. : 1.)*min(W*.55,3.1),office ? H-.6 : 5.6,D*.56);
  vec3 away = hit-lampAt;
  float lamp = 1./(1.+(office ? .03 : shop ? .055 : .085)*dot(away,away));
  vec3 light = ocDay*vec3(.80,.96,1.08)*(.03+.24*reach)*(office ? .44 : shop ? 1. : .66)*(flat_ && d.y>0. ? .42 : 1.)
    + vec3(1.,.52,.20)*lit*lamp*(shop ? .56+1.75*ocGlow*ocGlow : .10+1.7*ocGlow)
    + vec3(.10,.13,.20)*ocGlow*.12
    + sunIn*reach*(flat_ && d.y<0. ? .5 : .13);
  col = col*light+glowing;

  // Fabric hangs a few inches behind the glass and moves only slightly against the room.
  if (!shop) {
    vec2 r = p+d.xy*(.28/d.z);
    vec3 cloth = office ? vec3(.42,.44,.43) : mix(vec3(.74,.60,.40),vec3(.50,.34,.26),step(.7,c));
    vec3 clothLight = ocDay*vec3(.13,.145,.155)+sunIn*.27+vec3(1.,.50,.18)*lit*ocGlow*.62;
    if (office ? e<.3 : e<.45) {
      float hem = office ? H*mix(.60,.80,c) : mix(4.7,7.4,fract(e*9.7));
      float slat = mix(.88+.12*smoothstep(.0,.35,fract(r.y*4.2)),.95,far);
      float drop = smoothstep(hem-soft,hem+soft,r.y);
      col = mix(col,cloth*clothLight*slat*(1.-.45*(1.-smoothstep(0.,.14,abs(r.y-hem-.07)))),drop*.96);
    } else if (!office && !lite) {
      float u = abs(r.x-pane.x)/(pane.z*.5), edge = .70+.05*sin(r.y*.55+seed);
      float fold = mix(.70+.30*sin(r.x*21.+seed*9.),.7,far);
      col = mix(col,cloth*clothLight*(.72+.40*fold),smoothstep(edge-.02-soft,edge+soft,u)*.97);
    }
  }
  // The sash and head throw a shadow on the glass, setting the pane back into the wall.
  float top = pane.y+pane.w*.5-p.y, jamb = pane.z*.5-abs(p.x-pane.x);
  col *= mix(.34,1.,smoothstep(0.,.62,top))*mix(.55,1.,smoothstep(0.,.24,jamb));
  // Bright lamplight keeps its amber instead of clipping to yellow.
  return col/(1.+.42*max(col.r,max(col.g,col.b)));
}
// Glass stays clear when faced head on. Sky arrives only as the view turns along the wall.
vec3 ocGlass(vec3 inside, vec3 n, vec3 eye, vec3 sun, vec3 high, vec3 low){
  float F = pow(1.-max(dot(n,eye),0.),4.);
  inside *= vec3(.86,.98,.95);
  // Below about 45 degrees the sky is worth under one step in 255. Skip looking it up.
  if (F<.008) return mix(inside,low*.3,.018);
  vec3 ray = reflect(-eye,n);
  vec3 sky = streetSkyLite(ray,sun,high,low)*mix(.20,.92,smoothstep(-.02,.26,ray.y));
  return mix(inside,sky,.018+.42*F);
}
`;var Ye={on:{value:0},sun:{value:new P(.6,.6,.4)},cool:{value:new _t(1,1,1)},warm:{value:new _t(1,1,1)},high:{value:new _t},low:{value:new _t},lite:{value:!1},day:{value:1},glow:{value:0},depth:{value:1}},Tx={springAfterRain:{cool:[.94,.94,1.02],warm:[1.18,1.07,.88],day:1,glow:.3},morning:{cool:[.72,.86,1.12],warm:[1.05,1,.9],day:.95,glow:.2},day:{cool:[.76,.88,1.08],warm:[1.05,1.01,.92],day:1,glow:.15},golden:{cool:[.66,.77,1],warm:[1.12,1,.82],day:.62,glow:.62},blueHourEmber:{cool:[.86,.92,1.1],warm:[1.08,1,.9],day:.16,glow:.95},rain:{cool:[.88,.95,1.1],warm:[1.05,1,.92],day:.05,glow:1}};function Ax(s,t,e,n=0){let i=Tx[s]??Tx.day;Ye.cool.value.setRGB(...i.cool),Ye.warm.value.setRGB(...i.warm),Ye.day.value=i.day+(.05-i.day)*n,Ye.glow.value=i.glow+(1-i.glow)*n,Ye.depth.value=1-.5*n,Ye.lite.value=e,Ye.sun.value.copy(t.towardSun.value),Ye.high.value.copy(t.high.value),Ye.low.value.copy(t.low.value)}var kS=`
  uniform float ocOn, ocDepth;
  uniform vec3 ocCool, ocWarm;
  varying float vHeight;
  varying vec2 vWall;
  varying vec3 vTurn;
  // Runs on nearly every pixel of the street, so it uses short curves instead of exponentials.
  vec3 ocLight(vec3 direct, vec3 ambient, float side){
    // vTurn is worked out per vertex: how upright the face is, its turn to the sun, its tilt.
    float foot = 1.;
    #ifndef OC_GROUND
    // Walls and foundations sink into shade over the last two feet above the sidewalk.
    float up = max(vHeight-.12,0.), a = 1./(1.+.18*up*up), b = 1./(1.+.27*up);
    foot -= vTurn.x*(.64*a*a+.20*b*b);
    // Below an eave: a tight dark line under the cornice, then a longer soft falloff.
    float under = vWall.x>0. && vHeight<=vWall.x ? vWall.x-vHeight : 99.;
    a = 1./(1.+.3*under*under); b = 1./(1.+.3*under);
    foot *= 1.-vTurn.x*(.42*a*a+.16*b*b);
    // Soffits, porch ceilings and the bottoms of bays see the street and hardly any sky.
    foot *= 1.-.50*smoothstep(.45,.9,-vTurn.z*side);
    foot = mix(1.,foot,ocDepth);
    #endif
    // Open sky comes mostly from the sun's half of the dome, so the facets of a bay separate.
    vec3 c = (direct*ocWarm+ambient*ocCool*(1.+vTurn.x*(.24*vTurn.y*side-.04)))*foot;
    // A soft shoulder keeps white clapboard cream instead of clipping to paper.
    float peak = max(c.r,max(c.g,c.b));
    if (peak<=.62) return c;
    vec3 x = max(c-.62,vec3(0.))/.46;
    vec3 rolled = min(c,vec3(.62))+.38*(1.-1./(1.+x*(1.+x*(.5+x*.1667))));
    // Hold most of the hue on the way up, or warm light turns pink.
    return mix(rolled,c*(max(rolled.r,max(rolled.g,rolled.b))/peak),.65);
  }
`;function Ex(s,t="wall"){let e=t==="facade";return t!=="ground"&&(s.userData.architecture=!0),s.defaultAttributeValues={wallBase:[0],wallInfo:[0,0]},s.customProgramCacheKey=()=>"oc-architecture-"+t,s.onBeforeCompile=n=>{Object.assign(n.uniforms,{ocOn:Ye.on,ocDepth:Ye.depth,ocSun:Ye.sun,ocCool:Ye.cool,ocWarm:Ye.warm}),e&&Object.assign(n.uniforms,{ocHigh:Ye.high,ocLow:Ye.low,ocLite:Ye.lite,ocDay:Ye.day,ocGlow:Ye.glow}),n.vertexShader=`
      attribute vec2 wallInfo;
      attribute float wallBase;
      uniform vec3 ocSun;
      varying vec3 vTurn${e?", vRay":""};
      varying float vHeight;
      varying vec2 vWall;
    `+n.vertexShader.replace("#include <project_vertex>",`
      #include <project_vertex>
      vec4 ocAt = vec4(transformed,1.0);
      #ifdef USE_INSTANCING
        ocAt = instanceMatrix*ocAt;
      #endif
      ocAt = modelMatrix*ocAt;
      vHeight = ocAt.y - wallBase;
      ${e?"vRay = ocAt.xyz-cameraPosition;":""}
      vWall = wallInfo;
      vec3 ocFace = inverseTransformDirection(transformedNormal,viewMatrix);
      vTurn = vec3(1.-smoothstep(.35,.75,abs(ocFace.y)),dot(ocFace.xz,normalize(ocSun.xz)),ocFace.y);
    `),n.fragmentShader=(t==="ground"?`#define OC_GROUND
`:"")+kS+(e?`
      uniform vec3 ocSun, ocHigh, ocLow;
      uniform bool ocLite;
      varying vec3 vRay;
      ${bc}
      ${wx}
    `:"")+n.fragmentShader.replace("#include <opaque_fragment>",`
      if (ocOn>.5) {
        ${t==="ground"?`float ocSeat = 1.;
#ifdef USE_AOMAP
ocSeat = mix(1.,ambientOcclusion,.85);
#endif`:""}
        outgoingLight = ocLight((reflectedLight.directDiffuse+reflectedLight.directSpecular)${t==="ground"?"*ocSeat":""},
          reflectedLight.indirectDiffuse+reflectedLight.indirectSpecular,faceDirection);
        ${e?`
        // Painted glass is stored with half alpha. One bay of the texture is one room.
        vec2 ocUx = dFdx(vMapUv), ocUy = dFdy(vMapUv);
        vec3 ocRx = dFdx(vRay), ocRy = dFdy(vRay);
        float glassy = clamp((1.-diffuseColor.a)*2.1,0.,1.);
        if (glassy>.02) {
          vec3 ocN = inverseTransformDirection(normal,viewMatrix);
          vec3 ocSide = normalize(cross(vec3(0.,1.,0.),ocN)+vec3(1e-6,0.,0.));
          float ocAlong = dot(vRay,ocSide);
          vec2 ocU = vec2(ocUx.x,ocUy.x), ocV = vec2(ocUx.y,ocUy.y);
          vec2 ocS = vec2(dot(ocRx,ocSide),dot(ocRy,ocSide)), ocT = vec2(ocRx.y,ocRy.y);
          float wide = clamp(length(ocS)/max(length(ocU),1e-6),5.,14.), tall = clamp(length(ocT)/max(length(ocV),1e-6),7.,16.);
          float way = dot(ocS,ocU)<0. ? -1. : 1.;
          vec2 bay = floor(vMapUv), f = vMapUv-bay;
          vec4 room = vec4(wide,tall,fract(vWall.y)*37.+ocHash2(bay)*61.,vWall.y);
          vec4 pane = vWall.y>1.5 ? vec4(0.,tall*.5,wide,tall*.96) : vec4(0.,tall*.5,wide*.46,tall*.5);
          vec3 sunIn = min(reflectedLight.directDiffuse/max(diffuseColor.rgb,vec3(.03)),vec3(1.5));
          vec3 inside = ocRoom(vec2((f.x-.5)*way*wide,f.y*tall),vec3(ocAlong,vRay.y,dot(vRay,ocN)),room,pane,ocDice(room.z),sunIn,ocLite);
          outgoingLight = mix(outgoingLight,ocGlass(inside,ocN,-normalize(vRay),ocSun,ocHigh,ocLow),glassy);
        }`:""}
      }
      #include <opaque_fragment>
    `)},s}var OS=Ex(new Un({vertexColors:!0,side:je}));OS.userData.shared=!0;var Sc=25,zS=925;function VS(...s){return Op(Cx(...s))}function*Cx(s,t,e){if(!t.enabled)return s;s.attributes.normal||s.computeVertexNormals();let n=Object.keys(s.attributes),{west:i,north:r}=t.data.grid;n.sort((G,z)=>(z==="position")-(G==="position")||(z==="normal")-(G==="normal"));let o=n.map(G=>s.attributes[G].itemSize),a=n.map(G=>{let z=s.attributes[G];return z.normalized?Float32Array.from(z.array,(W,U)=>z.getComponent(Math.floor(U/z.itemSize),U%z.itemSize)):z.array}),l=2+o.reduce((G,z)=>G+z,0),c=s.index?.array,h=c?c.length:s.attributes.position.count,u=l,f=l+1,d=c?new Int32Array(s.attributes.position.count).fill(-1):null,p=[0,0],x=Math.max(1024,2*h),g=0,m=new Uint32Array(3*x),v=0,_=o.map(G=>new Float32Array(G*x)),y=G=>{let z=new G.constructor(2*G.length);return z.set(G),z},M=[-1/0,-1/0],S=[1/0,1/0];if(e){let G=(e[0]-i)/Sc,z=(r-e[1])/Sc,W=zS/Sc;M[0]=Math.floor(G-W),S[0]=Math.ceil(G+W),M[1]=Math.floor(z-W),S[1]=Math.ceil(z+W)}let w=[],A=0;function b(G,z,W,U){let Z=[],j=[],et=G.length;for(let ct=0;ct<et;ct++){let xt=G[ct],X=G[(ct+1)%et],K=z*xt[0]+W*xt[1]-U,F=z*X[0]+W*X[1]-U;if(Math.abs(K)<1e-7&&(K=0),Math.abs(F)<1e-7&&(F=0),K<=0&&Z.push(xt),K>=0&&j.push(xt),K*F<0){let D=K/(K-F),$=w[A++]??=new Float64Array(l+2);for(let Q=0;Q<l;Q++)$[Q]=xt[Q]+(X[Q]-xt[Q])*D;$[u]=$[f]=-1,Z.push($),j.push($)}}return[Z,j]}function E(G){let z=G.length;if(!(z<3)){if(g+z>x){x*=2;for(let W=0;W<_.length;W++)_[W]=y(_[W])}v+3*z>m.length&&(m=y(m));for(let W=0;W<z;W++){let U=G[W];if(U[f]>=0)continue;U[f]=g,U[u]>=0&&(d[U[u]]=g);let Z=U[2],j=-U[4],et=3*g;t.slopeAt(Z,j,p),_[0][et]=Z,_[0][et+1]=U[3]+t.elevationAt(Z,j),_[0][et+2]=U[4];let ct=U[5]-p[0]*U[6],xt=U[6],X=U[7]+p[1]*U[6],K=Math.sqrt(ct*ct+xt*xt+X*X)||1;_[1][et]=ct/K,_[1][et+1]=xt/K,_[1][et+2]=X/K;for(let F=2,D=8;F<o.length;D+=o[F++])for(let $=0;$<o[F];$++)_[F][o[F]*g+$]=U[D+$];g++}for(let W=2;W<z;W++)m[v++]=G[0][f],m[v++]=G[W-1][f],m[v++]=G[W][f]}}function R(G,z,W){let U=1/0,Z=-1/0;for(let K of G)U=Math.min(U,K[z]),Z=Math.max(Z,K[z]);if(Z<=M[z]||U>=S[z])return;let j=1-z,et=z,ct=G,xt=Math.floor(U+1e-7);xt<M[z]&&(ct=b(ct,j,et,xt=M[z])[1]);let X=Math.min(S[z],Math.max(xt+1,Math.ceil(Z-1e-7)));for(;xt<X&&ct.length>2;xt++){if(Z<=xt+1+1e-7)return W(ct,xt);let[K,F]=b(ct,j,et,xt+1),D=A;W(K,xt),A=D,ct=F}}let L=[0,1,2].map(()=>new Float64Array(l+2));for(let G=0;G<h;G+=3){G&&!(G%384)&&(yield),A=0;let z=L;for(let Z=0;Z<3;Z++){let j=c?c[G+Z]:G+Z,et=z[Z];et[u]=c?j:-1,et[f]=d?d[j]:-1;for(let ct=0,xt=2;ct<o.length;xt+=o[ct++])for(let X=0;X<o[ct];X++)et[xt+X]=a[ct][j*o[ct]+X];et[0]=(et[2]-i)/Sc,et[1]=(r+et[4])/Sc}let W=Math.floor(z[0][0]),U=Math.floor(z[0][1]);if(Math.floor(z[1][0])===W&&Math.floor(z[2][0])===W&&Math.floor(z[1][1])===U&&Math.floor(z[2][1])===U){if(W<M[0]||W>=S[0]||U<M[1]||U>=S[1])continue;let Z=j=>j[0]-j[1]>=W-U;if(Z(z[0])===Z(z[1])&&Z(z[1])===Z(z[2])){E(z);continue}}R(z,0,(Z,j)=>R(Z,1,(et,ct)=>{let[xt,X]=b(et,1,-1,j-ct);E(xt),E(X)}))}let Y=new Wt;n.forEach((G,z)=>Y.setAttribute(G,new ie(_[z].slice(0,g*o[z]),o[z])));let V=g<=65535?new Uint16Array(m.subarray(0,v)):m.slice(0,v);return Y.setIndex(new ie(V,1)),s.dispose(),Y}function*GS(s,t){let e=s.geometry.attributes.position;for(let n=0;n<e.count;n++)n&&n%8192===0&&(yield),e.setY(n,e.getY(n)+t.elevationAt(e.getX(n),-e.getZ(n)));e.needsUpdate=!0,s.geometry.computeBoundingSphere()}function*Rx(s,t,e,n){if(t.enabled){for(let i of s.children)yield,i.isInstancedMesh?HS(i,t):i.name==="Street lights"?yield*GS(i,t):i.geometry=yield*Cx(i.geometry,t,[e,n]);for(let i of s.userData.lampHeads||[])i.y+=t.elevationAt(i.x,-i.z)}}function HS(s,t){if(!t.enabled)return;s.updateWorldMatrix(!0,!0);let e=new P,n=new P,i=new Ht;s.traverse(r=>{if(!r.geometry)return;let o=r.matrixWorld;if(i.copy(o).invert(),n.set(0,1,0).applyMatrix3(new $t().setFromMatrix4(i)),r.isInstancedMesh){let l=r.instanceMatrix.array;for(let c=0;c<r.count;c++){let h=16*c+12;e.fromArray(l,h).applyMatrix4(o);let u=t.elevationAt(e.x,-e.z);l[h]+=n.x*u,l[h+1]+=n.y*u,l[h+2]+=n.z*u}r.instanceMatrix.needsUpdate=!0,r.boundingBox=r.boundingSphere=null;return}if(r.isMesh&&(r.name==="Charles River paths"||/paint|symbols/i.test(r.name))&&o.equals(new Ht)){r.geometry=VS(r.geometry,t);return}let a=r.geometry.attributes.position;for(let l=0;l<a.count;l++){e.fromBufferAttribute(a,l).applyMatrix4(o);let c=t.elevationAt(e.x,-e.z);a.setXYZ(l,a.getX(l)+c*n.x,a.getY(l)+c*n.y,a.getZ(l)+c*n.z)}a.needsUpdate=!0,r.geometry.boundingBox=r.geometry.boundingSphere=null})}var Wp=s=>new _t(s),G3=Wp(12165784),H3=Wp(10985879),W3=Wp(7307140);var Lx=Math.PI,q3=Lx/2;var Ix=7809;function _e(){return((Ix=Math.imul(1664525,Ix)+1013904223>>>0)>>>0)/4294967296}var Px=s=>s[Math.floor(_e()*s.length)],ci=(s,t)=>s+_e()*(t-s);function Xi(s,t,e,n=4){let i=document.createElement("canvas");i.width=s,i.height=t,e(i.getContext("2d",{willReadFrequently:!0}),s,t);let r=new zi(i);return r.colorSpace=Ve,r.wrapS=r.wrapT=xi,r.anisotropy=n,r}function mr(s,t,e,n){let i=s.getImageData(0,0,t,e),r=i.data;for(let o=0;o<r.length;o+=4){let a=n*(_e()+_e()-1);r[o]+=a,r[o+1]+=a,r[o+2]+=a}s.putImageData(i,0,0)}function be(s,t,e,n,i,r){s.fillStyle=t,s.fillRect(e,n,i,r)}var WS=s=>"rgb("+[s,s,s]+")";function Dx(){let s={},t=(e,n,i,r)=>s[e]={mat:new Un({map:r,vertexColors:!0,side:je}),w:n,h:i};return t("solid",1,1,null),t("boards",9,8,Xi(512,512,(e,n,i)=>{for(let r=0;r<i;r+=32){let o=e.createLinearGradient(0,r,0,r+32);o.addColorStop(0,"#8f8f8c"),o.addColorStop(.1,"#cececa"),o.addColorStop(.35,"#e9e8e6"),o.addColorStop(.95,"#fcfbf9"),o.addColorStop(1,"#fffefa"),be(e,o,0,r,n,32),be(e,"#858485",0,r,n,1);for(let a=0;a<65;a++)be(e,"#7051340c",_e()*n,r+_e()*32,_e()*80,1)}mr(e,n,i,7)})),t("shingle",10,8,Xi(512,512,(e,n,i)=>{be(e,"#686765",0,0,n,i);for(let r=0;r<512;r+=32)for(let o=r%64?-32:0;o<n;o+=64)be(e,WS(ci(167,225)),o,r,63,30),be(e,"#20202b44",o,r,63,4),be(e,"#ffffff44",o,r+29,63,1);mr(e,n,i,35)})),t("brick",8,8,Xi(576,576,(e,n,i)=>{be(e,"#dbc4ac",0,0,n,i);for(let r=0;r<i;r+=16)for(let o=r%32?-24:0;o<n;o+=48)be(e,`rgb(${ci(163,202)},${ci(71,112)},${ci(52,82)})`,o,r,46,14.4),be(e,"#451f1f66",o,r,46,1.5);mr(e,n,i,21)})),t("tan",8,8,Xi(384,384,(e,n,i)=>{be(e,"#c3b5a1",0,0,n,i);for(let r=0;r<i;r+=12)for(let o=r%24?0:-18;o<n;o+=36){let a=ci(-15,16);be(e,`rgb(${177+a},${143+a},${105+a})`,o,r,35,10.91),be(e,"#4129143d",o,r,35,1)}mr(e,n,i,22)})),t("walk",5,5,Xi(384,384,(e,n,i)=>{be(e,"#c2bbae",0,0,n,i);for(let r=0;r<2400;r++)be(e,"#47403618",_e()*n,_e()*i,_e()*3,_e()*2);for(let r of[0,2])be(e,r?"#efe9dc":"#857d72",r,r,n,2),be(e,r?"#efe9dc":"#857d72",r,r,2,i);mr(e,n,i,24)})),t("pave",18,18,Xi(768,768,(e,n,i)=>{be(e,"#797b80",0,0,n,i);for(let r=0;r<5e3;r++)be(e,"#3f41491a",_e()*n,_e()*i,_e()*4,_e()*2);for(let r=0;r<45;r++){e.beginPath();let o=_e()*n,a=_e()*i;e.moveTo(o,a);for(let l=0;l<20;l++)e.lineTo(o+=_e()*8-3,a+=_e()*8-2);e.strokeStyle="#3e343315",e.lineWidth=_e()*2,e.stroke()}mr(e,n,i,35)},8)),t("grass",9,9,Xi(384,384,(e,n,i)=>{be(e,"#759341",0,0,n,i);for(let r=0;r<26e3;r++)be(e,Px(["#afb04b82","#b3bf6c9c","#304f276f","#70542867"]),_e()*n,_e()*i,1+_e()*2,_e()*5+1);mr(e,n,i,26)})),t("glass",1,1,Xi(192,288,(e,n,i)=>{let r=e.createLinearGradient(0,0,12,i);r.addColorStop(0,"#263941"),r.addColorStop(.35,"#466071"),r.addColorStop(.65,"#91a4ad"),r.addColorStop(1,"#3d484b"),be(e,r,0,0,n,i);for(let o=0;o<85;o++){let a=_e()*n,l=ci(100,310),c=l-85;e.fillStyle=Px(["#122b32aa","#28403a86","#3b4a3948"]),e.beginPath(),e.arc(a,l,_e()*c*.43,0,Lx*2),e.fill()}for(let o=8;o<i;o+=7)be(e,"#eee7d529",0,o,n,2);for(let o=2;o<n;o+=5)be(e,"#d9d4bb0e",o,0,3,i)})),s}function Ux(s){let t=Xi(2048,768,(n,i,r)=>{let o=n.createLinearGradient(0,0,0,768);o.addColorStop(0,"#4086c0"),o.addColorStop(.28,"#64a5dd"),o.addColorStop(.6,"#a6d4f2"),o.addColorStop(.82,"#f5f0dc"),o.addColorStop(1,"#eee6d3"),be(n,o,0,0,i,r);for(let a=0;a<45;a++){let l=_e()*i,c=ci(170,555),h=ci(.3,1);for(let u=0;u<52;u++){let f=l+ci(-140,140)*h,d=c+ci(-26,25)*h,p=ci(7,63)*h;for(let x of[0,i,-i]){let g=n.createRadialGradient(f+x,d,0,f+x,d,p);g.addColorStop(0,"#fffef434"),g.addColorStop(.63,"#fffef41e"),g.addColorStop(1,"#fffef400"),be(n,g,f+x-p,d-p,2*p,2*p)}}}});t.wrapT=un;let e=new ce(new ri(840,48,32),new on({map:t,side:Ce,fog:!1,depthWrite:!1}));return e.material.map.repeat.y=2,e.material.map.offset.y=-.85,e.renderOrder=-10,s.add(e),e}function Fx(s,t){let e=s;for(let n=0;n<t.length&&e.length;n++){let[i,r]=t[n],[o,a]=t[(n+1)%t.length],l=h=>(o-i)*(h[1]-r)-(a-r)*(h[0]-i),c=e;e=[];for(let h=0;h<c.length;h++){let u=c[h],f=c[(h+1)%c.length],d=l(u),p=l(f);if(d>=0&&e.push(u),d>=0!=p>=0){let x=d/(d-p);e.push([u[0]+x*(f[0]-u[0]),u[1]+x*(f[1]-u[1])])}}}return e.length>=3?e:[]}function Nx(s){let t=0;for(let e=0,n=s.length-1;e<s.length;n=e++)t+=s[n][0]*s[e][1]-s[e][0]*s[n][1];return t/2}function Bx(s,t,e){let n=!1;for(let i=0,r=e.length-1;i<e.length;r=i++){let[o,a]=e[i],[l,c]=e[r];a>t!=c>t&&s<(l-o)*(t-a)/(c-a)+o&&(n=!n)}return n}var kx=s=>{let t=[];for(let e=0;e<s.length;e+=2)t.push([s[e]/10,s[e+1]/10]);return t.length>1&&t[0][0]===t[t.length-1][0]&&t[0][1]===t[t.length-1][1]&&t.pop(),t};function XS(s){let t=s.map(kx).filter(i=>i.length>=3);if(t.length<2)return t.map(i=>[i]);let e=t.map((i,r)=>t.reduce((o,a,l)=>o+(l!==r&&Bx(i[0][0],i[0][1],a)?1:0),0)),n=t.map((i,r)=>e[r]%2?null:[i]).filter(Boolean);return t.forEach((i,r)=>{if(e[r]%2===0)return;let o=n.find(a=>Bx(i[0][0],i[0][1],a[0]));o&&o.push(i)}),n}function rf(s,t,e){let n=[];for(let i=0;i<8;i++)n.push([s+e*Math.cos(i*Math.PI/4),t+e*Math.sin(i*Math.PI/4)]);return n}function nf(s,t){let e=kx(s),n=[],i=t/2;for(let r=1;r<e.length;r++){let[o,a]=e[r-1],[l,c]=e[r],h=Math.hypot(l-o,c-a);if(h<1e-6)continue;let u=-(c-a)/h*i,f=(l-o)/h*i;n.push([[[o+u,a+f],[o-u,a-f],[l-u,c-f],[l+u,c+f]]]),r<e.length-1&&t>1.5&&n.push([rf(l,c,i)])}return n}var sf=s=>typeof s[0]=="number"?[s]:s;function qS(s,t,e){let n=s.width||1;switch(s.kind){case"fill":return XS(sf(t.g));case"outline":return sf(t.g).flatMap(i=>nf([...i,i[0],i[1]],n));case"line":return sf(t.g).flatMap(i=>nf(i,n));case"road":return sf(t.g).flatMap(i=>nf(i,Yn(t.tags)));case"dot":return[[rf(t.g[0]/10,t.g[1]/10,s.radius)]];case"ring":return[[rf(t.g[0]/10,t.g[1]/10,s.radius+n/2),rf(t.g[0]/10,t.g[1]/10,Math.max(.1,s.radius-n/2)).reverse()]];case"lot":{let i=[],r=[e[0]*1e3*10,e[1]*1e3*10],o=[r[0]+1e3*10,r[1]+1e3*10];for(let a of t[3])for(let l of a)for(let c=0,h=l.length-2;c<l.length;h=c,c+=2){let u=l[h],f=l[h+1],d=l[c],p=l[c+1];u===d&&(u<=r[0]||u>=o[0])||f===p&&(f<=r[1]||f>=o[1])||i.push(...nf([u,f,d,p],n))}return i}}return[]}function Ox(s,t,e,n,i,r,o,a){let l=r.step,c=s*1e3,h=t*1e3,u=Math.round(1e3/l),f=[],d=[],p=[],x=[],g=new Map;for(let m of e||[])g.has(m.layer)||g.set(m.layer,[]),g.get(m.layer).push(m.f);return i.passes.forEach((m,v)=>{let _=m.layer==="massgis:parcels"?n||[]:g.get(m.layer)||[];if(m.filter&&(_=_.filter(m.filter)),!_.length)return;let y=a(m.color),M=.04+v*.004+(m.raise||0),S=0;for(let w of _)for(let A of qS(m,w,[s,t])){let b=1/0,E=1/0,R=-1/0,L=-1/0;for(let[W,U]of A[0])b=Math.min(b,W),R=Math.max(R,W),E=Math.min(E,U),L=Math.max(L,U);let Y=Math.max(0,Math.floor((b-c)/l)),V=Math.min(u-1,Math.floor((R-c)/l)),G=Math.max(0,Math.floor((E-h)/l)),z=Math.min(u-1,Math.floor((L-h)/l));for(let W=Y;W<=V;W++)for(let U=G;U<=z;U++){let Z=c+W*l,j=h+U*l,et=Z+l,ct=j+l;for(let xt of[[[Z,j],[et,j],[et,ct]],[[Z,j],[et,ct],[Z,ct]]]){let X=Fx(A[0],xt);if(!X.length||Math.abs(Nx(X))<1e-4)continue;let K=A.slice(1).map(D=>Fx(D,xt)).filter(D=>D.length&&Math.abs(Nx(D))>1e-4),F=X.concat(...K);for(let D of o(X.map($=>({x:$[0],y:$[1]})),K.map($=>$.map(Q=>({x:Q[0],y:Q[1]}))))){for(let $ of D){let[Q,st]=F[$];f.push(Q,r.surface(Q,st)+M,-st),d.push(...y)}S++}}}if(m.raise)for(let W of A)for(let U=0;U<W.length;U++){let[Z,j]=W[U],[et,ct]=W[(U+1)%W.length],xt=(Z+et)/2,X=(j+ct)/2;if(xt<c||xt>=c+1e3||X<h||X>=h+1e3)continue;let K=Math.hypot(et-Z,ct-j),F=Math.max(1,Math.ceil(K/20));for(let D=0;D<F;D++){let $=D/F,Q=(D+1)/F,st=[Z+(et-Z)*$,j+(ct-j)*$],gt=[Z+(et-Z)*Q,j+(ct-j)*Q],bt=r.surface(st[0],st[1]),B=r.surface(gt[0],gt[1]);p.push(st[0],bt,-st[1],gt[0],B,-gt[1],gt[0],B+M,-gt[1],st[0],bt,-st[1],gt[0],B+M,-gt[1],st[0],bt+M,-st[1])}}}x.push({layer:m.layer,n:_.length,triangles:S,source:m.source,illustration:m.illustration})}),{position:f,color:d,passes:x,kerbs:p}}function of(s,t,e){s.beginPath();for(let n of t){s.moveTo(n[0],n[1]);for(let i=2;i<n.length;i+=2)s.lineTo(n[i],n[i+1]);e&&s.closePath()}}var af=s=>typeof s[0]=="number"?[s]:s;function zx(s,t,e,n,i,r,o){let a=t/1e3,l=10/a;s.setTransform(a/10,0,0,-a/10,-e*1e3*a,(n+1)*1e3*a),s.fillStyle=o.ground,s.fillRect(e*1e3*10,n*1e3*10,1e3*10,1e3*10);let c=[{layer:"ground",n:1,source:o.groundSource||"USGS",illustration:o.groundIllustration}],h=new Map;for(let d of i||[])h.has(d.layer)||h.set(d.layer,[]),h.get(d.layer).push(d.f);let u=[e*1e3*10,n*1e3*10],f=[(e+1)*1e3*10,(n+1)*1e3*10];for(let d of o.passes){let p=d.layer==="massgis:parcels"?r||[]:h.get(d.layer)||[];if(d.filter&&(p=p.filter(d.filter)),!!p.length){if(s.fillStyle=s.strokeStyle=d.color,s.lineWidth=Math.max((d.width||1)*10,l),s.lineCap=s.lineJoin="round",s.setLineDash&&s.setLineDash(d.dash?d.dash.map(x=>x*10):[]),d.kind==="fill")for(let x of p)of(s,af(x.g),!0),s.fill("evenodd");else if(d.kind==="outline")for(let x of p)of(s,af(x.g),!0),s.stroke();else if(d.kind==="line")of(s,p.flatMap(x=>af(x.g)),!1),s.stroke();else if(d.kind==="road"){let x=[...p].sort((g,m)=>Yn(m.tags)-Yn(g.tags));for(let g of x)s.lineWidth=Math.max(Yn(g.tags)*10,l),of(s,af(g.g),!1),s.stroke()}else if(d.kind==="lot"){s.beginPath();for(let x of p)for(let g of x[3])for(let m of g)for(let v=0,_=m.length-2;v<m.length;_=v,v+=2){let y=m[_],M=m[_+1],S=m[v],w=m[v+1];y===S&&(y<=u[0]||y>=f[0])||M===w&&(M<=u[1]||M>=f[1])||(s.moveTo(y,M),s.lineTo(S,w))}s.stroke()}else if(d.kind==="dot"||d.kind==="ring"){let x=Math.max(d.radius*10,l);s.beginPath();for(let g of p)s.moveTo(g.g[0]+x,g.g[1]),s.arc(g.g[0],g.g[1],x,0,Math.PI*2);d.kind==="dot"?s.fill():s.stroke()}c.push({layer:d.layer,n:p.length,source:d.source,illustration:d.illustration})}}return s.setLineDash&&s.setLineDash([]),c}var YS=155,ZS=.6,Vx=new WeakMap;function Gx(s,t,e,n,i){let r=Vx.get(s);r||(r=new Float32Array(4*s.length),s.forEach((c,h)=>{let u=Array.isArray(c[0])?c[0]:c,f=1/0,d=-1/0,p=1/0,x=-1/0;for(let g=0;g<u.length;g+=2)f=Math.min(f,u[g]),d=Math.max(d,u[g]),p=Math.min(p,u[g+1]),x=Math.max(x,u[g+1]);r.set([f,d,p,x],4*h)}),Vx.set(s,r));let o=t*10,a=e*10,l=n*n*100;for(let c=0;c<s.length;c++){let h=4*c,u=Math.max(0,r[h]-o,o-r[h+1]),f=Math.max(0,r[h+2]-a,a-r[h+3]);u*u+f*f<=l&&i(s[c])}}function Hx(s){let{THREE:t,data:e}=s,n=s.renderer.capabilities.getMaxAnisotropy(),i=null,r=null,o=null,a=null,l=(()=>{let m=new t.Color;return v=>(m.set(v.slice(0,7)),[m.r,m.g,m.b,v.length>7?parseInt(v.slice(7,9),16)/255:1])})(),c=m=>m.map(v=>new t.Vector2(v.x,v.y)),h=(m,v)=>t.ShapeUtils.triangulateShape(c(m),v.map(c)),u={1:[256,128],2:[1024,512],3:[256,128]};function f(m){let v=s.style(),_=v.name==="illustrated",y=u[m.level][s.phone()?1:0],M=document.createElement("canvas");M.width=M.height=y;let S=m.level===3?{...v,passes:[]}:v,w=zx(M.getContext("2d"),y,m.i,m.j,m.items,m.data.p,S),A=new t.CanvasTexture(M);A.colorSpace=t.SRGBColorSpace,A.anisotropy=n,A.minFilter=t.LinearMipmapLinearFilter;let b=new t.Group,E=_?(L,Y)=>e.terrain.height(L,Y)-ZS:e.terrain.height,R=nx(t,m.i,m.j,E,e.terrain.step,A,v);if(R.userData.painted=w,R.userData.parcels=m.data.p,R.receiveShadow=!0,b.add(R),m.level===3){let L=Ox(m.i,m.j,m.items,m.data.p,v,e.terrain,h,l);for(let Y of ox(t,L,v,[m.i,m.j]))b.add(Y);R.userData.painted=L.passes}return b}function d(){if(i)return i;i=Dx();for(let m of Object.values(i))m.mat.map&&(m.mat.map.anisotropy=Math.min(8,n)),m.mat.userData.shared=!0;return i}function*p(m,v){let _=e.streets,y=d(),M=s.phone()?420:640,S=new pr(y.grass),w=new pr(y.pave),A=new pr(y.walk),b=new pr(y.solid),E=new t.Color(16777215),R=new t.Color(5341075),L=new t.Color(15657433),Y=0,V=function*(U,Z,j,et=E){let ct=[];Gx(U,m,v,M,xt=>ct.push(xt));for(let xt of ct)Z.plane(xt,j,et),++Y%300===0&&(yield)};yield*V(_.lawns,S,.31),yield*V(_.water,b,-.13,R),yield*V(_.roads,w,0),yield*V(_.drives,w,.33),yield*V(_.footpaths,A,.365),yield*V(_.walks,A,.39),yield*V(_.markings,b,.025,L);let G=[];Gx(_.curbs,m,v,M,U=>G.push(U));for(let U=0;U<G.length;U++)bx(b,G[U]),U%64===63&&(yield);let z=new t.Group;z.name="street section",S.mount(z,"Lawns and parks"),w.mount(z,"Roads and driveways"),A.mount(z,"Sidewalks and paths"),b.mount(z,"Kerbs, paint and water");let W={"Lawns and parks":"lawn texture on mapped parks and open space","Roads and driveways":"asphalt texture; "+_.illustration.roads,"Sidewalks and paths":"paving texture"+(_.illustration.walks?"; "+_.illustration.walks:"")+"; "+_.illustration.footpaths,"Kerbs, paint and water":(_.illustration.curbs?_.illustration.curbs+" and kerb height; ":"")+_.illustration.markings+"; water colour"};for(let U of z.children)U.userData={illustration:W[U.name],kind:"street section"},U.raycast=()=>{};return yield,yield*Rx(z,e.viewerTerrain,m,v),z}function x(){r&&(s.world.remove(r.group),r.group.traverse(m=>m.geometry&&m.geometry.dispose()),r=null),o=null}function g(){if(s.state.mode!=="illustrated"||!e.streets||!s.ready())return;let m=s.camera.position.x,v=-s.camera.position.z;if(!o&&(!r||Math.hypot(m-r.x,v-r.y)>YS)&&(o={x:m,y:v,it:p(m,v),t0:performance.now(),work:0}),!o)return;let _=performance.now()+(s.phone()?4:6),y=performance.now();for(;performance.now()<_;){let M=o.it.next();if(!M.done)continue;let S=r;r={x:o.x,y:o.y,group:M.value},s.world.add(M.value),S&&(s.world.remove(S.group),S.group.traverse(w=>w.geometry&&w.geometry.dispose())),o.work+=performance.now()-y,a={x:o.x,y:o.y,wallMs:Math.round(performance.now()-o.t0),workMs:Math.round(o.work),meshes:M.value.children.length,triangles:M.value.children.reduce((w,A)=>w+(A.geometry.index?A.geometry.index.count:A.geometry.attributes.position.count)/3,0)},s.emit("block",a),o=null;return}o.work+=performance.now()-y}return{tile:f,frame:g,mode:x,streets:x,stats:()=>({block:a,building:!!o}),settled:()=>s.state.mode!=="illustrated"||!!r&&!o}}function Wx(s){let{THREE:t,data:e}=s,n=(()=>{let a=document.createElement("canvas");a.width=a.height=64;let l=a.getContext("2d");l.fillStyle="#2f3a48",l.fillRect(18,12,28,34),l.fillStyle="#56657a",l.fillRect(20,14,24,13);let c=new t.CanvasTexture(a);return c.wrapS=c.wrapT=t.RepeatWrapping,c.colorSpace=t.SRGBColorSpace,c.anisotropy=s.renderer.capabilities.getMaxAnisotropy(),c})(),i={material:new t.MeshLambertMaterial({vertexColors:!0,side:t.DoubleSide}),edgeMaterial:new t.LineBasicMaterial({color:4932406}),windowMaterial:new t.MeshBasicMaterial({map:n,alphaTest:.5,side:t.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})};for(let a of Object.values(i))a.userData.shared=!0;let r=new Map;function o(a){if(!a.data.b.length)return null;let l=ex(t,a.data,e.heights,e.terrain.surface,s.style(),i);l.mesh.castShadow=l.mesh.receiveShadow=!0;let c=new t.Group;return c.add(...[l.mesh,l.windows,l.outlines].filter(Boolean)),c.userData.records=l.records,r.set(a.key,l.records),c.userData.dispose=()=>r.delete(a.key),c}return{tile:o,near(a,l,c=60){let h=[];for(let u of ju(a,l,c))r.has(u.key)&&h.push(...r.get(u.key));return h},count:()=>[...r.values()].reduce((a,l)=>a+l.length,0)}}var Ai;function $S(){if(Ai)return Ai;let s=512,t=s*s,e=new Float32Array(t),n=new Float32Array(t),i=new Uint8Array(t*4),r=74325;for(let o=0;o<4;o++){e.fill(0);let a=.56;for(let l=8;l<=s;l*=2){for(let h=0;h<l*l;h++)r=Math.imul(1664525,r)+1013904223>>>0,n[h]=r/4294967296-.5;let c=l/s;for(let h=0;h<s;h++){let u=Math.floor(h*c),f=(u+1)%l,d=h*c-u,p=d*d*(3-2*d);for(let x=0;x<s;x++){let g=Math.floor(x*c),m=(g+1)%l,v=x*c-g,_=v*v*(3-2*v),y=(1-_)*n[u*l+g]+_*n[u*l+m],M=(1-_)*n[f*l+g]+_*n[f*l+m];e[h*s+x]+=a*(y+p*(M-y))}}a*=o===3?.77:.55}for(let l=0;l<t;l++)i[4*l+o]=Math.max(0,Math.min(255,Math.round((e[l]+.5)*255)))}return Ai=new fn(i,s,s),Ai.wrapS=Ai.wrapT=xi,Ai.magFilter=Fe,Ai.minFilter=Fn,Ai.generateMipmaps=!0,Ai.needsUpdate=!0,Ai}var JS=`
varying vec3 ray;
uniform sampler2D field;
uniform vec3 towardSun, high, low;
uniform float warmth, humidity, coverage;
uniform bool lite;
vec2 spin(vec2 p) {return mat2(.8,.6,-.6,.8)*p;}
// Clouds have a broad sheared base, finer vertical turrets, and a much
// higher layer of thin cirrus. The second sample looks toward the light.
float cloud(vec2 p) {
  vec4 a=texture2D(field,p);
  vec2 q=spin(p)*3.7+vec2(.061,-.054)*(a.gb-.5);
  vec4 f=texture2D(field,q);
  float edge=abs(f.g-.5);
  float d=.66*a.r+.22*a.b+.23*f.r+.085*f.a-.126*edge-.094;
  if(!lite) d+=.09*(texture2D(field,spin(q)*3.92).g-.5);
  return d;
}
void main(){
  vec3 dir=normalize(ray);
  float h=max(dir.y,0.);
  float mu=clamp(dot(towardSun,dir),0.,1.);
  float back=clamp(dot(-towardSun.xz,dir.xz),0.,1.);
  vec3 daylight=mix(vec3(1.,.983,.928),vec3(1.,.708,.419),warmth);
  vec3 zenith=high*(1.-.2*back);
  vec3 horizon=mix(low,vec3(.691,.783,.856),.17+.34*back);
  vec3 col=mix(zenith,horizon,exp(-4.6*pow(h,.82)));
  col=mix(col,horizon,.19*humidity);
  float air=1.-exp(-8.6*h);
  float forward=pow(mu,5.);
  col+=daylight*(.128+.119*humidity)*forward;
  vec2 sky=dir.xz/(h+.08);
  vec2 wind=spin(sky)*vec2(.085,.392);
  vec4 curl=texture2D(field,wind*.48);
  vec4 fibre=texture2D(field,wind+curl.rg*.077);
  float veil=smoothstep(.52,.80,fibre.b*.64+curl.a*.36);
  col=mix(col,daylight,veil*air*.32);
  vec2 p=sky*.189+vec2(.468,.823);
  float d=cloud(p)+coverage-.042;
  float c=smoothstep(.47,.61,d);
  // Oblique light leaves cooler self-shadowed undersides and a sunlit rim.
  vec2 lightRay=towardSun.xz*.035/(.5+towardSun.y);
  float shadeSample=cloud(p+lightRay)+coverage-.042;
  float roll=clamp(.79+2.8*(d-shadeSample)-1.63*(d-.52),0.,1.);
  float rim=4.*c*(1.-c);
  vec3 shade=mix(vec3(.347,.454,.585),vec3(.446,.399,.421),warmth);
  vec3 puff=mix(shade,daylight*1.09,roll);
  puff+=daylight*(.06+.35*forward)*rim;
  puff=mix(horizon,puff,air);
  col=mix(col,puff,c*smoothstep(.012,.119,h));
  float disc=smoothstep(.999958,.999984,mu);
  float lobe=.24*pow(mu,24.)+.57*pow(mu,170.)+.82*pow(mu,1720.);
  col+=daylight*(lobe*(1.+humidity*.55)+4.*disc)*(1.-c*.84);
  col=mix(horizon,col,smoothstep(-.06,.004,dir.y));
  gl_FragColor=vec4(col,1.);
  #include <colorspace_fragment>
}`;function Xx(s){let t={field:{value:$S()},towardSun:{value:s},high:{value:new _t},low:{value:new _t},humidity:{value:0},coverage:{value:0},warmth:{value:0},lite:{value:!1}},e=new We({name:"Charles River daylight",side:Ce,depthWrite:!1,uniforms:t,vertexShader:`
      varying vec3 ray;
      void main() {
        ray = position;
        gl_Position = (projectionMatrix * modelViewMatrix * vec4(position, 1.)).xyww;
      }`,fragmentShader:JS}),n={day:[4360646,14937586,.035,.085,.02],morning:[5083343,16772052,.24,.1,-.016],autumn:[2648489,13754860,.08,0,-.021],springAfterRain:[6397139,14805489,.06,.66,.065],golden:[5271468,16764576,.91,.14,-.008]};function i(r,o=!1){if(!Object.hasOwn(n,r))return!1;let[a,l,c,h,u]=n[r];return t.high.value.setHex(a),t.low.value.setHex(l),t.warmth.value=c,t.humidity.value=h,t.coverage.value=u,t.lite.value=o,!0}return i("day"),{material:e,set:i}}var zo={springAfterRain:{offset:[205,150,90],sun:16774116,strength:2.3,sky:15134970,ground:13159613,fill:1.8,haze:14871278,density:.00115,foliage:15660768,high:10338275,low:15659242,halo:16773850,mist:.8,mobile:{background:13229035,strength:1.55,fill:1.95}},blueHourEmber:{offset:[-330,36,55],sun:16757628,strength:.52,sky:7177398,ground:4342350,fill:1.36,haze:6056845,density:.00139,foliage:12108750,high:1979493,low:13012084,halo:16760200,mist:.55,mobile:{background:4871544,strength:.36,fill:1.48}},rain:{offset:[-248,70,130],sun:8887756,strength:.63,sky:9545700,ground:9668006,fill:.91,haze:7370395,foliage:6450838,high:1058124,low:9406368,halo:5515297},autumn:{offset:[101,148,222],sun:16771272,strength:3,sky:13033210,ground:13745583,fill:1.44,haze:12372952,density:.00148,foliage:16773851,high:1271203,low:13031910,halo:16768684,mobile:{background:11258853,strength:1.85,fill:1.62}},morning:{offset:[251,120,78],sun:16768681,strength:3.22,sky:14019327,ground:14800069,fill:1.46,haze:15196116,foliage:15591662,high:5344192,low:16772302,halo:16767895},day:{offset:[119,218,145],sun:16773596,strength:2.52,sky:16186367,ground:15391432,fill:1.63,haze:15198428,foliage:16777215},golden:{offset:[-250,87,125],sun:16759927,strength:3.9,sky:12703487,ground:15582899,fill:1.18,haze:15716798,foliage:15055256,high:5270439,low:16761764,halo:16756051}};function Xp(s){return s==null?"springAfterRain":s==="live"||s==="time"||Object.hasOwn(zo,s)?s:"day"}function KS(s){return new We({uniforms:{autumn:{value:!1},clouds:{value:s},cloudBias:{value:0},cloudShift:{value:new vt},nightFactor:{value:0},towardSun:{value:new P},dusk:{value:0},lite:{value:!1},mist:{value:0},high:{value:new _t},low:{value:new _t},halo:{value:new _t}},side:Ce,depthWrite:!1,vertexShader:`
      varying vec3 ray;
      varying vec2 cloudUV;
      void main(){
        ray = position;
        cloudUV = vec2(uv.x, uv.y * 2.0 - .85);
        gl_Position = (projectionMatrix * modelViewMatrix * vec4(position, 1.)).xyww;
      }`,fragmentShader:`
      varying vec3 ray;
      varying vec2 cloudUV;
      uniform sampler2D clouds;
      uniform float dusk, mist;
      uniform bool lite, autumn;
      ${bc}
      uniform vec3 towardSun, high, low, halo;
      // Autumn cloud banks adapted from Boston Drive atmosphere.js (MIT,
      // BOSTON-DRIVE-LICENSE). Keep the shared street noise and sun vector.
      float cloudBank(vec2 uv) {
        const mat2 roll = mat2(1.63,1.19,-1.19,1.63);
        float cloud = .55 * oc_noise(uv);
        uv = roll * uv; cloud += .245 * oc_noise(uv);
        uv = roll * uv; cloud += .128 * oc_noise(uv);
        uv = roll * uv; cloud += .065 * oc_noise(uv);
        if(lite) return cloud;
        uv = roll * uv; cloud += .035 * oc_noise(uv);
        return cloud + .019 * oc_noise(roll * uv);
      }
      vec3 autumnSky(vec3 dir, float h, float g) {
        vec3 blue = mix(high,low,exp(-5.7*h));
        vec2 st = dir.xz / (.077+h);
        vec3 silk = vec3(.72,.82,.98);
        if(!lite) {
          float cloud = cloudBank(st*vec2(1.3,5.5)+vec2(.04,3.9));
          blue = mix(blue,silk,.39*smoothstep(.57,.77,cloud));
        }
        vec2 p = st * 1.63 + vec2(22.,9.);
        float n = cloudBank(p);
        float shade = lite ? .6 : cloudBank(p + towardSun.xz*.18);
        float lit = clamp(.68 + 2.23*(n-shade) - 1.04*(n-.575),0.,1.);
        vec3 clouds = mix(vec3(.405,.5,.625),vec3(1.18,1.16,1.08),lit);
        float cover = smoothstep(.54,.655,n)*smoothstep(.012,.135,h);
        blue += halo*(.125*pow(g,4.) + .87*pow(g,109.));
        return mix(blue,clouds,cover*.96);
      }
      void main(){
        vec3 dir = normalize(ray);
        float h = max(dir.y, 0.);
        float proximity = max(dot(dir, towardSun), 0.);
        vec3 sky = mix(high, low, exp(-(4.3 + dusk*3.8) * h));
        vec3 cloud = texture2D(clouds, cloudUV).rgb;
        float wisps = smoothstep(.22, .95, cloud.r) * smoothstep(.10, .48, h);
        sky = mix(sky, mix(low, vec3(1.), .38), wisps * mix(.85,.085,dusk));
        if (autumn) {
          sky = autumnSky(dir,h,proximity);
        } else if (dusk < .5) {
          vec3 layers = streetSkyDepth(dir,towardSun,high,low,halo,mist,lite);
          sky = mix(sky, layers, .84);
        }
        if (!autumn) sky += halo * (.64 * pow(proximity, 4.) + 1.2 * pow(proximity, 90.));
        sky += (1.-dusk)*vec3(1., .9, .63) * smoothstep(.99990, .99997, proximity);
        gl_FragColor = vec4(sky, 1.);
        #include <colorspace_fragment>
      }`})}function qx(s,t,e,n,i){let r=i?.clone(),o=e.material;e.renderOrder=10,o.depthWrite=!1,o.onBeforeCompile=_=>{_.vertexShader=_.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
 gl_Position = gl_Position.xyww;`)};let a=KS(o.map),l=a.uniforms,c=new P,h={value:0},u=new We({uniforms:{...l,towardMoon:{value:c},horizon:{value:n.color},veil:h},vertexShader:a.vertexShader,fragmentShader:Sx,side:Ce,depthWrite:!1}),f=new _t,d=zo.day,p=!1,x,g=o,m="day";function v(){if(p&&e.visible&&(g===o||g===a)&&(x??=Xx(l.towardSun.value),x.set(m,l.lite.value))){e.material=x.material;return}e.material=g}return{windowSky:l,skyVertex:a.vertexShader,corridor(_){p=_,v()},drift(_,y){return e.material!==u||l.cloudBias.value===-.5||!(_[0]||_[1])?!1:(l.cloudShift.value.x+=_[0]*y/800,l.cloudShift.value.y+=_[1]*y/800,!0)},set(_,y,M=!1,S){let w=_==="live"||_==="time",A=w&&!y?S:null,b=A?.name??(y||w?"day":Xp(_));d=zo[b],A&&(d={...d,...A.palette,offset:A.offset});let E=M?d.mobile:void 0;E?i?.setHex(E.background):i?.copy(r),s.castShadow=!y&&!E&&d.strength>0,s.color.setHex(d.sun),s.intensity=y?1.65:E?.strength??d.strength,t.color.setHex(d.sky),t.groundColor.setHex(d.ground),t.intensity=E?.fill??d.fill,n.color.setHex(d.haze),e.visible=!y,g=A?A.dome??u:d===zo.day?o:a,m=b,l.autumn.value=d===zo.autumn,l.cloudBias.value=A?.cloudBias??0,l.nightFactor.value=A?.nightFactor??0,g===u&&(A.moon&&c.fromArray(A.moon).normalize(),h.value=A.foggy?1:.6*Do.smoothstep(A.cloudBias,.15,.48)),A||l.cloudShift.value.set(0,0),l.lite.value=M,l.dusk.value=b==="rain"?1:0,l.mist.value=d.mist??0,l.towardSun.value.fromArray(d.offset).normalize();for(let L of["high","low","halo"])l[L].value.setHex(d[L]??(L==="high"?8829154:d.haze));A&&b!=="rain"&&(s.intensity*=1-.78*Do.smoothstep(l.cloudBias.value,.08,.47));let R=l.nightFactor.value;return R&&(l.high.value.lerp(f.setHex(1054260),R),l.low.value.lerp(f.setHex(4806011),R),n.color.lerp(f.setHex(3752805),R),t.color.lerp(f.setHex(6781872),R),t.groundColor.lerp(f.setHex(4735575),R),s.intensity*=1-.86*R,t.intensity=Do.lerp(t.intensity,1.05,R)),Ax(b,l,M,R),v(),s.castShadow},setFog(_,y){n.density=_?0:d.density??(y?.00194:.0037)},tintTrees(_){for(let y of _.children){y.material.color.setHex(d.foliage);let M=y.material.userData?.autumn;M&&(M.value=d===zo.autumn),l.nightFactor.value&&y.material.color.lerp(f.setHex(4277622),l.nightFactor.value),y.material.userData?.crownSun?.fromArray(d.offset).normalize();let S=y.material.userData?.crownDim;S&&(S.value=Math.max(l.nightFactor.value,.6*l.dusk.value))}},aim(_,y){s.target.position.set(_,10,-y),s.position.fromArray(d.offset).add(s.target.position)}}}function Yx(s){let{THREE:t,scene:e,renderer:n,camera:i}=s;n.shadowMap.enabled=!0,n.shadowMap.type=t.PCFSoftShadowMap,n.shadowMap.autoUpdate=!1;let r=new t.DirectionalLight,o=new t.HemisphereLight;e.add(r,r.target,o);let a=new t.Color("#cfe6ee"),l=new t.FogExp2("#e7e8dc",.0037),c=Ux(e);c.scale.setScalar(1.32),c.userData.illustration="sky and clouds";let h=qx(r,o,c,l,a);r.shadow.mapSize.setScalar(s.phone()?1024:2048),Object.assign(r.shadow.camera,{left:-165,right:165,bottom:-155,top:155,near:1,far:650}),r.shadow.camera.updateProjectionMatrix(),r.shadow.normalBias=.08,r.shadow.bias=-46e-5;let u=Xp(new URLSearchParams(location.search).get("light")),f=[1/0,1/0],d=!1,p=!0;s.on("tile",()=>p=!0),s.on("block",()=>p=!0);function x(){let m=s.style();m.name==="illustrated"?(d=h.set(u,!1,s.phone()),h.setFog(!1,!1),e.background=a,e.fog=l):(h.set("day",!0,s.phone()),d=!1,r.castShadow=!1,r.color.set(16777215),o.color.set(16777215),o.groundColor.set(9077104),r.intensity=m.light.sun,o.intensity=m.light.hemi,r.position.set(-.45,1,.35).multiplyScalar(500),r.target.position.set(0,0,0),e.background=new t.Color(m.background),e.fog=new t.Fog(m.background,s.phone()?m.fog[0]*.75:m.fog[0],s.phone()?1400:m.fog[1])),c.visible=m.name==="illustrated",p=!0}function g(){if(c.position.copy(i.position),!d)return;let m=i.position.x,v=-i.position.z;if(!p&&Math.hypot(m-f[0],v-f[1])<25)return;h.aim(m,v);let _=s.data.terrain.surface(m,v);r.position.y+=_,r.target.position.y+=_,r.target.updateMatrixWorld(),n.shadowMap.needsUpdate=!0,f=[m,v],p=!1}return{mode:x,frame:g,render:()=>n.render(e,i),stats:()=>({look:u,shadows:d})}}function Zx(s){let{THREE:t,data:e}=s;return{tile(n){if(s.state.mode!=="illustrated")return null;let i=n.items.filter(o=>o.layer==="city:trees").map(o=>o.f.tree).filter(o=>xs(...gs(o.x,o.y))===n.key),r=ix(t,i,e.terrain.surface);return r&&r.traverse(o=>o.castShadow=!0),r}}}function Jx(s){let{camera:t,state:e}=s,n=new Set,i={f:0,s:0,t:0},r=0,o=null,a=null,l=s.renderer.domElement;addEventListener("keydown",g=>{g.target.closest&&g.target.closest("input, select, textarea, button")||(n.add(g.code),(g.code.startsWith("Arrow")||g.code==="Space")&&g.preventDefault(),(g.code==="KeyW"||g.code==="KeyS"||g.code.startsWith("Arrow"))&&p(!1))}),addEventListener("keyup",g=>n.delete(g.code)),addEventListener("blur",()=>n.clear()),l.addEventListener("pointerdown",g=>{l.setPointerCapture(g.pointerId),o={x:g.clientX,y:g.clientY,sx:g.clientX,sy:g.clientY,moved:!1}}),l.addEventListener("pointermove",g=>{if(!o)return;let m=g.clientX-o.x,v=g.clientY-o.y;o.x=g.clientX,o.y=g.clientY,Math.hypot(g.clientX-o.sx,g.clientY-o.sy)>6&&(o.moved=!0),t.rotation.y+=m*.004,r=Math.max(-1.2,Math.min(1.2,r+v*.004)),t.rotation.x=r,c()}),l.addEventListener("pointerup",g=>{o&&!o.moved&&s.emit("pick",{x:g.clientX,y:g.clientY}),o=null}),l.addEventListener("pointercancel",()=>o=null);for(let g of document.querySelectorAll("[data-pad]")){let[m,v]=g.dataset.pad.split(":"),_=M=>{M.preventDefault(),i[m]=Number(v),m==="f"&&p(!1)},y=()=>i[m]=0;g.addEventListener("pointerdown",_),g.addEventListener("pointerup",y),g.addEventListener("pointerleave",y),g.addEventListener("pointercancel",y)}function c(){e.heading=(-t.rotation.y*180/Math.PI%360+360)%360,s.save()}function h(g,m){t.position.set(g,s.data.terrain.surface(g,m)+5.5,-m),e.x=g,e.y=m,s.save()}function u(g,m,v){t.rotation.y=-v*Math.PI/180,r=0,t.rotation.x=0,e.heading=v,a=null,h(g,m)}let f=(g,m)=>s.get("buildings").near(g,m,60),d=(g,m)=>!!ko(g,m,0,f(g,m));function p(g){let m=s.data.nav;if(!g||!m){a&&s.emit("walking",!1),a=null;return}let v=e.heading*Math.PI/180,_=m.nearest(e.x,e.y,{dx:Math.sin(v),dy:Math.cos(v)});_&&(a={pos:_},s.emit("walking",!0))}function x(g){let m=n.has("ShiftLeft")||n.has("ShiftRight")?4:1,v=(n.has("KeyW")||n.has("ArrowUp")?1:0)-(n.has("KeyS")||n.has("ArrowDown")?1:0)+i.f,_=(n.has("KeyD")?1:0)-(n.has("KeyA")?1:0)+i.s,y=(n.has("ArrowLeft")||n.has("KeyQ")?1:0)-(n.has("ArrowRight")||n.has("KeyE")?1:0)+i.t;if(y&&(t.rotation.y+=y*g*1.4,c()),a&&s.data.nav){let M=s.data.nav;a.pos=M.advance(a.pos,7*m*g);let S=M.sample(a.pos);if(Number.isFinite(S.x)){if(S.dx||S.dy){let w=Math.atan2(S.dx,S.dy),A=e.heading*Math.PI/180,b=Math.atan2(Math.sin(w-A),Math.cos(w-A));t.rotation.y=-(A+b*Math.min(1,g*3)),c()}h(S.x,S.y),s.emit("moved")}}else if(v||_){let M=7*m*g,S=t.rotation.y,w=-Math.sin(S),A=-Math.cos(S),b=(w*v-A*_)*M,E=-(A*v+w*_)*M,R=t.position.x,L=-t.position.z,[Y,V]=Kg(R,L,b,E,1,f(R,L));h(Y,V),s.emit("moved")}t.position.y=s.data.terrain.surface(t.position.x,-t.position.z)+5.5}return{goTo:u,frame:x,inside:d,walking:()=>!!a,setWalking:p}}var jS={car:[15.5,6.15],bus:[40,8.5],truck:[25,8.25],articulated:[55,8.5],bike:[6,2.1],ped:[1.8,2]},hi=2*Math.PI,wn=Math.sin,Qe=Math.cos,Bn=[-1,1],ae=2107952,cf=2105639,xe=8028803,Yi=14475738,gr=2375242,wc=5337986,Tc=11875368,Vo=16229957,hf=16773066,QS=[14212055,3168375,8597041,4541264,9083293,2576202,15657697,7374231,1590121,10832697,2896698,13028809,11969670],jx=new WeakMap,lf,tw=0;function ew(s){let t=1977;for(let e of String(s))t=Math.imul(t^e.charCodeAt(0),16777619);return()=>(t=Math.imul(t^t>>>16,73244475)+97143|0,(t>>>0)/4294967296)}var qi=(s,t)=>t[Math.floor(s()*t.length)];function nw(s){let t=[],e=[],n=[],i=new Map,r=[],o,a,l=y=>(i.has(y)||i.set(y,new _t(y)),i.get(y));function c(y,M,S,w,A){let b=t.length/3,E=l(y);function R(L){t.push(L[0],L[1],-L[2]),e.push(E.r,E.g,E.b)}R(M),R(S),R(w),n.push(b,b+1,b+2),A&&(R(A),n.push(b,b+2,b+3))}function h(y,M,S){for(let w=0;w<y.length;w++){let A=(w+1)%y.length;c(S,y[w],y[A],M[A],M[w])}}function u(y,M){for(let S=2;S<y.length;S++)c(M,y[0],y[S-1],y[S])}function f(y,M,S,w,A,b,E){let R=y-w/2,L=y+w/2,Y=M-A/2,V=M+A/2,G=S+b/2,z=S-b/2,W=[[R,Y,G],[L,Y,G],[L,V,G],[R,V,G]],U=[[R,Y,z],[L,Y,z],[L,V,z],[R,V,z]];h(W,U,E),c(E,...W),c(E,...U)}function d(y,M,S,w,A,b){c(b,[M-w/2,S-A/2,y],[M+w/2,S-A/2,y],[M+w/2,S+A/2,y],[M-w/2,S+A/2,y])}function p(y,M,S,w,A,b){c(b,[y,M-w/2,S-A/2],[y,M-w/2,S+A/2],[y,M+w/2,S+A/2],[y,M+w/2,S-A/2])}function x(y,M,S,w,A=6,b=S,E=!1){let R=new P(M[0]-y[0],M[1]-y[1],M[2]-y[2]).normalize(),L=(Math.abs(R.x)>.84?new P(0,1,0):new P(1,0,0)).cross(R).normalize(),Y=R.clone().cross(L),V=[],G=[];for(let z=0;z<A;z++){let W=L.clone().multiplyScalar(Qe(hi*z/A)).addScaledVector(Y,wn(hi*z/A)).toArray();V.push(y.map((U,Z)=>U+W[Z]*S)),G.push(M.map((U,Z)=>U+W[Z]*b))}h(V,G,w),E&&(u(V,w),u(G,w))}function g(y,M,S=7,w=0){let A;for(let[b,E,R,L=0]of y){let Y=[];for(let V=0;V<S;V++){let G=hi*V/S;Y.push([w+E*Qe(G),b,L+R*wn(G)])}A?h(A,Y,M):u(Y,M),A=Y}u(A,M)}function m(y){let M=t.length;y();let S=t.length;function w(A,b,E){let R=Qe(E),L=wn(E),Y=v.attributes.position.array,V=v.attributes.normal.array;for(let G=M;G<S;G+=3){let z=o[G+1],W=o[G+2],U=a[G+1],Z=a[G+2];Y[G+1]=A+z*R-W*L,Y[G+2]=-b+z*L+W*R,V[G+1]=U*R-Z*L,V[G+2]=U*L+Z*R}}return r.push(w),w}let v=new Wt;function _(){if(v.setAttribute("position",new Lt(t,3)),v.setAttribute("color",new Lt(e,3)),v.setIndex(n),v.computeVertexNormals(),r.length){o=v.attributes.position.array.slice(),a=v.attributes.normal.array.slice();for(let y of["position","normal"])v.attributes[y].setUsage(Xu);v.boundingSphere=new Ne(new P(0,3,0),5.75)}return t=e=n=i=null,v}return{face:c,link:h,cap:u,box:f,end:d,side:p,tube:x,profile:g,moving:m,finish:_,axles:s,count:()=>t.length/3}}function qp(s,t,e,n,i,r,o,a=!1){let l=s.count(),c=a?14:12;function h(g,m){let v=[];for(let _=0;_<c;_++){let y=_*hi/c;v.push([t+g*o,e+m*Qe(y),n+m*wn(y)])}return v}let u=h(-r,i),f=h(-.055,i),d=h(0,i*.91),p=h(.005,i*.56),x=h(.055,i*.43);if(s.link(u,f,cf),s.link(f,d,3092531),s.link(d,p,cf),s.link(p,x,11581368),s.cap(x,a?xe:4278604),a){s.cap(h(.063,i*.28),11580333);for(let g=0;g<6;g++){let m=hi*g/6;s.side(t+o*.07,e+.36*i*Qe(m),n+.36*i*wn(m),i*.115,i*.115,ae)}}else{let g=t+o*.065;for(let m=0;m<5;m++){let v=hi*m/5,_=(y,M)=>[g,e+M*i*Qe(y),n+M*i*wn(y)];s.face(12568004,_(v-.45,.12),_(v+.35,.12),_(v+.23,.445),_(v-.058,.445))}s.cap(h(.07,i*.17),9477537)}s.axles?.push([l,s.count(),e,-n])}function iw(s,t){let{face:e,box:n,end:i,side:r,tube:o}=s,a=qi(t,QS),l=Math.floor(t()*4),c=l===1||l===2,h=l!==0,u=l===2,f=c?3.61:3.18,d=c?5.66:4.94,p=h?-7.57:-5.62,x=h?-6.33:-3.31,g=2.1,m;for(let[A,b,E,R]of[[-7.68,2.68,f-.31,.98],[-7.19,2.99,f,.73],[-4.4,3.05,f,.72],[4.31,3.05,f-.12,.72],[7.13,2.98,f-.51,.77],[7.68,2.67,f-.72,1]]){let L=[[-b+.22,R,A],[b-.22,R,A],[b,R+.23,A],[b,E-.25,A],[b-.2,E,A],[-b+.2,E,A],[-b,E-.25,A],[-b,R+.23,A]];m?s.link(m,L,a):s.cap(L,a),m=L}s.cap(m,a),n(0,.82,0,5.93,.29,13.84,ae),n(0,.97,7.63,5.37,.32,.18,ae),n(0,1,-7.62,5.29,.29,.2,ae);let v=(A,b,E)=>[-1,1].map(R=>[R*A,b,E]),_=v(2.77,f-.03,p),y=v(2.21,d-.14,x),M=v(2.76,f-.11,4.61),S=v(2.19,d-.14,g);e(gr,...M,S[1],S[0]),e(3295316,..._,y[1],y[0]),e(a,...y,S[1],S[0]);let w=(x+g)/2;n(0,d-.098,w,4.31,.178,g-x-.06,a);for(let A=0;A<2;A++){let b=Bn[A];e(3428192,_[A],M[A],S[A],y[A]),o(M[A],S[A],.119,a,5,.119,!0),o(_[A],y[A],h?.18:.25,a,5,h?.16:.21,!0),o(y[A],S[A],.105,a,5),o([b*2.79,f-.015,-.55],[b*2.235,d-.12,-.55],.104,ae,4),h&&o([b*2.79,f-.02,-4.02],[b*2.235,d-.1,-4.02],.094,ae,4),o([b*2.84,f-.045,p],[b*2.84,f-.14,4.69],.048,Yi,4),c&&n(b*1.92,d+.05,w,.093,.105,g-x-.65,xe),r(b*3.066,1.17,0,.115,7.24,u?ae:xe),r(b*3.062,(f+.72)/2,-.57,f-1.18,.039,ae);for(let E of[-3.62,-.06])n(b*3.063,f-.46,E,.075,.097,.54,a===14212055?xe:Yi);n(b*3.03,f+.23,3.37,.63,.28,.37,a),i(3.177,b*3.1,f+.23,.46,.194,xe);for(let E of[-6.05,3.52])r(b*3.053,f-.73,E,.036,1.19,xe);for(let E of[-4.92,4.99])qp(s,b*3.106,c?1.14:1.045,E,c?1.14:1.045,.78,b);i(7.703,b*2.03,f-1.06,1.16,.42,hf),i(7.717,b*2.44,f-1.13,.22,.21,Vo),i(-7.7,b*2.02,f-.86,1.24,.47,Tc),i(-7.714,b*1.82,f-.89,.54,.13,Yi)}i(7.711,0,f-1.22,2.62,.68,ae);for(let A=0;A<3;A++)i(7.722,0,f-1.04-A*.17,2.53,.039,xe);for(let A of Bn)i(A*7.742,0,1.45,1.03,.47,14869463)}function sw(s,t){let{box:e,end:n,side:i,tube:r}=s,o=t()<.68,a=o?2381388:4805729,l=o?16049859:15197918,c=o?13805645:15052081,h=[[-3.82,.78],[3.82,.78],[4.17,1.23],[4.17,9.62],[3.84,10.18],[3.2,10.49],[-3.2,10.49],[-3.84,10.18],[-4.17,9.62],[-4.17,1.23]],u;for(let[p,x]of[[-19.92,.92],[-19.35,1],[19.35,1],[19.92,.92]]){let g=h.map(([m,v])=>[m*x,v,p]);u?s.link(u,g,l):s.cap(g,l),u=g}s.cap(u,l),e(0,10.719,-6,5.74,.53,10.9,11252137),e(0,10.61,11.2,3.24,.28,3.1,Yi);for(let p=0;p<9;p++)e(0,11.018,-9.8+p*.94,4.25,.054,.38,xe);for(let p of Bn){let x=p*4.184;i(x,2.77,0,3.66,38.72,a),i(x*1.0004,4.49,0,.27,38.68,c),i(x*1.0005,1.69,0,.1,38.63,Yi);for(let g=0;g<10;g++){let m=-17.47+g*3.87;if(p>0&&(g===9||g===4)){i(x+p*.024,4.78,m,7.58,3.63,ae);for(let _ of[-1,1])i(x+p*.038,6.36,m+.85*_,3.64,1.44,wc),i(x+p*.038,3.02,m+.85*_,2.46,1.44,gr);i(x+p*.045,1.2,m,.21,3.5,c)}else i(x+p*.014,6.88,m,3.53,3.71,ae),i(x+p*.028,6.89,m,3.23,3.47,gr),i(x+p*.045,7.96,m,.96,3.45,wc),i(x+p*.055,7.43,m,.089,3.56,xe)}for(let g of[-12.16,11.73])qp(s,p*4.235,1.73,g,1.73,1,p,!0);for(let g of[-18,-8,7,14])i(x+p*.039,1.96,g,.14,.34,Vo);n(19.95,p*1.835,6.32,3.55,4.15,ae),n(19.96,p*1.835,6.34,3.31,3.94,gr),n(19.971,p*1.835,7.61,3.31,1.23,wc),r([p*.78,4.5,19.99],[p*2.22,6.47,19.99],.046,ae,4),e(p*4.04,7.79,19.37,1.36,.136,.155,ae),e(p*4.6,7.18,19.37,.44,1.24,.32,ae),n(19.974,p*2.99,2.7,1.29,.64,hf),n(19.984,p*3.48,3.39,.43,.32,Vo),n(-19.97,p*3.31,3.56,.53,1.36,Tc),n(-19.98,p*3.31,4.43,.53,.31,Vo)}for(let p of Bn)n(19.941*p,0,2.66,7.56,3.24,a),n(19.964*p,0,4.18,7.51,.21,c),e(0,1.17,19.89*p,7.71,.51,.215,ae);n(19.951,0,9.18,6.89,1.15,ae);let f=["34443","25755","HRLHH","65656","65655","72227","65556","34553","74647"],d=-3.18;for(let p of f){let x=p[0]==="H"?5:3;for(let g=0;g<5;g++)for(let m=0;m<x;m++)parseInt(p[g],32)&1<<x-1-m&&n(19.975,-d-m*.169,9.18+.153*(2-g),.136,.123,Vo);d+=(x+1)*.169}for(let p=0;p<3;p++)n(19.975,0,2.98-p*.27,3.32,.08,xe);n(-19.96,0,7.06,6.76,2.92,gr);for(let p=0;p<6;p++)n(-19.979,0,2.25+p*.25,5.02,.115,ae)}function rw(s,t,e){let{box:n,side:i,end:r,tube:o}=s,a=e?27.5:12.5,l=-a,c=a-(e?14.7:7.95),h=e?8.46:8.2,u=qi(t,[3298155,11815986,15855328,2647124,8073265]),f=e?13.18:11.59,d=e?4:3.15,p=c-l,x=(l+c)/2,g=qi(t,[15329503,13093578,15196103,13817291]);n(0,2.31,a-7,5.56,1.23,13.4,ae),n(0,(f+d)*.5,x,h,f-d,p-.19,g),n(0,d-.28,x,h+.019,.56,p-.12,xe),n(0,f,x,h+.035,.23,p-.12,Yi),n(0,d-1.75,l+.41,h-.35,.29,.36,xe);let m=a-(e?4.75:.15),v=c+(e?1.83:.62),_=(m+v)/2,y=e?10.1:8.94;n(0,4.18,_,7.73,4.07,m-v,u),n(0,(6.04+y)/2,_,7.4,y-6.04,m-v-.13,u),n(0,y+.17,_,7.61,.4,m-v+.06,u),n(0,y+.69,v+1.7,6.55,.7,3.64,g);let M=e?5.13:7.5;e&&n(0,4.25,a-2.51,5.33,3.45,5.08,u),r(m-.046,0,7.67+(y-9)/2,6.88,y-6.68,gr),r(m-.037,0,y-.67,6.85,.73,wc),r(m-.029,0,7.67+(y-9)/2,.09,y-6.6,ae),n(0,1.87,a-.16,7.73,.89,.3,xe),r(a+.031,0,4.02,M-.42,3.18,ae);for(let w=0;w<7;w++)r(a+.04,0,2.73+w*.417,M-.61,.09,xe);let S=e?[l+5.15,l+9.1,c+.22,c+4.04]:[l+4.7];for(let w of Bn){let A=w*(h*.5+.019),b=w*3.725;i(A,d+.24,x,.17,p-.24,Tc);for(let E=l+1;E<c;E+=2.21)i(A+.015*w,d+.245,E,.166,1.08,Yi);for(let E=l+.38;E<c;E+=2.57)i(A,d+(f-d)/2,E,f-d-.94,.065,11582138);i(A,d+(f-d)*.7,x,.77,p-.14,u),i(b,y-1.44,m-2.64,y-6.48,4.45,gr),i(b+w*.013,y-.66,m-2.64,.55,4.45,wc),i(3.89*w,4.58,m-4.39,.16,.64,ae),n(4.12*w,y-1.26,m-.25,1.1,.13,.13,xe),n(4.41*w,y-1.87,m-.25,.51,1.46,.35,ae),e&&(n(2.99*w,4.13,a-2.38,1.85,1.42,4.65,u),o([3.45*w,2.94,c+1.02],[3.45*w,11.78,c+1.02],.181,xe,7,.181,!0),o([3.43*w,2.2,c+4.33],[3.43*w,2.2,m-1.61],.695,xe,9,.695,!0));for(let E of[...S,a-2.96])qp(s,w*(e?4.18:4.076),e?1.8:1.52,E,e?1.8:1.52,1.03,w,!0);r(a+.053,w*3.19,3.23,1.21,.48,hf),r(a+.056,w*3.58,3.69,.33,.19,Vo),n(w*2.63,d-1.16,l+.41,.23,1.34,.2,ae),r(l+.026,w*3.27,d-.24,.88,.29,Tc),n(w*1.09,(f+d)/2,l+.061,.08,f-d-.76,.105,xe);for(let E of[d+.63,f-1,f-3.3])r(l+.03,w*3.66,E,.72,.21,xe)}r(l+.06,0,(f+d)/2,.07,f-d,ae)}var ow=[11957327,14722425,9197375,7358002,13667424,15778458],aw=[3549733,2696230,10973507,4604999,5847847,9537913],lw=[12474171,3233896,4743496,13735728,10968424,7686193,4287378,9713707],cw=[3491414,5852745,2437438,6905168,2443619,5327685];function hw(s,t){let{box:e,tube:n,face:i}=s,r=qi(t,[12731442,3041128,14785846,6913417,4549009]),o=1.066,a=[-1.81,1.81],l=[];for(let d of a){let p=(m,v)=>Array.from({length:20},(_,y)=>[m,o+v*wn(y*hi/20),d+v*Qe(y*hi/20)]),x=p(-.083,o),g=p(.083,o);s.link(x,g,cf);for(let m of Bn){let v=p(m*.068,o-.094);s.link(m<0?x:g,v,cf),s.link(v,p(m*.07,o-.126),xe)}n([-.166,o,d],[.166,o,d],.095,xe,6,.095,!0),l.push(s.moving(()=>{for(let m=0;m<7;m++){let v=hi*m/14,_=.94*Qe(v),y=.94*wn(v);i(xe,[0,-_-.016,-y],[0,_-.016,y],[0,_+.016,y+.016],[0,-_+.016,-y+.016])}}))}let c=[0,1.01,0],h=[0,2.94,-.56],u=[0,2.62,1.265];n(c,h,.073,r,6),n(u,c,.074,r,6),n(h,u,.068,r,6),n([0,2.38,1.34],[0,3.088,1.135],.091,r,6);for(let d of Bn){let p=[d*.148,o,a[0]],x=[d*.148,o,a[1]];n(h,p,.049,r,5),n(p,[d*.14,1.01,0],.057,r,5),n(u,x,.064,xe,5),n([d*.58,3.21,1.44],[d*.79,3.17,1.37],.077,ae,6)}e(0,3.038,-.54,.53,.119,.77,ae),n([0,3.07,1.15],[0,3.21,1.44],.063,xe,5),n([-.72,3.21,1.44],[.72,3.21,1.44],.063,xe,5),n([-.228,1.01,0],[.228,1.01,0],.247,xe,10,.247,!0);for(let d of Bn)n([.218,1.01+d*.22,0],[.215,o+d*.096,-1.81],.022,ae,4);e(0,2.56,-.62,.2,.135,.12,Tc),e(0,2.9,1.36,.17,.17,.16,hf),t()>.53&&(e(0,2.26,-1.77,.79,.067,1.42,xe),e(-.363,1.83,-1.88,.39,.78,1.02,r),e(-.363,2.159,-1.88,.41,.18,1.05,ae));let f=Bn.map(d=>s.moving(()=>n([d*.223,0,0],[d*.23,-.533,0],.046,xe,5)));return d=>{for(let p=0;p<2;p++)l[p](o,a[p],d*2.38),f[p](1.01,0,d+Math.PI*p)}}function uw(s,t,e){let{box:n,tube:i,profile:r,moving:o}=s,a=qi(t,ow),l=qi(t,aw),c=qi(t,lw),h=qi(t,cw),u=qi(t,[3683383,10318673,14276296]),f=t()>.62,d=e||t()>.55,p=o(()=>{r([[-.146,.488,.36],[.58,.43,.31],[1.35,.57,.353],[1.56,.46,.29],[1.64,.21,.2]],c,8),r([[1.52,.169,.156],[1.81,.162,.147]],a,6),r([[1.68,.196,.21,.076],[1.86,.288,.325,.054],[2.16,.293,.349],[2.37,.216,.253]],a,8),n(0,1.94,.393,.129,.112,.107,a);for(let g of Bn)n(g*.29,1.97,-.035,.078,.153,.112,a),n(g*.121,2.052,.356,.061,.034,.034,ae);if(r([[2.116,.306,.34,-.018],[2.263,.338,.366,-.025],[2.43,.211,.245,-.031]],l,8),f&&n(0,1.913,-.251,.51,.54,.229,l),e){r([[2.2,.37,.44],[2.38,.362,.46],[2.56,.218,.32]],Yi,8),n(0,2.242,.359,.583,.066,.32,ae);for(let g of Bn)n(g*.126,2.552,-.011,.059,.046,.515,ae)}else t()>.69&&(r([[2.16,.346,.38],[2.34,.294,.327],[2.48,.17,.21]],h,8),n(0,2.188,.326,.535,.078,.38,h));if(n(0,.733,.333,.04,1.36,.057,xe),d){r([[.28,.314,.145,-.46],[.425,.426,.255,-.46],[1.34,.412,.264,-.46],[1.49,.275,.15,-.46]],ae),n(0,.676,-.711,.632,.48,.11,h);for(let g of Bn)i([g*.26,.685,.273],[g*.36,1.57,.21],.055,ae,4)}}),x=Bn.map(g=>{let m=g*(e?.36:.25),v=g*.58,_=o(()=>i([m,.065,0],[m,-1.43,0],.222,h,7,.155,!0)),y=o(()=>i([m,.123,0],[m,-1.4,0],.156,h,7,.112,!0)),M=o(()=>{n(m,-.089,.14,.297,.224,.811,u),n(m,-.207,.154,.316,.076,.85,Yi),e&&n(m,-.281,.154,.311,.077,.324,ae)}),S=o(()=>i([v,.119,0],[v,-.905,0],.174,c,7,.129,!0)),w=o(()=>{i([v,.079,0],[v,-.781,0],.135,f?c:a,7,.093,!0),i([v,-.751,0],[v,-.945,0],.101,a,6,.123,!0),i([v,-.945,0],[v,-1.017,0],.123,a,6,.085,!0)});return{thigh:_,shin:y,foot:M,upper:S,lower:w}});return g=>{let m=e?-.393:-.042,v=Qe(2*g),_=e?3.28+.023*v:2.866-.098*v,y=e?-.54:0;p(_,y,m);for(let M=0;M<2;M++){let S=g+M*Math.PI,{thigh:w,shin:A,foot:b,upper:E,lower:R}=x[M],L=Math.max(0,wn(S)),Y=e?1.296-.533*Qe(S):.246+.368*L,V=e?.533*wn(S)-.154:-1.05*Qe(S),G=_-Y,z=V-y,W=Math.acos(Kx(Math.hypot(G,z)/2.78,0,1)),U=Math.atan2(z,G)+W;w(_,y,U),A(_-1.39*Qe(U),y+1.39*wn(U),U-2*W),b(Y,V,e?0:.28*L*Qe(S));let Z=_+1.435*Qe(m),j=y-1.435*wn(m),et=.48*Qe(S)-.136,ct=et+.36;if(e){let xt=Z-3.21,X=1.44-j,K=Math.hypot(xt,X);et=Math.atan2(X,xt)-Math.acos(Kx(K/1.788,0,1)),ct=Math.atan2(X-.894*wn(et),xt-.894*Qe(et))}E(Z,j,et),R(Z-.894*Qe(et),j+.894*wn(et),ct)}}}function Kx(s,t,e){return Math.max(t,Math.min(s,e))}function uf(s,t=0){if(s==="pedestrian"&&(s="ped"),!Object.hasOwn(jS,s))throw new RangeError("Unknown street actor "+s);let e=new _n,n=nw(),i=ew(s+"/"+t),r,o;s==="ped"||s==="bike"?(s==="bike"&&(r=hw(n,i)),o=uw(n,i,s==="bike"),s==="ped"&&e.scale.setScalar(.915+.166*i())):s==="bus"?sw(n,i):s==="car"?iw(n,i):rw(n,i,s==="articulated"),lf||(lf=new Un({vertexColors:!0,side:je}),lf.userData.shared=!0),tw++;let a=new ce(n.finish(),lf);return a.name=s,a.castShadow=a.receiveShadow=!0,e.add(a),e.name="Street "+s,e.userData.kind=s,e.userData.id=t,jx.set(e,{mesh:a,wheels:r,body:o,cycle:null}),ff(e,0,0,0,0)}function ff(s,t,e,n=0,i=0){let r=jx.get(s);if(!r)return s;let o=0;if(typeof t=="object"){let a=t;i=e??a.phase??0,n=a.heading??Math.atan2(a.dx,a.dy),t=a.x,e=a.y,o=a.elevation??0}if(s.position.set(t,o+.014,-e),s.rotation.y=-n,r.body&&r.cycle!==i){r.cycle=i,r.wheels?.(i*hi),r.body(i*hi);let a=r.mesh.geometry.attributes;a.position.needsUpdate=!0,a.normal.needsUpdate=!0}return s}var df=2.41,Yp=-.03;var Ac=new P;function Zn(s,t,e,n,i,r){let o=2*Math.PI*i/4,a=Math.max(r-2*i,0),l=Math.PI/4;Ac.copy(t),Ac[n]=0,Ac.normalize();let c=.5*o/(o+a),h=1-Ac.angleTo(s)/l;return Math.sign(Ac[e])===1?h*c:a/(o+a)+c+c*(1-h)}var pf=class s extends bn{constructor(t=1,e=1,n=1,i=2,r=.1){let o=i*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:i,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new P,c=new P,h=new P(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,p=u.length/6,x=new P,g=.5/o;for(let m=0,v=0;m<u.length;m+=3,v+=2)switch(l.fromArray(u,m),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),u[m+0]=h.x*Math.sign(l.x)+c.x*r,u[m+1]=h.y*Math.sign(l.y)+c.y*r,u[m+2]=h.z*Math.sign(l.z)+c.z*r,f[m+0]=c.x,f[m+1]=c.y,f[m+2]=c.z,Math.floor(m/p)){case 0:x.set(1,0,0),d[v+0]=Zn(x,c,"z","y",r,n),d[v+1]=1-Zn(x,c,"y","z",r,e);break;case 1:x.set(-1,0,0),d[v+0]=1-Zn(x,c,"z","y",r,n),d[v+1]=1-Zn(x,c,"y","z",r,e);break;case 2:x.set(0,1,0),d[v+0]=1-Zn(x,c,"x","z",r,t),d[v+1]=Zn(x,c,"z","x",r,n);break;case 3:x.set(0,-1,0),d[v+0]=1-Zn(x,c,"x","z",r,t),d[v+1]=1-Zn(x,c,"z","x",r,n);break;case 4:x.set(0,0,1),d[v+0]=1-Zn(x,c,"x","y",r,t),d[v+1]=1-Zn(x,c,"y","x",r,e);break;case 5:x.set(0,0,-1),d[v+0]=Zn(x,c,"x","y",r,t),d[v+1]=1-Zn(x,c,"y","x",r,e);break}}static fromJSON(t){return new s(t.width,t.height,t.depth,t.segments,t.radius)}};var ne=1514530,tn=791579,Jt=10135212,ui=13883607,ee=4477019,kn=15856367,xr=16760596,_s=16746263,yr=14293280,mf=16777180,Ie=[-1,1],fw=new Set([5797253,4415854,4810105,5468291,3294551,4743282,5600389,5336190]);function Qx(s=!1){let t=[],e=!1,n=[],i=[],r=[],o=[],a=[],l=new _t;function c(g,m,v,_,y,M=1){let S=i.length/3,w=g.attributes.position,A=g.attributes.normal,b=a.length;l.set(y);let E=y===4810105?3:y===5468291?4:fw.has(y)?1:y===_s||y===yr||y===mf?2:0;g.computeBoundingBox();let R=g.boundingBox.max.y-g.boundingBox.min.y||1;for(let L=0;L<w.count;L++){let Y=M+(1-M)*(w.getY(L)-g.boundingBox.min.y)/R;i.push(w.getX(L)+m,w.getY(L)+v,w.getZ(L)+_),r.push(A.getX(L),A.getY(L),A.getZ(L)),n.push(E),o.push(l.r*Y,l.g*Y,l.b*Y)}if(g.index)for(let L of g.index.array)a.push(S+L);else for(let L=0;L<w.count;L++)a.push(S+L);s&&t.push({base:S,end:i.length/3,start:b,stop:a.length,low:_+g.boundingBox.min.z,high:_+g.boundingBox.max.z,joint:e}),g.dispose()}function h(g,m,v,_,y,M,S,w=0,A=1){c(w?new pf(_,y,M,1,w):new bn(_,y,M),g,m,v,S,A)}function u(g,m,v,_,y=6){let M=new P(...g),S=new P(...m),w=M.clone().lerp(S,.5),A=new si(v,v,M.distanceTo(S),y);A.applyQuaternion(new Ee().setFromUnitVectors(new P(0,1,0),S.sub(M).normalize())),c(A,...w.toArray(),_)}function f(g,m,v,_,y,M,S="x",w=20){let A=new si(_,_,y,w);S==="x"&&A.rotateZ(Math.PI/2),S==="z"&&A.rotateX(Math.PI/2),c(A,g,m,v,M)}function d(g,m,v,_,y="x"){let M=y==="z",S=M?0:_,w=M?_:0;f(g,m,v,.61,.035,tn,y,32),f(g+.021*S,m,v+.021*w,.55,.02,kn,y,32);for(let[A,b,E]of[[.22,.81,.17],[-.1,.18,.54]])h(g+.04*S,m+A,v+.04*w,M?b:.025,E,M?.025:b,tn)}function p(){let g=new Wt;for(let[m,v]of[["position",i],["normal",r],["color",o]])g.setAttribute(m,new Lt(v,3));return g.setAttribute("finish",new Hs(n,1)),g.setIndex(a),g.computeBoundingSphere(),g}function x(g){return[0,1,-1].map(m=>{let v=new Wt,_=[],y=[],M=[],S=[];for(let w of t){if(w.joint!==(m===0)||m===1&&w.high<=0||m===-1&&w.low>=0)continue;let A=y.length/3-w.base;for(let b=w.start;b<w.stop;b++)_.push(a[b]+A);for(let b=w.base;b<w.end;b++){let E=g.attributes.position,R=E.getZ(b);y.push(E.getX(b),E.getY(b),m?m*Math.max(-.16,R*m):R),M.push(o[b*3],o[b*3+1],o[b*3+2]),S.push(n[b])}}return v.setAttribute("position",new Lt(y,3)),v.setAttribute("color",new Lt(M,3)),v.setAttribute("finish",new Hs(S,1)),v.setIndex(_),v.computeVertexNormals(),v.computeBoundingSphere(),v})}return{box:h,disc:f,rod:u,roundel:d,finish:p,split:x,atJoint:g=>{e=g}}}function t1(){let{box:s,disc:t,rod:e,roundel:n,finish:i}=Qx();s(0,2.05,0,7.1,2.5,38.9,ne,.32),s(0,6.22,0,8.44,6.28,39.66,kn,.48,.71),s(0,6.66,0,8.5,4.7,39.76,tn,.43),s(0,4.18,0,8.48,.39,39.72,ne,.13),s(0,3.58,0,8.49,.94,39.74,xr,.16,.82),s(0,9.31,0,8.42,.94,39.56,kn,.38),s(0,9.76,-1.9,7.8,.48,34.5,kn,.21),s(0,10.24,-11,7.44,1.12,14.2,kn,.42),s(0,9.62,14.86,8.2,.56,9.54,kn,.22),s(0,9.93,12.21,7.12,.43,6.13,kn,.2),s(0,10.35,5.88,2.07,.89,1.6,Jt,.27),s(0,10.28,3.4,6.94,.97,13.8,kn,.39);for(let r of[-15,-11,-7]){t(0,10.81,r,1.75,.07,ee,"y",28),t(0,10.86,r,1.5,.06,ne,"y",28);for(let o=-4;o<=4;o++)s(o*.3,10.91,r,.054,.055,2*Math.sqrt(2.25-(o*.3)**2),Jt)}for(let r of Ie){let o=(l,c,h,u,f,d=0,p=.044,x=0,g=1)=>s(r*(4.23+d),c,l,p,u,h,f,x,g);for(let[l,c]of[[-16.95,5.5],[.6,21.6],[17.5,4.4]])o(l,2.19,c,2.06,kn,-.145,.29,.12,.68),o(l,1.18,c,.19,ne,-.08,.14);for(let l of[-12.2,13.25]){t(r*3.8,1.94,l,1.92,.72,tn),t(r*3.87,1.68,l,1.67,.79,ne,"x",32),t(r*4.28,1.68,l,1.04,.06,Jt,"x",28),t(r*4.32,1.68,l,.87,.08,l<0?ee:ui),t(r*4.39,1.68,l,.43,.14,Jt);for(let c=0;c<10;c++){let h=c*Math.PI/5;t(r*4.37,1.68+.71*Math.cos(h),l+.71*Math.sin(h),.108,.055,tn,"x",7),t(r*4.48,1.68+.34*Math.cos(h),l+.34*Math.sin(h),.049,.05,ui,"x",6)}for(let c=0;c<14;c++){let h=u=>[r*4.23,1.68+1.91*Math.sin(u),l+1.91*Math.cos(u)];e(h(c*Math.PI/14),h((c+1)*Math.PI/14),.088,ee)}}let a=r<0?[[-13.42,4.6],[-8.72,4.3],[-.17,4.25],[4.32,4.26],[8.83,4.25],[13.1,3.8]]:Array.from({length:8},(l,c)=>[-13.48+c*4.32,4.09]);for(let[l,c]of a)o(l,6.62,c,3.85,5797253,.034,.096,.047,.14),o(l,7.63,c,.102,ne,.09),o(l,6.17,c-.19,.075,4677995,.085),o(l-c*.44,6.04,.085,2.47,3492955,.084),o(l-c*.5,2.28,.028,1.53,Jt);for(let l=0;l<14;l++)o(-17.66,5.05+l*.223,3.08,.092,ee,.04);for(let l=0;l<9;l++)o(-12.6+l*.92,10.25,.39,.53,ee,-.49);for(let[l,c]of[[-16.91,4.88],[-8.47,2.63],[.27,3.63],[5.25,5.81]]){for(let h of Ie)o(l+h*c/2,2.16,.033,1.72,ee,.025);o(l,2.92,c,.041,Jt,.024),o(l,2.68,.37,.148,ne,.036),o(l,2.71,.21,.05,ui,.062)}o(0,4.42,38.37,.092,Jt,.03),o(0,4.26,38.34,.128,3177361,.033),o(.1,8.83,38.5,.12,ne,.018),o(.1,8.94,38.24,.051,ui,.036);for(let l of[-18.9,-8.6,8.9,18.9])o(l,3.72,.52,.247,Jt,.025);for(let l of[-14.37,11.23])o(l,1.03,.18,.94,ne,-.28,.55);for(let l of[-13.78,-6.81,1.6,8.4])o(l,3.11,.15,.073,ee,.045);for(let l of[-18.9,-8.6,8.9,18.9])o(l,3.72,.41,.16,_s,.04);if(r<0){o(11.34,8.08,7.09,1.07,tn,.16);for(let l of[17.39,-4.52]){o(l,4.93,4.12,8.24,ne,.026,.13,.06);for(let c of Ie)o(l+c*.98,4.91,1.86,7.63,ee,.1),o(l+c*.98,5.21,1.57,6.57,4415854,.14,.08,.035,.16),o(l+c*.98,4.23,1.66,.14,ne,.19),o(l+c*.24,4.14,.08,2.81,xr,.2);o(l,1.02,3.98,.13,xr,.12)}}n(r*4.27,2.22,8.35,r),e([r*3.9,8.54,19.36],[r*5.04,8.17,19.85],.087,ne),e([r*5.04,8.17,19.85],[r*5.04,7.29,19.85],.075,ne),s(r*5.04,7.06,19.85,.78,1.42,.37,ne,.15),s(r*5.04,7.06,19.651,.61,1.22,.042,Jt),s(r*1.91,5.7,19.87,3.72,4.12,.112,4810105,.054,.13),e([r*1.23,3.63,19.96],[r*2.61,5.09,19.96],.054,ne),e([r*1.51,4.39,19.97],[r*3.47,5.66,19.97],.044,tn);for(let[l,c,h]of[[3.63,kn,.093],[3.45,3177361,.068],[3.28,xr,.11],[3.09,xr,.105]])e([0,l-.21,19.948],[r*2.11,l-.14,19.948],h,c,10),e([r*2.11,l-.14,19.948],[r*3.97,l+.19,19.89],h,c,10);s(r*3.34,2.65,19.82,1.35,.96,.24,ee,.11),s(r*3.34,2.65,19.93,1.22,.71,.06,tn,.025);for(let l of[3.04,3.58])t(r*l,2.66,19.958,.289,.07,Jt,"z");s(r*3.42,2.019,19.976,1.16,.09,.08,ui);for(let l of[3.04,3.58])t(r*l,2.66,19.97,.218,.076,mf,"z");s(r*3.36,3.23,19.98,.97,.128,.08,_s);for(let l of[17.4,-4.5])r<0&&o(l,.875,4.09,.089,Jt,.12);s(r*3.55,4.65,-19.84,.72,4.35,.12,ne);for(let l=0;l<5;l++)t(r*3.55,3.1+l*.77,-19.93,.255,.1,[yr,kn,yr,_s,yr][l],"z")}for(let r of Ie){s(0,1.61,r*19.68,8.37,.85,.64,ne,.24);for(let o of[-3.48,-.64,0,.64,3.48])s(o,9.27,r*19.798,.32,.16,.089,r>0?_s:yr)}s(0,2.56,19.78,5.18,1.16,.31,xr,.14),s(0,2.06,19.91,5.24,.26,.13,Jt,.042),s(0,1.84,19.994,7.53,.093,.067,ee);for(let r of Ie){s(r*2.77,1.57,20.02,.36,.16,.07,Jt,.028),s(r*1.64,2.67,19.953,1.6,.45,.033,3422523);for(let o=0;o<3;o++)s(r*1.64,2.53+o*.139,19.979,1.55,.034,.029,Jt)}n(0,2.82,19.95,1,"z"),s(0,4.88,-19.81,6.24,5.69,.16,kn);for(let r=0;r<11;r++)s(0,2.48+r*.195,-19.92,5.64,.103,.09,ee);s(0,7.76,-19.9,3.7,1.24,.06,tn),n(0,5.52,-19.93,-1,"z");for(let r of Ie){s(r*2.56,6.41,-19.951,.72,1.56,.069,ee);for(let o=0;o<5;o++)s(r*2.56,5.83+o*.27,-19.991,.65,.086,.047,Jt);s(r*2.67,1.27,-19.97,.93,.12,.08,yr)}for(let r of[-2.34,-1.86,1.86,2.34])e([r,1.59,20],[r,3.16,20.48],.064,ee);for(let r of[1.75,2.11,3.12])e([-2.53,r,20.45],[2.53,r,20.45],.072,Jt);for(let r of Ie)e([r*2.48,1.75,20.45],[r*2.48,3.12,20.45],.065,Jt),e([r*.52,1.62,20.43],[r*.52,3.38,20.49],.061,ui),e([r*.52,3.38,20.49],[r*1.68,3.38,20.49],.058,Jt),s(r*1.54,2.13,20.52,.41,.172,.094,ne);return i()}function e1(s,t="car",e="Green-D",n=!1){let{box:i,disc:r,rod:o,roundel:a,finish:l,split:c,atJoint:h}=Qx(n),u=t==="loco",f=!!s.pantograph,d=!!s.lead&&!u,p=s.model?.startsWith("red-1")||s.model?.startsWith("red-2"),x=s.model==="red-3-bombardier",g=s.model?.startsWith("green-type7"),m=s.model==="green-type8",v=u?{...s,...s.lead}:s,_=v.length/2,y=v.width/2,M=u?14.1:d?14.9:f?10.55:11.93,S=Number.parseInt(v.stripe.slice(1),16),w=u?6826337:g?15196879:f?kn:p?15330022:12765903,A=g?2.59:f?1.42:3,b=_-.34,E=V=>u?V===1:!d&&(t==="single"||t===(V>0?"head":"tail"));i(0,2.22,0,y*1.57,1.21,2*_-3,ee,.35,.46),i(0,(A+M)/2,0,y*2-.17,M-A,2*b,w,.51,.67),i(0,M-.05,0,y*1.86,.69,2*b-.84,Jt,.33);for(let V of Ie){let G=V*_,z=E(V),W=V>0?mf:yr,U=(X,K,F,D,$,Q=.14,st=.14,gt=0,bt=1)=>i(X,K,G-V*st,F,D,Q,$,gt,bt);if(U(0,(M+A)/2,2*y-.64,M-A-.27,z?S:ee,.37,.34,.16),U(0,2.12,1.3,.77,ee,.93,.465),z){U(0,M-3.22,2*y-.87,5.76,tn,.164,.137,.079);for(let F of Ie){let D=F*y*.55;U(D,M-3.26,y*.68,3.57,5468291,.09,.07,.044,.12),o([D-.73,M-4.89,G-V*.016],[D+.71,M-3.41,G-V*.016],.044,ne),U(D,A+1.47,1.89,.79,ne,.17,.102,.08);for(let $ of Ie)r(D+$*.41,A+1.47,G-V*.032,.26,.06,W,"z");U(D,M-.94,.68,.2,_s,.08,.048)}U(0,M-1.13,3.73,.68,tn,.1,.066);let X={D:[30,17,17,17,17,17,30],E:[31,16,16,30,16,16,31],R:[30,17,17,30,20,18,17],C:[15,16,16,16,16,16,15]},K=u?"CR":f?e.slice(-1):"RED";[...K].forEach((F,D)=>X[F].forEach(($,Q)=>{for(let st=0;st<5;st++)$&16>>st&&U(V*((D-(K.length-1)/2)*.57+(st-2)*.083),M-.904-Q*.077,.068,.061,_s,.017,.015)})),!f&&!u&&(U(0,6.81,2.31,7.22,S,.09,.064),U(0,8.33,1.84,3.79,3294551,.045,.03)),U(0,A+.18,y*1.66,.56,ne,.22,.12,.09),U(0,2.07,1.35,.86,ne,.52,.26,.11),U(0,2.16,1.08,.39,Jt,.14,.068);for(let F of Ie){o([F*.79,2.59,G-V*.42],[F*1.21,1.84,G-V*.24],.075,ne),U(F*.82*y,A+1.47,.24,.79,Jt,.1,.06,.032);for(let D=0;D<3;D++)U(F*.47*y,A+.01+.149*D,y*.72,.047,ee,.096,.042)}if(!u&&!f){U(0,5.84,2.33,.124,Jt,.099,.049);for(let F of Ie){U(F*1.01,5.04,.085,1.27,Jt,.07,.034),U(F*2.59,5.71,2.24,.132,Jt,.092,.043),U(F*2.59,4.47,1.64,.077,ui,.063,.03);for(let D=0;D<4;D++)U(F*1.8,3.86+D*.23,.66,.063,ee,.084,.046)}}if(u){U(0,1.47,y*1.73,1.94,ee,.28,.15),U(0,2.29,y*1.94,.49,Jt,.21,.12),U(0,6.2,y*1.86,2.72,w,.13,.076),U(0,7.69,y*1.78,.26,Jt,.13,.076),U(0,6.31,1.51,1.53,tn,.11,.058);for(let F of[6.01,6.62])r(0,F,G-.032,.248,.06,mf,"z");for(let F of Ie)o([F*3.57,3.24,G-.12],[F*3.57,7.26,G-.12],.068,Jt)}}else U(0,6.81,3.28,7.38,ne,.22,.15),U(0,6.76,2.69,6.91,Jt,.09,.062),U(0,8.19,2.06,2.65,tn,.055,.033);let Z=V*(_-(f?7:10));i(0,1.59,Z,y*1.55,2.23,10.54,ne,.32);for(let X of Ie){for(let K of u?[-4,0,4]:[-3,3]){let F=Z+K,D=1.32+Yp;r(X*df,D,F,1.32,.56,ee),r(X*(df+.25),D,F,1.14,.22,ne),r(X*(y-.76),D,F,.53,.42,Jt,"x",10),X===1&&r(0,D,F,.29,2*(y-.76),ne,"x",10)}i(X*(y-.99),1.54,Z,.41,.64,10.3,ee);for(let K=-2;K<3;K++)i(X*(y-.88),2.34,Z+K*.35,.29,.72,.18,ne)}i(0,M+.39,V*_*.48,y*1.39,.92,11.6,Jt,.29);for(let X of[-2.6,2.6])r(0,M+.86,V*_*.48+X,1.73,.11,ee,"y"),r(0,M+.94,V*_*.48+X,.47,.14,Jt,"y");for(let X of Ie){for(let K of u?[-4,0,4]:[-3,3]){let F=Z+K;r(X*(y-.54),1.29,F,.375,.07,ee,"x",12),r(X*(y-.49),1.29,F,.149,.061,ui,"x",8);for(let D of Ie)for(let $=0;$<4;$++)i(X*(y-.72),1.63+$*.155,F+D*.88,.41,.079,.52,$%2?Jt:ee)}for(let K=0;K<4;K++)i(X*(y-.65),2.05+K*.168,Z,.43,.087,1.44,ee)}let j=(X,K,F,D,$,Q=0,st=.035,gt=0,bt=1)=>i(V*(y-.083+Q),K,X,st,D,F,$,gt,bt);if(j(0,f?4.54:d?8.92:5.33,2*b-.72,d?1.51:1.12,S),(d||u)&&j(0,d?8.04:4.54,2*b-.68,.21,xr),!f)for(let X=0;X<(x?8:4);X++)j(0,3.27+X*(x?.183:.239),2*b-.97,.058,Jt,.03);if(p&&j(0,10.81,2*b-1.3,.4,S,.02),g&&j(0,3.38,2*b-1.12,1.56,S,.022),m&&j(0,9.27,2*b-1.56,.46,4223574,.024),j(0,M-.31,2*b-1,.085,ee,.022),!f&&!u)for(let X=-1;X<2;X++){let K=X*9.45;j(K,1.83,8.34,1.66,ee,-.76,.68,.15,.63);for(let F=-3;F<=3;F++)j(K+F*.87,1.81,.087,1.15,ne,-.406,.061);for(let F of Ie)j(K+F*3.59,1.87,.13,1.54,Jt,-.398,.08)}if(u){j(b-5,12.62,7.65,.17,Jt,.045,.15),j(b-10.4,8.92,3.18,9.42,ee,.017),j(b-10.4,8.92,2.96,9.16,w,.039),j(b-10.4,10.54,2.23,3.07,tn,.055);for(let X of[b-12.01,b-8.78])o([V*(y-.01),2.83,X],[V*(y-.01),8.89,X],.055,ui);for(let X=0;X<5;X++)j(b-10.4,1.18+X*.61,3.18,.16,Jt,-.17,.29);j(-3,2.67,_*.78,.78,ee,-.36,.22);for(let X=0;X<5;X++)j(-12+X*5,2.19,.24,1.15,ne,-.31,.23);for(let X=0;X<6;X++)j(b-15-X*8.23,4.13,7.76,.14,Jt,.039);j(b-5,10.65,6.97,3.3,tn,.02);for(let X of[b-3.38,b-6.62])j(X,10.64,2.95,2.8,4743282,.05);for(let X=0;X<6;X++){let K=b-15-X*8.24;j(K,10.32,7.5,4.85,tn,.02);for(let F=0;F<10;F++)j(K,8.23+F*.46,7.47,.11,ee,.054);j(K,6.67,7.54,.033,Jt,.03)}a(V*(y-.03),7.6,b-5,V);continue}let et=p?[-b+7,0,b-7]:d?[-b+5,b-5]:f?[-b+4,-8,8,b-4]:[-b+7,-10,10,b-7],ct=d?3.5:g?3.7:4.84;for(let X of et){let K=d?11.7:M-1.38;if(g)for(let F=0;F<3;F++)j(X,1.19+F*.47,ct-.18,.17,ui,-.36,.52);j(X,(A+K)/2,ct,K-A,tn,.02);for(let F of Ie){let D=X+F*ct*.242;j(D,(A+K)/2,ct*.468,K-A-.22,d||x||g?Jt:S,.039),j(D,K-2.3,ct*.357,3.36,ne,.063),j(D,K-2.3,ct*.31,3.11,5600389,.081,.027,0,.16),j(D,K+.26,.34,.19,_s,.04),j(D-F*ct*.192,A+1.57,.056,2.16,ee,.06),j(D,K-4.31,ct*.397,.091,Jt,.063),j(D,A+.29,ct*.39,.11,ee,.06);for(let $ of Ie)j(D+$*ct*.17,K-2.28,.038,3.24,Jt,.085)}j(X,A+.09,ct,.13,ui,.063)}let xt=[-b+.88,...et,b-.88];for(let X=1;X<xt.length;X++){let K=xt[X-1]+(X>1?ct/2+.44:0),F=xt[X]-(X<xt.length-1?ct/2+.44:0);if(F-K<2.1||f&&X===3)continue;let D=Math.max(1,Math.round((F-K)/(d?5.5:5))),$=(F-K)/D;for(let Q=0;Q<D;Q++){let st=K+(Q+.5)*$;for(let gt of d?[6.21,11.62]:[M-3.6]){let bt=d?2.58:3.66;j(st,gt,$-.22,bt,ne,.015,.093,.046),j(st,gt,$-.52,bt-.33,5336190,.065,.042,.02,.13),j(st,gt+.65,$-.44,.075,ee,.089)}}}if(f){if(h(!0),V===1){i(0,5.89,0,y*2-.01,9.19,7.97,ne,.14),i(0,1.79,0,y*1.55,1.94,8.12,ne,.16);for(let X of[-2.68,2.68]){let K=1.32+Yp;r(0,K,X,.29,y*1.8,ee);for(let F of Ie)r(F*df,K,X,1.32,.56,ee),r(F*(y-.64),K,X,.54,.39,Jt),r(F*(y-.42),K,X,.36,.09,ee)}for(let X=-8;X<=8;X++)i(0,5.95,X*.49,y*2+.025,8.97,.3,X%2?ne:ee,.126);if(m)for(let X of Ie)i(0,5.92,X*3.09,y*2+.09,8.88,1.58,Jt,.11)}o([V*1.67,M+.45,-5],[V*1.67,M+3.21,1],.103,ne),o([V*1.67,M+3.21,1],[V*1.67,M+5.88,-3.34],.089,ne),h(!1)}a(V*(y-.025),f?3.22:d?8.93:5.29,d?0:_*.5,V)}if(f){h(!0),o([-3.57,M+5.88,-3.34],[3.57,M+5.88,-3.34],.1,Jt),i(0,M+.47,-4.4,4.25,.43,4.8,ee,.15);for(let V of Ie)i(V*1.66,M+.65,-5,.37,.61,.76,ne)}if(u){i(0,M+.58,2,6.78,.76,10,ee,.24);for(let V=0;V<9;V++)i(0,M+.96,-2+V,6.41,.13,.19,Jt);for(let V of Ie)r(V*1.24,M+.75,10,.87,1.43,ne,"y")}let R=l(),L=R.attributes.position,Y=u?8:f?4:3;for(let V=0;V<L.count;V++){let G=L.getZ(V),z=L.getY(V),W=L.getX(V),U=Math.sign(G);if(!E(U)||u&&z<2.75||Math.abs(G)<_-Y)continue;let Z=1-(_-Math.abs(G))/Y,j=Math.max(0,z-(u?7:f?4:6))*(u?.35:g?.06:f?.23:p?.01:.09);L.setXYZ(V,W*(1-Z*(u?.105:f?.087:.046)),z,G-U*Z*j)}return f&&n?c(R):(R.computeVertexNormals(),R.computeBoundingSphere(),R)}var On={signals:"signal mast arms, heads and phases at mapped OpenStreetMap signals",lamps:"street lamps and utility poles (Medford maps none)",names:"street-name blades (names from OpenStreetMap)",vehicles:"parked and moving vehicles",people:"people on the sidewalks",stops:"bus stop poles at MBTA stop points",transit:"buses on MBTA route shapes and trains on MBTA lines (not live positions)",fittings:"hydrants, litter bins and bus stop benches"},dw=/^(proposed|construction|raceway|track|busway)$/,pw=/^(parking_aisle|driveway|drive-through|emergency_access)$/,n1={motorway:6,trunk:5,primary:4,secondary:3,tertiary:2,unclassified:1,residential:1,living_street:0,service:-1};function Ei(...s){let t=2166136261;for(let e of s)t=Math.imul(t^(Math.round(e*10)|0),16777619)^t>>>13;return t=Math.imul(t^t>>>16,73244475),((t^t>>>15)>>>0)/4294967296}var s1=s=>typeof s[0]=="number"?[s]:s,mw=s=>String(s.highway||"").replace(/_link$/,"");function gf(s){let t=new Float64Array(s.length/2);for(let e=1;e<t.length;e++)t[e]=t[e-1]+Math.hypot(s[2*e]-s[2*e-2],s[2*e+1]-s[2*e-1]);return{pts:s,cum:t,len:t[t.length-1]||0}}function mn(s,t,e={x:0,y:0,dx:1,dy:0}){let{pts:n,cum:i}=s,r=i.length;t=Math.max(0,Math.min(s.len,t));let o=0,a=r-1;for(;a-o>1;){let p=o+a>>1;i[p]<=t?o=p:a=p}let l=i[a]-i[o]||1,c=(t-i[o])/l,h=n[2*o],u=n[2*o+1],f=n[2*a],d=n[2*a+1];return e.x=h+(f-h)*c,e.y=u+(d-u)*c,e.dx=(f-h)/l,e.dy=(d-u)/l,e}function Jp(s=250){let t=new Map,e=(n,i)=>n*100003+i;return{add(n,i,r,o=i,a=r){for(let l=Math.floor(i/s);l<=Math.floor(o/s);l++)for(let c=Math.floor(r/s);c<=Math.floor(a/s);c++){let h=e(l,c);t.has(h)||t.set(h,[]),t.get(h).push(n)}},near(n,i,r,o){let a=new Set;for(let l=Math.floor((n-r)/s);l<=Math.floor((n+r)/s);l++)for(let c=Math.floor((i-r)/s);c<=Math.floor((i+r)/s);c++)for(let h of t.get(e(l,c))||[])a.has(h)||(a.add(h),o(h))}}}function Zp(s,t,e){let n=!1;for(let i=0,r=e.length-2;i<e.length;r=i,i+=2){let o=e[i]/10,a=e[i+1]/10,l=e[r]/10,c=e[r+1]/10;a>t!=c>t&&s<(l-o)*(t-a)/(c-a)+o&&(n=!n)}return n}function r1(s){let t=[];for(let l of s){if(l.kind!=="line"||!l.tags)continue;let c=l.tags,h=mw(c),u=Yn(c);if(!(u>0)||dw.test(c.highway)||n1[h]===void 0||h==="service"&&pw.test(c.service||"")||c.area==="yes")continue;let f=c.oneway==="yes"||c.oneway==="1"||c.junction==="roundabout"?1:c.oneway==="-1"?-1:0;for(let d of s1(l.g))d.length>=4&&t.push({t:c,c:h,width:u,oneway:f,line:d})}let e=new Map;for(let{line:l}of t)for(let c=0;c<l.length;c+=2){let h=l[c]+","+l[c+1];e.set(h,(e.get(h)||0)+(c===0||c===l.length-2?2:1))}let n=[],i=new Map,r=[],o=(l,c)=>{let h=l+","+c;return i.has(h)||(i.set(h,n.length),n.push({x:l/10,y:c/10,edges:[]})),i.get(h)};for(let l of t){let c=0;for(let h=2;h<l.line.length;h+=2){if(!(h===l.line.length-2)&&e.get(l.line[h]+","+l.line[h+1])<2)continue;let f=l.line.slice(c,h+2);c=h;let d=new Float64Array(f.length);for(let g=0;g<f.length;g++)d[g]=f[g]/10;let p=gf(d);if(p.len<1)continue;let x={id:r.length,name:l.t.name||"",cls:l.c,rank:n1[l.c],width:l.width,oneway:l.oneway,lanes:parseInt(l.t.lanes)||0,a:o(f[0],f[1]),b:o(f[f.length-2],f[f.length-1]),...p};r.push(x),n[x.a].edges.push(x.id),n[x.b].edges.push(x.id)}}let a=Jp(250);for(let l of r){let c=1/0,h=1/0,u=-1/0,f=-1/0;for(let d=0;d<l.pts.length;d+=2)c=Math.min(c,l.pts[d]),u=Math.max(u,l.pts[d]),h=Math.min(h,l.pts[d+1]),f=Math.max(f,l.pts[d+1]);a.add(l,c,h,u,f)}return{nodes:n,edges:r,index:a}}function $p(s,t,e,n=40){let i=mn(t,t.a===e?Math.min(n,t.len):Math.max(0,t.len-n)),r=s.nodes[e],o=i.x-r.x,a=i.y-r.y,l=Math.hypot(o,a)||1;return[o/l,a/l]}function Kp(s,t,e,n=40,i=()=>!0){let r=null;return s.index.near(t,e,n,o=>{if(!i(o))return;let{pts:a,cum:l}=o;for(let c=2;c<a.length;c+=2){let h=a[c-2],u=a[c-1],f=a[c]-h,d=a[c+1]-u,p=f*f+d*d||1,x=Math.max(0,Math.min(1,((t-h)*f+(e-u)*d)/p)),g=h+x*f,m=u+x*d,v=Math.hypot(g-t,m-e);v<=n&&(!r||v<r.d)&&(r={e:o,s:l[c/2-1]+x*Math.sqrt(p),x:g,y:m,d:v})}}),r}function gw(s,t){let e=[],n=new Uint8Array(s.length);for(let i=0;i<s.length;i++){if(n[i])continue;let r=[i];n[i]=1;for(let o=0;o<r.length;o++)for(let a=0;a<s.length;a++)!n[a]&&Math.hypot(s[a][0]-s[r[o]][0],s[a][1]-s[r[o]][1])<=t&&(n[a]=1,r.push(a));e.push(r.map(o=>s[o]))}return e}function o1(s,t){let e=[];for(let n of gw(t,110)){let i=n.reduce((p,x)=>p+x[0],0)/n.length,r=n.reduce((p,x)=>p+x[1],0)/n.length,o=null,a=[];s.nodes.forEach((p,x)=>{if(Math.abs(p.x-i)>140||Math.abs(p.y-r)>140)return;let g=Math.hypot(p.x-i,p.y-r);g>120||(a.push(x),p.edges.length>=3&&(!o||p.edges.length>o.deg||p.edges.length===o.deg&&g<o.d)&&(o={i:x,deg:p.edges.length,d:g}))});let l,c=[];if(o){l=s.nodes[o.i];for(let p of a){let x=s.nodes[p];if(!(Math.hypot(x.x-l.x,x.y-l.y)>70))for(let g of x.edges){let m=s.edges[g],v=m.a===p?m.b:m.a,_=s.nodes[v];if(Math.hypot(_.x-l.x,_.y-l.y)<70&&m.len<110)continue;let[y,M]=$p(s,m,p,60),S=m.oneway===0||(m.oneway===1?m.b===p:m.a===p);c.push({d:[y,M],e:m,toward:S})}}}else{let p=Kp(s,i,r,60);if(!p)continue;l={x:p.x,y:p.y};let x=mn(p.e,p.s);for(let g of[1,-1])c.push({d:[x.dx*g,x.dy*g],e:p.e,toward:p.e.oneway===0||p.e.oneway===(g===1?-1:1)})}let h=[];for(let p of c){let x=h.find(g=>g.d[0]*p.d[0]+g.d[1]*p.d[1]>Math.cos(Math.PI/6));if(x){x.toward=x.toward||p.toward,(p.e.rank>x.e.rank||p.e.rank===x.e.rank&&p.e.width>x.e.width)&&(x.e=p.e);continue}h.push({...p})}if(h.length<2)continue;let u=h.reduce((p,x)=>x.e.rank>p.e.rank||x.e.rank===p.e.rank&&x.e.width>p.e.width?x:p,h[0]).d;for(let p of h)p.group=Math.abs(p.d[0]*u[0]+p.d[1]*u[1])>Math.cos(Math.PI/4)?0:1;let f=p=>Math.max(14,...h.filter(x=>x.group!==p).map(x=>x.e.width/2)),d=[];for(let p of h){if(!p.toward)continue;let x=p.e.width/2,g=[-p.d[0],-p.d[1]],m=[g[1],-g[0]],v=f(p.group)+7,_=h.filter(M=>M!==p&&M.e.name&&M.e.name!==p.e.name).sort((M,S)=>Math.abs(M.d[0]*p.d[0]+M.d[1]*p.d[1])-Math.abs(S.d[0]*p.d[0]+S.d[1]*p.d[1]))[0],y=p.e.oneway===0;d.push({d:p.d,half:x,name:p.e.name,cross:_?_.e.name:"",group:p.group,post:[l.x+g[0]*v+m[0]*(x+4),l.y+g[1]*v+m[1]*(x+4)],head:[l.x+g[0]*v+m[0]*(y?x*.45:0),l.y+g[1]*v+m[1]*(y?x*.45:0)],stop:f(p.group)+4})}d.length&&e.push({x:l.x,y:l.y,node:o?o.i:-1,points:n,approaches:d})}return e}function Ho(s,t,e=0){let i=((t+e)%56+56)%56,r=i<24?"green":i<28?"yellow":"red",o=i>=29&&i<51?"green":i>=51&&i<55?"yellow":"red";return s===0?r:o}function Go(s,t,e,n=.3){let i=!1;return s.index.near(t,e,30,r=>{if(i)return;let{pts:o}=r,a=r.width/2-n;for(let l=2;l<o.length&&!i;l+=2){let c=o[l-2],h=o[l-1],u=o[l]-c,f=o[l+1]-h,d=u*u+f*f||1,p=Math.max(0,Math.min(1,((t-c)*u+(e-h)*f)/d));Math.hypot(c+p*u-t,h+p*f-e)<a&&(i=!0)}}),i}var a1=s=>jp(s);function jp(s){let t=Jp(100);for(let e of s||[])if(!(e.kind==="line"||e.kind==="point"))for(let n of s1(e.g)){let i=1/0,r=1/0,o=-1/0,a=-1/0;for(let l=0;l<n.length;l+=2)i=Math.min(i,n[l]),o=Math.max(o,n[l]),r=Math.min(r,n[l+1]),a=Math.max(a,n[l+1]);t.add({r:n,x0:i/10,y0:r/10,x1:o/10,y1:a/10},i/10,r/10,o/10,a/10)}return{hit(e,n,i=0){let r=!1;return t.near(e,n,i+1,o=>{r||e<o.x0-i||e>o.x1+i||n<o.y0-i||n>o.y1+i||(i===0?Zp(e,n,o.r):Zp(e,n,o.r)||[[i,0],[-i,0],[0,i],[0,-i]].some(([a,l])=>Zp(e+a,n+l,o.r)))&&(r=!0)}),r}}}function i1(s){let t=Jp(100);for(let e of s)t.add(e,e[0]-e[2],e[1]-e[2],e[0]+e[2],e[1]+e[2]);return(e,n)=>{let i=!1;return t.near(e,n,1,r=>i=i||Math.hypot(r[0]-e,r[1]-n)<r[2]),i}}var xw=new Set(["primary","secondary","tertiary","unclassified","residential","living_street","trunk"]),yw=new Set(["secondary","tertiary","unclassified","residential","living_street"]);function l1(s,{avoid:t=[],drives:e=null,signals:n=[]}={}){let i=[],r=[],o=[],a=i1(t),l=i1(n.map(f=>[f.x,f.y,120])),c={x:0,y:0,dx:1,dy:0},h=(f,d)=>{let p=s.nodes[d];return p.edges.length<3?p.edges.length===1?6:0:Math.max(14,...p.edges.map(x=>s.edges[x].width/2))+12};for(let f of s.edges){let d=f.rank>=3;if(xw.has(f.cls)&&f.len>30){let p=h(f,f.a),x=f.len-h(f,f.b),g=d?105:125,m=Ei(f.id,7)<.5?1:-1,v=0;for(let _=p+g*(.25+.5*Ei(f.id,3));_<x;_+=g,v++){let y=d?v%2?1:-1:m;mn(f,_,c);let M=c.dy*y,S=-c.dx*y,w=f.width/2+(d?2.2:2.6),A=c.x+M*w,b=c.y+S*w;a(A,b)||e&&e.hit(A,b,2)||Go(s,A,b,-1)||i.push({x:A,y:b,u:-M,v:-S,kind:d?"davit":"utility",edge:f.id})}}if(yw.has(f.cls)&&f.width>=22&&f.len>40){let x=f.width>=30&&!f.oneway?[1,-1]:f.oneway?[f.oneway]:[Ei(f.id,11)<.5?1:-1],g=h(f,f.a)+12,m=f.len-h(f,f.b)-12;for(let v of x){let _=f.rank>=2?.62:.48;for(let y=g+11;y<m-9;y+=21.5){if(Ei(f.id,y,v)>_)continue;mn(f,y,c);let M=c.dy*v,S=-c.dx*v,w=f.width/2-3.9,A=c.x+M*w,b=c.y+S*w;if(a(A,b)||l(A,b))continue;let E=c.x+M*(f.width/2+1.5),R=c.y+S*(f.width/2+1.5);if(e&&(e.hit(E,R,6)||e.hit(A,b,4))||Go(s,E+M*2,R+S*2,-.5))continue;let L=v===1?1:-1,Y=Math.atan2(c.dx*L,c.dy*L)+(Ei(f.id,y,5)-.5)*.03;r.push({x:A,y:b,h:Y,seed:Math.floor(Ei(f.id,y,v,9)*1e6)})}}}}s.nodes.forEach((f,d)=>{if(f.edges.length<3)return;let p=[...new Set(f.edges.map(V=>s.edges[V]).filter(V=>V.name&&V.rank>=0).map(V=>V.name))];if(p.length<2||l(f.x,f.y))return;let x=f.edges.map(V=>s.edges[V]),g=x.find(V=>V.name===p[0]),m=x.find(V=>V.name===p[1]),[v,_]=$p(s,g,d),[y,M]=$p(s,m,d),S=v+y,w=_+M,A=Math.hypot(S,w);A<.2?(S=-_,w=v):(S/=A,w/=A);let b=Math.max(g.width,m.width)/2+5,E=Math.abs(v*M-_*y)||1,R=Math.min(b/Math.max(.5,E),b*1.8),L=f.x+S*R,Y=f.y+w*R;a(L,Y)||e&&e.hit(L,Y,1)||o.push({x:L,y:Y,names:[p[0],p[1]],dirs:[[v,_],[y,M]]})});let u=[];for(let f of s.edges){if(f.rank<1||f.rank>4||f.len<60)continue;let d=h(f,f.a)+6,p=f.len-h(f,f.b)-6,x=Ei(f.id,21)<.5?1:-1;for(let g=d+4*Ei(f.id,23);g<p;g+=330){mn(f,g,c);let m=c.dy*x,v=-c.dx*x,_=f.width/2+1.6,y=c.x+m*_,M=c.y+v*_;a(y,M)||e&&e.hit(y,M,3)||Go(s,y,M,-.8)||u.push({kind:"hydrant",x:y,y:M,axis:Math.atan2(-v,-m)})}}for(let f of n)for(let d of f.approaches){let p=[-d.d[0],-d.d[1]],x=d.post[0]-p[0]*5+p[1]*1.5,g=d.post[1]-p[1]*5-p[0]*1.5;Go(s,x,g,-.8)||e&&e.hit(x,g,1)||u.push({kind:"bin",x,y:g,axis:Math.atan2(d.d[1],d.d[0])})}return{lamps:i,parked:r,names:o,fittings:u}}function Wo(s,t){let e=new Map;for(let n of s){let i=t(n.x,n.y);e.has(i)||e.set(i,[]),e.get(i).push(n)}return e}function xf(s){return String(s).replace(/\bStreet$/,"St").replace(/\bAvenue$/,"Ave").replace(/\bRoad$/,"Rd").replace(/\bPlace$/,"Pl").replace(/\bParkway$/,"Pkwy").replace(/\bSquare$/,"Sq").replace(/\bTerrace$/,"Ter").replace(/\bCourt$/,"Ct").replace(/\bBoulevard$/,"Blvd").replace(/\bHighway$/,"Hwy").replace(/\bDrive$/,"Dr").replace(/\bLane$/,"Ln")}var vw={149:[3531.8,-2085.4,.461,.887,"Prospect St"],145:[4287.7,-2914.7,.385,.923,"Columbia St"],141:[4668.6,-3332.6,.265,.964,"Windsor St"]},_w=[.674,-.739],h1=new P(0,1,0),Mw=(s,t,e)=>new P(s,e,-t),Xo=s=>new Ee().setFromAxisAngle(h1,s),vr=9542039,Oe=3687230,zn=2106662,Qp=15448122,bw=["red","yellow","green"],Sw=[16726051,16762122,1245080],c1=[4529435,4797975,866097];function t0(s,t,e,n,i,r={}){let o={fittings:[],tubes:[],caps:[],tires:[],lenses:[]},a=new Map,l=new Set,c=(v,_,y,M,S,w,A)=>{let b=new Ht().compose(_,y,new P(M,S,w));o[v].push([b,A])},h=(v,_,y,M,S,w)=>c("fittings",v,Xo(S),_,y,M,w);function u(v,_,y,M){let S=_.clone().sub(v),w=S.length();w<.001||c("tubes",v.clone().lerp(_,.5),new Ee().setFromUnitVectors(h1,S.normalize()),y,w,y,M)}let f=(v,_,y,M,S)=>c("caps",v,Xo(0),_,y,M,S);function d(v,_,y){if(typeof document>"u")return;if(!a.has(v)){let S=document.createElement("canvas");S.width=512,S.height=96;let w=S.getContext("2d");w.fillStyle="#155642",w.fillRect(0,0,512,96),w.strokeStyle="#f5f5e8",w.lineWidth=3,w.strokeRect(4,4,504,88),w.fillStyle="#fffdf5",w.font="bold 69px Arial, sans-serif",w.textAlign="center",w.fillText(v,256,72,480);let A=new zi(S);A.colorSpace=Ve,A.anisotropy=4,a.set(v,new Un({map:A}))}let M=new ce(new Gi(6.4,1.2),a.get(v));M.position.copy(_),M.rotation.y=y,M.name="Illustrative street name",M.castShadow=M.receiveShadow=!0,s.add(M)}for(let[v,_,y,M,S,w]of t||[]){let A=_/10,b=y/10,E=Math.hypot(A-e,b-n);if(E>(v==="signal"?670:430)||v==="metered")continue;let[R,L]=w==null?_w:[Math.cos(w),Math.sin(w)],Y,V=!1;if(v==="signal"){if(r.avenue)R=Math.cos(M[3]),L=Math.sin(M[3]),V=!!M[4],Y=M[0]===215?"":V?M[5]:"Mass Ave";else{let Z=vw[M[0]];if(!Z)continue;let[j,et,ct,xt]=Z,X=(A-j)*R+(b-et)*L,K=(A-j)*ct+(b-et)*xt;V=Math.abs(X)>Math.abs(K),V||(R=ct,L=xt),(V?X:K)>0&&(R=-R,L=-L),Y=V?Z[4]:"Hampshire St"}A=M[1]/10,b=M[2]/10}else if(v==="ramp"){if(i.fittedStreet||!M)continue;A=M[0]/10,b=M[1]/10,R=Math.cos(M[2]),L=Math.sin(M[2])}else v==="bench"&&Math.hypot(...M)>1&&([R,L]=M.map(Z=>Z/Math.hypot(...M)));let G=Math.atan2(L,R),z=G+Math.PI/2,W=(Z,j,et)=>Mw(A+R*Z-L*j,b+L*Z+R*j,et),U=(Z,j,et,ct,xt,X)=>u(W(Z,j,et),W(Z,j,ct),xt,X);if(v==="signal"){let Z=_/10-A,j=y/10-b,et=Z*R+j*L,ct=j*R-Z*L,xt=M[1]+"/"+M[2],X=l.has(xt);if(l.add(xt),!X){U(0,0,.01,.8,1.28,9999497),U(0,0,.75,1.55,1,Oe),U(0,0,1.4,20.75,.51,Oe);for(let D of[1.58,8.2,18.8,19.7,20.65])U(0,0,D,D+.16,.67,4937553);f(W(0,0,20.85),.54,.35,.54,Oe)}u(W(0,0,19.25),W(et,ct,19.7),.32,Oe),u(W(0,0,17.5),W(et*.37,ct*.37,19.4),.19,Oe);let K=(D,$,Q)=>{let st=(gt,bt,B)=>W(gt+D,bt,B);if(u(st(0,$,Q+1.3),st(.44,$,Q+1.3),.18,Oe),h(st(.32,$,Q),1.84,4.56,.12,z,r.avenue?Oe:Qp),r.avenue&&E<200){for(let gt of[Q-1.28,Q,Q+1.28])h(st(.13,$,gt),1.21,1.19,.29,z,2700082),u(st(.05,$,gt),st(-.085,$,gt),.96,3424064),u(st(-.085,$,gt),st(-.14,$,gt),.51,2699569);u(st(-.22,$,Q-1.74),st(-.22,$,Q+1.74),.145,4806483);for(let gt of[-1,1]){let bt=Q+gt*1.69;h(st(-.13,$,bt),.41,.17,.37,z,5661020),h(st(-.32,$,bt),.19,.19,.05,z,vr),h(st(.249,$+gt*.857,Q),.06,4.5,.024,z,5857883)}}h(st(.41,$,Q),1.68,4.38,.13,z,1514268),h(st(.68,$,Q),1.28,3.95,.58,z,Oe);for(let gt=0;gt<3;gt++){let bt=Q+(1-gt)*1.27;if(u(st(.9,$,bt),st(1.1,$,bt),1.1,zn),r.avenue&&E<180){let B=new P(R,0,-L);for(let dt=-3;dt<=3;dt++){let ut=dt*Math.PI/7,lt=Xo(z).premultiply(new Ee().setFromAxisAngle(B,ut));c("fittings",st(1.33,$+.54*Math.sin(ut),bt+.54*Math.cos(ut)),lt,.271,.049,.84-.32*Math.abs(Math.sin(ut)),1383965)}}else{h(st(1.32,$,bt+.52),1.15,.07,.72,z,zn);for(let B of[-1,1])h(st(1.22,$+B*.54,bt+.24),.06,.49,.55,z,zn)}c("lenses",st(1.11,$,bt),Xo(z),.94,.94,.13,[V,gt])}};if(K(et,ct,18.4),X)continue;E<390&&K(0,0,12.2);let F=Math.sign(ct);if(h(W(.38,0,7.6),1.53,1.55,.78,z,Qp),h(W(.8,0,7.6),1.36,1.35,.11,z,zn),r.avenue&&E<180&&r.main==="green"){h(W(1.02,0,8.29),1.52,.079,.54,z,Oe);let D=($,Q,st,gt,bt,B=.092)=>u(W(.9,$,7.6+Q),W(.9,st,7.6+gt),B,bt);if(V)f(W(.91,.063,7.98),.17,.18,.17,16775133),D(.01,.24,-.055,-.045,16775133,.158),D(.01,.195,-.18,.132,16775133),D(-.18,.132,-.245,.012,16775133),D(.01,.195,.24,.018,16775133),D(-.055,-.045,-.23,-.39,16775133,.118),D(-.055,-.045,.204,-.39,16775133,.118);else{h(W(.9,0,7.47),.484,.46,.067,z,16735767);for(let Q=0;Q<4;Q++)D((Q-1.5)*.125,.06,(Q-1.5)*.125,.42-Math.abs(Q-2)*.052,16735767,.1);D(-.172,-.098,-.37,.14,16735767,.113)}}if(h(W(.28,0,4.1),.62,1.12,.24,z,Qp),u(W(.4,0,3.91),W(.5,0,3.91),.37,vr),!Y)continue;if(E<480&&Math.abs(ct)>8.3){let D=F*3.8,$=et*D/ct;u(W($,D,19.5),W($,D,18.88),.11,Oe),h(W($,D,18.58),6.46,1.27,.09,z,Oe),d(Y,W($+.06,D,18.58),z)}else E<480&&(h(W(.29,0,15.73),6.46,1.27,.09,z,Oe),d(Y,W(.35,0,15.73),z))}else if(v==="hydrant"){U(0,0,.05,.66,.96,zn),U(0,0,.54,2.78,.75,12136225);for(let Z of[.64,2.58,2.77])U(0,0,Z,Z+.09,.99,9578526);f(W(0,0,2.84),.94,.67,.94,14789687),U(0,0,3.1,3.32,.19,vr);for(let Z of[-1,1])u(W(0,0,2.03),W(0,Z*.6,2.03),.34,10954785),u(W(0,Z*.55,2.03),W(0,Z*.69,2.03),.42,13868337);u(W(0,0,1.73),W(.61,0,1.73),.49,15185478),u(W(.6,0,1.73),W(.74,0,1.73),.19,vr)}else if(v==="grate"){h(W(0,0,.014),2.15,.04,1.49,G,zn);for(let Z=-5;Z<=5;Z++)h(W(Z*.191,0,.04),.085,.02,1.4,G,6448223);h(W(0,0,.046),2.12,.02,.1,G,6448223)}else if(v==="ramp"){if(h(W(0,0,.4),3.3,.052,1.68,G,11962953),E<190)for(let Z=-5;Z<=5;Z++)for(let j=-2;j<=2;j++)h(W(Z*.28,j*.28,.435),.085,.025,.085,G,14597237)}else if(v==="pole"){U(0,0,0,32,.89,7954504),h(W(0,0,29),.38,.43,6.6,G,7362368);for(let Z of[-1,1])u(W(0,Z*2,28.8),W(0,0,26),.12,vr),U(0,Z*2.8,29,29.77,.35,12109243);for(let Z of[12,21,24])U(0,0,Z,Z+.19,.96,zn)}else if(v==="rack"){if(M)U(0,0,.02,3.1,.22,Oe),c("tires",W(0,0,1.94),Xo(G),1.93,1.93,1.93,Oe);else{for(let Z of[-1,1])U(1.07*Z,0,0,2.69,.17,Oe),u(W(1.07*Z,0,2.69),W(.79*Z,0,2.96),.17,Oe);u(W(-.79,0,2.96),W(.79,0,2.96),.17,Oe)}if(E<(r.mobile?120:250)&&S%3===0){let Z=(ct,xt)=>W(ct,.32,xt),j=[2390157,11224873,6582855][S%5%3];for(let ct of[-1,1]){let xt=ct*1.73;c("tires",Z(xt,1.49),Xo(G),2.11,2.11,2.11,zn);for(let X=0;X<6;X++){let K=X*Math.PI/6,F=Math.cos(K),D=Math.sin(K);u(Z(xt-F,1.49-D),Z(xt+F,1.49+D),.015,vr)}}let et=[[-1.73,1.49],[-.25,1.31],[-.57,2.94],[1.09,2.86],[1.73,1.49]];for(let[ct,xt]of[[0,1],[0,2],[1,2],[1,3],[2,3],[3,4]])u(Z(...et[ct]),Z(...et[xt]),.09,j);h(Z(-.57,3.01),.71,.15,.36,G,zn),u(Z(1.09,2.86),Z(1,3.52),.08,vr),u(W(1,-.3,3.52),W(1,.94,3.52),.09,zn)}}else if(v==="bench"){let Z=Math.max(4,Math.min(7,Math.hypot(...M)));for(let j of[-1,1])h(W(j*Z*.34,0,1),.24,1.67,1.38,G,Oe),U(j*Z*.34,.7,1.5,3.51,.16,Oe);for(let j=0;j<5;j++)h(W(0,(j-2)*.34,1.85),Z,.16,.29,G,9529417);for(let j=0;j<4;j++)h(W(0,.72,2.25+j*.37),Z,.31,.18,G,9924432)}else if(v==="bin")if(M){if(h(W(0,0,2.38),2.08,4.05,1.96,G,Oe),h(W(0,.99,3.44),1.73,.72,.12,G,zn),h(W(0,0,4.51),2.21,.22,2.11,G,4542546),r.avenue&&E<180)for(let Z of[-1,1])h(W(0,Z,3.44),1.7,.7,.065,G,zn),h(W(0,Z,2.89),1.44,.16,.07,G,10004894),h(W(0,Z,1.8),1.71,1.72,.06,G,S%2?3163207:2380150)}else{U(0,0,.31,3.2,1.94,3490878);for(let Z of[.48,2.98,3.25])U(0,0,Z,Z+.11,2.08,Oe);U(0,0,3.33,3.39,1.56,zn)}}let p=r.avenue&&r.mobile,x={fittings:()=>new bn,tubes:()=>new si(.5,.5,1,p?6:r.avenue?8:9,1,!!p),caps:()=>new ri(.5,p?6:10,p?4:6),tires:()=>new Qs(.5,.028,p?3:5,p?14:20),lenses:()=>new ri(.5,p?7:14,p?4:7)},g;for(let[v,_]of Object.entries(o)){if(!_.length)continue;let y=x[v](),M=v==="lenses"?new on:i.solid.mat;v==="lenses"&&r.avenue&&(M.onBeforeCompile=w=>{w.vertexShader=`varying vec2 lens;
`+w.vertexShader.replace("#include <begin_vertex>",`
          #include <begin_vertex>
          lens = position.xy*2.;
        `),w.fragmentShader=`varying vec2 lens;
`+w.fragmentShader.replace("#include <opaque_fragment>",`
          vec2 diode=fract(lens*8.)-.5;
          float edge=dot(lens,lens);
          float specular=1.-smoothstep(.02,.20,length(lens-vec2(-.24,.38)));
          float led=1.-smoothstep(.12,.21,dot(diode,diode));
          float detail=1.-smoothstep(.025,.13,length(fwidth(lens)));
          outgoingLight *= 1.15-.5*smoothstep(.56,1.,edge)+.72*detail*(led-.5);
          outgoingLight += vec3(.12,.155,.18)*specular;
          #include <opaque_fragment>
        `)}),M.vertexColors&&y.setAttribute("color",new ie(new Float32Array(y.attributes.position.count*3).fill(1),3));let S=new Zs(y,M,_.length);S.name=(r.avenue?"Mass Ave ":"Hampshire ")+v,y.addEventListener("dispose",()=>S.dispose()),S.receiveShadow=S.castShadow=v!=="lenses",_.forEach(([w,A],b)=>{S.setMatrixAt(b,w),S.setColorAt(b,new _t(v==="lenses"?c1[A[1]]:A))}),v==="lenses"&&(g=S),s.add(S)}function m(v="neutral",_="neutral"){g&&(o.lenses.forEach(([,[y,M]],S)=>{let w=y?v:_;g.setColorAt(S,new _t(bw[M]===w?Sw[M]:c1[M]))}),g.instanceColor.needsUpdate=!0)}return m(r.main,r.other),m}var ww=[16726051,16762122,1245080],Tw=[4529435,4797975,866097],Aw=["red","yellow","green"];function Rc(s,t){let e=Object.keys(t[0].attributes),n=t.reduce((r,o)=>r+o.attributes.position.count,0),i=new s.BufferGeometry;for(let r of e){let o=t[0].attributes[r].itemSize,a=new Float32Array(n*o),l=0;for(let c of t){let h=c.attributes[r];a.set(h.array.subarray(0,h.count*o),l),l+=h.count*o}i.setAttribute(r,new s.BufferAttribute(a,o))}for(let r of t)r.dispose();return i}function qo(s,t){return s.traverse(e=>{e.userData.illustration=t,e.raycast=()=>{}}),s}function i0(s,t,e){let n=new s.Color(e),i=t.attributes.position.count,r=new Float32Array(i*3);for(let o=0;o<i;o++)r.set([n.r,n.g,n.b],o*3);return t.setAttribute("color",new s.BufferAttribute(r,3)),t.deleteAttribute("uv"),t.index?t.toNonIndexed():t}function Tn(s,t,e,n,i,r,o=8){let a=new s.Vector3(...t),l=new s.Vector3(...e),c=l.clone().sub(a),h=c.length(),u=new s.CylinderGeometry(i,n,h,o,1);return u.applyQuaternion(new s.Quaternion().setFromUnitVectors(new s.Vector3(0,1,0),c.normalize())),u.translate((a.x+l.x)/2,(a.y+l.y)/2,(a.z+l.z)/2),i0(s,u,r)}function Ew(s,[t,e,n],[i,r,o],a,l=0){let c=new s.BoxGeometry(i,r,o);return l&&c.rotateY(l),c.translate(t,e,n),i0(s,c,a)}function yf(s,[t,e,n],[i,r,o],a,l=10){let c=new s.SphereGeometry(1,l,Math.max(4,l>>1));return c.scale(i,r,o),c.translate(t,e,n),i0(s,c,a)}function Cw(s,t,e=!0){let n=[],i=e?10:6;if(t==="davit"){if(n.push(Tn(s,[0,0,0],[0,.9,0],.62,.55,9080716,i)),n.push(Tn(s,[0,.9,0],[0,26,0],.36,.2,6252651,i)),n.push(Tn(s,[0,24.6,0],[3.2,26.1,0],.12,.11,6252651,6)),n.push(Tn(s,[3.2,26.1,0],[7.2,26.4,0],.11,.1,6252651,6)),n.push(yf(s,[8.2,26.35,0],[1.6,.36,.72],10134436,i)),n.push(yf(s,[8.25,26.12,0],[1.25,.1,.52],16774098,i)),e)for(let u of[.95,12,21])n.push(Tn(s,[0,u,0],[0,u+.18,0],.42,.4,10134436,i));return{geometry:Rc(s,n),head:[8.25,26,0],wire:null}}let r=7232070,o=3947062,a=13225928,l=9344921;n.push(Tn(s,[0,0,0],[0,33,0],.55,.38,r,i)),n.push(Ew(s,[0,30.4,.35],[8.2,.45,.42],6114363));for(let c of[-3.6,0,3.6])n.push(Tn(s,[c,30.62,.35],[c,31.25,.35],.13,.09,a,6));for(let c of[-1,1])n.push(Tn(s,[0,28.6,.3],[c*2.4,30.2,.3],.05,.05,l,4));if(n.push(Tn(s,[-.1,22,0],[-.1,22.6,0],.62,.62,o,i)),n.push(Tn(s,[.3,25.2,0],[3.5,26.2,0],.09,.08,l,6)),n.push(Tn(s,[3.5,26.2,0],[5.4,26.3,0],.08,.08,l,6)),n.push(yf(s,[6.2,26.25,0],[1.3,.32,.6],11120817,i)),n.push(yf(s,[6.25,26.05,0],[1,.08,.44],16774098,i)),e)for(let c of[8,8.4])n.push(Tn(s,[0,c,0],[0,c+.12,0],.6,.6,12038818,i));return{geometry:Rc(s,n),head:[6.25,26,0],wire:[30.9,22.3]}}var e0=new Map;function Rw(s,t,e){let n=t+e;return e0.has(n)||e0.set(n,Cw(s,t,e)),e0.get(n)}var Cc=null,vf=null;function n0(s){return Cc||(Cc=new s.MeshLambertMaterial,Cc.userData.shared=!0),Cc}function _r(s){return vf||(vf=new s.MeshLambertMaterial({vertexColors:!0}),vf.userData.shared=!0),vf}function u1(s,t,e,n=!1){if(!t.length)return null;let i=new s.Group;i.name="street lamps";let r=new s.Matrix4,o=new s.Quaternion,a=new s.Vector3(0,1,0),l=new s.Vector3(1,1,1),c=new s.Vector3;for(let h of["davit","utility"]){let u=t.filter(g=>g.kind===h);if(!u.length)continue;let f=Rw(s,h,!n),d=new s.InstancedMesh(f.geometry.clone(),_r(s),u.length);if(u.forEach((g,m)=>{o.setFromAxisAngle(a,Math.atan2(g.v,g.u)),d.setMatrixAt(m,r.compose(c.set(g.x,e(g.x,g.y)+.25,-g.y),o,l))}),d.castShadow=!0,d.receiveShadow=!0,d.name=h==="davit"?"street lamps":"utility poles",d.computeBoundingSphere(),i.add(d),h!=="utility")continue;let p=[],x=new Map;for(let g of u)x.has(g.edge)||x.set(g.edge,[]),x.get(g.edge).push(g);for(let g of x.values())for(let m=1;m<g.length;m++){let v=g[m-1],_=g[m];if(Math.hypot(_.x-v.x,_.y-v.y)>160)continue;let M=e(v.x,v.y)+.25,S=e(_.x,_.y)+.25;for(let[w,A,b]of[[31.2,3.6,1.6],[31.2,-3.6,1.6],[31.2,0,1.4],[22.3,-.6,2.2]]){let E=[];for(let R=0;R<=6;R++){let L=R/6,Y=v.x+(_.x-v.x)*L+(v.u+(_.u-v.u)*L)*A,V=v.y+(_.y-v.y)*L+(v.v+(_.v-v.v)*L)*A;E.push([Y,M+(S-M)*L+w-b*4*L*(1-L),V])}for(let R=1;R<E.length;R++)p.push(E[R-1][0],E[R-1][1],-E[R-1][2],E[R][0],E[R][1],-E[R][2])}}if(p.length){let g=new s.BufferGeometry;g.setAttribute("position",new s.Float32BufferAttribute(p,3));let m=new s.LineSegments(g,new s.LineBasicMaterial({color:2895150,transparent:!0,opacity:.75}));m.name="overhead wires",i.add(m)}}return qo(i,On.lamps)}function f1(s,t,e,n=!1){let i=new s.Group;i.name="traffic signals";let r=e(t.x,t.y),o=t.approaches.map((d,p)=>["signal",d.head[0]*10,d.head[1]*10,[p+1,d.post[0]*10,d.post[1]*10,Math.atan2(d.d[1],d.d[0]),!0,xf(d.cross)],p]);t0(i,o,t.x,t.y,{solid:{mat:n0(s)}},{avenue:!0,mobile:n,main:"green"}),i.position.y=r+.2;let a=null;i.children.forEach(d=>{d.name=d.name.replace(/^Mass Ave /,"Medford signal "),d.name.endsWith("lenses")&&(a=d),d.material===Cc&&(d.material=n0(s))});let l=[];t.approaches.forEach(d=>{for(let p=0;p<6;p++)l.push([d.group,p%3])});let c=(t.x*7.3+t.y*3.1)%56,h="",u=new s.Color;function f(d){if(!a||a.count!==l.length)return;let p=Ho(0,d,c)+Ho(1,d,c);p!==h&&(h=p,l.forEach(([x,g],m)=>a.setColorAt(m,u.set(Aw[g]===Ho(x,d,c)?ww[g]:Tw[g]))),a.instanceColor.needsUpdate=!0)}return f(0),{group:qo(i,On.signals),set:f,offset:c}}function Iw(s,t,e={bg:"#1f6b45",fg:"#ffffff"}){let n=[...new Set(t)],i=2,r=512,o=72,a=Math.max(1,Math.ceil(n.length/i)),l=document.createElement("canvas");l.width=i*r,l.height=a*o;let c=l.getContext("2d"),h=new Map;n.forEach((f,d)=>{let p=d%i*r,x=Math.floor(d/i)*o;c.fillStyle=e.bg,c.fillRect(p,x,r,o),c.strokeStyle=e.fg,c.lineWidth=3,c.strokeRect(p+5,x+5,r-10,o-10),c.fillStyle=e.fg,c.font="bold 46px Arial, Helvetica, sans-serif",c.textAlign="center",c.textBaseline="middle",c.fillText(f,p+r/2,x+o/2+2,r-30),h.set(f,[p/l.width,1-(x+o)/l.height,(p+r)/l.width,1-x/l.height])});let u=new s.CanvasTexture(l);return u.colorSpace=s.SRGBColorSpace,u.anisotropy=4,{texture:u,uv:f=>h.get(f)}}function d1(s,t,e){if(!t.length||typeof document>"u")return null;let n=Iw(s,t.flatMap(x=>x.names.map(xf))),i=[],r=[],o=[],a=[],l=3,c=.5,h=.05;for(let x of t){let g=e(x.x,x.y)+.3;a.push(Tn(s,[x.x,g,-x.y],[x.x,g+10.6,-x.y],.1,.09,7304824,6)),x.names.forEach((m,v)=>{let[_,y]=x.dirs[v],M=g+9.6+v*.56,[S,w,A,b]=n.uv(xf(m)),E=_*l/2,R=y*l/2,L=-y,Y=_;for(let V of[1,-1]){let G=L*h*V,z=Y*h*V,W=V===1?-1:1,U=[x.x-E*W+G,M-c/2,-(x.y-R*W+z)],Z=[x.x+E*W+G,M-c/2,-(x.y+R*W+z)],j=[Z[0],M+c/2,Z[2]],et=[U[0],M+c/2,U[2]];i.push(...U,...Z,...j,...U,...j,...et),r.push(S,w,A,w,A,b,S,w,A,b,S,b);for(let ct=0;ct<6;ct++)o.push(L*V,0,-Y*V)}})}let u=new s.BufferGeometry;u.setAttribute("position",new s.Float32BufferAttribute(i,3)),u.setAttribute("normal",new s.Float32BufferAttribute(o,3)),u.setAttribute("uv",new s.Float32BufferAttribute(r,2));let f=new s.Mesh(u,new s.MeshLambertMaterial({map:n.texture,side:s.DoubleSide}));f.name="street-name blades";let d=new s.Mesh(Rc(s,a),_r(s));d.name="street-name posts",d.castShadow=!0;let p=new s.Group;return p.name="street names",p.add(f,d),qo(p,On.names)}var Ec=null;function Pw(s){if(Ec||typeof document>"u")return Ec;let t=document.createElement("canvas");t.width=128,t.height=192;let e=t.getContext("2d");e.fillStyle="#ffffff",e.fillRect(0,0,128,192),e.fillStyle="#1c1c1c",e.beginPath(),e.arc(64,52,40,0,Math.PI*2),e.fill(),e.fillStyle="#ffffff",e.font="bold 62px Arial, Helvetica, sans-serif",e.textAlign="center",e.textBaseline="middle",e.fillText("T",64,56),e.fillStyle="#1c1c1c",e.font="bold 30px Arial, Helvetica, sans-serif",e.fillText("BUS",64,122),e.fillText("STOP",64,156);let n=new s.CanvasTexture(t);return n.colorSpace=s.SRGBColorSpace,Ec=new s.MeshLambertMaterial({map:n}),Ec.userData.shared=!0,Ec}function p1(s,t,e){let n=Pw(s);if(!t.length||!n)return null;let i=[],r=[];for(let c of t){let{x:h,y:u,u:f,v:d}=c,p=e(h,u)+.35;i.push(Tn(s,[h,p,-u],[h,p+10.2,-u],.1,.09,8225926,6));let x=new s.BoxGeometry(.06,2.25,1.5);x.rotateY(Math.atan2(d,f)),x.translate(h+f*.85,p+8.8,-(u+d*.85)),r.push(x.toNonIndexed()),x.dispose()}let o=new s.Group;o.name="bus stops";let a=new s.Mesh(Rc(s,i),_r(s));a.castShadow=!0;let l=new s.Mesh(Rc(s,r),n);return l.castShadow=!0,a.name="bus stop posts",l.name="bus stop flags",o.add(a,l),qo(o,On.stops)}function m1(s,t,e,n=!1){if(!t.length)return null;let i=new s.Group;i.name="street fittings";let r=new Map;for(let h of t){let u=Math.floor(h.x/250)+","+Math.floor(h.y/250);r.has(u)||r.set(u,[]),r.get(u).push(h)}let o=[];for(let[h,u]of r){let[f,d]=h.split(",").map(Number),p=(f+.5)*250,x=(d+.5)*250,g=new s.Group,m=e(p,x),v=u.map((_,y)=>[_.kind,_.x*10,_.y*10,_.detail??!0,y,_.axis]);t0(g,v,p,x,{solid:{mat:n0(s)}},{mobile:n}),g.children.forEach(_=>{if(_.name=_.name.replace(/^Hampshire /,"Medford "),!_.isInstancedMesh)return;let y=new s.Matrix4,M=new s.Vector3,S=new s.Quaternion,w=new s.Vector3;for(let A=0;A<_.count;A++)_.getMatrixAt(A,y),y.decompose(M,S,w),M.y+=e(M.x,-M.z)+.38,_.setMatrixAt(A,y.compose(M,S,w));_.instanceMatrix.needsUpdate=!0,_.computeBoundingSphere()}),o.push(...g.children)}let a=new Map;for(let h of o)a.has(h.name)||a.set(h.name,[]),a.get(h.name).push(h);let l=new s.Matrix4,c=new s.Color;for(let[h,u]of a){let f=u.reduce((x,g)=>x+g.count,0),d=new s.InstancedMesh(u[0].geometry,u[0].material,f),p=0;for(let x of u){for(let g=0;g<x.count;g++,p++)x.getMatrixAt(g,l),d.setMatrixAt(p,l),x.instanceColor&&(x.getColorAt(g,c),d.setColorAt(p,c));x!==u[0]&&x.geometry.dispose()}d.name=h,d.castShadow=d.receiveShadow=!0,d.computeBoundingSphere(),i.add(d)}return qo(i,On.fittings)}var Mr=3.28084,s0={Orange:{cars:6,length:19.8*Mr,width:3.05*Mr,body:"#C4C8CC",stripe:"#ED8B00",tall:1},"Green-E":{cars:2,length:21.95*Mr,width:2.64*Mr,body:"#F2F2F0",stripe:"#00843D",tall:1.12,pantograph:!0},"CR-Lowell":{cars:5,length:25.91*Mr,width:3.05*Mr,body:"#C4C8CC",stripe:"#80276C",tall:1.33,lead:{length:21.64*Mr,body:"#80276C",stripe:"#FFD100",tall:1.36}}},Ic=.05,Lw=.42;function Dw(s,t,e){let n=Kp(s,t,e,80,l=>l.rank>=0);if(!n)return{x:t,y:e,u:1,v:0,rank:-1};let i=n.x-t,r=n.y-e,o=Math.hypot(i,r);if(o<.5){let l=mn(n.e,n.s);i=-l.dy,r=l.dx}else i/=o,r/=o;let a=n.e.width/2+2.2;return{x:n.x-i*a,y:n.y-r*a,u:i,v:r,rank:n.e.rank}}function x1(s){let{THREE:t,data:e}=s,n=(O,C)=>e.terrain.surface(O,C),i=null,r=null,o=new Map,a=new t.Group;a.name="street life",s.world.add(a);let l=null,c=null,h=[],u=[],f=[],d=[],p=0,x=null;function g(O){let C=new Set;for(let T of e.items.values())for(let k of T)k.layer===O&&C.add(k.f);return[...C]}function m(){let O=e.layers,C=r1(O["osm:streets"]||[]),T=o1(C,(O["osm:signals"]||[]).filter(St=>St.kind==="point").map(St=>[St.g[0]/10,St.g[1]/10])),k=O["city:driveways"]?jp(O["city:driveways"]):null,H=g("mbta:stops").map(St=>St.stop),J=[...(O["osm:crossings"]||[]).filter(St=>St.kind==="point").map(St=>[St.g[0]/10,St.g[1]/10,14]),...H.map(St=>[St.point[0],St.point[1],40])],N=l1(C,{avoid:J,drives:k,signals:T}),nt=(St,q)=>xs(...gs(St,q)),at=new Map;for(let St of T)C.nodes.forEach((q,At)=>{Math.hypot(q.x-St.x,q.y-St.y)<75&&at.set(At,St)});let yt=[],mt=new Map;for(let St of N.parked){let q=Math.floor(St.x/200)+","+Math.floor(St.y/200);mt.has(q)||mt.set(q,[]),mt.get(q).push(St),yt.push(St)}let rt=g("mbta:bus").map(St=>({route:St.route,...gf(Float64Array.from(St.g,q=>q/10))})).filter(St=>St.len>200),pt=g("mbta:rail").map(St=>({route:St.route,...gf(Float64Array.from(St.g,q=>q/10))})).filter(St=>St.len>400);for(let St of rt)St.stops=H.filter(q=>q.routes.includes(St.route)).map(q=>v(St,q.point)).filter(q=>q&&q.d<60).map(q=>q.s).sort((q,At)=>q-At);for(let St of pt)St.stops=e.stations.filter(q=>q.routes.includes(St.route)).map(q=>v(St,q.point)).filter(q=>q&&q.d<300).map(q=>q.s).sort((q,At)=>q-At);let Ut=O["city:sidewalks"]?a1(O["city:sidewalks"]):null,Pt=H.map(St=>({...St,...Dw(C,St.point[0],St.point[1])})),It=[...N.fittings];for(let St of Pt){if(!(St.rank>=2))continue;let q=St.x-St.u*3.2+St.v*7,At=St.y-St.v*3.2-St.u*7;k&&k.hit(q,At,1)||It.push({kind:"bench",x:q,y:At,detail:[St.v*6,-St.u*6]})}return{g:C,signals:T,signalOf:at,stops:H,walks:Ut,sidewalk:new Map,signalsByTile:Wo(T,nt),lampsByTile:Wo(N.lamps,nt),namesByTile:Wo(N.names,nt),stopsByTile:Wo(Pt,nt),fittingsByTile:Wo(It,nt),parked:yt,parkedCells:mt,busLines:rt,railLines:pt,counts:{signals:T.length,lamps:N.lamps.length,parked:yt.length,names:N.names.length}}}function v(O,[C,T]){let k=null;for(let H=1;H<O.cum.length;H++){let J=O.pts[2*H-2],N=O.pts[2*H-1],nt=O.pts[2*H]-J,at=O.pts[2*H+1]-N,yt=nt*nt+at*at||1,mt=Math.max(0,Math.min(1,((C-J)*nt+(T-N)*at)/yt)),rt=Math.hypot(J+mt*nt-C,N+mt*at-T);(!k||rt<k.d)&&(k={d:rt,s:O.cum[H-1]+mt*Math.sqrt(yt)})}return k}let _=()=>r||(s.ready()||e.layers["osm:streets"]?r=m():null),y=()=>s.state&&s.state.mode==="illustrated";function M(O){if(!y()||!_())return null;let C=new t.Group;C.name="street furniture "+O.key;let T=s.phone(),k=[];for(let at of r.signalsByTile.get(O.key)||[]){let yt=f1(t,at,n,T);C.add(yt.group),k.push(yt)}k.length&&o.set(O.key,k);let H=u1(t,r.lampsByTile.get(O.key)||[],n,T);H&&C.add(H);let J=d1(t,r.namesByTile.get(O.key)||[],n);J&&C.add(J);let N=p1(t,r.stopsByTile.get(O.key)||[],n);N&&C.add(N);let nt=m1(t,r.fittingsByTile.get(O.key)||[],n,T);return nt&&C.add(nt),C.children.length?C:null}s.on("untile",O=>o.delete(O));let S=[];function w(O){if(!S[O]){let C=O%7===6?"truck":"car",T=uf(C,4e3+O);S[O]={geometry:T.children[0].geometry,kind:C}}return S[O]}function A(O,C){let T=s.phone()?330:560,k=s.phone()?6:12;if(!c){c=[];for(let mt=0;mt<k;mt++){let rt=new t.InstancedMesh(w(mt).geometry,_r(t),160);rt.name="parked cars",rt.castShadow=rt.receiveShadow=!0,rt.frustumCulled=!1,rt.userData.illustration=On.vehicles,rt.raycast=()=>{},a.add(rt),c.push(rt)}}let H=c.map(()=>0),J=new t.Matrix4,N=new t.Quaternion,nt=new t.Vector3(0,1,0),at=new t.Vector3,yt=new t.Vector3(1,1,1);for(let mt=Math.floor((O-T)/200);mt<=Math.floor((O+T)/200);mt++)for(let rt=Math.floor((C-T)/200);rt<=Math.floor((C+T)/200);rt++)for(let pt of r.parkedCells.get(mt+","+rt)||[]){let Ut=Math.hypot(pt.x-O,pt.y-C);if(Ut>T||Ut<13)continue;let Pt=pt.seed%c.length,It=c[Pt];H[Pt]>=It.instanceMatrix.count||(N.setFromAxisAngle(nt,-pt.h),It.setMatrixAt(H[Pt]++,J.compose(at.set(pt.x,n(pt.x,pt.y)+Ic,-pt.y),N,yt)))}c.forEach((mt,rt)=>{mt.count=H[rt],mt.instanceMatrix.needsUpdate=!0}),l=[O,C]}function b(){if(x)return x;let O=typeof document<"u"?document.createElement("canvas"):null,C=null;if(O){O.width=O.height=64;let k=O.getContext("2d"),H=k.createRadialGradient(32,32,4,32,32,32);H.addColorStop(0,"rgba(0,0,0,0.55)"),H.addColorStop(.6,"rgba(0,0,0,0.32)"),H.addColorStop(1,"rgba(0,0,0,0)"),k.fillStyle=H,k.fillRect(0,0,64,64),C=new t.CanvasTexture(O)}let T=new t.PlaneGeometry(1,1);return T.rotateX(-Math.PI/2),x=new t.InstancedMesh(T,new t.MeshBasicMaterial({map:C,transparent:!0,depthWrite:!1,color:16777215}),96),x.name="contact shadows",x.frustumCulled=!1,x.renderOrder=1,x.userData.illustration=On.vehicles,x.raycast=()=>{},x.count=0,a.add(x),x}function E(O,C,T,k,H){let J=[];r.g.index.near(O,C,T,at=>H(at)&&J.push(at));let N=s.camera.getWorldDirection(new t.Vector3),nt=Math.hypot(N.x,N.z)||1;for(let at=0;at<24&&J.length;at++){let yt=J[Math.floor(Math.random()*J.length)],mt=Math.random()*yt.len,rt=mn(yt,mt),pt=Math.hypot(rt.x-O,rt.y-C);if(!(pt>T||pt<k)&&!(at<16&&((rt.x-O)*N.x-(rt.y-C)*N.z)/nt/(pt||1)<.6))return{e:yt,s:mt}}return null}function R(O,C,T,k){let H=r.g.nodes[C],J=H.edges.map(at=>r.g.edges[at]).filter(at=>at!==O&&T(at,C));if(!J.length)return null;let N=null,nt=-1/0;for(let at of J){let yt=mn(at,at.a===C?Math.min(30,at.len):Math.max(0,at.len-30)),mt=yt.x-H.x,rt=yt.y-H.y,pt=Math.hypot(mt,rt)||1,Pt=(mt*k[0]+rt*k[1])/pt*1.2+(at.name&&at.name===O.name?.8:0)+at.rank*.15+Math.random()*1.6;Pt>nt&&(nt=Pt,N=at)}return N}let L=(O,C)=>O.rank>=1&&(O.oneway===0||(O.oneway===1?O.a===C:O.b===C)),Y=O=>O.rank>=0&&O.rank<=4;function V(O,C){let T=O.id*2+(C>0?1:0);if(r.sidewalk.has(T))return r.sidewalk.get(T);let k=0,H={};for(let N=1;N<=5;N++){mn(O,O.len*N/6,H);let nt=C*(O.width/2+3.6),at=H.x+H.dy*nt,yt=H.y-H.dx*nt;!Go(r.g,at,yt,-.8)&&(!r.walks||r.walks.hit(at,yt,2.5))&&k++}let J=k>=3;return r.sidewalk.set(T,J),J}function G(O,C){let T=O.e,k=O.dir>0?O.s:T.len-O.s,H=mn(T,k,O.tmp||(O.tmp={})),J=H.dx*O.dir,N=H.dy*O.dir;return C.x=H.x+N*O.off,C.y=H.y-J*O.off,C.heading=Math.atan2(J,N),C}function z(O,C,T){for(O.s+=C;O.s>O.e.len;){let k=O.dir>0?O.e.b:O.e.a,H=G(O,{}),J=[Math.sin(H.heading),Math.cos(H.heading)],N=R(O.e,k,T,J);O.s-=O.e.len,N?(O.e=N,O.dir=N.a===k?1:-1):(O.dir=-O.dir,O.side&&(O.side=-O.side)),O.lane&&(O.off=O.lane(O.e));let nt=G(O,{});O.blend=[H.x-nt.x,H.y-nt.y]}}function W(O){return O.oneway?Math.min(4,O.width/6):Math.max(2.8,Math.min(6.5,O.width/4-(O.width>=22&&O.width<30?.8:0)))}let U=O=>Math.max(2,O.width/2-2.8)*(O.oneway?.9:1);function Z(O,C,T,k=!1){let H=E(O,C,s.phone()?520:760,T,pt=>pt.rank>=1&&pt.len>30&&(!k||pt.rank<=4));if(!H)return;let J=H.e,N=Math.random()<.5?1:-1;J.oneway&&(N=J.oneway);let nt=Math.floor(Math.random()*1e6),at=k?"bike":Math.random()<.08?"truck":"car",yt=uf(at,nt);yt.traverse(pt=>{pt.castShadow=!1,pt.userData.illustration=On.vehicles,pt.raycast=()=>{}}),a.add(yt);let mt=k?14+Math.random()*5:(J.rank>=3?34:J.rank>=2?30:24)*(.85+Math.random()*.3),rt=k?U:W;h.push({actor:yt,e:J,dir:N,s:N>0?H.s:J.len-H.s,off:rt(J),lane:rt,v:mt*.7,vmax:mt,kind:at,blend:null,len:at==="truck"?25:k?6:15.5,bike:k})}function j(O,C,T){let k=Math.random()<.5?1:-1,H=Math.random()<.5?1:-1,J=E(O,C,s.phone()?300:460,T,mt=>Y(mt)&&mt.len>20&&V(mt,H*k));if(!J)return;let N=J.e,nt={e:N,dir:k,side:H,s:k>0?J.s:N.len-J.s,v:3.9+Math.random()*1.3,phase:Math.random(),blend:null};nt.lane=mt=>nt.side*(mt.width/2+3.6+(Ei(mt.id,nt.side)-.5)*1.6),nt.accept=(mt,rt)=>Y(mt)&&V(mt,nt.side*(mt.a===rt?1:-1)),nt.off=nt.lane(N);let at=G(nt,{}),yt=s.get("movement");yt&&yt.inside&&yt.inside(at.x,at.y)||(nt.actor=uf("ped",Math.floor(Math.random()*1e6)),nt.actor.traverse(mt=>{mt.castShadow=!s.phone(),mt.userData.illustration=On.people,mt.raycast=()=>{}}),a.add(nt.actor),u.push(nt))}function et(O,C){let T=O[C];if(T.actor&&(a.remove(T.actor),T.actor.traverse(k=>k.geometry&&!k.userData.keep&&k.geometry.dispose())),T.meshes)for(let k of T.meshes)a.remove(k);O.splice(C,1)}function ct(O,C){let T=O.dir>0?O.e.b:O.e.a,k=r.signalOf.get(T);if(!k)return 1/0;let H=r.g.nodes[T],J=G(O,{}),N=J.x-k.x,nt=J.y-k.y,at=Math.hypot(N,nt)||1,yt=null,mt=-2;for(let Pt of k.approaches){let It=(N*Pt.d[0]+nt*Pt.d[1])/at;It>mt&&(mt=It,yt=Pt)}if(!yt)return 1/0;let rt=Ho(yt.group,p,(k.x*7.3+k.y*3.1)%56),Ut=O.e.len-O.s-Math.max(2,yt.stop-Math.hypot(H.x-k.x,H.y-k.y))-O.len/2;return rt==="green"||Ut<-1||rt==="yellow"&&Ut<O.v*1.1?1/0:Ut<C?Ut:1/0}function xt(O){let C=s.camera.position,T=C.x,k=-C.z,H=h.map(J=>G(J,{}));for(let J=0;J<h.length;J++){let N=h[J],nt=1/0;for(let pt=0;pt<h.length;pt++){if(J===pt)continue;let Ut=h[pt],Pt=H[pt].x-H[J].x,It=H[pt].y-H[J].y,St=Pt*Math.sin(H[J].heading)+It*Math.cos(H[J].heading),q=Math.abs(Pt*Math.cos(H[J].heading)-It*Math.sin(H[J].heading)),At=Ut.bike!==N.bike?2.6:4.5;St>0&&q<At&&Math.cos(H[pt].heading-H[J].heading)>.5&&(nt=Math.min(nt,St-(N.len+Ut.len)/2))}{let pt=T-H[J].x,Ut=k-H[J].y,Pt=pt*Math.sin(H[J].heading)+Ut*Math.cos(H[J].heading),It=Math.abs(pt*Math.cos(H[J].heading)-Ut*Math.sin(H[J].heading));Pt>0&&It<5.5&&(nt=Math.min(nt,Pt-N.len/2-16))}let at=ct(N,160),yt=Math.min(nt-6,at),mt=yt<1/0?Math.max(0,Math.min(N.vmax,Math.sqrt(Math.max(0,18*yt)))):N.vmax;N.v+=Math.max(-20*O,Math.min(7*O,mt-N.v)),N.v<.05&&mt<.05&&(N.v=0),z(N,N.v*O,L);let rt=G(N,{});if(N.blend){let pt=Math.exp(-O*2.2);N.blend[0]*=pt,N.blend[1]*=pt,rt.x+=N.blend[0],rt.y+=N.blend[1],Math.hypot(...N.blend)<.05&&(N.blend=null)}N.shown=N.shown===void 0?rt.heading:N.shown+g1(rt.heading-N.shown)*Math.min(1,O*5),N.wheel=(N.wheel||0)+N.v*O/(N.bike?16:7),ff(N.actor,{x:rt.x,y:rt.y,heading:N.shown,elevation:n(rt.x,rt.y)+Ic},N.wheel),N.at=rt}for(let J=h.length-1;J>=0;J--)Math.hypot(h[J].at.x-T,h[J].at.y-k)>(s.phone()?640:900)&&et(h,J)}function X(O){let C=s.camera.position,T=C.x,k=-C.z,H=s.get("movement");for(let J=u.length-1;J>=0;J--){let N=u[J];z(N,N.v*O,N.accept);let nt=G(N,{});if(N.blend){let mt=Math.exp(-O*1.2);N.blend[0]*=mt,N.blend[1]*=mt,nt.x+=N.blend[0],nt.y+=N.blend[1],Math.hypot(...N.blend)<.05&&(N.blend=null)}N.check=(N.check||0)-O,N.check<=0&&H&&H.inside&&(N.check=.6,H.inside(nt.x+Math.sin(nt.heading)*2,nt.y+Math.cos(nt.heading)*2)&&(N.dir=-N.dir,N.side=-N.side,N.s=N.e.len-N.s)),N.shown=N.shown===void 0?nt.heading:N.shown+g1(nt.heading-N.shown)*Math.min(1,O*4),N.phase+=N.v*O/5.3;let at=Math.hypot(nt.x-T,nt.y-k),yt=at<160||!s.phone()?N.phase:Math.floor(N.phase*4)/4;ff(N.actor,{x:nt.x,y:nt.y,heading:N.shown,elevation:n(nt.x,nt.y)+Lw},yt),at>(s.phone()?380:560)&&et(u,J)}}let K=null,F=new Map;function D(O,C){let T=O+C;if(!F.has(T)){let k=e1(s0[O],C,O);F.set(T,k)}return F.get(T)}function $(O,C,T,k,H,J,N){let nt=C.filter(pt=>!O.some(Ut=>Ut.line===pt)).map(pt=>({l:pt,p:v(pt,[T,k])})).filter(pt=>pt.p.d<H);if(!nt.length)return!1;let{l:at,p:yt}=nt[Math.floor(Math.random()*nt.length)],mt=Math.max(0,yt.s-(O.started?H*.9+Math.random()*300:60+Math.random()*260));if(O.started=!0,at.len-mt<600)return!1;let rt={line:at,s:mt,v:N,vmax:N,dwell:0,served:new Set,meshes:J(at)};for(let pt of rt.meshes)a.add(pt);return O.push(rt),!0}function Q(O,C,T,k,H){let J=O.line.stops.find(nt=>nt>O.s-T/2+1&&!O.served.has(nt)),N=O.vmax;if(O.dwell>0)O.dwell-=C,N=0,O.dwell<=0&&O.served.add(O.dwell_at);else if(J!==void 0){let nt=J+T/2-O.s-T/2;nt<60*O.vmax/25&&(N=Math.min(N,Math.sqrt(Math.max(0,2*H*Math.max(0,nt))))),nt<1.5&&O.v<2&&(O.dwell=O.kind==="train"?22:7,O.dwell_at=J)}O.v+=Math.max(-H*2*C,Math.min(H*C,N-O.v)),O.s+=Math.max(0,O.v)*C}function st(O,C,T,k,H,J){let N=mn(C,Math.max(0,T-k*.8)),nt=mn(C,Math.min(C.len,T+k*.8)),at=nt.x-N.x,yt=nt.y-N.y,mt=Math.hypot(at,yt)||1,rt=at/mt,pt=yt/mt,Ut=(N.x+nt.x)/2+pt*H,Pt=(N.y+nt.y)/2-rt*H;return O.position.set(Ut,n(Ut,Pt)+J,-Pt),O.rotation.y=-Math.atan2(rt,pt)+Math.PI,[Ut,Pt,Math.atan2(rt,pt)]}function gt(O){for(let C=f.length-1;C>=0;C--){let T=f[C];Q(T,O,40,0,4);let[k,H,J]=st(T.meshes[0],T.line,T.s,20,5.5,Ic);T.at=[k,H,J];let N=s.camera.position;(T.s>=T.line.len-1||Math.hypot(k-N.x,H+N.z)>1500)&&et(f,C)}}function bt(O){for(let C=d.length-1;C>=0;C--){let T=d[C],k=s0[T.line.route],H=3,J=T.meshes.map((pt,Ut)=>Ut===0&&k.lead?k.lead.length:k.length),N=J.reduce((pt,Ut)=>pt+Ut+H,0);Q(T,O,N,0,2.6);let nt=T.s;T.meshes.forEach((pt,Ut)=>{let Pt=J[Ut];st(pt,T.line,nt-Pt/2,Pt/2,0,.6),nt-=Pt+H});let at=s.camera.position,yt=mn(T.line,T.s),mt=mn(T.line,Math.max(0,T.s-N)),rt=Math.min(Math.hypot(yt.x-at.x,yt.y+at.z),Math.hypot(mt.x-at.x,mt.y+at.z));(T.s-N>=T.line.len-1||rt>2200)&&et(d,C)}}function B(){K||(K=t1());let O=new t.Mesh(K,_r(t));return O.userData={illustration:On.transit,keep:!0},O.name="MBTA bus (illustration)",O.raycast=()=>{},[O]}function dt(O){let C=s0[O.route],T=s.phone()?Math.min(C.cars,3):C.cars,k=[];for(let H=0;H<T+(C.lead?1:0);H++){let J=C.lead?H===0?"loco":"car":H===0?"head":H===T-1?"tail":"car",N=new t.Mesh(D(O.route,J),_r(t));N.userData={illustration:On.transit,keep:!0},N.name=O.route+" train (illustration)",N.castShadow=!s.phone(),N.raycast=()=>{},k.push(N)}return k}function ut(){let O=b(),C=new t.Matrix4,T=new t.Quaternion,k=new t.Vector3(0,1,0),H=new t.Vector3,J=new t.Vector3,N=0;for(let nt of h)!nt.at||N>=96||(T.setFromAxisAngle(k,-nt.shown),O.setMatrixAt(N++,C.compose(H.set(nt.at.x,n(nt.at.x,nt.at.y)+Ic+.03,-nt.at.y),T,J.set(nt.bike?2.2:7.6,1,nt.len+2.5))));for(let nt of f)!nt.at||N>=96||(T.setFromAxisAngle(k,-nt.at[2]),O.setMatrixAt(N++,C.compose(H.set(nt.at[0],n(nt.at[0],nt.at[1])+Ic+.03,-nt.at[1]),T,J.set(10.5,1,43))));O.count=N,O.instanceMatrix.needsUpdate=!0}let lt=0,ot=0,wt=()=>h.reduce((O,C)=>O+(C.bike?1:0),0);function Tt(O){if(!i&&s.ready()&&e.stations.length&&(i=sx(t,e.stations,e.terrain.surface),s.world.add(i)),!y()||!s.ready()||!_())return;p+=O;for(let yt of o.values())for(let mt of yt)mt.set(p);let C=s.camera.position,T=C.x,k=-C.z;(!l||Math.hypot(T-l[0],k-l[1])>70)&&A(T,k);let H=s.phone();if(lt-=O,lt<=0){lt=.25;let yt=h.length===0&&u.length===0,mt=H?[10,14]:[22,30];for(let rt=0;rt<(yt?mt[0]:1)&&h.length<mt[0];rt++)Z(T,k,yt?40:380,wt()<(H?1:3));for(let rt=0;rt<(yt?mt[1]:1)&&u.length<mt[1];rt++)j(T,k,yt?15:240);ot-=.25,ot<=0&&(ot=4+Math.random()*6,f.length<(H?1:3)&&$(f,r.busLines,T,k,700,B,26),d.length<(H?1:2)&&$(d,r.railLines,T,k,1300,dt,44)&&(d.at(-1).kind="train"))}let J=performance.now();xt(O);let N=performance.now();X(O);let nt=performance.now();gt(O),bt(O),ut();let at=performance.now();Et.push([N-J,nt-N,at-nt]),Et.length>300&&Et.splice(0,100)}let Et=[];function Vt(){for(;h.length;)et(h,0);for(;u.length;)et(u,0);for(;f.length;)et(f,0);for(;d.length;)et(d,0);if(c)for(let O of c)O.count=0;l=null,x&&(x.count=0)}return s.on("layers",()=>{i&&s.world.remove(i),i=null,r=null,o.clear(),Vt()}),{tile:M,frame:Tt,mode(){o.clear(),Vt(),a.visible=y()},stats:()=>({ms:Et.length?[0,1,2].map(O=>+(Et.reduce((C,T)=>C+T[O],0)/Et.length).toFixed(2)):null,plan:r&&r.counts,cars:h.length,people:u.length,buses:f.length,trains:d.length,parked:c?c.reduce((O,C)=>O+C.count,0):0})}}var g1=s=>Math.atan2(Math.sin(s),Math.cos(s));var y1="../map/",Pe=s=>document.querySelector(s),$n=s=>String(s).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]);function v1(s){let{THREE:t,camera:e,state:n,data:i}=s,r=new t.Raycaster;function o(){let v=i.manifest,_=Pe("#place");_.innerHTML='<option value="">Go to a place\u2026</option>'+v.places.map(M=>`<option value="${M.key}">${$n(M.name)}</option>`).join(""),_.addEventListener("change",()=>{let M=v.places.find(S=>S.key===_.value);M&&s.get("movement").goTo(M.point[0]/10,M.point[1]/10,0),_.value="",_.blur()}),Pe("#mode").addEventListener("click",()=>s.setMode(n.mode==="geometry"?"illustrated":"geometry")),Pe("#city").addEventListener("change",M=>s.setCity(M.target.checked));let y=Pe("#walk");y&&y.addEventListener("click",()=>{let M=s.get("movement");M.setWalking(!M.walking()),y.blur()}),s.on("walking",M=>y&&y.setAttribute("aria-pressed",String(M))),Pe("#info").addEventListener("click",M=>{M.target.matches(".close")&&(Pe("#info").hidden=!0)}),s.on("pick",({x:M,y:S})=>p(M,S))}function a(){let v=s.style();document.body.dataset.mode=v.name,Pe("#mode").setAttribute("aria-pressed",String(v.name==="geometry")),Pe("#mode").textContent=v.name==="geometry"?"Geometry only: on":"Geometry only: off";let _=Pe("#illustration");_.hidden=v.name!=="illustrated",_.textContent="Illustrated: the sky, light, surfaces, street widths, kerbs, wall colours, windows, posts and trees are illustration, not records. The legend lists each one. Turn on Geometry only to see the records alone.",c()}function l(){let v=i.manifest,_=n.city&&v.city;Pe("#credits").innerHTML=`<span>Map data <a href="${v.osm.copyright_url}">${v.osm.attribution}</a>, ODbL, extract ${v.osm.extract_timestamp.slice(0,10)}</span><span>Structures and parcels: MassGIS</span><span>Terrain: USGS 3DEP</span><span>Transit: MBTA feed, approximate</span>`+(_?`<span class="notice">${v.city.notice}. Credit: ${v.city.credit}</span>`:`<span>City of Medford layers ${v.city?"off":"not in this build"}</span>`),Pe("#city").checked=!!_,Pe("#city").disabled=!v.city,Pe("#city-label").title=v.city?v.city.notice:"This build has no City of Medford layer (--no-city)."}function c(){let v=s.style(),_=new Map;for(let M of v.passes)M.source==="City"&&!(n.city&&i.manifest.city)||(_.has(M.source)||_.set(M.source,[]),_.get(M.source).push(`<i style="background:${M.color}"></i>${M.layer.split(":")[1]}${M.illustration?" *":""}`));let y=[`<li><b>${kp.MassGIS}</b><span><i style="background:${v.building.wall||v.building.walls[0]}"></i>structure: a box to its City height<i style="background:${v.building.slab};border:2px solid ${v.building.slabEdge}"></i>structure with no height mapped: a pale 1.5 ft marker with a dark outline. It is not a low building; its height is unknown.</span></li>`];n.city&&i.manifest.city&&y.push(`<li><b>Bridges</b><span><i style="background:${v.name==="geometry"?"#0d4f6b88":"#8d8a84"};border:2px solid #0d4f6b"></i>City bridge outline, drawn on the ground with a dark blue edge. The deck height is not mapped.</span></li>`),v.name==="illustrated"&&y.push("<li><b>Street section *</b><span>Near you: asphalt on OpenStreetMap street centerlines widened to their mapped width or a class default, City sidewalk and driveway outlines raised as paving, City paint lines, and stone kerbs where a City sidewalk edge faces a street. Medford maps no road edges or kerb lines, so both are drawn as illustration.</span></li>");for(let[M,S]of _)y.push(`<li><b>${kp[M]}</b><span>${S.join("")}</span></li>`);Pe("#legend-list").innerHTML=y.join("")+(v.name==="illustrated"?`<li class="note">* illustration: ${v.illustrations.join(", ")}.</li>`:"")}let h=0;function u(v){if(v-h<500)return;h=v;let _=s.get("buildings").count(),y=gc(s.W.frameTimes.slice(-240)),M=s.W.loading;Pe("#status").textContent=`${_.toLocaleString()} of ${i.manifest.counts.buildings.toLocaleString()} structures in view range`+(M>0?` \xB7 loading ${M} tiles`:"")+(y.median?` \xB7 ${y.median} ms a frame`:"")}function f(v){let _=i.manifest,y=v.height!==null?`${v.height.toFixed(1)} ft<br><small>Basis: ${$n(_.city.heights.basis)}. Unit not stated by the City; read as feet.</small>`:`Height not recorded. Drawn as a ${1.5.toFixed(1)} ft marker. No height is invented.`;Pe("#info").innerHTML=`<h2>Structure ${$n(v.struct)}</h2><dl>
      <dt>Snapshot and row</dt><dd>${$n(_.snapshot)}, row ${v.row}</dd>
      <dt>Outline</dt><dd>${$n(v.type)}, traced from ${$n(v.imagery||"imagery not stated")} (${$n(v.imageryDate||"no year")})</dd>
      <dt>Height</dt><dd>${y}</dd></dl>
      <p class="links"><a href="${y1}#struct=${encodeURIComponent(v.struct)}">Open in the parcel map</a></p>
      <p class="small">Outline: MassGIS Building Structures. The imagery year is when the picture was taken, not when the building was built.</p>`,Pe("#info").hidden=!1}function d(v,_,y){let S=Zg({p:y.userData.parcels||[]},v*10,_*10).map(w=>`<li><b>${$n(w[0])}</b>${w[1]?" \xB7 "+$n(w[1]):""}${w[2]?" \xB7 "+$n(w[2]):""} <a href="${y1}#lot=${encodeURIComponent(w[0])}">Open in the parcel map</a></li>`);Pe("#info").innerHTML=`<h2>Ground</h2><dl><dt>Point</dt><dd>${v.toFixed(1)} ft east, ${_.toFixed(1)} ft north of the Medford origin;
      ground ${i.terrain.surface(v,_).toFixed(1)} ft NAVD88 (USGS 3DEP)</dd>
      <dt>Parcel LOC_ID</dt><dd>${S.length?`<ul>${S.join("")}</ul>`:"No MassGIS parcel here (street, water or outside the town)."}</dd></dl>
      <p class="small">Parcel lines are for planning, not legal or surveyed boundaries.</p>`,Pe("#info").hidden=!1}function p(v,_){let y=s.renderer.domElement,M=y.getBoundingClientRect();r.setFromCamera(new t.Vector2((v-M.left)/M.width*2-1,-((_-M.top)/M.height)*2+1),e);let S=r.intersectObjects(s.world.children,!0)[0];if(!S)return Pe("#info").hidden=!0;let w=S.object.userData;if(w.kind==="structures"){let A=0,b=w.starts.length-1;for(;A<b;){let E=A+b+1>>1;w.starts[E]<=S.faceIndex?A=E:b=E-1}s.W.selected=w.records[A],f(w.records[A])}else w.kind==="ground"?(s.W.selected={ground:[S.point.x,-S.point.z]},d(S.point.x,-S.point.z,S.object)):w.kind==="station"&&(Pe("#info").innerHTML=`<h2>${$n(w.station.name)} station</h2><p>MBTA schedule feed station point, approximate. Routes: ${$n(w.station.routes.join(", "))}.</p>`,Pe("#info").hidden=!1)}let x="",g=null;function m(){let v=Pe("#overview");if(!v||!i.boundary||v.offsetWidth===0)return;let _=e.position.x,y=-e.position.z,M=Math.round(_/4)+","+Math.round(y/4)+","+Math.round(n.heading/3)+","+v.offsetWidth;if(M===x)return;x=M;let S=v.offsetWidth*Math.min(devicePixelRatio,2);v.width!==S&&(v.width=v.height=S);let w=v.getContext("2d");if(!g){let et=1/0,ct=1/0,xt=-1/0,X=-1/0;for(let K of i.boundary)for(let F=0;F<K.length;F+=2)et=Math.min(et,K[F]),xt=Math.max(xt,K[F]),ct=Math.min(ct,K[F+1]),X=Math.max(X,K[F+1]);g=[et/10,ct/10,xt/10,X/10]}let[A,b,E,R]=g,L=S*.06,Y=(S-2*L)/Math.max(E-A,R-b),V=L+(S-2*L-(E-A)*Y)/2,G=L+(S-2*L-(R-b)*Y)/2,z=(et,ct)=>[V+(et-A)*Y,S-G-(ct-b)*Y];w.clearRect(0,0,S,S),w.beginPath();for(let et of i.boundary){for(let ct=0;ct<et.length;ct+=2)w[ct?"lineTo":"moveTo"](...z(et[ct]/10,et[ct+1]/10));w.closePath()}w.fillStyle="#f3efe3",w.fill("evenodd"),w.lineWidth=S/120,w.strokeStyle="#c8571a",w.stroke(),w.fillStyle="#263752";for(let et of i.manifest.places){let[ct,xt]=z(et.point[0]/10,et.point[1]/10);w.fillRect(ct-S/140,xt-S/140,S/70,S/70)}let[W,U]=z(_,y),Z=n.heading*Math.PI/180,j=S/9;w.beginPath(),w.moveTo(W,U),w.arc(W,U,j,Z-Math.PI/2-.5,Z-Math.PI/2+.5),w.closePath(),w.fillStyle="#176e7b66",w.fill(),w.beginPath(),w.arc(W,U,S/40,0,Math.PI*2),w.fillStyle="#176e7b",w.fill(),w.lineWidth=S/100,w.strokeStyle="#fff",w.stroke()}return{wire:o,mode:a,credits:l,legend:c,pick:p,frame(v,_){m(),u(_)}}}var Pc=s=>document.querySelector(s),a0=()=>Math.min(innerWidth,innerHeight)<640||matchMedia("(pointer: coarse)").matches,te={state:null,workTimes:[],buildTimes:[],frameTimes:[],tiles:new Map,ready:!1,loading:-1};window.medfordWalk=te;var Lc=new mc({canvas:Pc("#scene"),antialias:!a0(),powerPreference:"high-performance"});Lc.setPixelRatio(Math.min(devicePixelRatio,a0()?1.5:2));var bf=new qs,br=new Ue(70,1,.5,4200);br.rotation.order="YXZ";var Dc=new _n;Dc.name="world";bf.add(Dc);var _f=new Map,de={},_1=0,re={THREE:Nn,renderer:Lc,scene:bf,camera:br,world:Dc,W:te,phone:a0,state:null,style:()=>Qg[re.state.mode],ready:()=>te.ready,on(s,t){_f.has(s)||_f.set(s,[]),_f.get(s).push(t)},emit(s,t){for(let e of _f.get(s)||[])e(t)},get:s=>de[s],save(){clearTimeout(_1),_1=setTimeout(()=>history.replaceState(null,"",location.pathname+qg(re.state)),150)},setMode:w1,setCity:T1},Zi=re.data=fx(re);function M1(s){s.traverse(t=>{t.userData.dispose&&t.userData.dispose(),t.geometry&&t.geometry.dispose();let e=Array.isArray(t.material)?t.material:t.material?[t.material]:[];for(let n of e)n.userData.shared||(n.map&&n.map.dispose(),n.dispose())})}function b1(s){let t=te.tiles.get(s);t&&(Dc.remove(t.group),M1(t.group),te.tiles.delete(s),re.emit("untile",s))}function S1(){for(let s of[...te.tiles.keys()])b1(s)}async function Uw(s){let t=re.state.mode,e=await Zi.walkTile(s.key);if(re.state.mode!==t||!te.ready)return;let n=performance.now(),i={...s,data:e,items:Zi.items.get(s.key)||[]},r=te.tiles.get(s.key),o=r?r.group:new _n;o.name="tile "+s.key;let a=r?r.parts:{};for(let[l,c]of Object.entries(de))!c.tile||r&&l!=="ground"||(a[l]&&(o.remove(a[l]),M1(a[l])),a[l]=c.tile(i)||null,a[l]&&o.add(a[l]));r||Dc.add(o),te.tiles.set(s.key,{group:o,parts:a,level:s.level,data:e}),te.buildTimes.push({key:s.key,level:s.level,ms:+(performance.now()-n).toFixed(1)}),re.emit("tile",s.key)}var r0=!1;async function Fw(){if(r0||!te.ready)return;let s=br.position.x,t=-br.position.z,{wanted:e,drop:n}=Zi.plan(s,t,re.state.mode,te.tiles.keys());for(let r of n)b1(r);let i=e.find(r=>!te.tiles.has(r.key)||te.tiles.get(r.key).level!==r.level&&(r.level>te.tiles.get(r.key).level||r.d>500));if(te.loading=e.filter(r=>!te.tiles.has(r.key)).length,!!i){r0=!0;try{await Uw(i)}finally{r0=!1}}}function w1(s){if(re.state.mode!==s){re.state.mode=s,S1();for(let t of Object.values(de))t.mode&&t.mode();re.save()}}async function T1(s){re.state.city=s&&!!Zi.manifest.city,S1(),te.ready=!1,te.loading=-1,await Zi.loadLayers(re.state.city),re.emit("layers");for(let t of Object.values(de))t.streets&&t.streets();te.ready=!0,de.ui.credits(),de.ui.legend(),re.save()}var o0=performance.now();function A1(s){let t=Math.min(.1,(s-o0)/1e3);te.ready&&te.frameTimes.push(s-o0),te.frameTimes.length>2e3&&te.frameTimes.splice(0,1e3),o0=s;for(let e of Object.values(de))e.frame&&e.frame(t,s);Fw(),de.light.render(),te.ready&&te.workTimes.push(performance.now()-s),te.workTimes.length>2e3&&te.workTimes.splice(0,1e3),requestAnimationFrame(A1)}function Mf(){let s=document.documentElement.style;s.setProperty("--bar",Pc(".bar").offsetHeight+"px"),s.setProperty("--foot",Pc(".foot").offsetHeight+"px"),Lc.setSize(innerWidth,innerHeight,!1),br.aspect=innerWidth/innerHeight,br.updateProjectionMatrix()}addEventListener("resize",Mf);window.ResizeObserver&&new ResizeObserver(()=>Mf()).observe(document.querySelector(".foot"));te.stats=()=>({mode:re.state.mode,city:re.state.city,tiles:te.tiles.size,loading:te.loading,structures:de.buildings.count(),settled:te.ready&&te.loading===0&&de.ground.settled(),block:de.ground.stats().block,light:de.light.stats(),illustrations:rx(bf),frame:gc(te.frameTimes.slice(-300)),work:gc(te.workTimes.slice(-300)),calls:Lc.info.render.calls,triangles:Lc.info.render.triangles});Object.assign(te,{setMode:w1,setCity:T1,camera:br,scene:bf,ctx:re,modules:de,goTo:(s,t,e)=>de.movement.goTo(s,t,e),pick:(s,t)=>de.ui.pick(s,t),inside:(s,t)=>de.movement.inside(s,t),nearbyStructures:(s,t)=>de.buildings.near(s,t,60)});async function Nw(){Mf(),await Zi.load();let s=Zi.manifest;te.manifest=s,te.ground=Zi.terrain,re.state=te.state=Bp(location.search,location.hash,s.places,s.start),s.city||(re.state.city=!1),de.movement=Jx(re),de.ground=Hx(re),de.buildings=Wx(re),de.green=Zx(re),de.life=x1(re),de.ui=v1(re),de.light=Yx(re),de.ui.wire(),addEventListener("hashchange",()=>{let t=Bp(location.search,location.hash,s.places,s.start);(Math.hypot(t.x-re.state.x,t.y-re.state.y)>1||Math.abs(t.heading-re.state.heading)>1)&&de.movement.goTo(t.x,t.y,t.heading)}),de.movement.goTo(re.state.x,re.state.y,re.state.heading);for(let t of Object.values(de))t.mode&&t.mode();de.ui.credits(),requestAnimationFrame(A1),await Zi.loadLayers(re.state.city),re.emit("layers"),te.ready=!0,de.ui.credits(),de.ui.legend(),Mf(),Pc("#loading").hidden=!0}Nw().catch(s=>{Pc("#loading").textContent="The walk could not load: "+s.message,console.error(s)});})();
