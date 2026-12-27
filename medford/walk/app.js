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
(()=>{var Rx=Object.defineProperty;var Ix=(s,e)=>{for(var t in e)Rx(s,t,{get:e[t],enumerable:!0})};var Vn={};Ix(Vn,{ACESFilmicToneMapping:()=>id,AddEquation:()=>mi,AddOperation:()=>Qf,AdditiveAnimationBlendMode:()=>uu,AdditiveBlending:()=>eu,AgXToneMapping:()=>rd,AlphaFormat:()=>cu,AlwaysCompare:()=>_d,AlwaysDepth:()=>Za,AlwaysStencilFunc:()=>ql,AmbientLight:()=>Fa,AnimationAction:()=>qa,AnimationClip:()=>Xi,AnimationLoader:()=>hh,AnimationMixer:()=>Sh,AnimationObjectGroup:()=>Mh,AnimationUtils:()=>lh,ArcCurve:()=>ta,ArrayCamera:()=>Ga,ArrowHelper:()=>Yh,AttachedBindMode:()=>Xl,Audio:()=>Wa,AudioAnalyser:()=>bh,AudioContext:()=>qr,AudioListener:()=>vh,AudioLoader:()=>xh,AxesHelper:()=>Zh,BackSide:()=>Mt,BasicDepthPacking:()=>ud,BasicShadowMap:()=>Am,BatchedMesh:()=>Yo,Bone:()=>wr,BooleanKeyframeTrack:()=>Kn,Box2:()=>Uh,Box3:()=>Lt,Box3Helper:()=>Xh,BoxGeometry:()=>Oi,BoxHelper:()=>Wh,BufferAttribute:()=>rt,BufferGeometry:()=>qe,BufferGeometryLoader:()=>Va,ByteType:()=>su,Cache:()=>Fn,Camera:()=>xs,CameraHelper:()=>Hh,CanvasTexture:()=>Er,CapsuleGeometry:()=>Ko,CatmullRomCurve3:()=>na,CineonToneMapping:()=>nd,CircleGeometry:()=>jo,ClampToEdgeWrapping:()=>en,Clock:()=>Ha,Color:()=>xe,ColorKeyframeTrack:()=>Hr,ColorManagement:()=>nt,CompressedArrayTexture:()=>oh,CompressedCubeTexture:()=>ah,CompressedTexture:()=>bs,CompressedTextureLoader:()=>uh,ConeGeometry:()=>Pr,ConstantAlphaFactor:()=>Jf,ConstantColorFactor:()=>Zf,Controls:()=>Jh,CubeCamera:()=>Bo,CubeReflectionMapping:()=>ti,CubeRefractionMapping:()=>vi,CubeTexture:()=>Bi,CubeTextureLoader:()=>fh,CubeUVReflectionMapping:()=>Es,CubicBezierCurve:()=>Dr,CubicBezierCurve3:()=>ia,CubicInterpolant:()=>Ea,CullFaceBack:()=>jh,CullFaceFront:()=>Df,CullFaceFrontBack:()=>Tm,CullFaceNone:()=>Pf,Curve:()=>hn,CurvePath:()=>ra,CustomBlending:()=>Uf,CustomToneMapping:()=>sd,CylinderGeometry:()=>Ir,Cylindrical:()=>Dh,Data3DTexture:()=>ms,DataArrayTexture:()=>ps,DataTexture:()=>tn,DataTextureLoader:()=>dh,DataUtils:()=>$l,DecrementStencilOp:()=>zm,DecrementWrapStencilOp:()=>Gm,DefaultLoadingManager:()=>Cd,DepthFormat:()=>us,DepthStencilFormat:()=>Ds,DepthTexture:()=>Cr,DetachedBindMode:()=>ad,DirectionalLight:()=>Ua,DirectionalLightHelper:()=>Gh,DiscreteInterpolant:()=>Ca,DodecahedronGeometry:()=>Qo,DoubleSide:()=>$t,DstAlphaFactor:()=>Hf,DstColorFactor:()=>Xf,DynamicCopyUsage:()=>i0,DynamicDrawUsage:()=>Km,DynamicReadUsage:()=>e0,EdgesGeometry:()=>ea,EllipseCurve:()=>Ms,EqualCompare:()=>gd,EqualDepth:()=>Ja,EqualStencilFunc:()=>qm,EquirectangularReflectionMapping:()=>Zr,EquirectangularRefractionMapping:()=>$r,Euler:()=>ln,EventDispatcher:()=>gn,ExternalTexture:()=>Rr,ExtrudeGeometry:()=>la,FileLoader:()=>An,Float16BufferAttribute:()=>th,Float32BufferAttribute:()=>Ee,FloatType:()=>nn,Fog:()=>Vo,FogExp2:()=>zo,FramebufferTexture:()=>rh,FrontSide:()=>Zn,Frustum:()=>xi,FrustumArray:()=>qo,GLBufferAttribute:()=>Ch,GLSL1:()=>r0,GLSL3:()=>du,GreaterCompare:()=>xd,GreaterDepth:()=>ja,GreaterEqualCompare:()=>vd,GreaterEqualDepth:()=>Ka,GreaterEqualStencilFunc:()=>Jm,GreaterStencilFunc:()=>Zm,GridHelper:()=>zh,Group:()=>wn,HalfFloatType:()=>Is,HemisphereLight:()=>Ia,HemisphereLightHelper:()=>kh,IcosahedronGeometry:()=>ha,ImageBitmapLoader:()=>gh,ImageLoader:()=>qi,ImageUtils:()=>Oo,IncrementStencilOp:()=>km,IncrementWrapStencilOp:()=>Vm,InstancedBufferAttribute:()=>Jn,InstancedBufferGeometry:()=>za,InstancedInterleavedBuffer:()=>Eh,InstancedMesh:()=>Tr,Int16BufferAttribute:()=>Ql,Int32BufferAttribute:()=>eh,Int8BufferAttribute:()=>Jl,IntType:()=>tc,InterleavedBuffer:()=>_s,InterleavedBufferAttribute:()=>ki,Interpolant:()=>Vi,InterpolateDiscrete:()=>pr,InterpolateLinear:()=>No,InterpolateSmooth:()=>Io,InterpolationSamplingMode:()=>c0,InterpolationSamplingType:()=>a0,InvertStencilOp:()=>Hm,KeepStencilOp:()=>Pi,KeyframeTrack:()=>sn,LOD:()=>Ho,LatheGeometry:()=>ua,Layers:()=>gs,LessCompare:()=>md,LessDepth:()=>$a,LessEqualCompare:()=>fu,LessEqualDepth:()=>Fi,LessEqualStencilFunc:()=>Ym,LessStencilFunc:()=>Xm,Light:()=>Bn,LightProbe:()=>Ba,Line:()=>Nn,Line3:()=>Fh,LineBasicMaterial:()=>Vt,LineCurve:()=>Lr,LineCurve3:()=>sa,LineDashedMaterial:()=>Aa,LineLoop:()=>Zo,LineSegments:()=>vn,LinearFilter:()=>Ct,LinearInterpolant:()=>Gr,LinearMipMapLinearFilter:()=>Im,LinearMipMapNearestFilter:()=>Rm,LinearMipmapLinearFilter:()=>_n,LinearMipmapNearestFilter:()=>Jr,LinearSRGBColorSpace:()=>Ni,LinearToneMapping:()=>ed,LinearTransfer:()=>gr,Loader:()=>Wt,LoaderUtils:()=>Xr,LoadingManager:()=>Wr,LoopOnce:()=>cd,LoopPingPong:()=>hd,LoopRepeat:()=>ld,MOUSE:()=>Sm,Material:()=>Ut,MaterialLoader:()=>ka,MathUtils:()=>no,Matrix2:()=>Lh,Matrix3:()=>Ze,Matrix4:()=>Ge,MaxEquation:()=>Bf,Mesh:()=>ft,MeshBasicMaterial:()=>yn,MeshDepthMaterial:()=>zr,MeshDistanceMaterial:()=>Vr,MeshLambertMaterial:()=>On,MeshMatcapMaterial:()=>Ta,MeshNormalMaterial:()=>wa,MeshPhongMaterial:()=>Ma,MeshPhysicalMaterial:()=>ba,MeshStandardMaterial:()=>kr,MeshToonMaterial:()=>Sa,MinEquation:()=>Of,MirroredRepeatWrapping:()=>dr,MixOperation:()=>jf,MultiplyBlending:()=>nu,MultiplyOperation:()=>Yr,NearestFilter:()=>zt,NearestMipMapLinearFilter:()=>Cm,NearestMipMapNearestFilter:()=>Em,NearestMipmapLinearFilter:()=>Cs,NearestMipmapNearestFilter:()=>iu,NeutralToneMapping:()=>od,NeverCompare:()=>pd,NeverDepth:()=>Ya,NeverStencilFunc:()=>Wm,NoBlending:()=>Qn,NoColorSpace:()=>ii,NoToneMapping:()=>ei,NormalAnimationBlendMode:()=>Fc,NormalBlending:()=>Ui,NotEqualCompare:()=>yd,NotEqualDepth:()=>Qa,NotEqualStencilFunc:()=>$m,NumberKeyframeTrack:()=>Gi,Object3D:()=>ot,ObjectLoader:()=>mh,ObjectSpaceNormalMap:()=>dd,OctahedronGeometry:()=>Br,OneFactor:()=>zf,OneMinusConstantAlphaFactor:()=>Kf,OneMinusConstantColorFactor:()=>$f,OneMinusDstAlphaFactor:()=>Wf,OneMinusDstColorFactor:()=>qf,OneMinusSrcAlphaFactor:()=>Fo,OneMinusSrcColorFactor:()=>Gf,OrthographicCamera:()=>As,PCFShadowMap:()=>Qh,PCFSoftShadowMap:()=>Lf,PMREMGenerator:()=>Oc,Path:()=>Ss,PerspectiveCamera:()=>Et,Plane:()=>Dn,PlaneGeometry:()=>Ts,PlaneHelper:()=>qh,PointLight:()=>La,PointLightHelper:()=>Bh,Points:()=>$o,PointsMaterial:()=>Ar,PolarGridHelper:()=>Vh,PolyhedronGeometry:()=>yi,PositionalAudio:()=>_h,PropertyBinding:()=>ht,PropertyMixer:()=>Xa,QuadraticBezierCurve:()=>Ur,QuadraticBezierCurve3:()=>Fr,Quaternion:()=>Ht,QuaternionKeyframeTrack:()=>Hi,QuaternionLinearInterpolant:()=>Ra,RED_GREEN_RGTC2_Format:()=>Lc,RED_RGTC1_Format:()=>Pc,REVISION:()=>If,RGBADepthPacking:()=>fd,RGBAFormat:()=>Zt,RGBAIntegerFormat:()=>oc,RGBA_ASTC_10x10_Format:()=>Tc,RGBA_ASTC_10x5_Format:()=>Mc,RGBA_ASTC_10x6_Format:()=>Sc,RGBA_ASTC_10x8_Format:()=>wc,RGBA_ASTC_12x10_Format:()=>Ac,RGBA_ASTC_12x12_Format:()=>Ec,RGBA_ASTC_4x4_Format:()=>pc,RGBA_ASTC_5x4_Format:()=>mc,RGBA_ASTC_5x5_Format:()=>gc,RGBA_ASTC_6x5_Format:()=>xc,RGBA_ASTC_6x6_Format:()=>yc,RGBA_ASTC_8x5_Format:()=>vc,RGBA_ASTC_8x6_Format:()=>_c,RGBA_ASTC_8x8_Format:()=>bc,RGBA_BPTC_Format:()=>Cc,RGBA_ETC2_EAC_Format:()=>dc,RGBA_PVRTC_2BPPV1_Format:()=>hc,RGBA_PVRTC_4BPPV1_Format:()=>lc,RGBA_S3TC_DXT1_Format:()=>Qr,RGBA_S3TC_DXT3_Format:()=>eo,RGBA_S3TC_DXT5_Format:()=>to,RGBDepthPacking:()=>Fm,RGBFormat:()=>lu,RGBIntegerFormat:()=>Pm,RGB_BPTC_SIGNED_Format:()=>Rc,RGB_BPTC_UNSIGNED_Format:()=>Ic,RGB_ETC1_Format:()=>uc,RGB_ETC2_Format:()=>fc,RGB_PVRTC_2BPPV1_Format:()=>cc,RGB_PVRTC_4BPPV1_Format:()=>ac,RGB_S3TC_DXT1_Format:()=>jr,RGDepthPacking:()=>Nm,RGFormat:()=>hu,RGIntegerFormat:()=>rc,RawShaderMaterial:()=>_a,Ray:()=>gi,Raycaster:()=>Rh,RectAreaLight:()=>Na,RedFormat:()=>sc,RedIntegerFormat:()=>Kr,ReinhardToneMapping:()=>td,RenderTarget:()=>_r,RenderTarget3D:()=>wh,RepeatWrapping:()=>$n,ReplaceStencilOp:()=>Bm,ReverseSubtractEquation:()=>Nf,RingGeometry:()=>fa,SIGNED_RED_GREEN_RGTC2_Format:()=>Uc,SIGNED_RED_RGTC1_Format:()=>Dc,SRGBColorSpace:()=>Gt,SRGBTransfer:()=>ut,Scene:()=>vs,ShaderChunk:()=>je,ShaderLib:()=>zn,ShaderMaterial:()=>Ft,ShadowMaterial:()=>va,Shape:()=>Yn,ShapeGeometry:()=>da,ShapePath:()=>$h,ShapeUtils:()=>Tn,ShortType:()=>ru,Skeleton:()=>Xo,SkeletonHelper:()=>Oh,SkinnedMesh:()=>Wo,Source:()=>Un,Sphere:()=>Dt,SphereGeometry:()=>zi,Spherical:()=>Ph,SphericalHarmonics3:()=>Oa,SplineCurve:()=>Nr,SpotLight:()=>Da,SpotLightHelper:()=>Nh,Sprite:()=>Go,SpriteMaterial:()=>Sr,SrcAlphaFactor:()=>Uo,SrcAlphaSaturateFactor:()=>Yf,SrcColorFactor:()=>Vf,StaticCopyUsage:()=>n0,StaticDrawUsage:()=>xr,StaticReadUsage:()=>Qm,StereoCamera:()=>yh,StreamCopyUsage:()=>s0,StreamDrawUsage:()=>jm,StreamReadUsage:()=>t0,StringKeyframeTrack:()=>jn,SubtractEquation:()=>Ff,SubtractiveBlending:()=>tu,TOUCH:()=>wm,TangentSpaceNormalMap:()=>_i,TetrahedronGeometry:()=>pa,Texture:()=>It,TextureLoader:()=>ph,TextureUtils:()=>Kh,Timer:()=>Ih,TimestampQuery:()=>o0,TorusGeometry:()=>ma,TorusKnotGeometry:()=>ga,Triangle:()=>Ln,TriangleFanDrawMode:()=>Um,TriangleStripDrawMode:()=>Lm,TrianglesDrawMode:()=>Dm,TubeGeometry:()=>xa,UVMapping:()=>ec,Uint16BufferAttribute:()=>br,Uint32BufferAttribute:()=>Mr,Uint8BufferAttribute:()=>Kl,Uint8ClampedBufferAttribute:()=>jl,Uniform:()=>Th,UniformsGroup:()=>Ah,UniformsLib:()=>Ae,UniformsUtils:()=>Td,UnsignedByteType:()=>En,UnsignedInt101111Type:()=>au,UnsignedInt248Type:()=>Ps,UnsignedInt5999Type:()=>ou,UnsignedIntType:()=>ni,UnsignedShort4444Type:()=>nc,UnsignedShort5551Type:()=>ic,UnsignedShortType:()=>Rs,VSMShadowMap:()=>kn,Vector2:()=>pe,Vector3:()=>L,Vector4:()=>st,VectorKeyframeTrack:()=>Wi,VideoFrameTexture:()=>sh,VideoTexture:()=>Jo,WebGL3DRenderTarget:()=>Zl,WebGLArrayRenderTarget:()=>Yl,WebGLCoordinateSystem:()=>cn,WebGLCubeRenderTarget:()=>ko,WebGLRenderTarget:()=>xn,WebGLRenderer:()=>Bc,WebGLUtils:()=>Y0,WebGPUCoordinateSystem:()=>fs,WebXRController:()=>ys,WireframeGeometry:()=>ya,WrapAroundEnding:()=>mr,ZeroCurvatureEnding:()=>Di,ZeroFactor:()=>kf,ZeroSlopeEnding:()=>Li,ZeroStencilOp:()=>Om,createCanvasElement:()=>Sd});var If="180",Sm={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},wm={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Pf=0,jh=1,Df=2,Tm=3,Am=0,Qh=1,Lf=2,kn=3,Zn=0,Mt=1,$t=2,Qn=0,Ui=1,eu=2,tu=3,nu=4,Uf=5,mi=100,Ff=101,Nf=102,Of=103,Bf=104,kf=200,zf=201,Vf=202,Gf=203,Uo=204,Fo=205,Hf=206,Wf=207,Xf=208,qf=209,Yf=210,Zf=211,$f=212,Jf=213,Kf=214,Ya=0,Za=1,$a=2,Fi=3,Ja=4,Ka=5,ja=6,Qa=7,Yr=0,jf=1,Qf=2,ei=0,ed=1,td=2,nd=3,id=4,sd=5,rd=6,od=7,Xl="attached",ad="detached",ec=300,ti=301,vi=302,Zr=303,$r=304,Es=306,$n=1e3,en=1001,dr=1002,zt=1003,iu=1004,Em=1004,Cs=1005,Cm=1005,Ct=1006,Jr=1007,Rm=1007,_n=1008,Im=1008,En=1009,su=1010,ru=1011,Rs=1012,tc=1013,ni=1014,nn=1015,Is=1016,nc=1017,ic=1018,Ps=1020,ou=35902,au=35899,cu=1021,lu=1022,Zt=1023,us=1026,Ds=1027,sc=1028,Kr=1029,hu=1030,rc=1031,Pm=1032,oc=1033,jr=33776,Qr=33777,eo=33778,to=33779,ac=35840,cc=35841,lc=35842,hc=35843,uc=36196,fc=37492,dc=37496,pc=37808,mc=37809,gc=37810,xc=37811,yc=37812,vc=37813,_c=37814,bc=37815,Mc=37816,Sc=37817,wc=37818,Tc=37819,Ac=37820,Ec=37821,Cc=36492,Rc=36494,Ic=36495,Pc=36283,Dc=36284,Lc=36285,Uc=36286,cd=2200,ld=2201,hd=2202,pr=2300,No=2301,Io=2302,Di=2400,Li=2401,mr=2402,Fc=2500,uu=2501,Dm=0,Lm=1,Um=2,ud=3200,fd=3201,Fm=3202,Nm=3203,_i=0,dd=1,ii="",Gt="srgb",Ni="srgb-linear",gr="linear",ut="srgb",Om=0,Pi=7680,Bm=7681,km=7682,zm=7683,Vm=34055,Gm=34056,Hm=5386,Wm=512,Xm=513,qm=514,Ym=515,Zm=516,$m=517,Jm=518,ql=519,pd=512,md=513,gd=514,fu=515,xd=516,yd=517,vd=518,_d=519,xr=35044,Km=35048,jm=35040,Qm=35045,e0=35049,t0=35041,n0=35046,i0=35050,s0=35042,r0="100",du="300 es",cn=2e3,fs=2001,o0={COMPUTE:"compute",RENDER:"render"},a0={PERSPECTIVE:"perspective",LINEAR:"linear",FLAT:"flat"},c0={NORMAL:"normal",CENTROID:"centroid",SAMPLE:"sample",FIRST:"first",EITHER:"either"},gn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},Xt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],gp=1234567,hs=Math.PI/180,ds=180/Math.PI;function mn(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Xt[s&255]+Xt[s>>8&255]+Xt[s>>16&255]+Xt[s>>24&255]+"-"+Xt[e&255]+Xt[e>>8&255]+"-"+Xt[e>>16&15|64]+Xt[e>>24&255]+"-"+Xt[t&63|128]+Xt[t>>8&255]+"-"+Xt[t>>16&255]+Xt[t>>24&255]+Xt[n&255]+Xt[n>>8&255]+Xt[n>>16&255]+Xt[n>>24&255]).toLowerCase()}function Xe(s,e,t){return Math.max(e,Math.min(t,s))}function bd(s,e){return(s%e+e)%e}function Px(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function Dx(s,e,t){return s!==e?(t-s)/(e-s):0}function Po(s,e,t){return(1-t)*s+t*e}function Lx(s,e,t,n){return Po(s,e,1-Math.exp(-t*n))}function Ux(s,e=1){return e-Math.abs(bd(s,e*2)-e)}function Fx(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Nx(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Ox(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Bx(s,e){return s+Math.random()*(e-s)}function kx(s){return s*(.5-Math.random())}function zx(s){s!==void 0&&(gp=s);let e=gp+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Vx(s){return s*hs}function Gx(s){return s*ds}function Hx(s){return(s&s-1)===0&&s!==0}function Wx(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Xx(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function qx(s,e,t,n,i){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),m=o((n-e)/2);switch(i){case"XYX":s.set(a*h,c*u,c*f,a*l);break;case"YZY":s.set(c*f,a*h,c*u,a*l);break;case"ZXZ":s.set(c*u,c*f,a*h,a*l);break;case"XZX":s.set(a*h,c*m,c*d,a*l);break;case"YXY":s.set(c*d,a*h,c*m,a*l);break;case"ZYZ":s.set(c*m,c*d,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Qt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Je(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var no={DEG2RAD:hs,RAD2DEG:ds,generateUUID:mn,clamp:Xe,euclideanModulo:bd,mapLinear:Px,inverseLerp:Dx,lerp:Po,damp:Lx,pingpong:Ux,smoothstep:Fx,smootherstep:Nx,randInt:Ox,randFloat:Bx,randFloatSpread:kx,seededRandom:zx,degToRad:Vx,radToDeg:Gx,isPowerOfTwo:Hx,ceilPowerOfTwo:Wx,floorPowerOfTwo:Xx,setQuaternionFromProperEuler:qx,normalize:Je,denormalize:Qt},pe=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Xe(this.x,e.x,t.x),this.y=Xe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Xe(this.x,e,t),this.y=Xe(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Xe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ht=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3],f=r[o+0],d=r[o+1],m=r[o+2],x=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=m,e[t+3]=x;return}if(u!==x||c!==f||l!==d||h!==m){let g=1-a,p=c*f+l*d+h*m+u*x,_=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let b=Math.sqrt(v),S=Math.atan2(b,p*_);g=Math.sin(g*S)/b,a=Math.sin(a*S)/b}let y=a*_;if(c=c*g+f*y,l=l*g+d*y,h=h*g+m*y,u=u*g+x*y,g===1-a){let b=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=b,l*=b,h*=b,u*=b}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,o){let a=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=r[o],f=r[o+1],d=r[o+2],m=r[o+3];return e[t]=a*m+h*u+c*d-l*f,e[t+1]=c*m+h*f+l*u-a*d,e[t+2]=l*m+h*d+a*f-c*u,e[t+3]=h*m-a*u-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(i/2),u=a(r/2),f=c(n/2),d=c(i/2),m=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u+f*d*m;break;case"YZX":this._x=f*h*u+l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u-f*d*m;break;case"XZY":this._x=f*h*u-l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-i)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(r+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-l)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-i)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Xe(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+i*l-r*c,this._y=i*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-i*a,this._w=o*h-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*i+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,f=Math.sin(t*h)/l;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(xp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(xp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*i-a*n),h=2*(a*t-r*i),u=2*(r*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=i+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Xe(this.x,e.x,t.x),this.y=Xe(this.y,e.y,t.y),this.z=Xe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Xe(this.x,e,t),this.y=Xe(this.y,e,t),this.z=Xe(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Lu.copy(this).projectOnVector(e),this.sub(Lu)}reflect(e){return this.sub(Lu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Xe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Lu=new L,xp=new Ht,Ze=class s{constructor(e,t,n,i,r,o,a,c,l){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l)}set(e,t,n,i,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],m=n[8],x=i[0],g=i[3],p=i[6],_=i[1],v=i[4],y=i[7],b=i[2],S=i[5],T=i[8];return r[0]=o*x+a*_+c*b,r[3]=o*g+a*v+c*S,r[6]=o*p+a*y+c*T,r[1]=l*x+h*_+u*b,r[4]=l*g+h*v+u*S,r[7]=l*p+h*y+u*T,r[2]=f*x+d*_+m*b,r[5]=f*g+d*v+m*S,r[8]=f*p+d*y+m*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+i*r*l-i*o*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,m=t*u+n*f+i*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=u*x,e[1]=(i*l-h*n)*x,e[2]=(a*n-i*o)*x,e[3]=f*x,e[4]=(h*t-i*c)*x,e[5]=(i*r-a*t)*x,e[6]=d*x,e[7]=(n*c-l*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-i*l,i*c,-i*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Uu.makeScale(e,t)),this}rotate(e){return this.premultiply(Uu.makeRotation(-e)),this}translate(e,t){return this.premultiply(Uu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Uu=new Ze;function Md(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}var Yx={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};function ur(s,e){return new Yx[s](e)}function yr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Sd(){let s=yr("canvas");return s.style.display="block",s}var yp={};function vr(s){s in yp||(yp[s]=!0,console.warn(s))}function l0(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var vp=new Ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_p=new Ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Zx(){let s={enabled:!0,workingColorSpace:Ni,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ut&&(i.r=pi(i.r),i.g=pi(i.g),i.b=pi(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ut&&(i.r=fr(i.r),i.g=fr(i.g),i.b=fr(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ii?gr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return vr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return vr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Ni]:{primaries:e,whitePoint:n,transfer:gr,toXYZ:vp,fromXYZ:_p,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Gt},outputColorSpaceConfig:{drawingBufferColorSpace:Gt}},[Gt]:{primaries:e,whitePoint:n,transfer:ut,toXYZ:vp,fromXYZ:_p,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Gt}}}),s}var nt=Zx();function pi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function fr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Xs,Oo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Xs===void 0&&(Xs=yr("canvas")),Xs.width=e.width,Xs.height=e.height;let i=Xs.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Xs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=yr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=pi(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(pi(t[n]/255)*255):t[n]=pi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},$x=0,Un=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:$x++}),this.uuid=mn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Fu(i[o].image)):r.push(Fu(i[o]))}else r=Fu(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function Fu(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Oo.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Jx=0,Nu=new L,It=class s extends gn{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=en,i=en,r=Ct,o=_n,a=Zt,c=En,l=s.DEFAULT_ANISOTROPY,h=ii){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Jx++}),this.uuid=mn(),this.name="",this.source=new Un(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new pe(0,0),this.repeat=new pe(1,1),this.center=new pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ze,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Nu).x}get height(){return this.source.getSize(Nu).y}get depth(){return this.source.getSize(Nu).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ec)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case $n:e.x=e.x-Math.floor(e.x);break;case en:e.x=e.x<0?0:1;break;case dr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case $n:e.y=e.y-Math.floor(e.y);break;case en:e.y=e.y<0?0:1;break;case dr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};It.DEFAULT_IMAGE=null;It.DEFAULT_MAPPING=ec;It.DEFAULT_ANISOTROPY=1;var st=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],m=c[9],x=c[2],g=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(m+g)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(l+1)/2,y=(d+1)/2,b=(p+1)/2,S=(h+f)/4,T=(u+x)/4,A=(m+g)/4;return v>y&&v>b?v<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(v),i=S/n,r=T/n):y>b?y<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(y),n=S/i,r=A/i):b<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(b),n=T/r,i=A/r),this.set(n,i,r,t),this}let _=Math.sqrt((g-m)*(g-m)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(g-m)/_,this.y=(u-x)/_,this.z=(f-h)/_,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Xe(this.x,e.x,t.x),this.y=Xe(this.y,e.y,t.y),this.z=Xe(this.z,e.z,t.z),this.w=Xe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Xe(this.x,e,t),this.y=Xe(this.y,e,t),this.z=Xe(this.z,e,t),this.w=Xe(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},_r=class extends gn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ct,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new st(0,0,e,t),this.scissorTest=!1,this.viewport=new st(0,0,e,t);let i={width:e,height:t,depth:n.depth},r=new It(i);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Ct,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Un(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},xn=class extends _r{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ps=class extends It{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=zt,this.minFilter=zt,this.wrapR=en,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Yl=class extends xn{constructor(e=1,t=1,n=1,i={}){super(e,t,i),this.isWebGLArrayRenderTarget=!0,this.depth=n,this.texture=new ps(null,e,t,n),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}},ms=class extends It{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=zt,this.minFilter=zt,this.wrapR=en,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Zl=class extends xn{constructor(e=1,t=1,n=1,i={}){super(e,t,i),this.isWebGL3DRenderTarget=!0,this.depth=n,this.texture=new ms(null,e,t,n),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}},Lt=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Rn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Rn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Rn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Rn):Rn.fromBufferAttribute(r,o),Rn.applyMatrix4(e.matrixWorld),this.expandByPoint(Rn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),il.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),il.copy(n.boundingBox)),il.applyMatrix4(e.matrixWorld),this.union(il)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Rn),Rn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(go),sl.subVectors(this.max,go),qs.subVectors(e.a,go),Ys.subVectors(e.b,go),Zs.subVectors(e.c,go),wi.subVectors(Ys,qs),Ti.subVectors(Zs,Ys),Ki.subVectors(qs,Zs);let t=[0,-wi.z,wi.y,0,-Ti.z,Ti.y,0,-Ki.z,Ki.y,wi.z,0,-wi.x,Ti.z,0,-Ti.x,Ki.z,0,-Ki.x,-wi.y,wi.x,0,-Ti.y,Ti.x,0,-Ki.y,Ki.x,0];return!Ou(t,qs,Ys,Zs,sl)||(t=[1,0,0,0,1,0,0,0,1],!Ou(t,qs,Ys,Zs,sl))?!1:(rl.crossVectors(wi,Ti),t=[rl.x,rl.y,rl.z],Ou(t,qs,Ys,Zs,sl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Rn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Rn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ai),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ai=[new L,new L,new L,new L,new L,new L,new L,new L],Rn=new L,il=new Lt,qs=new L,Ys=new L,Zs=new L,wi=new L,Ti=new L,Ki=new L,go=new L,sl=new L,rl=new L,ji=new L;function Ou(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){ji.fromArray(s,r);let a=i.x*Math.abs(ji.x)+i.y*Math.abs(ji.y)+i.z*Math.abs(ji.z),c=e.dot(ji),l=t.dot(ji),h=n.dot(ji);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Kx=new Lt,xo=new L,Bu=new L,Dt=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Kx.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;xo.subVectors(e,this.center);let t=xo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(xo,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Bu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(xo.copy(e.center).add(Bu)),this.expandByPoint(xo.copy(e.center).sub(Bu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ci=new L,ku=new L,ol=new L,Ai=new L,zu=new L,al=new L,Vu=new L,gi=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ci)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ci.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ci.copy(this.origin).addScaledVector(this.direction,t),ci.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){ku.copy(e).add(t).multiplyScalar(.5),ol.copy(t).sub(e).normalize(),Ai.copy(this.origin).sub(ku);let r=e.distanceTo(t)*.5,o=-this.direction.dot(ol),a=Ai.dot(this.direction),c=-Ai.dot(ol),l=Ai.lengthSq(),h=Math.abs(1-o*o),u,f,d,m;if(h>0)if(u=o*c-a,f=o*a-c,m=r*h,u>=0)if(f>=-m)if(f<=m){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-m?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=m?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(ku).addScaledVector(ol,f),d}intersectSphere(e,t){ci.subVectors(e.center,this.origin);let n=ci.dot(this.direction),i=ci.dot(ci)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,i=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,i=(e.min.x-f.x)*l),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,ci)!==null}intersectTriangle(e,t,n,i,r){zu.subVectors(t,e),al.subVectors(n,e),Vu.crossVectors(zu,al);let o=this.direction.dot(Vu),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ai.subVectors(this.origin,e);let c=a*this.direction.dot(al.crossVectors(Ai,al));if(c<0)return null;let l=a*this.direction.dot(zu.cross(Ai));if(l<0||c+l>o)return null;let h=-a*Ai.dot(Vu);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ge=class s{constructor(e,t,n,i,r,o,a,c,l,h,u,f,d,m,x,g){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l,h,u,f,d,m,x,g)}set(e,t,n,i,r,o,a,c,l,h,u,f,d,m,x,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/$s.setFromMatrixColumn(e,0).length(),r=1/$s.setFromMatrixColumn(e,1).length(),o=1/$s.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,m=a*h,x=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=d+m*l,t[5]=f-x*l,t[9]=-a*c,t[2]=x-f*l,t[6]=m+d*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*h,d=c*u,m=l*h,x=l*u;t[0]=f+x*a,t[4]=m*a-d,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-m,t[6]=x+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*h,d=c*u,m=l*h,x=l*u;t[0]=f-x*a,t[4]=-o*u,t[8]=m+d*a,t[1]=d+m*a,t[5]=o*h,t[9]=x-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*h,d=o*u,m=a*h,x=a*u;t[0]=c*h,t[4]=m*l-d,t[8]=f*l+x,t[1]=c*u,t[5]=x*l+f,t[9]=d*l-m,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,d=o*l,m=a*c,x=a*l;t[0]=c*h,t[4]=x-f*u,t[8]=m*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=d*u+m,t[10]=f-x*u}else if(e.order==="XZY"){let f=o*c,d=o*l,m=a*c,x=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+x,t[5]=o*h,t[9]=d*u-m,t[2]=m*u-d,t[6]=a*h,t[10]=x*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(jx,e,Qx)}lookAt(e,t,n){let i=this.elements;return dn.subVectors(e,t),dn.lengthSq()===0&&(dn.z=1),dn.normalize(),Ei.crossVectors(n,dn),Ei.lengthSq()===0&&(Math.abs(n.z)===1?dn.x+=1e-4:dn.z+=1e-4,dn.normalize(),Ei.crossVectors(n,dn)),Ei.normalize(),cl.crossVectors(dn,Ei),i[0]=Ei.x,i[4]=cl.x,i[8]=dn.x,i[1]=Ei.y,i[5]=cl.y,i[9]=dn.y,i[2]=Ei.z,i[6]=cl.z,i[10]=dn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],m=n[2],x=n[6],g=n[10],p=n[14],_=n[3],v=n[7],y=n[11],b=n[15],S=i[0],T=i[4],A=i[8],M=i[12],w=i[1],I=i[5],z=i[9],G=i[13],k=i[2],F=i[6],R=i[10],B=i[14],U=i[3],X=i[7],te=i[11],W=i[15];return r[0]=o*S+a*w+c*k+l*U,r[4]=o*T+a*I+c*F+l*X,r[8]=o*A+a*z+c*R+l*te,r[12]=o*M+a*G+c*B+l*W,r[1]=h*S+u*w+f*k+d*U,r[5]=h*T+u*I+f*F+d*X,r[9]=h*A+u*z+f*R+d*te,r[13]=h*M+u*G+f*B+d*W,r[2]=m*S+x*w+g*k+p*U,r[6]=m*T+x*I+g*F+p*X,r[10]=m*A+x*z+g*R+p*te,r[14]=m*M+x*G+g*B+p*W,r[3]=_*S+v*w+y*k+b*U,r[7]=_*T+v*I+y*F+b*X,r[11]=_*A+v*z+y*R+b*te,r[15]=_*M+v*G+y*B+b*W,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],d=e[14],m=e[3],x=e[7],g=e[11],p=e[15];return m*(+r*c*u-i*l*u-r*a*f+n*l*f+i*a*d-n*c*d)+x*(+t*c*d-t*l*f+r*o*f-i*o*d+i*l*h-r*c*h)+g*(+t*l*u-t*a*d-r*o*u+n*o*d+r*a*h-n*l*h)+p*(-i*a*h-t*c*u+t*a*f+i*o*u-n*o*f+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],d=e[11],m=e[12],x=e[13],g=e[14],p=e[15],_=u*g*l-x*f*l+x*c*d-a*g*d-u*c*p+a*f*p,v=m*f*l-h*g*l-m*c*d+o*g*d+h*c*p-o*f*p,y=h*x*l-m*u*l+m*a*d-o*x*d-h*a*p+o*u*p,b=m*u*c-h*x*c-m*a*f+o*x*f+h*a*g-o*u*g,S=t*_+n*v+i*y+r*b;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/S;return e[0]=_*T,e[1]=(x*f*r-u*g*r-x*i*d+n*g*d+u*i*p-n*f*p)*T,e[2]=(a*g*r-x*c*r+x*i*l-n*g*l-a*i*p+n*c*p)*T,e[3]=(u*c*r-a*f*r-u*i*l+n*f*l+a*i*d-n*c*d)*T,e[4]=v*T,e[5]=(h*g*r-m*f*r+m*i*d-t*g*d-h*i*p+t*f*p)*T,e[6]=(m*c*r-o*g*r-m*i*l+t*g*l+o*i*p-t*c*p)*T,e[7]=(o*f*r-h*c*r+h*i*l-t*f*l-o*i*d+t*c*d)*T,e[8]=y*T,e[9]=(m*u*r-h*x*r-m*n*d+t*x*d+h*n*p-t*u*p)*T,e[10]=(o*x*r-m*a*r+m*n*l-t*x*l-o*n*p+t*a*p)*T,e[11]=(h*a*r-o*u*r-h*n*l+t*u*l+o*n*d-t*a*d)*T,e[12]=b*T,e[13]=(h*x*i-m*u*i+m*n*f-t*x*f-h*n*g+t*u*g)*T,e[14]=(m*a*i-o*x*i-m*n*c+t*x*c+o*n*g-t*a*g)*T,e[15]=(o*u*i-h*a*i+h*n*c-t*u*c-o*n*f+t*a*f)*T,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,h*a+n,h*c-i*o,0,l*c-i*a,h*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,m=r*u,x=o*h,g=o*u,p=a*u,_=c*l,v=c*h,y=c*u,b=n.x,S=n.y,T=n.z;return i[0]=(1-(x+p))*b,i[1]=(d+y)*b,i[2]=(m-v)*b,i[3]=0,i[4]=(d-y)*S,i[5]=(1-(f+p))*S,i[6]=(g+_)*S,i[7]=0,i[8]=(m+v)*T,i[9]=(g-_)*T,i[10]=(1-(f+x))*T,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=$s.set(i[0],i[1],i[2]).length(),o=$s.set(i[4],i[5],i[6]).length(),a=$s.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],In.copy(this);let l=1/r,h=1/o,u=1/a;return In.elements[0]*=l,In.elements[1]*=l,In.elements[2]*=l,In.elements[4]*=h,In.elements[5]*=h,In.elements[6]*=h,In.elements[8]*=u,In.elements[9]*=u,In.elements[10]*=u,t.setFromRotationMatrix(In),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=cn,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(n-i),f=(t+e)/(t-e),d=(n+i)/(n-i),m,x;if(c)m=r/(o-r),x=o*r/(o-r);else if(a===cn)m=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===fs)m=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=cn,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-i),f=-(t+e)/(t-e),d=-(n+i)/(n-i),m,x;if(c)m=1/(o-r),x=o/(o-r);else if(a===cn)m=-2/(o-r),x=-(o+r)/(o-r);else if(a===fs)m=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},$s=new L,In=new Ge,jx=new L(0,0,0),Qx=new L(1,1,1),Ei=new L,cl=new L,dn=new L,bp=new Ge,Mp=new Ht,ln=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(Xe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Xe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Xe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Xe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Xe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Xe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return bp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(bp,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Mp.setFromEuler(this),this.setFromQuaternion(Mp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ln.DEFAULT_ORDER="XYZ";var gs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},ey=0,Sp=new L,Js=new Ht,li=new Ge,ll=new L,yo=new L,ty=new L,ny=new Ht,wp=new L(1,0,0),Tp=new L(0,1,0),Ap=new L(0,0,1),Ep={type:"added"},iy={type:"removed"},Ks={type:"childadded",child:null},Gu={type:"childremoved",child:null},ot=class s extends gn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ey++}),this.uuid=mn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new L,t=new ln,n=new Ht,i=new L(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ge},normalMatrix:{value:new Ze}}),this.matrix=new Ge,this.matrixWorld=new Ge,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new gs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Js.setFromAxisAngle(e,t),this.quaternion.multiply(Js),this}rotateOnWorldAxis(e,t){return Js.setFromAxisAngle(e,t),this.quaternion.premultiply(Js),this}rotateX(e){return this.rotateOnAxis(wp,e)}rotateY(e){return this.rotateOnAxis(Tp,e)}rotateZ(e){return this.rotateOnAxis(Ap,e)}translateOnAxis(e,t){return Sp.copy(e).applyQuaternion(this.quaternion),this.position.add(Sp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(wp,e)}translateY(e){return this.translateOnAxis(Tp,e)}translateZ(e){return this.translateOnAxis(Ap,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(li.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ll.copy(e):ll.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),yo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?li.lookAt(yo,ll,this.up):li.lookAt(ll,yo,this.up),this.quaternion.setFromRotationMatrix(li),i&&(li.extractRotation(i.matrixWorld),Js.setFromRotationMatrix(li),this.quaternion.premultiply(Js.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ep),Ks.child=e,this.dispatchEvent(Ks),Ks.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(iy),Gu.child=e,this.dispatchEvent(Gu),Gu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),li.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),li.multiply(e.parent.matrixWorld)),e.applyMatrix4(li),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ep),Ks.child=e,this.dispatchEvent(Ks),Ks.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yo,e,ty),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yo,ny,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];i.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=i,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};ot.DEFAULT_UP=new L(0,1,0);ot.DEFAULT_MATRIX_AUTO_UPDATE=!0;ot.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Pn=new L,hi=new L,Hu=new L,ui=new L,js=new L,Qs=new L,Cp=new L,Wu=new L,Xu=new L,qu=new L,Yu=new st,Zu=new st,$u=new st,Ln=class s{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Pn.subVectors(e,t),i.cross(Pn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Pn.subVectors(i,t),hi.subVectors(n,t),Hu.subVectors(e,t);let o=Pn.dot(Pn),a=Pn.dot(hi),c=Pn.dot(Hu),l=hi.dot(hi),h=hi.dot(Hu),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-a*h)*f,m=(o*h-a*c)*f;return r.set(1-d-m,m,d)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,ui)===null?!1:ui.x>=0&&ui.y>=0&&ui.x+ui.y<=1}static getInterpolation(e,t,n,i,r,o,a,c){return this.getBarycoord(e,t,n,i,ui)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ui.x),c.addScaledVector(o,ui.y),c.addScaledVector(a,ui.z),c)}static getInterpolatedAttribute(e,t,n,i,r,o){return Yu.setScalar(0),Zu.setScalar(0),$u.setScalar(0),Yu.fromBufferAttribute(e,t),Zu.fromBufferAttribute(e,n),$u.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(Yu,r.x),o.addScaledVector(Zu,r.y),o.addScaledVector($u,r.z),o}static isFrontFacing(e,t,n,i){return Pn.subVectors(n,t),hi.subVectors(e,t),Pn.cross(hi).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Pn.subVectors(this.c,this.b),hi.subVectors(this.a,this.b),Pn.cross(hi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,a;js.subVectors(i,n),Qs.subVectors(r,n),Wu.subVectors(e,n);let c=js.dot(Wu),l=Qs.dot(Wu);if(c<=0&&l<=0)return t.copy(n);Xu.subVectors(e,i);let h=js.dot(Xu),u=Qs.dot(Xu);if(h>=0&&u<=h)return t.copy(i);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(js,o);qu.subVectors(e,r);let d=js.dot(qu),m=Qs.dot(qu);if(m>=0&&d<=m)return t.copy(r);let x=d*l-c*m;if(x<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(n).addScaledVector(Qs,a);let g=h*m-d*u;if(g<=0&&u-h>=0&&d-m>=0)return Cp.subVectors(r,i),a=(u-h)/(u-h+(d-m)),t.copy(i).addScaledVector(Cp,a);let p=1/(g+x+f);return o=x*p,a=f*p,t.copy(n).addScaledVector(js,o).addScaledVector(Qs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},h0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ci={h:0,s:0,l:0},hl={h:0,s:0,l:0};function Ju(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var xe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Gt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,nt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=nt.workingColorSpace){return this.r=e,this.g=t,this.b=n,nt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=nt.workingColorSpace){if(e=bd(e,1),t=Xe(t,0,1),n=Xe(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Ju(o,r,e+1/3),this.g=Ju(o,r,e),this.b=Ju(o,r,e-1/3)}return nt.colorSpaceToWorking(this,i),this}setStyle(e,t=Gt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Gt){let n=h0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=pi(e.r),this.g=pi(e.g),this.b=pi(e.b),this}copyLinearToSRGB(e){return this.r=fr(e.r),this.g=fr(e.g),this.b=fr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Gt){return nt.workingToColorSpace(qt.copy(this),e),Math.round(Xe(qt.r*255,0,255))*65536+Math.round(Xe(qt.g*255,0,255))*256+Math.round(Xe(qt.b*255,0,255))}getHexString(e=Gt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=nt.workingColorSpace){nt.workingToColorSpace(qt.copy(this),t);let n=qt.r,i=qt.g,r=qt.b,o=Math.max(n,i,r),a=Math.min(n,i,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(i-r)/u+(i<r?6:0);break;case i:c=(r-n)/u+2;break;case r:c=(n-i)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=nt.workingColorSpace){return nt.workingToColorSpace(qt.copy(this),t),e.r=qt.r,e.g=qt.g,e.b=qt.b,e}getStyle(e=Gt){nt.workingToColorSpace(qt.copy(this),e);let t=qt.r,n=qt.g,i=qt.b;return e!==Gt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Ci),this.setHSL(Ci.h+e,Ci.s+t,Ci.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ci),e.getHSL(hl);let n=Po(Ci.h,hl.h,t),i=Po(Ci.s,hl.s,t),r=Po(Ci.l,hl.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},qt=new xe;xe.NAMES=h0;var sy=0,Ut=class extends gn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:sy++}),this.uuid=mn(),this.name="",this.type="Material",this.blending=Ui,this.side=Zn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Uo,this.blendDst=Fo,this.blendEquation=mi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new xe(0,0,0),this.blendAlpha=0,this.depthFunc=Fi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ql,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Pi,this.stencilZFail=Pi,this.stencilZPass=Pi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ui&&(n.blending=this.blending),this.side!==Zn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Uo&&(n.blendSrc=this.blendSrc),this.blendDst!==Fo&&(n.blendDst=this.blendDst),this.blendEquation!==mi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Fi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ql&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Pi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Pi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Pi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},yn=class extends Ut{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ln,this.combine=Yr,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},di=ry();function ry(){let s=new ArrayBuffer(4),e=new Float32Array(s),t=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[c|256]=32768,i[c]=24,i[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,i[c]=-l-1,i[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,i[c]=13,i[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,i[c]=24,i[c|256]=24):(n[c]=31744,n[c|256]=64512,i[c]=13,i[c|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;(l&8388608)===0;)l<<=1,h-=8388608;l&=-8388609,h+=947912704,r[c]=l|h}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)o[c]=c<<23;o[31]=1199570944,o[32]=2147483648;for(let c=33;c<63;++c)o[c]=2147483648+(c-32<<23);o[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:o,offsetTable:a}}function an(s){Math.abs(s)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),s=Xe(s,-65504,65504),di.floatView[0]=s;let e=di.uint32View[0],t=e>>23&511;return di.baseTable[t]+((e&8388607)>>di.shiftTable[t])}function Co(s){let e=s>>10;return di.uint32View[0]=di.mantissaTable[di.offsetTable[e]+(s&1023)]+di.exponentTable[e],di.floatView[0]}var $l=class{static toHalfFloat(e){return an(e)}static fromHalfFloat(e){return Co(e)}},Pt=new L,ul=new pe,oy=0,rt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:oy++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=xr,this.updateRanges=[],this.gpuType=nn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ul.fromBufferAttribute(this,t),ul.applyMatrix3(e),this.setXY(t,ul.x,ul.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.applyMatrix3(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.applyMatrix4(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.applyNormalMatrix(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.transformDirection(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Qt(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Je(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Qt(t,this.array)),t}setX(e,t){return this.normalized&&(t=Je(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Qt(t,this.array)),t}setY(e,t){return this.normalized&&(t=Je(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Qt(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Je(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Qt(t,this.array)),t}setW(e,t){return this.normalized&&(t=Je(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Je(t,this.array),n=Je(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Je(t,this.array),n=Je(n,this.array),i=Je(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=Je(t,this.array),n=Je(n,this.array),i=Je(i,this.array),r=Je(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==xr&&(e.usage=this.usage),e}},Jl=class extends rt{constructor(e,t,n){super(new Int8Array(e),t,n)}},Kl=class extends rt{constructor(e,t,n){super(new Uint8Array(e),t,n)}},jl=class extends rt{constructor(e,t,n){super(new Uint8ClampedArray(e),t,n)}},Ql=class extends rt{constructor(e,t,n){super(new Int16Array(e),t,n)}},br=class extends rt{constructor(e,t,n){super(new Uint16Array(e),t,n)}},eh=class extends rt{constructor(e,t,n){super(new Int32Array(e),t,n)}},Mr=class extends rt{constructor(e,t,n){super(new Uint32Array(e),t,n)}},th=class extends rt{constructor(e,t,n){super(new Uint16Array(e),t,n),this.isFloat16BufferAttribute=!0}getX(e){let t=Co(this.array[e*this.itemSize]);return this.normalized&&(t=Qt(t,this.array)),t}setX(e,t){return this.normalized&&(t=Je(t,this.array)),this.array[e*this.itemSize]=an(t),this}getY(e){let t=Co(this.array[e*this.itemSize+1]);return this.normalized&&(t=Qt(t,this.array)),t}setY(e,t){return this.normalized&&(t=Je(t,this.array)),this.array[e*this.itemSize+1]=an(t),this}getZ(e){let t=Co(this.array[e*this.itemSize+2]);return this.normalized&&(t=Qt(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Je(t,this.array)),this.array[e*this.itemSize+2]=an(t),this}getW(e){let t=Co(this.array[e*this.itemSize+3]);return this.normalized&&(t=Qt(t,this.array)),t}setW(e,t){return this.normalized&&(t=Je(t,this.array)),this.array[e*this.itemSize+3]=an(t),this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Je(t,this.array),n=Je(n,this.array)),this.array[e+0]=an(t),this.array[e+1]=an(n),this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Je(t,this.array),n=Je(n,this.array),i=Je(i,this.array)),this.array[e+0]=an(t),this.array[e+1]=an(n),this.array[e+2]=an(i),this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=Je(t,this.array),n=Je(n,this.array),i=Je(i,this.array),r=Je(r,this.array)),this.array[e+0]=an(t),this.array[e+1]=an(n),this.array[e+2]=an(i),this.array[e+3]=an(r),this}},Ee=class extends rt{constructor(e,t,n){super(new Float32Array(e),t,n)}},ay=0,Sn=new Ge,Ku=new ot,er=new L,pn=new Lt,vo=new Lt,kt=new L,qe=class s extends gn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ay++}),this.uuid=mn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Md(e)?Mr:br)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ze().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Sn.makeRotationFromQuaternion(e),this.applyMatrix4(Sn),this}rotateX(e){return Sn.makeRotationX(e),this.applyMatrix4(Sn),this}rotateY(e){return Sn.makeRotationY(e),this.applyMatrix4(Sn),this}rotateZ(e){return Sn.makeRotationZ(e),this.applyMatrix4(Sn),this}translate(e,t,n){return Sn.makeTranslation(e,t,n),this.applyMatrix4(Sn),this}scale(e,t,n){return Sn.makeScale(e,t,n),this.applyMatrix4(Sn),this}lookAt(e){return Ku.lookAt(e),Ku.updateMatrix(),this.applyMatrix4(Ku.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(er).negate(),this.translate(er.x,er.y,er.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ee(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Lt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];pn.setFromBufferAttribute(r),this.morphTargetsRelative?(kt.addVectors(this.boundingBox.min,pn.min),this.boundingBox.expandByPoint(kt),kt.addVectors(this.boundingBox.max,pn.max),this.boundingBox.expandByPoint(kt)):(this.boundingBox.expandByPoint(pn.min),this.boundingBox.expandByPoint(pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Dt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let n=this.boundingSphere.center;if(pn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];vo.setFromBufferAttribute(a),this.morphTargetsRelative?(kt.addVectors(pn.min,vo.min),pn.expandByPoint(kt),kt.addVectors(pn.max,vo.max),pn.expandByPoint(kt)):(pn.expandByPoint(vo.min),pn.expandByPoint(vo.max))}pn.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)kt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(kt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)kt.fromBufferAttribute(a,l),c&&(er.fromBufferAttribute(e,l),kt.add(er)),i=Math.max(i,n.distanceToSquared(kt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new rt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let A=0;A<n.count;A++)a[A]=new L,c[A]=new L;let l=new L,h=new L,u=new L,f=new pe,d=new pe,m=new pe,x=new L,g=new L;function p(A,M,w){l.fromBufferAttribute(n,A),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,w),f.fromBufferAttribute(r,A),d.fromBufferAttribute(r,M),m.fromBufferAttribute(r,w),h.sub(l),u.sub(l),d.sub(f),m.sub(f);let I=1/(d.x*m.y-m.x*d.y);isFinite(I)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(u,-d.y).multiplyScalar(I),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(I),a[A].add(x),a[M].add(x),a[w].add(x),c[A].add(g),c[M].add(g),c[w].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let A=0,M=_.length;A<M;++A){let w=_[A],I=w.start,z=w.count;for(let G=I,k=I+z;G<k;G+=3)p(e.getX(G+0),e.getX(G+1),e.getX(G+2))}let v=new L,y=new L,b=new L,S=new L;function T(A){b.fromBufferAttribute(i,A),S.copy(b);let M=a[A];v.copy(M),v.sub(b.multiplyScalar(b.dot(M))).normalize(),y.crossVectors(S,M);let I=y.dot(c[A])<0?-1:1;o.setXYZW(A,v.x,v.y,v.z,I)}for(let A=0,M=_.length;A<M;++A){let w=_[A],I=w.start,z=w.count;for(let G=I,k=I+z;G<k;G+=3)T(e.getX(G+0)),T(e.getX(G+1)),T(e.getX(G+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new rt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let i=new L,r=new L,o=new L,a=new L,c=new L,l=new L,h=new L,u=new L;if(e)for(let f=0,d=e.count;f<d;f+=3){let m=e.getX(f+0),x=e.getX(f+1),g=e.getX(f+2);i.fromBufferAttribute(t,m),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,g),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)i.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)kt.fromBufferAttribute(e,t),kt.normalize(),e.setXYZ(t,kt.x,kt.y,kt.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),d=0,m=0;for(let x=0,g=c.length;x<g;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*h;for(let p=0;p<h;p++)f[m++]=l[d++]}return new rt(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let a in i){let c=i[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=e(f,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let i={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(e.data))}h.length>0&&(i[c]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Rp=new Ge,Qi=new gi,fl=new Dt,Ip=new L,dl=new L,pl=new L,ml=new L,ju=new L,gl=new L,Pp=new L,xl=new L,ft=class extends ot{constructor(e=new qe,t=new yn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(r&&a){gl.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(ju.fromBufferAttribute(u,e),o?gl.addScaledVector(ju,h):gl.addScaledVector(ju.sub(t),h))}t.add(gl)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),fl.copy(n.boundingSphere),fl.applyMatrix4(r),Qi.copy(e.ray).recast(e.near),!(fl.containsPoint(Qi.origin)===!1&&(Qi.intersectSphere(fl,Ip)===null||Qi.origin.distanceToSquared(Ip)>(e.far-e.near)**2))&&(Rp.copy(r).invert(),Qi.copy(e.ray).applyMatrix4(Rp),!(n.boundingBox!==null&&Qi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Qi)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){let g=f[m],p=o[g.materialIndex],_=Math.max(g.start,d.start),v=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let y=_,b=v;y<b;y+=3){let S=a.getX(y),T=a.getX(y+1),A=a.getX(y+2);i=yl(this,p,e,n,l,h,u,S,T,A),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let m=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let _=a.getX(g),v=a.getX(g+1),y=a.getX(g+2);i=yl(this,o,e,n,l,h,u,_,v,y),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){let g=f[m],p=o[g.materialIndex],_=Math.max(g.start,d.start),v=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let y=_,b=v;y<b;y+=3){let S=y,T=y+1,A=y+2;i=yl(this,p,e,n,l,h,u,S,T,A),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let m=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let _=g,v=g+1,y=g+2;i=yl(this,o,e,n,l,h,u,_,v,y),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}}};function cy(s,e,t,n,i,r,o,a){let c;if(e.side===Mt?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,e.side===Zn,a),c===null)return null;xl.copy(a),xl.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(xl);return l<t.near||l>t.far?null:{distance:l,point:xl.clone(),object:s}}function yl(s,e,t,n,i,r,o,a,c,l){s.getVertexPosition(a,dl),s.getVertexPosition(c,pl),s.getVertexPosition(l,ml);let h=cy(s,e,t,n,dl,pl,ml,Pp);if(h){let u=new L;Ln.getBarycoord(Pp,dl,pl,ml,u),i&&(h.uv=Ln.getInterpolatedAttribute(i,a,c,l,u,new pe)),r&&(h.uv1=Ln.getInterpolatedAttribute(r,a,c,l,u,new pe)),o&&(h.normal=Ln.getInterpolatedAttribute(o,a,c,l,u,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new L,materialIndex:0};Ln.getNormal(dl,pl,ml,f.normal),h.face=f,h.barycoord=u}return h}var Oi=class s extends qe{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,d=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,i,o,2),m("x","z","y",1,-1,e,n,-t,i,o,3),m("x","y","z",1,-1,e,t,n,i,r,4),m("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new Ee(l,3)),this.setAttribute("normal",new Ee(h,3)),this.setAttribute("uv",new Ee(u,2));function m(x,g,p,_,v,y,b,S,T,A,M){let w=y/T,I=b/A,z=y/2,G=b/2,k=S/2,F=T+1,R=A+1,B=0,U=0,X=new L;for(let te=0;te<R;te++){let W=te*I-G;for(let ie=0;ie<F;ie++){let he=ie*w-z;X[x]=he*_,X[g]=W*v,X[p]=k,l.push(X.x,X.y,X.z),X[x]=0,X[g]=0,X[p]=S>0?1:-1,h.push(X.x,X.y,X.z),u.push(ie/T),u.push(1-te/A),B+=1}}for(let te=0;te<A;te++)for(let W=0;W<T;W++){let ie=f+W+F*te,he=f+W+F*(te+1),K=f+(W+1)+F*(te+1),ne=f+(W+1)+F*te;c.push(ie,he,ne),c.push(he,K,ne),U+=6}a.addGroup(d,U,M),d+=U,f+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ls(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Jt(s){let e={};for(let t=0;t<s.length;t++){let n=Ls(s[t]);for(let i in n)e[i]=n[i]}return e}function ly(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function wd(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:nt.workingColorSpace}var Td={clone:Ls,merge:Jt},hy=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,uy=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ft=class extends Ut{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=hy,this.fragmentShader=uy,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ls(e.uniforms),this.uniformsGroups=ly(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},xs=class extends ot{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ge,this.projectionMatrix=new Ge,this.projectionMatrixInverse=new Ge,this.coordinateSystem=cn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ri=new L,Dp=new pe,Lp=new pe,Et=class extends xs{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ds*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(hs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ds*2*Math.atan(Math.tan(hs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ri.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ri.x,Ri.y).multiplyScalar(-e/Ri.z),Ri.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ri.x,Ri.y).multiplyScalar(-e/Ri.z)}getViewSize(e,t){return this.getViewBounds(e,Dp,Lp),t.subVectors(Lp,Dp)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(hs*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,t-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},tr=-90,nr=1,Bo=class extends ot{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Et(tr,nr,e,t);i.layers=this.layers,this.add(i);let r=new Et(tr,nr,e,t);r.layers=this.layers,this.add(r);let o=new Et(tr,nr,e,t);o.layers=this.layers,this.add(o);let a=new Et(tr,nr,e,t);a.layers=this.layers,this.add(a);let c=new Et(tr,nr,e,t);c.layers=this.layers,this.add(c);let l=new Et(tr,nr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===cn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===fs)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Bi=class extends It{constructor(e=[],t=ti,n,i,r,o,a,c,l,h){super(e,t,n,i,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ko=class extends xn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Bi(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Oi(5,5,5),r=new Ft({name:"CubemapFromEquirect",uniforms:Ls(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Mt,blending:Qn});r.uniforms.tEquirect.value=t;let o=new ft(i,r),a=t.minFilter;return t.minFilter===_n&&(t.minFilter=Ct),new Bo(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},wn=class extends ot{constructor(){super(),this.isGroup=!0,this.type="Group"}},fy={type:"move"},ys=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new wn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new wn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new wn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,n),p=this._getHandJoint(l,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;l.inputState.pinching&&f>d+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(fy)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new wn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},zo=class s{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new xe(e),this.density=t}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},Vo=class s{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new xe(e),this.near=t,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},vs=class extends ot{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ln,this.environmentIntensity=1,this.environmentRotation=new ln,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},_s=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=xr,this.updateRanges=[],this.version=0,this.uuid=mn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=mn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=mn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},jt=new L,ki=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix4(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.applyNormalMatrix(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.transformDirection(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Qt(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Je(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Je(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Je(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Je(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Je(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Qt(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Qt(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Qt(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Qt(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Je(t,this.array),n=Je(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Je(t,this.array),n=Je(n,this.array),i=Je(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Je(t,this.array),n=Je(n,this.array),i=Je(i,this.array),r=Je(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new rt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Sr=class extends Ut{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new xe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ir,_o=new L,sr=new L,rr=new L,or=new pe,bo=new pe,u0=new Ge,vl=new L,Mo=new L,_l=new L,Up=new pe,Qu=new pe,Fp=new pe,Go=class extends ot{constructor(e=new Sr){if(super(),this.isSprite=!0,this.type="Sprite",ir===void 0){ir=new qe;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new _s(t,5);ir.setIndex([0,1,2,0,2,3]),ir.setAttribute("position",new ki(n,3,0,!1)),ir.setAttribute("uv",new ki(n,2,3,!1))}this.geometry=ir,this.material=e,this.center=new pe(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),sr.setFromMatrixScale(this.matrixWorld),u0.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),rr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&sr.multiplyScalar(-rr.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let o=this.center;bl(vl.set(-.5,-.5,0),rr,o,sr,i,r),bl(Mo.set(.5,-.5,0),rr,o,sr,i,r),bl(_l.set(.5,.5,0),rr,o,sr,i,r),Up.set(0,0),Qu.set(1,0),Fp.set(1,1);let a=e.ray.intersectTriangle(vl,Mo,_l,!1,_o);if(a===null&&(bl(Mo.set(-.5,.5,0),rr,o,sr,i,r),Qu.set(0,1),a=e.ray.intersectTriangle(vl,_l,Mo,!1,_o),a===null))return;let c=e.ray.origin.distanceTo(_o);c<e.near||c>e.far||t.push({distance:c,point:_o.clone(),uv:Ln.getInterpolation(_o,vl,Mo,_l,Up,Qu,Fp,new pe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function bl(s,e,t,n,i,r){or.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(bo.x=r*or.x-i*or.y,bo.y=i*or.x+r*or.y):bo.copy(or),s.copy(e),s.x+=bo.x,s.y+=bo.y,s.applyMatrix4(u0)}var Ml=new L,Np=new L,Ho=class extends ot{constructor(){super(),this.isLOD=!0,this._currentLevel=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]}}),this.autoUpdate=!0}copy(e){super.copy(e,!1);let t=e.levels;for(let n=0,i=t.length;n<i;n++){let r=t[n];this.addLevel(r.object.clone(),r.distance,r.hysteresis)}return this.autoUpdate=e.autoUpdate,this}addLevel(e,t=0,n=0){t=Math.abs(t);let i=this.levels,r;for(r=0;r<i.length&&!(t<i[r].distance);r++);return i.splice(r,0,{distance:t,hysteresis:n,object:e}),this.add(e),this}removeLevel(e){let t=this.levels;for(let n=0;n<t.length;n++)if(t[n].distance===e){let i=t.splice(n,1);return this.remove(i[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getObjectForDistance(e){let t=this.levels;if(t.length>0){let n,i;for(n=1,i=t.length;n<i;n++){let r=t[n].distance;if(t[n].object.visible&&(r-=r*t[n].hysteresis),e<r)break}return t[n-1].object}return null}raycast(e,t){if(this.levels.length>0){Ml.setFromMatrixPosition(this.matrixWorld);let i=e.ray.origin.distanceTo(Ml);this.getObjectForDistance(i).raycast(e,t)}}update(e){let t=this.levels;if(t.length>1){Ml.setFromMatrixPosition(e.matrixWorld),Np.setFromMatrixPosition(this.matrixWorld);let n=Ml.distanceTo(Np)/e.zoom;t[0].object.visible=!0;let i,r;for(i=1,r=t.length;i<r;i++){let o=t[i].distance;if(t[i].object.visible&&(o-=o*t[i].hysteresis),n>=o)t[i-1].object.visible=!1,t[i].object.visible=!0;else break}for(this._currentLevel=i-1;i<r;i++)t[i].object.visible=!1}}toJSON(e){let t=super.toJSON(e);this.autoUpdate===!1&&(t.object.autoUpdate=!1),t.object.levels=[];let n=this.levels;for(let i=0,r=n.length;i<r;i++){let o=n[i];t.object.levels.push({object:o.object.uuid,distance:o.distance,hysteresis:o.hysteresis})}return t}},Op=new L,Bp=new st,kp=new st,dy=new L,zp=new Ge,Sl=new L,ef=new Dt,Vp=new Ge,tf=new gi,Wo=class extends ft{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Xl,this.bindMatrix=new Ge,this.bindMatrixInverse=new Ge,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Lt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Sl),this.boundingBox.expandByPoint(Sl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Dt),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Sl),this.boundingSphere.expandByPoint(Sl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ef.copy(this.boundingSphere),ef.applyMatrix4(i),e.ray.intersectsSphere(ef)!==!1&&(Vp.copy(i).invert(),tf.copy(e.ray).applyMatrix4(Vp),!(this.boundingBox!==null&&tf.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,tf)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new st,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Xl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===ad?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;Bp.fromBufferAttribute(i.attributes.skinIndex,e),kp.fromBufferAttribute(i.attributes.skinWeight,e),Op.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=kp.getComponent(r);if(o!==0){let a=Bp.getComponent(r);zp.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(dy.copy(Op).applyMatrix4(zp),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},wr=class extends ot{constructor(){super(),this.isBone=!0,this.type="Bone"}},tn=class extends It{constructor(e=null,t=1,n=1,i,r,o,a,c,l=zt,h=zt,u,f){super(null,o,a,c,l,h,i,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Gp=new Ge,py=new Ge,Xo=class s{constructor(e=[],t=[]){this.uuid=mn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Ge)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ge;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:py;Gp.multiplyMatrices(a,t[r]),Gp.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new tn(t,e,e,Zt,nn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new wr),this.bones.push(o),this.boneInverses.push(new Ge().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},Jn=class extends rt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ar=new Ge,Hp=new Ge,wl=[],Wp=new Lt,my=new Ge,So=new ft,wo=new Dt,Tr=class extends ft{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Jn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,my)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Lt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ar),Wp.copy(e.boundingBox).applyMatrix4(ar),this.boundingBox.union(Wp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Dt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ar),wo.copy(e.boundingSphere).applyMatrix4(ar),this.boundingSphere.union(wo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(So.geometry=this.geometry,So.material=this.material,So.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),wo.copy(this.boundingSphere),wo.applyMatrix4(n),e.ray.intersectsSphere(wo)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,ar),Hp.multiplyMatrices(n,ar),So.matrixWorld=Hp,So.raycast(e,wl);for(let o=0,a=wl.length;o<a;o++){let c=wl[o];c.instanceId=r,c.object=this,t.push(c)}wl.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Jn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new tn(new Float32Array(i*this.count),i,this.count,sc,nn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=i*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},nf=new L,gy=new L,xy=new Ze,Dn=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=nf.subVectors(n,t).cross(gy.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(nf),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||xy.getNormalMatrix(e),i=this.coplanarPoint(nf).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},es=new Dt,yy=new pe(.5,.5),Tl=new L,xi=class{constructor(e=new Dn,t=new Dn,n=new Dn,i=new Dn,r=new Dn,o=new Dn){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=cn,n=!1){let i=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],d=r[7],m=r[8],x=r[9],g=r[10],p=r[11],_=r[12],v=r[13],y=r[14],b=r[15];if(i[0].setComponents(l-o,d-h,p-m,b-_).normalize(),i[1].setComponents(l+o,d+h,p+m,b+_).normalize(),i[2].setComponents(l+a,d+u,p+x,b+v).normalize(),i[3].setComponents(l-a,d-u,p-x,b-v).normalize(),n)i[4].setComponents(c,f,g,y).normalize(),i[5].setComponents(l-c,d-f,p-g,b-y).normalize();else if(i[4].setComponents(l-c,d-f,p-g,b-y).normalize(),t===cn)i[5].setComponents(l+c,d+f,p+g,b+y).normalize();else if(t===fs)i[5].setComponents(c,f,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),es.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),es.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(es)}intersectsSprite(e){es.center.set(0,0,0);let t=yy.distanceTo(e.center);return es.radius=.7071067811865476+t,es.applyMatrix4(e.matrixWorld),this.intersectsSphere(es)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Tl.x=i.normal.x>0?e.max.x:e.min.x,Tl.y=i.normal.y>0?e.max.y:e.min.y,Tl.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Tl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Xn=new Ge,qn=new xi,qo=class s{constructor(){this.coordinateSystem=cn}intersectsObject(e,t){if(!t.isArrayCamera||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(Xn.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),qn.setFromProjectionMatrix(Xn,i.coordinateSystem,i.reversedDepth),qn.intersectsObject(e))return!0}return!1}intersectsSprite(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(Xn.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),qn.setFromProjectionMatrix(Xn,i.coordinateSystem,i.reversedDepth),qn.intersectsSprite(e))return!0}return!1}intersectsSphere(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(Xn.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),qn.setFromProjectionMatrix(Xn,i.coordinateSystem,i.reversedDepth),qn.intersectsSphere(e))return!0}return!1}intersectsBox(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(Xn.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),qn.setFromProjectionMatrix(Xn,i.coordinateSystem,i.reversedDepth),qn.intersectsBox(e))return!0}return!1}containsPoint(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(Xn.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),qn.setFromProjectionMatrix(Xn,i.coordinateSystem,i.reversedDepth),qn.containsPoint(e))return!0}return!1}clone(){return new s}};function sf(s,e){return s-e}function vy(s,e){return s.z-e.z}function _y(s,e){return e.z-s.z}var yf=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,i){let r=this.pool,o=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});let a=r[this.index];o.push(a),this.index++,a.start=e,a.count=t,a.z=n,a.index=i}reset(){this.list.length=0,this.index=0}},on=new Ge,by=new xe(1,1,1),Xp=new xi,My=new qo,Al=new Lt,ts=new Dt,To=new L,qp=new L,Sy=new L,rf=new yf,Yt=new ft,El=[];function wy(s,e,t=0){let n=e.itemSize;if(s.isInterleavedBufferAttribute||s.array.constructor!==e.array.constructor){let i=s.count;for(let r=0;r<i;r++)for(let o=0;o<n;o++)e.setComponent(r+t,o,s.getComponent(r,o))}else e.array.set(s.array,t*n);e.needsUpdate=!0}function ns(s,e){if(s.constructor!==e.constructor){let t=Math.min(s.length,e.length);for(let n=0;n<t;n++)e[n]=s[n]}else{let t=Math.min(s.length,e.length);e.set(new s.constructor(s.buffer,0,t))}}var Yo=class extends ft{constructor(e,t,n=t*2,i){super(new qe,i),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=e,this._maxVertexCount=t,this._maxIndexCount=n,this._multiDrawCounts=new Int32Array(e),this._multiDrawStarts=new Int32Array(e),this._multiDrawCount=0,this._multiDrawInstances=null,this._matricesTexture=null,this._indirectTexture=null,this._colorsTexture=null,this._initMatricesTexture(),this._initIndirectTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_initMatricesTexture(){let e=Math.sqrt(this._maxInstanceCount*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4),n=new tn(t,e,e,Zt,nn);this._matricesTexture=n}_initIndirectTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Uint32Array(e*e),n=new tn(t,e,e,Kr,ni);this._indirectTexture=n}_initColorsTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Float32Array(e*e*4).fill(1),n=new tn(t,e,e,Zt,nn);n.colorSpace=nt.workingColorSpace,this._colorsTexture=n}_initializeGeometry(e){let t=this.geometry,n=this._maxVertexCount,i=this._maxIndexCount;if(this._geometryInitialized===!1){for(let r in e.attributes){let o=e.getAttribute(r),{array:a,itemSize:c,normalized:l}=o,h=new a.constructor(n*c),u=new rt(h,c,l);t.setAttribute(r,u)}if(e.getIndex()!==null){let r=n>65535?new Uint32Array(i):new Uint16Array(i);t.setIndex(new rt(r,1))}this._geometryInitialized=!0}}_validateGeometry(e){let t=this.geometry;if(!!e.getIndex()!=!!t.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(let n in t.attributes){if(!e.hasAttribute(n))throw new Error(`THREE.BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);let i=e.getAttribute(n),r=t.getAttribute(n);if(i.itemSize!==r.itemSize||i.normalized!==r.normalized)throw new Error("THREE.BatchedMesh: All attributes must have a consistent itemSize and normalized value.")}}validateInstanceId(e){let t=this._instanceInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${e}. Instance is either out of range or has been deleted.`)}validateGeometryId(e){let t=this._geometryInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${e}. Geometry is either out of range or has been deleted.`)}setCustomSort(e){return this.customSort=e,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Lt);let e=this.boundingBox,t=this._instanceInfo;e.makeEmpty();for(let n=0,i=t.length;n<i;n++){if(t[n].active===!1)continue;let r=t[n].geometryIndex;this.getMatrixAt(n,on),this.getBoundingBoxAt(r,Al).applyMatrix4(on),e.union(Al)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Dt);let e=this.boundingSphere,t=this._instanceInfo;e.makeEmpty();for(let n=0,i=t.length;n<i;n++){if(t[n].active===!1)continue;let r=t[n].geometryIndex;this.getMatrixAt(n,on),this.getBoundingSphereAt(r,ts).applyMatrix4(on),e.union(ts)}}addInstance(e){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");let n={visible:!0,active:!0,geometryIndex:e},i=null;this._availableInstanceIds.length>0?(this._availableInstanceIds.sort(sf),i=this._availableInstanceIds.shift(),this._instanceInfo[i]=n):(i=this._instanceInfo.length,this._instanceInfo.push(n));let r=this._matricesTexture;on.identity().toArray(r.image.data,i*16),r.needsUpdate=!0;let o=this._colorsTexture;return o&&(by.toArray(o.image.data,i*4),o.needsUpdate=!0),this._visibilityChanged=!0,i}addGeometry(e,t=-1,n=-1){this._initializeGeometry(e),this._validateGeometry(e);let i={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},r=this._geometryInfo;i.vertexStart=this._nextVertexStart,i.reservedVertexCount=t===-1?e.getAttribute("position").count:t;let o=e.getIndex();if(o!==null&&(i.indexStart=this._nextIndexStart,i.reservedIndexCount=n===-1?o.count:n),i.indexStart!==-1&&i.indexStart+i.reservedIndexCount>this._maxIndexCount||i.vertexStart+i.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let c;return this._availableGeometryIds.length>0?(this._availableGeometryIds.sort(sf),c=this._availableGeometryIds.shift(),r[c]=i):(c=this._geometryCount,this._geometryCount++,r.push(i)),this.setGeometryAt(c,e),this._nextIndexStart=i.indexStart+i.reservedIndexCount,this._nextVertexStart=i.vertexStart+i.reservedVertexCount,c}setGeometryAt(e,t){if(e>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(t);let n=this.geometry,i=n.getIndex()!==null,r=n.getIndex(),o=t.getIndex(),a=this._geometryInfo[e];if(i&&o.count>a.reservedIndexCount||t.attributes.position.count>a.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");let c=a.vertexStart,l=a.reservedVertexCount;a.vertexCount=t.getAttribute("position").count;for(let h in n.attributes){let u=t.getAttribute(h),f=n.getAttribute(h);wy(u,f,c);let d=u.itemSize;for(let m=u.count,x=l;m<x;m++){let g=c+m;for(let p=0;p<d;p++)f.setComponent(g,p,0)}f.needsUpdate=!0,f.addUpdateRange(c*d,l*d)}if(i){let h=a.indexStart,u=a.reservedIndexCount;a.indexCount=t.getIndex().count;for(let f=0;f<o.count;f++)r.setX(h+f,c+o.getX(f));for(let f=o.count,d=u;f<d;f++)r.setX(h+f,c);r.needsUpdate=!0,r.addUpdateRange(h,a.reservedIndexCount)}return a.start=i?a.indexStart:a.vertexStart,a.count=i?a.indexCount:a.vertexCount,a.boundingBox=null,t.boundingBox!==null&&(a.boundingBox=t.boundingBox.clone()),a.boundingSphere=null,t.boundingSphere!==null&&(a.boundingSphere=t.boundingSphere.clone()),this._visibilityChanged=!0,e}deleteGeometry(e){let t=this._geometryInfo;if(e>=t.length||t[e].active===!1)return this;let n=this._instanceInfo;for(let i=0,r=n.length;i<r;i++)n[i].active&&n[i].geometryIndex===e&&this.deleteInstance(i);return t[e].active=!1,this._availableGeometryIds.push(e),this._visibilityChanged=!0,this}deleteInstance(e){return this.validateInstanceId(e),this._instanceInfo[e].active=!1,this._availableInstanceIds.push(e),this._visibilityChanged=!0,this}optimize(){let e=0,t=0,n=this._geometryInfo,i=n.map((o,a)=>a).sort((o,a)=>n[o].vertexStart-n[a].vertexStart),r=this.geometry;for(let o=0,a=n.length;o<a;o++){let c=i[o],l=n[c];if(l.active!==!1){if(r.index!==null){if(l.indexStart!==t){let{indexStart:h,vertexStart:u,reservedIndexCount:f}=l,d=r.index,m=d.array,x=e-u;for(let g=h;g<h+f;g++)m[g]=m[g]+x;d.array.copyWithin(t,h,h+f),d.addUpdateRange(t,f),l.indexStart=t}t+=l.reservedIndexCount}if(l.vertexStart!==e){let{vertexStart:h,reservedVertexCount:u}=l,f=r.attributes;for(let d in f){let m=f[d],{array:x,itemSize:g}=m;x.copyWithin(e*g,h*g,(h+u)*g),m.addUpdateRange(e*g,u*g)}l.vertexStart=e}e+=l.reservedVertexCount,l.start=r.index?l.indexStart:l.vertexStart,this._nextIndexStart=r.index?l.indexStart+l.reservedIndexCount:0,this._nextVertexStart=l.vertexStart+l.reservedVertexCount}}return this}getBoundingBoxAt(e,t){if(e>=this._geometryCount)return null;let n=this.geometry,i=this._geometryInfo[e];if(i.boundingBox===null){let r=new Lt,o=n.index,a=n.attributes.position;for(let c=i.start,l=i.start+i.count;c<l;c++){let h=c;o&&(h=o.getX(h)),r.expandByPoint(To.fromBufferAttribute(a,h))}i.boundingBox=r}return t.copy(i.boundingBox),t}getBoundingSphereAt(e,t){if(e>=this._geometryCount)return null;let n=this.geometry,i=this._geometryInfo[e];if(i.boundingSphere===null){let r=new Dt;this.getBoundingBoxAt(e,Al),Al.getCenter(r.center);let o=n.index,a=n.attributes.position,c=0;for(let l=i.start,h=i.start+i.count;l<h;l++){let u=l;o&&(u=o.getX(u)),To.fromBufferAttribute(a,u),c=Math.max(c,r.center.distanceToSquared(To))}r.radius=Math.sqrt(c),i.boundingSphere=r}return t.copy(i.boundingSphere),t}setMatrixAt(e,t){this.validateInstanceId(e);let n=this._matricesTexture,i=this._matricesTexture.image.data;return t.toArray(i,e*16),n.needsUpdate=!0,this}getMatrixAt(e,t){return this.validateInstanceId(e),t.fromArray(this._matricesTexture.image.data,e*16)}setColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null&&this._initColorsTexture(),t.toArray(this._colorsTexture.image.data,e*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(e,t){return this.validateInstanceId(e),t.fromArray(this._colorsTexture.image.data,e*4)}setVisibleAt(e,t){return this.validateInstanceId(e),this._instanceInfo[e].visible===t?this:(this._instanceInfo[e].visible=t,this._visibilityChanged=!0,this)}getVisibleAt(e){return this.validateInstanceId(e),this._instanceInfo[e].visible}setGeometryIdAt(e,t){return this.validateInstanceId(e),this.validateGeometryId(t),this._instanceInfo[e].geometryIndex=t,this}getGeometryIdAt(e){return this.validateInstanceId(e),this._instanceInfo[e].geometryIndex}getGeometryRangeAt(e,t={}){this.validateGeometryId(e);let n=this._geometryInfo[e];return t.vertexStart=n.vertexStart,t.vertexCount=n.vertexCount,t.reservedVertexCount=n.reservedVertexCount,t.indexStart=n.indexStart,t.indexCount=n.indexCount,t.reservedIndexCount=n.reservedIndexCount,t.start=n.start,t.count=n.count,t}setInstanceCount(e){let t=this._availableInstanceIds,n=this._instanceInfo;for(t.sort(sf);t[t.length-1]===n.length-1;)n.pop(),t.pop();if(e<n.length)throw new Error(`BatchedMesh: Instance ids outside the range ${e} are being used. Cannot shrink instance count.`);let i=new Int32Array(e),r=new Int32Array(e);ns(this._multiDrawCounts,i),ns(this._multiDrawStarts,r),this._multiDrawCounts=i,this._multiDrawStarts=r,this._maxInstanceCount=e;let o=this._indirectTexture,a=this._matricesTexture,c=this._colorsTexture;o.dispose(),this._initIndirectTexture(),ns(o.image.data,this._indirectTexture.image.data),a.dispose(),this._initMatricesTexture(),ns(a.image.data,this._matricesTexture.image.data),c&&(c.dispose(),this._initColorsTexture(),ns(c.image.data,this._colorsTexture.image.data))}setGeometrySize(e,t){let n=[...this._geometryInfo].filter(a=>a.active);if(Math.max(...n.map(a=>a.vertexStart+a.reservedVertexCount))>e)throw new Error(`BatchedMesh: Geometry vertex values are being used outside the range ${t}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...n.map(c=>c.indexStart+c.reservedIndexCount))>t)throw new Error(`BatchedMesh: Geometry index values are being used outside the range ${t}. Cannot shrink further.`);let r=this.geometry;r.dispose(),this._maxVertexCount=e,this._maxIndexCount=t,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new qe,this._initializeGeometry(r));let o=this.geometry;r.index&&ns(r.index.array,o.index.array);for(let a in r.attributes)ns(r.attributes[a].array,o.attributes[a].array)}raycast(e,t){let n=this._instanceInfo,i=this._geometryInfo,r=this.matrixWorld,o=this.geometry;Yt.material=this.material,Yt.geometry.index=o.index,Yt.geometry.attributes=o.attributes,Yt.geometry.boundingBox===null&&(Yt.geometry.boundingBox=new Lt),Yt.geometry.boundingSphere===null&&(Yt.geometry.boundingSphere=new Dt);for(let a=0,c=n.length;a<c;a++){if(!n[a].visible||!n[a].active)continue;let l=n[a].geometryIndex,h=i[l];Yt.geometry.setDrawRange(h.start,h.count),this.getMatrixAt(a,Yt.matrixWorld).premultiply(r),this.getBoundingBoxAt(l,Yt.geometry.boundingBox),this.getBoundingSphereAt(l,Yt.geometry.boundingSphere),Yt.raycast(e,El);for(let u=0,f=El.length;u<f;u++){let d=El[u];d.object=this,d.batchId=a,t.push(d)}El.length=0}Yt.material=null,Yt.geometry.index=null,Yt.geometry.attributes={},Yt.geometry.setDrawRange(0,1/0)}copy(e){return super.copy(e),this.geometry=e.geometry.clone(),this.perObjectFrustumCulled=e.perObjectFrustumCulled,this.sortObjects=e.sortObjects,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this._geometryInfo=e._geometryInfo.map(t=>({...t,boundingBox:t.boundingBox!==null?t.boundingBox.clone():null,boundingSphere:t.boundingSphere!==null?t.boundingSphere.clone():null})),this._instanceInfo=e._instanceInfo.map(t=>({...t})),this._availableInstanceIds=e._availableInstanceIds.slice(),this._availableGeometryIds=e._availableGeometryIds.slice(),this._nextIndexStart=e._nextIndexStart,this._nextVertexStart=e._nextVertexStart,this._geometryCount=e._geometryCount,this._maxInstanceCount=e._maxInstanceCount,this._maxVertexCount=e._maxVertexCount,this._maxIndexCount=e._maxIndexCount,this._geometryInitialized=e._geometryInitialized,this._multiDrawCounts=e._multiDrawCounts.slice(),this._multiDrawStarts=e._multiDrawStarts.slice(),this._indirectTexture=e._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=e._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),this._colorsTexture!==null&&(this._colorsTexture=e._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()),this}dispose(){this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null)}onBeforeRender(e,t,n,i,r){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let o=i.getIndex(),a=o===null?1:o.array.BYTES_PER_ELEMENT,c=this._instanceInfo,l=this._multiDrawStarts,h=this._multiDrawCounts,u=this._geometryInfo,f=this.perObjectFrustumCulled,d=this._indirectTexture,m=d.image.data,x=n.isArrayCamera?My:Xp;f&&!n.isArrayCamera&&(on.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse).multiply(this.matrixWorld),Xp.setFromProjectionMatrix(on,n.coordinateSystem,n.reversedDepth));let g=0;if(this.sortObjects){on.copy(this.matrixWorld).invert(),To.setFromMatrixPosition(n.matrixWorld).applyMatrix4(on),qp.set(0,0,-1).transformDirection(n.matrixWorld).transformDirection(on);for(let v=0,y=c.length;v<y;v++)if(c[v].visible&&c[v].active){let b=c[v].geometryIndex;this.getMatrixAt(v,on),this.getBoundingSphereAt(b,ts).applyMatrix4(on);let S=!1;if(f&&(S=!x.intersectsSphere(ts,n)),!S){let T=u[b],A=Sy.subVectors(ts.center,To).dot(qp);rf.push(T.start,T.count,A,v)}}let p=rf.list,_=this.customSort;_===null?p.sort(r.transparent?_y:vy):_.call(this,p,n);for(let v=0,y=p.length;v<y;v++){let b=p[v];l[g]=b.start*a,h[g]=b.count,m[g]=b.index,g++}rf.reset()}else for(let p=0,_=c.length;p<_;p++)if(c[p].visible&&c[p].active){let v=c[p].geometryIndex,y=!1;if(f&&(this.getMatrixAt(p,on),this.getBoundingSphereAt(v,ts).applyMatrix4(on),y=!x.intersectsSphere(ts,n)),!y){let b=u[v];l[g]=b.start*a,h[g]=b.count,m[g]=p,g++}}d.needsUpdate=!0,this._multiDrawCount=g,this._visibilityChanged=!1}onBeforeShadow(e,t,n,i,r,o){this.onBeforeRender(e,null,i,r,o)}},Vt=class extends Ut{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new xe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},nh=new L,ih=new L,Yp=new Ge,Ao=new gi,Cl=new Dt,of=new L,Zp=new L,Nn=class extends ot{constructor(e=new qe,t=new Vt){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)nh.fromBufferAttribute(t,i-1),ih.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=nh.distanceTo(ih);e.setAttribute("lineDistance",new Ee(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Cl.copy(n.boundingSphere),Cl.applyMatrix4(i),Cl.radius+=r,e.ray.intersectsSphere(Cl)===!1)return;Yp.copy(i).invert(),Ao.copy(e.ray).applyMatrix4(Yp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let x=d,g=m-1;x<g;x+=l){let p=h.getX(x),_=h.getX(x+1),v=Rl(this,e,Ao,c,p,_,x);v&&t.push(v)}if(this.isLineLoop){let x=h.getX(m-1),g=h.getX(d),p=Rl(this,e,Ao,c,x,g,m-1);p&&t.push(p)}}else{let d=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let x=d,g=m-1;x<g;x+=l){let p=Rl(this,e,Ao,c,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){let x=Rl(this,e,Ao,c,m-1,d,m-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Rl(s,e,t,n,i,r,o){let a=s.geometry.attributes.position;if(nh.fromBufferAttribute(a,i),ih.fromBufferAttribute(a,r),t.distanceSqToSegment(nh,ih,of,Zp)>n)return;of.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(of);if(!(l<e.near||l>e.far))return{distance:l,point:Zp.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}var $p=new L,Jp=new L,vn=class extends Nn{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)$p.fromBufferAttribute(t,i),Jp.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+$p.distanceTo(Jp);e.setAttribute("lineDistance",new Ee(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Zo=class extends Nn{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Ar=class extends Ut{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new xe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Kp=new Ge,vf=new gi,Il=new Dt,Pl=new L,$o=class extends ot{constructor(e=new qe,t=new Ar){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Il.copy(n.boundingSphere),Il.applyMatrix4(i),Il.radius+=r,e.ray.intersectsSphere(Il)===!1)return;Kp.copy(i).invert(),vf.copy(e.ray).applyMatrix4(Kp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let m=f,x=d;m<x;m++){let g=l.getX(m);Pl.fromBufferAttribute(u,g),jp(Pl,g,c,i,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let m=f,x=d;m<x;m++)Pl.fromBufferAttribute(u,m),jp(Pl,m,c,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function jp(s,e,t,n,i,r,o){let a=vf.distanceSqToPoint(s);if(a<t){let c=new L;vf.closestPointToPoint(s,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Jo=class extends It{constructor(e,t,n,i,r=Ct,o=Ct,a,c,l){super(e,t,n,i,r,o,a,c,l),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;let h=this;function u(){h.needsUpdate=!0,h._requestVideoFrameCallbackId=e.requestVideoFrameCallback(u)}"requestVideoFrameCallback"in e&&(this._requestVideoFrameCallbackId=e.requestVideoFrameCallback(u))}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),super.dispose()}},sh=class extends Jo{constructor(e,t,n,i,r,o,a,c){super({},e,t,n,i,r,o,a,c),this.isVideoFrameTexture=!0}update(){}clone(){return new this.constructor().copy(this)}setFrame(e){this.image=e,this.needsUpdate=!0}},rh=class extends It{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=zt,this.minFilter=zt,this.generateMipmaps=!1,this.needsUpdate=!0}},bs=class extends It{constructor(e,t,n,i,r,o,a,c,l,h,u,f){super(null,o,a,c,l,h,i,r,u,f),this.isCompressedTexture=!0,this.image={width:t,height:n},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}},oh=class extends bs{constructor(e,t,n,i,r,o){super(e,t,n,r,o),this.isCompressedArrayTexture=!0,this.image.depth=i,this.wrapR=en,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},ah=class extends bs{constructor(e,t,n){super(void 0,e[0].width,e[0].height,t,n,ti),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=e}},Er=class extends It{constructor(e,t,n,i,r,o,a,c,l){super(e,t,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Cr=class extends It{constructor(e,t,n=ni,i,r,o,a=zt,c=zt,l,h=us,u=1){if(h!==us&&h!==Ds)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,i,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Un(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Rr=class extends It{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ko=class s extends qe{constructor(e=1,t=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:i,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));let o=[],a=[],c=[],l=[],h=t/2,u=Math.PI/2*e,f=t,d=2*u+f,m=n*2+r,x=i+1,g=new L,p=new L;for(let _=0;_<=m;_++){let v=0,y=0,b=0,S=0;if(_<=n){let M=_/n,w=M*Math.PI/2;y=-h-e*Math.cos(w),b=e*Math.sin(w),S=-e*Math.cos(w),v=M*u}else if(_<=n+r){let M=(_-n)/r;y=-h+M*t,b=e,S=0,v=u+M*f}else{let M=(_-n-r)/n,w=M*Math.PI/2;y=h+e*Math.sin(w),b=e*Math.cos(w),S=e*Math.sin(w),v=u+f+M*u}let T=Math.max(0,Math.min(1,v/d)),A=0;_===0?A=.5/i:_===m&&(A=-.5/i);for(let M=0;M<=i;M++){let w=M/i,I=w*Math.PI*2,z=Math.sin(I),G=Math.cos(I);p.x=-b*G,p.y=y,p.z=b*z,a.push(p.x,p.y,p.z),g.set(-b*G,S,b*z),g.normalize(),c.push(g.x,g.y,g.z),l.push(w+A,T)}if(_>0){let M=(_-1)*x;for(let w=0;w<i;w++){let I=M+w,z=M+w+1,G=_*x+w,k=_*x+w+1;o.push(I,z,G),o.push(z,k,G)}}}this.setIndex(o),this.setAttribute("position",new Ee(a,3)),this.setAttribute("normal",new Ee(c,3)),this.setAttribute("uv",new Ee(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},jo=class s extends qe{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new L,h=new pe;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=n+u/t*i;l.x=e*Math.cos(d),l.y=e*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Ee(o,3)),this.setAttribute("normal",new Ee(a,3)),this.setAttribute("uv",new Ee(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Ir=class s extends qe{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],f=[],d=[],m=0,x=[],g=n/2,p=0;_(),o===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new Ee(u,3)),this.setAttribute("normal",new Ee(f,3)),this.setAttribute("uv",new Ee(d,2));function _(){let y=new L,b=new L,S=0,T=(t-e)/n;for(let A=0;A<=r;A++){let M=[],w=A/r,I=w*(t-e)+e;for(let z=0;z<=i;z++){let G=z/i,k=G*c+a,F=Math.sin(k),R=Math.cos(k);b.x=I*F,b.y=-w*n+g,b.z=I*R,u.push(b.x,b.y,b.z),y.set(F,T,R).normalize(),f.push(y.x,y.y,y.z),d.push(G,1-w),M.push(m++)}x.push(M)}for(let A=0;A<i;A++)for(let M=0;M<r;M++){let w=x[M][A],I=x[M+1][A],z=x[M+1][A+1],G=x[M][A+1];(e>0||M!==0)&&(h.push(w,I,G),S+=3),(t>0||M!==r-1)&&(h.push(I,z,G),S+=3)}l.addGroup(p,S,0),p+=S}function v(y){let b=m,S=new pe,T=new L,A=0,M=y===!0?e:t,w=y===!0?1:-1;for(let z=1;z<=i;z++)u.push(0,g*w,0),f.push(0,w,0),d.push(.5,.5),m++;let I=m;for(let z=0;z<=i;z++){let k=z/i*c+a,F=Math.cos(k),R=Math.sin(k);T.x=M*R,T.y=g*w,T.z=M*F,u.push(T.x,T.y,T.z),f.push(0,w,0),S.x=F*.5+.5,S.y=R*.5*w+.5,d.push(S.x,S.y),m++}for(let z=0;z<i;z++){let G=b+z,k=I+z;y===!0?h.push(k,k+1,G):h.push(k+1,k,G),A+=3}l.addGroup(p,A,y===!0?1:2),p+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Pr=class s extends Ir{constructor(e=1,t=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},yi=class s extends qe{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let r=[],o=[];a(i),l(n),h(),this.setAttribute("position",new Ee(r,3)),this.setAttribute("normal",new Ee(r.slice(),3)),this.setAttribute("uv",new Ee(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let v=new L,y=new L,b=new L;for(let S=0;S<t.length;S+=3)d(t[S+0],v),d(t[S+1],y),d(t[S+2],b),c(v,y,b,_)}function c(_,v,y,b){let S=b+1,T=[];for(let A=0;A<=S;A++){T[A]=[];let M=_.clone().lerp(y,A/S),w=v.clone().lerp(y,A/S),I=S-A;for(let z=0;z<=I;z++)z===0&&A===S?T[A][z]=M:T[A][z]=M.clone().lerp(w,z/I)}for(let A=0;A<S;A++)for(let M=0;M<2*(S-A)-1;M++){let w=Math.floor(M/2);M%2===0?(f(T[A][w+1]),f(T[A+1][w]),f(T[A][w])):(f(T[A][w+1]),f(T[A+1][w+1]),f(T[A+1][w]))}}function l(_){let v=new L;for(let y=0;y<r.length;y+=3)v.x=r[y+0],v.y=r[y+1],v.z=r[y+2],v.normalize().multiplyScalar(_),r[y+0]=v.x,r[y+1]=v.y,r[y+2]=v.z}function h(){let _=new L;for(let v=0;v<r.length;v+=3){_.x=r[v+0],_.y=r[v+1],_.z=r[v+2];let y=g(_)/2/Math.PI+.5,b=p(_)/Math.PI+.5;o.push(y,1-b)}m(),u()}function u(){for(let _=0;_<o.length;_+=6){let v=o[_+0],y=o[_+2],b=o[_+4],S=Math.max(v,y,b),T=Math.min(v,y,b);S>.9&&T<.1&&(v<.2&&(o[_+0]+=1),y<.2&&(o[_+2]+=1),b<.2&&(o[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function d(_,v){let y=_*3;v.x=e[y+0],v.y=e[y+1],v.z=e[y+2]}function m(){let _=new L,v=new L,y=new L,b=new L,S=new pe,T=new pe,A=new pe;for(let M=0,w=0;M<r.length;M+=9,w+=6){_.set(r[M+0],r[M+1],r[M+2]),v.set(r[M+3],r[M+4],r[M+5]),y.set(r[M+6],r[M+7],r[M+8]),S.set(o[w+0],o[w+1]),T.set(o[w+2],o[w+3]),A.set(o[w+4],o[w+5]),b.copy(_).add(v).add(y).divideScalar(3);let I=g(b);x(S,w+0,_,I),x(T,w+2,v,I),x(A,w+4,y,I)}}function x(_,v,y,b){b<0&&_.x===1&&(o[v]=_.x-1),y.x===0&&y.z===0&&(o[v]=b/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.details)}},Qo=class s extends yi{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},Dl=new L,Ll=new L,af=new L,Ul=new Ln,ea=class extends qe{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),r=Math.cos(hs*t),o=e.getIndex(),a=e.getAttribute("position"),c=o?o.count:a.count,l=[0,0,0],h=["a","b","c"],u=new Array(3),f={},d=[];for(let m=0;m<c;m+=3){o?(l[0]=o.getX(m),l[1]=o.getX(m+1),l[2]=o.getX(m+2)):(l[0]=m,l[1]=m+1,l[2]=m+2);let{a:x,b:g,c:p}=Ul;if(x.fromBufferAttribute(a,l[0]),g.fromBufferAttribute(a,l[1]),p.fromBufferAttribute(a,l[2]),Ul.getNormal(af),u[0]=`${Math.round(x.x*i)},${Math.round(x.y*i)},${Math.round(x.z*i)}`,u[1]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,u[2]=`${Math.round(p.x*i)},${Math.round(p.y*i)},${Math.round(p.z*i)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let _=0;_<3;_++){let v=(_+1)%3,y=u[_],b=u[v],S=Ul[h[_]],T=Ul[h[v]],A=`${y}_${b}`,M=`${b}_${y}`;M in f&&f[M]?(af.dot(f[M].normal)<=r&&(d.push(S.x,S.y,S.z),d.push(T.x,T.y,T.z)),f[M]=null):A in f||(f[A]={index0:l[_],index1:l[v],normal:af.clone()})}}for(let m in f)if(f[m]){let{index0:x,index1:g}=f[m];Dl.fromBufferAttribute(a,x),Ll.fromBufferAttribute(a,g),d.push(Dl.x,Dl.y,Dl.z),d.push(Ll.x,Ll.y,Ll.z)}this.setAttribute("position",new Ee(d,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},hn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(r-1);let h=n[i],f=n[i+1]-h,d=(o-h)/f;return(i+d)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),c=t||(o.isVector2?new pe:new L);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new L,i=[],r=[],o=[],a=new L,c=new Ge;for(let d=0;d<=e;d++){let m=d/e;i[d]=this.getTangentAt(m,new L)}r[0]=new L,o[0]=new L;let l=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(Xe(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,m))}o[d].crossVectors(i[d],r[d])}if(t===!0){let d=Math.acos(Xe(r[0].dot(r[e]),-1,1));d/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let m=1;m<=e;m++)r[m].applyMatrix4(c.makeRotationAxis(i[m],d*m)),o[m].crossVectors(i[m],r[m])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Ms=class extends hn{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new pe){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ta=class extends Ms{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Ad(){let s=0,e=0,t=0,n=0;function i(r,o,a,c){s=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){i(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,i(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return s+e*r+t*o+n*a}}}var Fl=new L,cf=new Ad,lf=new Ad,hf=new Ad,na=class extends hn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new L){let n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=i[(a-1)%r]:(Fl.subVectors(i[0],i[1]).add(i[0]),l=Fl);let u=i[a%r],f=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(Fl.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Fl),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),cf.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,m,x,g),lf.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,m,x,g),hf.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,m,x,g)}else this.curveType==="catmullrom"&&(cf.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),lf.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),hf.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(cf.calc(c),lf.calc(c),hf.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new L().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Qp(s,e,t,n,i){let r=(n-e)*.5,o=(i-t)*.5,a=s*s,c=s*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*s+t}function Ty(s,e){let t=1-s;return t*t*e}function Ay(s,e){return 2*(1-s)*s*e}function Ey(s,e){return s*s*e}function Do(s,e,t,n){return Ty(s,e)+Ay(s,t)+Ey(s,n)}function Cy(s,e){let t=1-s;return t*t*t*e}function Ry(s,e){let t=1-s;return 3*t*t*s*e}function Iy(s,e){return 3*(1-s)*s*s*e}function Py(s,e){return s*s*s*e}function Lo(s,e,t,n,i){return Cy(s,e)+Ry(s,t)+Iy(s,n)+Py(s,i)}var Dr=class extends hn{constructor(e=new pe,t=new pe,n=new pe,i=new pe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new pe){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Lo(e,i.x,r.x,o.x,a.x),Lo(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ia=class extends hn{constructor(e=new L,t=new L,n=new L,i=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new L){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Lo(e,i.x,r.x,o.x,a.x),Lo(e,i.y,r.y,o.y,a.y),Lo(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Lr=class extends hn{constructor(e=new pe,t=new pe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new pe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new pe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},sa=class extends hn{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ur=class extends hn{constructor(e=new pe,t=new pe,n=new pe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new pe){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Do(e,i.x,r.x,o.x),Do(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Fr=class extends hn{constructor(e=new L,t=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new L){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Do(e,i.x,r.x,o.x),Do(e,i.y,r.y,o.y),Do(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Nr=class extends hn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new pe){let n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,c=i[o===0?o:o-1],l=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(Qp(a,c.x,l.x,h.x,u.x),Qp(a,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new pe().fromArray(i))}return this}},ch=Object.freeze({__proto__:null,ArcCurve:ta,CatmullRomCurve3:na,CubicBezierCurve:Dr,CubicBezierCurve3:ia,EllipseCurve:Ms,LineCurve:Lr,LineCurve3:sa,QuadraticBezierCurve:Ur,QuadraticBezierCurve3:Fr,SplineCurve:Nr}),ra=class extends hn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ch[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new ch[i.type]().fromJSON(i))}return this}},Ss=class extends ra{constructor(e){super(),this.type="Path",this.currentPoint=new pe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Lr(this.currentPoint.clone(),new pe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new Ur(this.currentPoint.clone(),new pe(e,t),new pe(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,o){let a=new Dr(this.currentPoint.clone(),new pe(e,t),new pe(n,i),new pe(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Nr(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,i,r,o),this}absarc(e,t,n,i,r,o){return this.absellipse(e,t,n,n,i,r,o),this}ellipse(e,t,n,i,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,i,r,o,a,c),this}absellipse(e,t,n,i,r,o,a,c){let l=new Ms(e,t,n,i,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Yn=class extends Ss{constructor(e){super(e),this.uuid=mn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new Ss().fromJSON(i))}return this}};function Dy(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length,r=f0(s,0,i,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=Oy(s,e,r,t)),s.length>80*t){a=1/0,c=1/0;let h=-1/0,u=-1/0;for(let f=t;f<i;f+=t){let d=s[f],m=s[f+1];d<a&&(a=d),m<c&&(c=m),d>h&&(h=d),m>u&&(u=m)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return oa(r,o,t,a,c,l,0),o}function f0(s,e,t,n,i){let r;if(i===Zy(s,e,t,n)>0)for(let o=e;o<t;o+=n)r=em(o/n|0,s[o],s[o+1],r);else for(let o=t-n;o>=e;o-=n)r=em(o/n|0,s[o],s[o+1],r);return r&&Or(r,r.next)&&(ca(r),r=r.next),r}function ws(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(Or(t,t.next)||bt(t.prev,t,t.next)===0)){if(ca(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function oa(s,e,t,n,i,r,o){if(!s)return;!o&&r&&Gy(s,n,i,r);let a=s;for(;s.prev!==s.next;){let c=s.prev,l=s.next;if(r?Uy(s,n,i,r):Ly(s)){e.push(c.i,s.i,l.i),ca(s),s=l.next,a=l.next;continue}if(s=l,s===a){o?o===1?(s=Fy(ws(s),e),oa(s,e,t,n,i,r,2)):o===2&&Ny(s,e,t,n,i,r):oa(ws(s),e,t,n,i,r,1);break}}}function Ly(s){let e=s.prev,t=s,n=s.next;if(bt(e,t,n)>=0)return!1;let i=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,h=Math.min(i,r,o),u=Math.min(a,c,l),f=Math.max(i,r,o),d=Math.max(a,c,l),m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=f&&m.y>=u&&m.y<=d&&Ro(i,a,r,c,o,l,m.x,m.y)&&bt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Uy(s,e,t,n){let i=s.prev,r=s,o=s.next;if(bt(i,r,o)>=0)return!1;let a=i.x,c=r.x,l=o.x,h=i.y,u=r.y,f=o.y,d=Math.min(a,c,l),m=Math.min(h,u,f),x=Math.max(a,c,l),g=Math.max(h,u,f),p=_f(d,m,e,t,n),_=_f(x,g,e,t,n),v=s.prevZ,y=s.nextZ;for(;v&&v.z>=p&&y&&y.z<=_;){if(v.x>=d&&v.x<=x&&v.y>=m&&v.y<=g&&v!==i&&v!==o&&Ro(a,h,c,u,l,f,v.x,v.y)&&bt(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=d&&y.x<=x&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&Ro(a,h,c,u,l,f,y.x,y.y)&&bt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=p;){if(v.x>=d&&v.x<=x&&v.y>=m&&v.y<=g&&v!==i&&v!==o&&Ro(a,h,c,u,l,f,v.x,v.y)&&bt(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=d&&y.x<=x&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&Ro(a,h,c,u,l,f,y.x,y.y)&&bt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Fy(s,e){let t=s;do{let n=t.prev,i=t.next.next;!Or(n,i)&&p0(n,t,t.next,i)&&aa(n,i)&&aa(i,n)&&(e.push(n.i,t.i,i.i),ca(t),ca(t.next),t=s=i),t=t.next}while(t!==s);return ws(t)}function Ny(s,e,t,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Xy(o,a)){let c=m0(o,a);o=ws(o,o.next),c=ws(c,c.next),oa(o,e,t,n,i,r,0),oa(c,e,t,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function Oy(s,e,t,n){let i=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,c=r<o-1?e[r+1]*n:s.length,l=f0(s,a,c,n,!1);l===l.next&&(l.steiner=!0),i.push(Wy(l))}i.sort(By);for(let r=0;r<i.length;r++)t=ky(i[r],t);return t}function By(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function ky(s,e){let t=zy(s,e);if(!t)return e;let n=m0(t,s);return ws(n,n.next),ws(t,t.next)}function zy(s,e){let t=e,n=s.x,i=s.y,r=-1/0,o;if(Or(s,t))return t;do{if(Or(s,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let u=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=c&&n!==t.x&&d0(i<l?n:r,i,c,l,i<l?r:n,i,t.x,t.y)){let u=Math.abs(i-t.y)/(n-t.x);aa(t,s)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&Vy(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function Vy(s,e){return bt(s.prev,s,e.prev)<0&&bt(e.next,s,s.next)<0}function Gy(s,e,t,n){let i=s;do i.z===0&&(i.z=_f(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Hy(i)}function Hy(s){let e,t=1;do{let n=s,i;s=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,c--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,t*=2}while(e>1);return s}function _f(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function Wy(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function d0(s,e,t,n,i,r,o,a){return(i-o)*(e-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(i-o)*(n-a)}function Ro(s,e,t,n,i,r,o,a){return!(s===o&&e===a)&&d0(s,e,t,n,i,r,o,a)}function Xy(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!qy(s,e)&&(aa(s,e)&&aa(e,s)&&Yy(s,e)&&(bt(s.prev,s,e.prev)||bt(s,e.prev,e))||Or(s,e)&&bt(s.prev,s,s.next)>0&&bt(e.prev,e,e.next)>0)}function bt(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function Or(s,e){return s.x===e.x&&s.y===e.y}function p0(s,e,t,n){let i=Ol(bt(s,e,t)),r=Ol(bt(s,e,n)),o=Ol(bt(t,n,s)),a=Ol(bt(t,n,e));return!!(i!==r&&o!==a||i===0&&Nl(s,t,e)||r===0&&Nl(s,n,e)||o===0&&Nl(t,s,n)||a===0&&Nl(t,e,n))}function Nl(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function Ol(s){return s>0?1:s<0?-1:0}function qy(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&p0(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function aa(s,e){return bt(s.prev,s,s.next)<0?bt(s,e,s.next)>=0&&bt(s,s.prev,e)>=0:bt(s,e,s.prev)<0||bt(s,s.next,e)<0}function Yy(s,e){let t=s,n=!1,i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function m0(s,e){let t=bf(s.i,s.x,s.y),n=bf(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function em(s,e,t,n){let i=bf(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function ca(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function bf(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Zy(s,e,t,n){let i=0;for(let r=e,o=t-n;r<t;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var Mf=class{static triangulate(e,t,n=2){return Dy(e,t,n)}},Tn=class s{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];tm(e),nm(n,e);let o=e.length;t.forEach(tm);for(let c=0;c<t.length;c++)i.push(o),o+=t[c].length,nm(n,t[c]);let a=Mf.triangulate(n,i);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function tm(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function nm(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var la=class s extends qe{constructor(e=new Yn([new pe(.5,.5),new pe(-.5,.5),new pe(-.5,-.5),new pe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new Ee(i,3)),this.setAttribute("uv",new Ee(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:$y,v,y=!1,b,S,T,A;p&&(v=p.getSpacedPoints(h),y=!0,f=!1,b=p.computeFrenetFrames(h,!1),S=new L,T=new L,A=new L),f||(g=0,d=0,m=0,x=0);let M=a.extractPoints(l),w=M.shape,I=M.holes;if(!Tn.isClockWise(w)){w=w.reverse();for(let V=0,q=I.length;V<q;V++){let j=I[V];Tn.isClockWise(j)&&(I[V]=j.reverse())}}function G(V){let j=10000000000000001e-36,Q=V[0];for(let fe=1;fe<=V.length;fe++){let ge=fe%V.length,ye=V[ge],ke=ye.x-Q.x,Le=ye.y-Q.y,D=ke*ke+Le*Le,E=Math.max(Math.abs(ye.x),Math.abs(ye.y),Math.abs(Q.x),Math.abs(Q.y)),$=j*E*E;if(D<=$){V.splice(ge,1),fe--;continue}Q=ye}}G(w),I.forEach(G);let k=I.length,F=w;for(let V=0;V<k;V++){let q=I[V];w=w.concat(q)}function R(V,q,j){return q||console.error("THREE.ExtrudeGeometry: vec does not exist"),V.clone().addScaledVector(q,j)}let B=w.length;function U(V,q,j){let Q,fe,ge,ye=V.x-q.x,ke=V.y-q.y,Le=j.x-V.x,D=j.y-V.y,E=ye*ye+ke*ke,$=ye*D-ke*Le;if(Math.abs($)>Number.EPSILON){let re=Math.sqrt(E),de=Math.sqrt(Le*Le+D*D),ce=q.x-ke/re,Ie=q.y+ye/re,be=j.x-D/de,Pe=j.y+Le/de,De=((be-ce)*D-(Pe-Ie)*Le)/(ye*D-ke*Le);Q=ce+ye*De-V.x,fe=Ie+ke*De-V.y;let ve=Q*Q+fe*fe;if(ve<=2)return new pe(Q,fe);ge=Math.sqrt(ve/2)}else{let re=!1;ye>Number.EPSILON?Le>Number.EPSILON&&(re=!0):ye<-Number.EPSILON?Le<-Number.EPSILON&&(re=!0):Math.sign(ke)===Math.sign(D)&&(re=!0),re?(Q=-ke,fe=ye,ge=Math.sqrt(E)):(Q=ye,fe=ke,ge=Math.sqrt(E/2))}return new pe(Q/ge,fe/ge)}let X=[];for(let V=0,q=F.length,j=q-1,Q=V+1;V<q;V++,j++,Q++)j===q&&(j=0),Q===q&&(Q=0),X[V]=U(F[V],F[j],F[Q]);let te=[],W,ie=X.concat();for(let V=0,q=k;V<q;V++){let j=I[V];W=[];for(let Q=0,fe=j.length,ge=fe-1,ye=Q+1;Q<fe;Q++,ge++,ye++)ge===fe&&(ge=0),ye===fe&&(ye=0),W[Q]=U(j[Q],j[ge],j[ye]);te.push(W),ie=ie.concat(W)}let he;if(g===0)he=Tn.triangulateShape(F,I);else{let V=[],q=[];for(let j=0;j<g;j++){let Q=j/g,fe=d*Math.cos(Q*Math.PI/2),ge=m*Math.sin(Q*Math.PI/2)+x;for(let ye=0,ke=F.length;ye<ke;ye++){let Le=R(F[ye],X[ye],ge);ee(Le.x,Le.y,-fe),Q===0&&V.push(Le)}for(let ye=0,ke=k;ye<ke;ye++){let Le=I[ye];W=te[ye];let D=[];for(let E=0,$=Le.length;E<$;E++){let re=R(Le[E],W[E],ge);ee(re.x,re.y,-fe),Q===0&&D.push(re)}Q===0&&q.push(D)}}he=Tn.triangulateShape(V,q)}let K=he.length,ne=m+x;for(let V=0;V<B;V++){let q=f?R(w[V],ie[V],ne):w[V];y?(T.copy(b.normals[0]).multiplyScalar(q.x),S.copy(b.binormals[0]).multiplyScalar(q.y),A.copy(v[0]).add(T).add(S),ee(A.x,A.y,A.z)):ee(q.x,q.y,0)}for(let V=1;V<=h;V++)for(let q=0;q<B;q++){let j=f?R(w[q],ie[q],ne):w[q];y?(T.copy(b.normals[V]).multiplyScalar(j.x),S.copy(b.binormals[V]).multiplyScalar(j.y),A.copy(v[V]).add(T).add(S),ee(A.x,A.y,A.z)):ee(j.x,j.y,u/h*V)}for(let V=g-1;V>=0;V--){let q=V/g,j=d*Math.cos(q*Math.PI/2),Q=m*Math.sin(q*Math.PI/2)+x;for(let fe=0,ge=F.length;fe<ge;fe++){let ye=R(F[fe],X[fe],Q);ee(ye.x,ye.y,u+j)}for(let fe=0,ge=I.length;fe<ge;fe++){let ye=I[fe];W=te[fe];for(let ke=0,Le=ye.length;ke<Le;ke++){let D=R(ye[ke],W[ke],Q);y?ee(D.x,D.y+v[h-1].y,v[h-1].x+j):ee(D.x,D.y,u+j)}}}N(),O();function N(){let V=i.length/3;if(f){let q=0,j=B*q;for(let Q=0;Q<K;Q++){let fe=he[Q];oe(fe[2]+j,fe[1]+j,fe[0]+j)}q=h+g*2,j=B*q;for(let Q=0;Q<K;Q++){let fe=he[Q];oe(fe[0]+j,fe[1]+j,fe[2]+j)}}else{for(let q=0;q<K;q++){let j=he[q];oe(j[2],j[1],j[0])}for(let q=0;q<K;q++){let j=he[q];oe(j[0]+B*h,j[1]+B*h,j[2]+B*h)}}n.addGroup(V,i.length/3-V,0)}function O(){let V=i.length/3,q=0;Y(F,q),q+=F.length;for(let j=0,Q=I.length;j<Q;j++){let fe=I[j];Y(fe,q),q+=fe.length}n.addGroup(V,i.length/3-V,1)}function Y(V,q){let j=V.length;for(;--j>=0;){let Q=j,fe=j-1;fe<0&&(fe=V.length-1);for(let ge=0,ye=h+g*2;ge<ye;ge++){let ke=B*ge,Le=B*(ge+1),D=q+Q+ke,E=q+fe+ke,$=q+fe+Le,re=q+Q+Le;ue(D,E,$,re)}}}function ee(V,q,j){c.push(V),c.push(q),c.push(j)}function oe(V,q,j){le(V),le(q),le(j);let Q=i.length/3,fe=_.generateTopUV(n,i,Q-3,Q-2,Q-1);P(fe[0]),P(fe[1]),P(fe[2])}function ue(V,q,j,Q){le(V),le(q),le(Q),le(q),le(j),le(Q);let fe=i.length/3,ge=_.generateSideWallUV(n,i,fe-6,fe-3,fe-2,fe-1);P(ge[0]),P(ge[1]),P(ge[3]),P(ge[1]),P(ge[2]),P(ge[3])}function le(V){i.push(c[V*3+0]),i.push(c[V*3+1]),i.push(c[V*3+2])}function P(V){r.push(V.x),r.push(V.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Jy(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new ch[i.type]().fromJSON(i)),new s(n,e.options)}},$y={generateTopUV:function(s,e,t,n,i){let r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[i*3],h=e[i*3+1];return[new pe(r,o),new pe(a,c),new pe(l,h)]},generateSideWallUV:function(s,e,t,n,i,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[i*3],d=e[i*3+1],m=e[i*3+2],x=e[r*3],g=e[r*3+1],p=e[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new pe(o,1-c),new pe(l,1-u),new pe(f,1-m),new pe(x,1-p)]:[new pe(a,1-c),new pe(h,1-u),new pe(d,1-m),new pe(g,1-p)]}};function Jy(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var ha=class s extends yi{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},ua=class s extends qe{constructor(e=[new pe(0,-.5),new pe(.5,0),new pe(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=Xe(i,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/t,u=new L,f=new pe,d=new L,m=new L,x=new L,g=0,p=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:g=e[_+1].x-e[_].x,p=e[_+1].y-e[_].y,d.x=p*1,d.y=-g,d.z=p*0,x.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:c.push(x.x,x.y,x.z);break;default:g=e[_+1].x-e[_].x,p=e[_+1].y-e[_].y,d.x=p*1,d.y=-g,d.z=p*0,m.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),c.push(d.x,d.y,d.z),x.copy(m)}for(let _=0;_<=t;_++){let v=n+_*h*i,y=Math.sin(v),b=Math.cos(v);for(let S=0;S<=e.length-1;S++){u.x=e[S].x*y,u.y=e[S].y,u.z=e[S].x*b,o.push(u.x,u.y,u.z),f.x=_/t,f.y=S/(e.length-1),a.push(f.x,f.y);let T=c[3*S+0]*y,A=c[3*S+1],M=c[3*S+0]*b;l.push(T,A,M)}}for(let _=0;_<t;_++)for(let v=0;v<e.length-1;v++){let y=v+_*e.length,b=y,S=y+e.length,T=y+e.length+1,A=y+1;r.push(b,S,A),r.push(T,A,S)}this.setIndex(r),this.setAttribute("position",new Ee(o,3)),this.setAttribute("uv",new Ee(a,2)),this.setAttribute("normal",new Ee(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}},Br=class s extends yi{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},Ts=class s extends qe{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(i),l=a+1,h=c+1,u=e/a,f=t/c,d=[],m=[],x=[],g=[];for(let p=0;p<h;p++){let _=p*f-o;for(let v=0;v<l;v++){let y=v*u-r;m.push(y,-_,0),x.push(0,0,1),g.push(v/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let _=0;_<a;_++){let v=_+l*p,y=_+l*(p+1),b=_+1+l*(p+1),S=_+1+l*p;d.push(v,y,S),d.push(y,b,S)}this.setIndex(d),this.setAttribute("position",new Ee(m,3)),this.setAttribute("normal",new Ee(x,3)),this.setAttribute("uv",new Ee(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},fa=class s extends qe{constructor(e=.5,t=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);let a=[],c=[],l=[],h=[],u=e,f=(t-e)/i,d=new L,m=new pe;for(let x=0;x<=i;x++){for(let g=0;g<=n;g++){let p=r+g/n*o;d.x=u*Math.cos(p),d.y=u*Math.sin(p),c.push(d.x,d.y,d.z),l.push(0,0,1),m.x=(d.x/t+1)/2,m.y=(d.y/t+1)/2,h.push(m.x,m.y)}u+=f}for(let x=0;x<i;x++){let g=x*(n+1);for(let p=0;p<n;p++){let _=p+g,v=_,y=_+n+1,b=_+n+2,S=_+1;a.push(v,y,S),a.push(y,b,S)}}this.setIndex(a),this.setAttribute("position",new Ee(c,3)),this.setAttribute("normal",new Ee(l,3)),this.setAttribute("uv",new Ee(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},da=class s extends qe{constructor(e=new Yn([new pe(0,.5),new pe(-.5,-.5),new pe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],r=[],o=[],a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new Ee(i,3)),this.setAttribute("normal",new Ee(r,3)),this.setAttribute("uv",new Ee(o,2));function l(h){let u=i.length/3,f=h.extractPoints(t),d=f.shape,m=f.holes;Tn.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,p=m.length;g<p;g++){let _=m[g];Tn.isClockWise(_)===!0&&(m[g]=_.reverse())}let x=Tn.triangulateShape(d,m);for(let g=0,p=m.length;g<p;g++){let _=m[g];d=d.concat(_)}for(let g=0,p=d.length;g<p;g++){let _=d[g];i.push(_.x,_.y,0),r.push(0,0,1),o.push(_.x,_.y)}for(let g=0,p=x.length;g<p;g++){let _=x[g],v=_[0]+u,y=_[1]+u,b=_[2]+u;n.push(v,y,b),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Ky(t,e)}static fromJSON(e,t){let n=[];for(let i=0,r=e.shapes.length;i<r;i++){let o=t[e.shapes[i]];n.push(o)}return new s(n,e.curveSegments)}};function Ky(s,e){if(e.shapes=[],Array.isArray(s))for(let t=0,n=s.length;t<n;t++){let i=s[t];e.shapes.push(i.uuid)}else e.shapes.push(s.uuid);return e}var zi=class s extends qe{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new L,f=new L,d=[],m=[],x=[],g=[];for(let p=0;p<=n;p++){let _=[],v=p/n,y=0;p===0&&o===0?y=.5/t:p===n&&c===Math.PI&&(y=-.5/t);for(let b=0;b<=t;b++){let S=b/t;u.x=-e*Math.cos(i+S*r)*Math.sin(o+v*a),u.y=e*Math.cos(o+v*a),u.z=e*Math.sin(i+S*r)*Math.sin(o+v*a),m.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),g.push(S+y,1-v),_.push(l++)}h.push(_)}for(let p=0;p<n;p++)for(let _=0;_<t;_++){let v=h[p][_+1],y=h[p][_],b=h[p+1][_],S=h[p+1][_+1];(p!==0||o>0)&&d.push(v,y,S),(p!==n-1||c<Math.PI)&&d.push(y,b,S)}this.setIndex(d),this.setAttribute("position",new Ee(m,3)),this.setAttribute("normal",new Ee(x,3)),this.setAttribute("uv",new Ee(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},pa=class s extends yi{constructor(e=1,t=0){let n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],i=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,i,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},ma=class s extends qe{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let o=[],a=[],c=[],l=[],h=new L,u=new L,f=new L;for(let d=0;d<=n;d++)for(let m=0;m<=i;m++){let x=m/i*r,g=d/n*Math.PI*2;u.x=(e+t*Math.cos(g))*Math.cos(x),u.y=(e+t*Math.cos(g))*Math.sin(x),u.z=t*Math.sin(g),a.push(u.x,u.y,u.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(m/i),l.push(d/n)}for(let d=1;d<=n;d++)for(let m=1;m<=i;m++){let x=(i+1)*d+m-1,g=(i+1)*(d-1)+m-1,p=(i+1)*(d-1)+m,_=(i+1)*d+m;o.push(x,g,_),o.push(g,p,_)}this.setIndex(o),this.setAttribute("position",new Ee(a,3)),this.setAttribute("normal",new Ee(c,3)),this.setAttribute("uv",new Ee(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},ga=class s extends qe{constructor(e=1,t=.4,n=64,i=8,r=2,o=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:i,p:r,q:o},n=Math.floor(n),i=Math.floor(i);let a=[],c=[],l=[],h=[],u=new L,f=new L,d=new L,m=new L,x=new L,g=new L,p=new L;for(let v=0;v<=n;++v){let y=v/n*r*Math.PI*2;_(y,r,o,e,d),_(y+.01,r,o,e,m),g.subVectors(m,d),p.addVectors(m,d),x.crossVectors(g,p),p.crossVectors(x,g),x.normalize(),p.normalize();for(let b=0;b<=i;++b){let S=b/i*Math.PI*2,T=-t*Math.cos(S),A=t*Math.sin(S);u.x=d.x+(T*p.x+A*x.x),u.y=d.y+(T*p.y+A*x.y),u.z=d.z+(T*p.z+A*x.z),c.push(u.x,u.y,u.z),f.subVectors(u,d).normalize(),l.push(f.x,f.y,f.z),h.push(v/n),h.push(b/i)}}for(let v=1;v<=n;v++)for(let y=1;y<=i;y++){let b=(i+1)*(v-1)+(y-1),S=(i+1)*v+(y-1),T=(i+1)*v+y,A=(i+1)*(v-1)+y;a.push(b,S,A),a.push(S,T,A)}this.setIndex(a),this.setAttribute("position",new Ee(c,3)),this.setAttribute("normal",new Ee(l,3)),this.setAttribute("uv",new Ee(h,2));function _(v,y,b,S,T){let A=Math.cos(v),M=Math.sin(v),w=b/y*v,I=Math.cos(w);T.x=S*(2+I)*.5*A,T.y=S*(2+I)*M*.5,T.z=S*Math.sin(w)*.5}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},xa=class s extends qe{constructor(e=new Fr(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new L,c=new L,l=new pe,h=new L,u=[],f=[],d=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new Ee(u,3)),this.setAttribute("normal",new Ee(f,3)),this.setAttribute("uv",new Ee(d,2));function x(){for(let v=0;v<t;v++)g(v);g(r===!1?t:0),_(),p()}function g(v){h=e.getPointAt(v/t,h);let y=o.normals[v],b=o.binormals[v];for(let S=0;S<=i;S++){let T=S/i*Math.PI*2,A=Math.sin(T),M=-Math.cos(T);c.x=M*y.x+A*b.x,c.y=M*y.y+A*b.y,c.z=M*y.z+A*b.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function p(){for(let v=1;v<=t;v++)for(let y=1;y<=i;y++){let b=(i+1)*(v-1)+(y-1),S=(i+1)*v+(y-1),T=(i+1)*v+y,A=(i+1)*(v-1)+y;m.push(b,S,A),m.push(S,T,A)}}function _(){for(let v=0;v<=t;v++)for(let y=0;y<=i;y++)l.x=v/t,l.y=y/i,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new s(new ch[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},ya=class extends qe{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,i=new L,r=new L;if(e.index!==null){let o=e.attributes.position,a=e.index,c=e.groups;c.length===0&&(c=[{start:0,count:a.count,materialIndex:0}]);for(let l=0,h=c.length;l<h;++l){let u=c[l],f=u.start,d=u.count;for(let m=f,x=f+d;m<x;m+=3)for(let g=0;g<3;g++){let p=a.getX(m+g),_=a.getX(m+(g+1)%3);i.fromBufferAttribute(o,p),r.fromBufferAttribute(o,_),im(i,r,n)===!0&&(t.push(i.x,i.y,i.z),t.push(r.x,r.y,r.z))}}}else{let o=e.attributes.position;for(let a=0,c=o.count/3;a<c;a++)for(let l=0;l<3;l++){let h=3*a+l,u=3*a+(l+1)%3;i.fromBufferAttribute(o,h),r.fromBufferAttribute(o,u),im(i,r,n)===!0&&(t.push(i.x,i.y,i.z),t.push(r.x,r.y,r.z))}}this.setAttribute("position",new Ee(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function im(s,e,t){let n=`${s.x},${s.y},${s.z}-${e.x},${e.y},${e.z}`,i=`${e.x},${e.y},${e.z}-${s.x},${s.y},${s.z}`;return t.has(n)===!0||t.has(i)===!0?!1:(t.add(n),t.add(i),!0)}var sm=Object.freeze({__proto__:null,BoxGeometry:Oi,CapsuleGeometry:Ko,CircleGeometry:jo,ConeGeometry:Pr,CylinderGeometry:Ir,DodecahedronGeometry:Qo,EdgesGeometry:ea,ExtrudeGeometry:la,IcosahedronGeometry:ha,LatheGeometry:ua,OctahedronGeometry:Br,PlaneGeometry:Ts,PolyhedronGeometry:yi,RingGeometry:fa,ShapeGeometry:da,SphereGeometry:zi,TetrahedronGeometry:pa,TorusGeometry:ma,TorusKnotGeometry:ga,TubeGeometry:xa,WireframeGeometry:ya}),va=class extends Ut{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new xe(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}},_a=class extends Ft{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},kr=class extends Ut{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_i,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ln,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ba=class extends kr{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new pe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Xe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new xe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new xe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new xe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Ma=class extends Ut{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new xe(16777215),this.specular=new xe(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_i,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ln,this.combine=Yr,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Sa=class extends Ut{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new xe(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_i,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},wa=class extends Ut{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_i,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}},On=class extends Ut{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_i,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ln,this.combine=Yr,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},zr=class extends Ut{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ud,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Vr=class extends Ut{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Ta=class extends Ut{constructor(e){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new xe(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_i,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={MATCAP:""},this.color.copy(e.color),this.matcap=e.matcap,this.map=e.map,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.flatShading=e.flatShading,this.fog=e.fog,this}},Aa=class extends Vt{constructor(e){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}};function ls(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function g0(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function x0(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Sf(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let c=0;c!==e;++c)i[o++]=s[a+c]}return i}function Ed(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}function jy(s,e,t,n,i=30){let r=s.clone();r.name=e;let o=[];for(let c=0;c<r.tracks.length;++c){let l=r.tracks[c],h=l.getValueSize(),u=[],f=[];for(let d=0;d<l.times.length;++d){let m=l.times[d]*i;if(!(m<t||m>=n)){u.push(l.times[d]);for(let x=0;x<h;++x)f.push(l.values[d*h+x])}}u.length!==0&&(l.times=ls(u,l.times.constructor),l.values=ls(f,l.values.constructor),o.push(l))}r.tracks=o;let a=1/0;for(let c=0;c<r.tracks.length;++c)a>r.tracks[c].times[0]&&(a=r.tracks[c].times[0]);for(let c=0;c<r.tracks.length;++c)r.tracks[c].shift(-1*a);return r.resetDuration(),r}function Qy(s,e=0,t=s,n=30){n<=0&&(n=30);let i=t.tracks.length,r=e/n;for(let o=0;o<i;++o){let a=t.tracks[o],c=a.ValueTypeName;if(c==="bool"||c==="string")continue;let l=s.tracks.find(function(p){return p.name===a.name&&p.ValueTypeName===c});if(l===void 0)continue;let h=0,u=a.getValueSize();a.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(h=u/3);let f=0,d=l.getValueSize();l.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(f=d/3);let m=a.times.length-1,x;if(r<=a.times[0]){let p=h,_=u-h;x=a.values.slice(p,_)}else if(r>=a.times[m]){let p=m*u+h,_=p+u-h;x=a.values.slice(p,_)}else{let p=a.createInterpolant(),_=h,v=u-h;p.evaluate(r),x=p.resultBuffer.slice(_,v)}c==="quaternion"&&new Ht().fromArray(x).normalize().conjugate().toArray(x);let g=l.times.length;for(let p=0;p<g;++p){let _=p*d+f;if(c==="quaternion")Ht.multiplyQuaternionsFlat(l.values,_,x,0,l.values,_);else{let v=d-f*2;for(let y=0;y<v;++y)l.values[_+y]-=x[y]}}}return s.blendMode=uu,s}var lh=class{static convertArray(e,t){return ls(e,t)}static isTypedArray(e){return g0(e)}static getKeyframeOrder(e){return x0(e)}static sortedArray(e,t,n){return Sf(e,t,n)}static flattenJSON(e,t,n,i){Ed(e,t,n,i)}static subclip(e,t,n,i,r=30){return jy(e,t,n,i,r)}static makeClipAdditive(e,t=0,n=e,i=30){return Qy(e,t,n,i)}},Vi=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ea=class extends Vi{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Di,endingEnd:Di}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,a=i[r],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Li:r=e,a=2*t-n;break;case mr:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Li:o=e,c=2*n-t;break;case mr:o=1,c=n+i[1]-i[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-t)/(i-t),x=m*m,g=x*m,p=-f*g+2*f*x-f*m,_=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*m+1,v=(-1-d)*g+(1.5+d)*x+.5*m,y=d*g-d*x;for(let b=0;b!==a;++b)r[b]=p*o[h+b]+_*o[l+b]+v*o[c+b]+y*o[u+b];return r}},Gr=class extends Vi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(i-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},Ca=class extends Vi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},sn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ls(t,this.TimeBufferType),this.values=ls(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ls(e.times,Array),values:ls(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ca(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Gr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ea(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case pr:t=this.InterpolantFactoryMethodDiscrete;break;case No:t=this.InterpolantFactoryMethodLinear;break;case Io:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return pr;case this.InterpolantFactoryMethodLinear:return No;case this.InterpolantFactoryMethodSmooth:return Io}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(i!==void 0&&g0(i))for(let a=0,c=i.length;a!==c;++a){let l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Io,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(i)c=!0;else{let u=a*n,f=u-n,d=u+n;for(let m=0;m!==n;++m){let x=t[u+m];if(x!==t[f+m]||x!==t[d+m]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};sn.prototype.ValueTypeName="";sn.prototype.TimeBufferType=Float32Array;sn.prototype.ValueBufferType=Float32Array;sn.prototype.DefaultInterpolation=No;var Kn=class extends sn{constructor(e,t,n){super(e,t,n)}};Kn.prototype.ValueTypeName="bool";Kn.prototype.ValueBufferType=Array;Kn.prototype.DefaultInterpolation=pr;Kn.prototype.InterpolantFactoryMethodLinear=void 0;Kn.prototype.InterpolantFactoryMethodSmooth=void 0;var Hr=class extends sn{constructor(e,t,n,i){super(e,t,n,i)}};Hr.prototype.ValueTypeName="color";var Gi=class extends sn{constructor(e,t,n,i){super(e,t,n,i)}};Gi.prototype.ValueTypeName="number";var Ra=class extends Vi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(i-t),l=e*a;for(let h=l+a;l!==h;l+=4)Ht.slerpFlat(r,0,o,l-a,o,l,c);return r}},Hi=class extends sn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Ra(this.times,this.values,this.getValueSize(),e)}};Hi.prototype.ValueTypeName="quaternion";Hi.prototype.InterpolantFactoryMethodSmooth=void 0;var jn=class extends sn{constructor(e,t,n){super(e,t,n)}};jn.prototype.ValueTypeName="string";jn.prototype.ValueBufferType=Array;jn.prototype.DefaultInterpolation=pr;jn.prototype.InterpolantFactoryMethodLinear=void 0;jn.prototype.InterpolantFactoryMethodSmooth=void 0;var Wi=class extends sn{constructor(e,t,n,i){super(e,t,n,i)}};Wi.prototype.ValueTypeName="vector";var Xi=class{constructor(e="",t=-1,n=[],i=Fc){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=mn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(tv(n[o]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(sn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let h=x0(c);c=Sf(c,1,h),l=Sf(l,1,h),!i&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new Gi(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],h=l.name.match(r);if(h&&h.length>1){let u=h[1],f=i[u];f||(i[u]=f=[]),f.push(l)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,f,d,m,x){if(d.length!==0){let g=[],p=[];Ed(d,g,p,m),g.length!==0&&x.push(new u(f,g,p))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let u=0;u<l.length;u++){let f=l[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},m;for(m=0;m<f.length;m++)if(f[m].morphTargets)for(let x=0;x<f[m].morphTargets.length;x++)d[f[m].morphTargets[x]]=-1;for(let x in d){let g=[],p=[];for(let _=0;_!==f[m].morphTargets.length;++_){let v=f[m];g.push(v.time),p.push(v.morphTarget===x?1:0)}i.push(new Gi(".morphTargetInfluence["+x+"]",g,p))}c=d.length*o}else{let d=".bones["+t[u].name+"]";n(Wi,d+".position",f,"pos",i),n(Hi,d+".quaternion",f,"rot",i),n(Wi,d+".scale",f,"scl",i)}}return i.length===0?null:new this(r,c,i,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function ev(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Gi;case"vector":case"vector2":case"vector3":case"vector4":return Wi;case"color":return Hr;case"quaternion":return Hi;case"bool":case"boolean":return Kn;case"string":return jn}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function tv(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=ev(s.type);if(s.times===void 0){let t=[],n=[];Ed(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}var Fn={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},Wr=class{constructor(e,t,n){let i=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],m=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Cd=new Wr,Wt=class{constructor(e){this.manager=e!==void 0?e:Cd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Wt.DEFAULT_MATERIAL_NAME="__DEFAULT";var fi={},wf=class extends Error{constructor(e,t){super(e),this.response=t}},An=class extends Wt{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Fn.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(fi[e]!==void 0){fi[e].push({onLoad:t,onProgress:n,onError:i});return}fi[e]=[],fi[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=fi[e],u=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,m=d!==0,x=0,g=new ReadableStream({start(p){_();function _(){u.read().then(({done:v,value:y})=>{if(v)p.close();else{x+=y.byteLength;let b=new ProgressEvent("progress",{lengthComputable:m,loaded:x,total:d});for(let S=0,T=h.length;S<T;S++){let A=h[S];A.onProgress&&A.onProgress(b)}p.enqueue(y),_()}},v=>{p.error(v)})}}});return new Response(g)}else throw new wf(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a==="")return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(m=>d.decode(m))}}}).then(l=>{Fn.add(`file:${e}`,l);let h=fi[e];delete fi[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(l)}}).catch(l=>{let h=fi[e];if(h===void 0)throw this.manager.itemError(e),l;delete fi[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},hh=class extends Wt{constructor(e){super(e)}load(e,t,n,i){let r=this,o=new An(this.manager);o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(a){try{t(r.parse(JSON.parse(a)))}catch(c){i?i(c):console.error(c),r.manager.itemError(e)}},n,i)}parse(e){let t=[];for(let n=0;n<e.length;n++){let i=Xi.parse(e[n]);t.push(i)}return t}},uh=class extends Wt{constructor(e){super(e)}load(e,t,n,i){let r=this,o=[],a=new bs,c=new An(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(r.withCredentials);let l=0;function h(u){c.load(e[u],function(f){let d=r.parse(f,!0);o[u]={width:d.width,height:d.height,format:d.format,mipmaps:d.mipmaps},l+=1,l===6&&(d.mipmapCount===1&&(a.minFilter=Ct),a.image=o,a.format=d.format,a.needsUpdate=!0,t&&t(a))},n,i)}if(Array.isArray(e))for(let u=0,f=e.length;u<f;++u)h(u);else c.load(e,function(u){let f=r.parse(u,!0);if(f.isCubemap){let d=f.mipmaps.length/f.mipmapCount;for(let m=0;m<d;m++){o[m]={mipmaps:[]};for(let x=0;x<f.mipmapCount;x++)o[m].mipmaps.push(f.mipmaps[m*f.mipmapCount+x]),o[m].format=f.format,o[m].width=f.width,o[m].height=f.height}a.image=o}else a.image.width=f.width,a.image.height=f.height,a.mipmaps=f.mipmaps;f.mipmapCount===1&&(a.minFilter=Ct),a.format=f.format,a.needsUpdate=!0,t&&t(a)},n,i);return a}},cr=new WeakMap,qi=class extends Wt{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Fn.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=cr.get(o);u===void 0&&(u=[],cr.set(o,u)),u.push({onLoad:t,onError:i})}return o}let a=yr("img");function c(){h(),t&&t(this);let u=cr.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}cr.delete(this),r.manager.itemEnd(e)}function l(u){h(),i&&i(u),Fn.remove(`image:${e}`);let f=cr.get(this)||[];for(let d=0;d<f.length;d++){let m=f[d];m.onError&&m.onError(u)}cr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Fn.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}},fh=class extends Wt{constructor(e){super(e)}load(e,t,n,i){let r=new Bi;r.colorSpace=Gt;let o=new qi(this.manager);o.setCrossOrigin(this.crossOrigin),o.setPath(this.path);let a=0;function c(l){o.load(e[l],function(h){r.images[l]=h,a++,a===6&&(r.needsUpdate=!0,t&&t(r))},void 0,i)}for(let l=0;l<e.length;++l)c(l);return r}},dh=class extends Wt{constructor(e){super(e)}load(e,t,n,i){let r=this,o=new tn,a=new An(this.manager);return a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(r.withCredentials),a.load(e,function(c){let l;try{l=r.parse(c)}catch(h){if(i!==void 0)i(h);else{console.error(h);return}}l.image!==void 0?o.image=l.image:l.data!==void 0&&(o.image.width=l.width,o.image.height=l.height,o.image.data=l.data),o.wrapS=l.wrapS!==void 0?l.wrapS:en,o.wrapT=l.wrapT!==void 0?l.wrapT:en,o.magFilter=l.magFilter!==void 0?l.magFilter:Ct,o.minFilter=l.minFilter!==void 0?l.minFilter:Ct,o.anisotropy=l.anisotropy!==void 0?l.anisotropy:1,l.colorSpace!==void 0&&(o.colorSpace=l.colorSpace),l.flipY!==void 0&&(o.flipY=l.flipY),l.format!==void 0&&(o.format=l.format),l.type!==void 0&&(o.type=l.type),l.mipmaps!==void 0&&(o.mipmaps=l.mipmaps,o.minFilter=_n),l.mipmapCount===1&&(o.minFilter=Ct),l.generateMipmaps!==void 0&&(o.generateMipmaps=l.generateMipmaps),o.needsUpdate=!0,t&&t(o,l)},n,i),o}},ph=class extends Wt{constructor(e){super(e)}load(e,t,n,i){let r=new It,o=new qi(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},Bn=class extends ot{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new xe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Ia=class extends Bn{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ot.DEFAULT_UP),this.updateMatrix(),this.groundColor=new xe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},uf=new Ge,rm=new L,om=new L,Pa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pe(512,512),this.mapType=En,this.map=null,this.mapPass=null,this.matrix=new Ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new xi,this._frameExtents=new pe(1,1),this._viewportCount=1,this._viewports=[new st(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;rm.setFromMatrixPosition(e.matrixWorld),t.position.copy(rm),om.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(om),t.updateMatrixWorld(),uf.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(uf,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(uf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Tf=class extends Pa{constructor(){super(new Et(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=ds*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Da=class extends Bn{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ot.DEFAULT_UP),this.updateMatrix(),this.target=new ot,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Tf}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},am=new Ge,Eo=new L,ff=new L,Af=class extends Pa{constructor(){super(new Et(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new pe(4,2),this._viewportCount=6,this._viewports=[new st(2,1,1,1),new st(0,1,1,1),new st(3,1,1,1),new st(1,1,1,1),new st(3,0,1,1),new st(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Eo.setFromMatrixPosition(e.matrixWorld),n.position.copy(Eo),ff.copy(n.position),ff.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(ff),n.updateMatrixWorld(),i.makeTranslation(-Eo.x,-Eo.y,-Eo.z),am.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(am,n.coordinateSystem,n.reversedDepth)}},La=class extends Bn{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Af}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},As=class extends xs{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,a=i+t,c=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ef=class extends Pa{constructor(){super(new As(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ua=class extends Bn{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ot.DEFAULT_UP),this.updateMatrix(),this.target=new ot,this.shadow=new Ef}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Fa=class extends Bn{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}},Na=class extends Bn{constructor(e,t,n=10,i=10){super(e,t),this.isRectAreaLight=!0,this.type="RectAreaLight",this.width=n,this.height=i}get power(){return this.intensity*this.width*this.height*Math.PI}set power(e){this.intensity=e/(this.width*this.height*Math.PI)}copy(e){return super.copy(e),this.width=e.width,this.height=e.height,this}toJSON(e){let t=super.toJSON(e);return t.object.width=this.width,t.object.height=this.height,t}},Oa=class{constructor(){this.isSphericalHarmonics3=!0,this.coefficients=[];for(let e=0;e<9;e++)this.coefficients.push(new L)}set(e){for(let t=0;t<9;t++)this.coefficients[t].copy(e[t]);return this}zero(){for(let e=0;e<9;e++)this.coefficients[e].set(0,0,0);return this}getAt(e,t){let n=e.x,i=e.y,r=e.z,o=this.coefficients;return t.copy(o[0]).multiplyScalar(.282095),t.addScaledVector(o[1],.488603*i),t.addScaledVector(o[2],.488603*r),t.addScaledVector(o[3],.488603*n),t.addScaledVector(o[4],1.092548*(n*i)),t.addScaledVector(o[5],1.092548*(i*r)),t.addScaledVector(o[6],.315392*(3*r*r-1)),t.addScaledVector(o[7],1.092548*(n*r)),t.addScaledVector(o[8],.546274*(n*n-i*i)),t}getIrradianceAt(e,t){let n=e.x,i=e.y,r=e.z,o=this.coefficients;return t.copy(o[0]).multiplyScalar(.886227),t.addScaledVector(o[1],2*.511664*i),t.addScaledVector(o[2],2*.511664*r),t.addScaledVector(o[3],2*.511664*n),t.addScaledVector(o[4],2*.429043*n*i),t.addScaledVector(o[5],2*.429043*i*r),t.addScaledVector(o[6],.743125*r*r-.247708),t.addScaledVector(o[7],2*.429043*n*r),t.addScaledVector(o[8],.429043*(n*n-i*i)),t}add(e){for(let t=0;t<9;t++)this.coefficients[t].add(e.coefficients[t]);return this}addScaledSH(e,t){for(let n=0;n<9;n++)this.coefficients[n].addScaledVector(e.coefficients[n],t);return this}scale(e){for(let t=0;t<9;t++)this.coefficients[t].multiplyScalar(e);return this}lerp(e,t){for(let n=0;n<9;n++)this.coefficients[n].lerp(e.coefficients[n],t);return this}equals(e){for(let t=0;t<9;t++)if(!this.coefficients[t].equals(e.coefficients[t]))return!1;return!0}copy(e){return this.set(e.coefficients)}clone(){return new this.constructor().copy(this)}fromArray(e,t=0){let n=this.coefficients;for(let i=0;i<9;i++)n[i].fromArray(e,t+i*3);return this}toArray(e=[],t=0){let n=this.coefficients;for(let i=0;i<9;i++)n[i].toArray(e,t+i*3);return e}static getBasisAt(e,t){let n=e.x,i=e.y,r=e.z;t[0]=.282095,t[1]=.488603*i,t[2]=.488603*r,t[3]=.488603*n,t[4]=1.092548*n*i,t[5]=1.092548*i*r,t[6]=.315392*(3*r*r-1),t[7]=1.092548*n*r,t[8]=.546274*(n*n-i*i)}},Ba=class extends Bn{constructor(e=new Oa,t=1){super(void 0,t),this.isLightProbe=!0,this.sh=e}copy(e){return super.copy(e),this.sh.copy(e.sh),this}fromJSON(e){return this.intensity=e.intensity,this.sh.fromArray(e.sh),this}toJSON(e){let t=super.toJSON(e);return t.object.sh=this.sh.toArray(),t}},ka=class s extends Wt{constructor(e){super(e),this.textures={}}load(e,t,n,i){let r=this,o=new An(r.manager);o.setPath(r.path),o.setRequestHeader(r.requestHeader),o.setWithCredentials(r.withCredentials),o.load(e,function(a){try{t(r.parse(JSON.parse(a)))}catch(c){i?i(c):console.error(c),r.manager.itemError(e)}},n,i)}parse(e){let t=this.textures;function n(r){return t[r]===void 0&&console.warn("THREE.MaterialLoader: Undefined texture",r),t[r]}let i=this.createMaterialFromType(e.type);if(e.uuid!==void 0&&(i.uuid=e.uuid),e.name!==void 0&&(i.name=e.name),e.color!==void 0&&i.color!==void 0&&i.color.setHex(e.color),e.roughness!==void 0&&(i.roughness=e.roughness),e.metalness!==void 0&&(i.metalness=e.metalness),e.sheen!==void 0&&(i.sheen=e.sheen),e.sheenColor!==void 0&&(i.sheenColor=new xe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(i.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&i.emissive!==void 0&&i.emissive.setHex(e.emissive),e.specular!==void 0&&i.specular!==void 0&&i.specular.setHex(e.specular),e.specularIntensity!==void 0&&(i.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&i.specularColor!==void 0&&i.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(i.shininess=e.shininess),e.clearcoat!==void 0&&(i.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(i.dispersion=e.dispersion),e.iridescence!==void 0&&(i.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(i.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(i.transmission=e.transmission),e.thickness!==void 0&&(i.thickness=e.thickness),e.attenuationDistance!==void 0&&(i.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&i.attenuationColor!==void 0&&i.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(i.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(i.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(i.fog=e.fog),e.flatShading!==void 0&&(i.flatShading=e.flatShading),e.blending!==void 0&&(i.blending=e.blending),e.combine!==void 0&&(i.combine=e.combine),e.side!==void 0&&(i.side=e.side),e.shadowSide!==void 0&&(i.shadowSide=e.shadowSide),e.opacity!==void 0&&(i.opacity=e.opacity),e.transparent!==void 0&&(i.transparent=e.transparent),e.alphaTest!==void 0&&(i.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(i.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(i.depthFunc=e.depthFunc),e.depthTest!==void 0&&(i.depthTest=e.depthTest),e.depthWrite!==void 0&&(i.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(i.colorWrite=e.colorWrite),e.blendSrc!==void 0&&(i.blendSrc=e.blendSrc),e.blendDst!==void 0&&(i.blendDst=e.blendDst),e.blendEquation!==void 0&&(i.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(i.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(i.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(i.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&i.blendColor!==void 0&&i.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(i.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(i.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(i.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(i.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(i.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(i.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(i.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(i.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(i.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(i.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(i.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(i.rotation=e.rotation),e.linewidth!==void 0&&(i.linewidth=e.linewidth),e.dashSize!==void 0&&(i.dashSize=e.dashSize),e.gapSize!==void 0&&(i.gapSize=e.gapSize),e.scale!==void 0&&(i.scale=e.scale),e.polygonOffset!==void 0&&(i.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(i.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(i.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(i.dithering=e.dithering),e.alphaToCoverage!==void 0&&(i.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(i.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(i.forceSinglePass=e.forceSinglePass),e.visible!==void 0&&(i.visible=e.visible),e.toneMapped!==void 0&&(i.toneMapped=e.toneMapped),e.userData!==void 0&&(i.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?i.vertexColors=e.vertexColors>0:i.vertexColors=e.vertexColors),e.uniforms!==void 0)for(let r in e.uniforms){let o=e.uniforms[r];switch(i.uniforms[r]={},o.type){case"t":i.uniforms[r].value=n(o.value);break;case"c":i.uniforms[r].value=new xe().setHex(o.value);break;case"v2":i.uniforms[r].value=new pe().fromArray(o.value);break;case"v3":i.uniforms[r].value=new L().fromArray(o.value);break;case"v4":i.uniforms[r].value=new st().fromArray(o.value);break;case"m3":i.uniforms[r].value=new Ze().fromArray(o.value);break;case"m4":i.uniforms[r].value=new Ge().fromArray(o.value);break;default:i.uniforms[r].value=o.value}}if(e.defines!==void 0&&(i.defines=e.defines),e.vertexShader!==void 0&&(i.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(i.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(i.glslVersion=e.glslVersion),e.extensions!==void 0)for(let r in e.extensions)i.extensions[r]=e.extensions[r];if(e.lights!==void 0&&(i.lights=e.lights),e.clipping!==void 0&&(i.clipping=e.clipping),e.size!==void 0&&(i.size=e.size),e.sizeAttenuation!==void 0&&(i.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(i.map=n(e.map)),e.matcap!==void 0&&(i.matcap=n(e.matcap)),e.alphaMap!==void 0&&(i.alphaMap=n(e.alphaMap)),e.bumpMap!==void 0&&(i.bumpMap=n(e.bumpMap)),e.bumpScale!==void 0&&(i.bumpScale=e.bumpScale),e.normalMap!==void 0&&(i.normalMap=n(e.normalMap)),e.normalMapType!==void 0&&(i.normalMapType=e.normalMapType),e.normalScale!==void 0){let r=e.normalScale;Array.isArray(r)===!1&&(r=[r,r]),i.normalScale=new pe().fromArray(r)}return e.displacementMap!==void 0&&(i.displacementMap=n(e.displacementMap)),e.displacementScale!==void 0&&(i.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(i.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(i.roughnessMap=n(e.roughnessMap)),e.metalnessMap!==void 0&&(i.metalnessMap=n(e.metalnessMap)),e.emissiveMap!==void 0&&(i.emissiveMap=n(e.emissiveMap)),e.emissiveIntensity!==void 0&&(i.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(i.specularMap=n(e.specularMap)),e.specularIntensityMap!==void 0&&(i.specularIntensityMap=n(e.specularIntensityMap)),e.specularColorMap!==void 0&&(i.specularColorMap=n(e.specularColorMap)),e.envMap!==void 0&&(i.envMap=n(e.envMap)),e.envMapRotation!==void 0&&i.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(i.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(i.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(i.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(i.lightMap=n(e.lightMap)),e.lightMapIntensity!==void 0&&(i.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(i.aoMap=n(e.aoMap)),e.aoMapIntensity!==void 0&&(i.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(i.gradientMap=n(e.gradientMap)),e.clearcoatMap!==void 0&&(i.clearcoatMap=n(e.clearcoatMap)),e.clearcoatRoughnessMap!==void 0&&(i.clearcoatRoughnessMap=n(e.clearcoatRoughnessMap)),e.clearcoatNormalMap!==void 0&&(i.clearcoatNormalMap=n(e.clearcoatNormalMap)),e.clearcoatNormalScale!==void 0&&(i.clearcoatNormalScale=new pe().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(i.iridescenceMap=n(e.iridescenceMap)),e.iridescenceThicknessMap!==void 0&&(i.iridescenceThicknessMap=n(e.iridescenceThicknessMap)),e.transmissionMap!==void 0&&(i.transmissionMap=n(e.transmissionMap)),e.thicknessMap!==void 0&&(i.thicknessMap=n(e.thicknessMap)),e.anisotropyMap!==void 0&&(i.anisotropyMap=n(e.anisotropyMap)),e.sheenColorMap!==void 0&&(i.sheenColorMap=n(e.sheenColorMap)),e.sheenRoughnessMap!==void 0&&(i.sheenRoughnessMap=n(e.sheenRoughnessMap)),i}setTextures(e){return this.textures=e,this}createMaterialFromType(e){return s.createMaterialFromType(e)}static createMaterialFromType(e){let t={ShadowMaterial:va,SpriteMaterial:Sr,RawShaderMaterial:_a,ShaderMaterial:Ft,PointsMaterial:Ar,MeshPhysicalMaterial:ba,MeshStandardMaterial:kr,MeshPhongMaterial:Ma,MeshToonMaterial:Sa,MeshNormalMaterial:wa,MeshLambertMaterial:On,MeshDepthMaterial:zr,MeshDistanceMaterial:Vr,MeshBasicMaterial:yn,MeshMatcapMaterial:Ta,LineDashedMaterial:Aa,LineBasicMaterial:Vt,Material:Ut};return new t[e]}},Xr=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},za=class extends qe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},Va=class extends Wt{constructor(e){super(e)}load(e,t,n,i){let r=this,o=new An(r.manager);o.setPath(r.path),o.setRequestHeader(r.requestHeader),o.setWithCredentials(r.withCredentials),o.load(e,function(a){try{t(r.parse(JSON.parse(a)))}catch(c){i?i(c):console.error(c),r.manager.itemError(e)}},n,i)}parse(e){let t={},n={};function i(d,m){if(t[m]!==void 0)return t[m];let g=d.interleavedBuffers[m],p=r(d,g.buffer),_=ur(g.type,p),v=new _s(_,g.stride);return v.uuid=g.uuid,t[m]=v,v}function r(d,m){if(n[m]!==void 0)return n[m];let g=d.arrayBuffers[m],p=new Uint32Array(g).buffer;return n[m]=p,p}let o=e.isInstancedBufferGeometry?new za:new qe,a=e.data.index;if(a!==void 0){let d=ur(a.type,a.array);o.setIndex(new rt(d,1))}let c=e.data.attributes;for(let d in c){let m=c[d],x;if(m.isInterleavedBufferAttribute){let g=i(e.data,m.data);x=new ki(g,m.itemSize,m.offset,m.normalized)}else{let g=ur(m.type,m.array),p=m.isInstancedBufferAttribute?Jn:rt;x=new p(g,m.itemSize,m.normalized)}m.name!==void 0&&(x.name=m.name),m.usage!==void 0&&x.setUsage(m.usage),o.setAttribute(d,x)}let l=e.data.morphAttributes;if(l)for(let d in l){let m=l[d],x=[];for(let g=0,p=m.length;g<p;g++){let _=m[g],v;if(_.isInterleavedBufferAttribute){let y=i(e.data,_.data);v=new ki(y,_.itemSize,_.offset,_.normalized)}else{let y=ur(_.type,_.array);v=new rt(y,_.itemSize,_.normalized)}_.name!==void 0&&(v.name=_.name),x.push(v)}o.morphAttributes[d]=x}e.data.morphTargetsRelative&&(o.morphTargetsRelative=!0);let u=e.data.groups||e.data.drawcalls||e.data.offsets;if(u!==void 0)for(let d=0,m=u.length;d!==m;++d){let x=u[d];o.addGroup(x.start,x.count,x.materialIndex)}let f=e.data.boundingSphere;return f!==void 0&&(o.boundingSphere=new Dt().fromJSON(f)),e.name&&(o.name=e.name),e.userData&&(o.userData=e.userData),o}},mh=class extends Wt{constructor(e){super(e)}load(e,t,n,i){let r=this,o=this.path===""?Xr.extractUrlBase(e):this.path;this.resourcePath=this.resourcePath||o;let a=new An(this.manager);a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,function(c){let l=null;try{l=JSON.parse(c)}catch(u){i!==void 0&&i(u),console.error("THREE:ObjectLoader: Can't parse "+e+".",u.message);return}let h=l.metadata;if(h===void 0||h.type===void 0||h.type.toLowerCase()==="geometry"){i!==void 0&&i(new Error("THREE.ObjectLoader: Can't load "+e)),console.error("THREE.ObjectLoader: Can't load "+e);return}r.parse(l,t)},n,i)}async loadAsync(e,t){let n=this,i=this.path===""?Xr.extractUrlBase(e):this.path;this.resourcePath=this.resourcePath||i;let r=new An(this.manager);r.setPath(this.path),r.setRequestHeader(this.requestHeader),r.setWithCredentials(this.withCredentials);let o=await r.loadAsync(e,t),a=JSON.parse(o),c=a.metadata;if(c===void 0||c.type===void 0||c.type.toLowerCase()==="geometry")throw new Error("THREE.ObjectLoader: Can't load "+e);return await n.parseAsync(a)}parse(e,t){let n=this.parseAnimations(e.animations),i=this.parseShapes(e.shapes),r=this.parseGeometries(e.geometries,i),o=this.parseImages(e.images,function(){t!==void 0&&t(l)}),a=this.parseTextures(e.textures,o),c=this.parseMaterials(e.materials,a),l=this.parseObject(e.object,r,c,a,n),h=this.parseSkeletons(e.skeletons,l);if(this.bindSkeletons(l,h),this.bindLightTargets(l),t!==void 0){let u=!1;for(let f in o)if(o[f].data instanceof HTMLImageElement){u=!0;break}u===!1&&t(l)}return l}async parseAsync(e){let t=this.parseAnimations(e.animations),n=this.parseShapes(e.shapes),i=this.parseGeometries(e.geometries,n),r=await this.parseImagesAsync(e.images),o=this.parseTextures(e.textures,r),a=this.parseMaterials(e.materials,o),c=this.parseObject(e.object,i,a,o,t),l=this.parseSkeletons(e.skeletons,c);return this.bindSkeletons(c,l),this.bindLightTargets(c),c}parseShapes(e){let t={};if(e!==void 0)for(let n=0,i=e.length;n<i;n++){let r=new Yn().fromJSON(e[n]);t[r.uuid]=r}return t}parseSkeletons(e,t){let n={},i={};if(t.traverse(function(r){r.isBone&&(i[r.uuid]=r)}),e!==void 0)for(let r=0,o=e.length;r<o;r++){let a=new Xo().fromJSON(e[r],i);n[a.uuid]=a}return n}parseGeometries(e,t){let n={};if(e!==void 0){let i=new Va;for(let r=0,o=e.length;r<o;r++){let a,c=e[r];switch(c.type){case"BufferGeometry":case"InstancedBufferGeometry":a=i.parse(c);break;default:c.type in sm?a=sm[c.type].fromJSON(c,t):console.warn(`THREE.ObjectLoader: Unsupported geometry type "${c.type}"`)}a.uuid=c.uuid,c.name!==void 0&&(a.name=c.name),c.userData!==void 0&&(a.userData=c.userData),n[c.uuid]=a}}return n}parseMaterials(e,t){let n={},i={};if(e!==void 0){let r=new ka;r.setTextures(t);for(let o=0,a=e.length;o<a;o++){let c=e[o];n[c.uuid]===void 0&&(n[c.uuid]=r.parse(c)),i[c.uuid]=n[c.uuid]}}return i}parseAnimations(e){let t={};if(e!==void 0)for(let n=0;n<e.length;n++){let i=e[n],r=Xi.parse(i);t[r.uuid]=r}return t}parseImages(e,t){let n=this,i={},r;function o(c){return n.manager.itemStart(c),r.load(c,function(){n.manager.itemEnd(c)},void 0,function(){n.manager.itemError(c),n.manager.itemEnd(c)})}function a(c){if(typeof c=="string"){let l=c,h=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(l)?l:n.resourcePath+l;return o(h)}else return c.data?{data:ur(c.type,c.data),width:c.width,height:c.height}:null}if(e!==void 0&&e.length>0){let c=new Wr(t);r=new qi(c),r.setCrossOrigin(this.crossOrigin);for(let l=0,h=e.length;l<h;l++){let u=e[l],f=u.url;if(Array.isArray(f)){let d=[];for(let m=0,x=f.length;m<x;m++){let g=f[m],p=a(g);p!==null&&(p instanceof HTMLImageElement?d.push(p):d.push(new tn(p.data,p.width,p.height)))}i[u.uuid]=new Un(d)}else{let d=a(u.url);i[u.uuid]=new Un(d)}}}return i}async parseImagesAsync(e){let t=this,n={},i;async function r(o){if(typeof o=="string"){let a=o,c=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(a)?a:t.resourcePath+a;return await i.loadAsync(c)}else return o.data?{data:ur(o.type,o.data),width:o.width,height:o.height}:null}if(e!==void 0&&e.length>0){i=new qi(this.manager),i.setCrossOrigin(this.crossOrigin);for(let o=0,a=e.length;o<a;o++){let c=e[o],l=c.url;if(Array.isArray(l)){let h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u],m=await r(d);m!==null&&(m instanceof HTMLImageElement?h.push(m):h.push(new tn(m.data,m.width,m.height)))}n[c.uuid]=new Un(h)}else{let h=await r(c.url);n[c.uuid]=new Un(h)}}}return n}parseTextures(e,t){function n(r,o){return typeof r=="number"?r:(console.warn("THREE.ObjectLoader.parseTexture: Constant should be in numeric form.",r),o[r])}let i={};if(e!==void 0)for(let r=0,o=e.length;r<o;r++){let a=e[r];a.image===void 0&&console.warn('THREE.ObjectLoader: No "image" specified for',a.uuid),t[a.image]===void 0&&console.warn("THREE.ObjectLoader: Undefined image",a.image);let c=t[a.image],l=c.data,h;Array.isArray(l)?(h=new Bi,l.length===6&&(h.needsUpdate=!0)):(l&&l.data?h=new tn:h=new It,l&&(h.needsUpdate=!0)),h.source=c,h.uuid=a.uuid,a.name!==void 0&&(h.name=a.name),a.mapping!==void 0&&(h.mapping=n(a.mapping,nv)),a.channel!==void 0&&(h.channel=a.channel),a.offset!==void 0&&h.offset.fromArray(a.offset),a.repeat!==void 0&&h.repeat.fromArray(a.repeat),a.center!==void 0&&h.center.fromArray(a.center),a.rotation!==void 0&&(h.rotation=a.rotation),a.wrap!==void 0&&(h.wrapS=n(a.wrap[0],cm),h.wrapT=n(a.wrap[1],cm)),a.format!==void 0&&(h.format=a.format),a.internalFormat!==void 0&&(h.internalFormat=a.internalFormat),a.type!==void 0&&(h.type=a.type),a.colorSpace!==void 0&&(h.colorSpace=a.colorSpace),a.minFilter!==void 0&&(h.minFilter=n(a.minFilter,lm)),a.magFilter!==void 0&&(h.magFilter=n(a.magFilter,lm)),a.anisotropy!==void 0&&(h.anisotropy=a.anisotropy),a.flipY!==void 0&&(h.flipY=a.flipY),a.generateMipmaps!==void 0&&(h.generateMipmaps=a.generateMipmaps),a.premultiplyAlpha!==void 0&&(h.premultiplyAlpha=a.premultiplyAlpha),a.unpackAlignment!==void 0&&(h.unpackAlignment=a.unpackAlignment),a.compareFunction!==void 0&&(h.compareFunction=a.compareFunction),a.userData!==void 0&&(h.userData=a.userData),i[a.uuid]=h}return i}parseObject(e,t,n,i,r){let o;function a(f){return t[f]===void 0&&console.warn("THREE.ObjectLoader: Undefined geometry",f),t[f]}function c(f){if(f!==void 0){if(Array.isArray(f)){let d=[];for(let m=0,x=f.length;m<x;m++){let g=f[m];n[g]===void 0&&console.warn("THREE.ObjectLoader: Undefined material",g),d.push(n[g])}return d}return n[f]===void 0&&console.warn("THREE.ObjectLoader: Undefined material",f),n[f]}}function l(f){return i[f]===void 0&&console.warn("THREE.ObjectLoader: Undefined texture",f),i[f]}let h,u;switch(e.type){case"Scene":o=new vs,e.background!==void 0&&(Number.isInteger(e.background)?o.background=new xe(e.background):o.background=l(e.background)),e.environment!==void 0&&(o.environment=l(e.environment)),e.fog!==void 0&&(e.fog.type==="Fog"?o.fog=new Vo(e.fog.color,e.fog.near,e.fog.far):e.fog.type==="FogExp2"&&(o.fog=new zo(e.fog.color,e.fog.density)),e.fog.name!==""&&(o.fog.name=e.fog.name)),e.backgroundBlurriness!==void 0&&(o.backgroundBlurriness=e.backgroundBlurriness),e.backgroundIntensity!==void 0&&(o.backgroundIntensity=e.backgroundIntensity),e.backgroundRotation!==void 0&&o.backgroundRotation.fromArray(e.backgroundRotation),e.environmentIntensity!==void 0&&(o.environmentIntensity=e.environmentIntensity),e.environmentRotation!==void 0&&o.environmentRotation.fromArray(e.environmentRotation);break;case"PerspectiveCamera":o=new Et(e.fov,e.aspect,e.near,e.far),e.focus!==void 0&&(o.focus=e.focus),e.zoom!==void 0&&(o.zoom=e.zoom),e.filmGauge!==void 0&&(o.filmGauge=e.filmGauge),e.filmOffset!==void 0&&(o.filmOffset=e.filmOffset),e.view!==void 0&&(o.view=Object.assign({},e.view));break;case"OrthographicCamera":o=new As(e.left,e.right,e.top,e.bottom,e.near,e.far),e.zoom!==void 0&&(o.zoom=e.zoom),e.view!==void 0&&(o.view=Object.assign({},e.view));break;case"AmbientLight":o=new Fa(e.color,e.intensity);break;case"DirectionalLight":o=new Ua(e.color,e.intensity),o.target=e.target||"";break;case"PointLight":o=new La(e.color,e.intensity,e.distance,e.decay);break;case"RectAreaLight":o=new Na(e.color,e.intensity,e.width,e.height);break;case"SpotLight":o=new Da(e.color,e.intensity,e.distance,e.angle,e.penumbra,e.decay),o.target=e.target||"";break;case"HemisphereLight":o=new Ia(e.color,e.groundColor,e.intensity);break;case"LightProbe":o=new Ba().fromJSON(e);break;case"SkinnedMesh":h=a(e.geometry),u=c(e.material),o=new Wo(h,u),e.bindMode!==void 0&&(o.bindMode=e.bindMode),e.bindMatrix!==void 0&&o.bindMatrix.fromArray(e.bindMatrix),e.skeleton!==void 0&&(o.skeleton=e.skeleton);break;case"Mesh":h=a(e.geometry),u=c(e.material),o=new ft(h,u);break;case"InstancedMesh":h=a(e.geometry),u=c(e.material);let f=e.count,d=e.instanceMatrix,m=e.instanceColor;o=new Tr(h,u,f),o.instanceMatrix=new Jn(new Float32Array(d.array),16),m!==void 0&&(o.instanceColor=new Jn(new Float32Array(m.array),m.itemSize));break;case"BatchedMesh":h=a(e.geometry),u=c(e.material),o=new Yo(e.maxInstanceCount,e.maxVertexCount,e.maxIndexCount,u),o.geometry=h,o.perObjectFrustumCulled=e.perObjectFrustumCulled,o.sortObjects=e.sortObjects,o._drawRanges=e.drawRanges,o._reservedRanges=e.reservedRanges,o._geometryInfo=e.geometryInfo.map(x=>{let g=null,p=null;return x.boundingBox!==void 0&&(g=new Lt().fromJSON(x.boundingBox)),x.boundingSphere!==void 0&&(p=new Dt().fromJSON(x.boundingSphere)),{...x,boundingBox:g,boundingSphere:p}}),o._instanceInfo=e.instanceInfo,o._availableInstanceIds=e._availableInstanceIds,o._availableGeometryIds=e._availableGeometryIds,o._nextIndexStart=e.nextIndexStart,o._nextVertexStart=e.nextVertexStart,o._geometryCount=e.geometryCount,o._maxInstanceCount=e.maxInstanceCount,o._maxVertexCount=e.maxVertexCount,o._maxIndexCount=e.maxIndexCount,o._geometryInitialized=e.geometryInitialized,o._matricesTexture=l(e.matricesTexture.uuid),o._indirectTexture=l(e.indirectTexture.uuid),e.colorsTexture!==void 0&&(o._colorsTexture=l(e.colorsTexture.uuid)),e.boundingSphere!==void 0&&(o.boundingSphere=new Dt().fromJSON(e.boundingSphere)),e.boundingBox!==void 0&&(o.boundingBox=new Lt().fromJSON(e.boundingBox));break;case"LOD":o=new Ho;break;case"Line":o=new Nn(a(e.geometry),c(e.material));break;case"LineLoop":o=new Zo(a(e.geometry),c(e.material));break;case"LineSegments":o=new vn(a(e.geometry),c(e.material));break;case"PointCloud":case"Points":o=new $o(a(e.geometry),c(e.material));break;case"Sprite":o=new Go(c(e.material));break;case"Group":o=new wn;break;case"Bone":o=new wr;break;default:o=new ot}if(o.uuid=e.uuid,e.name!==void 0&&(o.name=e.name),e.matrix!==void 0?(o.matrix.fromArray(e.matrix),e.matrixAutoUpdate!==void 0&&(o.matrixAutoUpdate=e.matrixAutoUpdate),o.matrixAutoUpdate&&o.matrix.decompose(o.position,o.quaternion,o.scale)):(e.position!==void 0&&o.position.fromArray(e.position),e.rotation!==void 0&&o.rotation.fromArray(e.rotation),e.quaternion!==void 0&&o.quaternion.fromArray(e.quaternion),e.scale!==void 0&&o.scale.fromArray(e.scale)),e.up!==void 0&&o.up.fromArray(e.up),e.castShadow!==void 0&&(o.castShadow=e.castShadow),e.receiveShadow!==void 0&&(o.receiveShadow=e.receiveShadow),e.shadow&&(e.shadow.intensity!==void 0&&(o.shadow.intensity=e.shadow.intensity),e.shadow.bias!==void 0&&(o.shadow.bias=e.shadow.bias),e.shadow.normalBias!==void 0&&(o.shadow.normalBias=e.shadow.normalBias),e.shadow.radius!==void 0&&(o.shadow.radius=e.shadow.radius),e.shadow.mapSize!==void 0&&o.shadow.mapSize.fromArray(e.shadow.mapSize),e.shadow.camera!==void 0&&(o.shadow.camera=this.parseObject(e.shadow.camera))),e.visible!==void 0&&(o.visible=e.visible),e.frustumCulled!==void 0&&(o.frustumCulled=e.frustumCulled),e.renderOrder!==void 0&&(o.renderOrder=e.renderOrder),e.userData!==void 0&&(o.userData=e.userData),e.layers!==void 0&&(o.layers.mask=e.layers),e.children!==void 0){let f=e.children;for(let d=0;d<f.length;d++)o.add(this.parseObject(f[d],t,n,i,r))}if(e.animations!==void 0){let f=e.animations;for(let d=0;d<f.length;d++){let m=f[d];o.animations.push(r[m])}}if(e.type==="LOD"){e.autoUpdate!==void 0&&(o.autoUpdate=e.autoUpdate);let f=e.levels;for(let d=0;d<f.length;d++){let m=f[d],x=o.getObjectByProperty("uuid",m.object);x!==void 0&&o.addLevel(x,m.distance,m.hysteresis)}}return o}bindSkeletons(e,t){Object.keys(t).length!==0&&e.traverse(function(n){if(n.isSkinnedMesh===!0&&n.skeleton!==void 0){let i=t[n.skeleton];i===void 0?console.warn("THREE.ObjectLoader: No skeleton found with UUID:",n.skeleton):n.bind(i,n.bindMatrix)}})}bindLightTargets(e){e.traverse(function(t){if(t.isDirectionalLight||t.isSpotLight){let n=t.target,i=e.getObjectByProperty("uuid",n);i!==void 0?t.target=i:t.target=new ot}})}},nv={UVMapping:ec,CubeReflectionMapping:ti,CubeRefractionMapping:vi,EquirectangularReflectionMapping:Zr,EquirectangularRefractionMapping:$r,CubeUVReflectionMapping:Es},cm={RepeatWrapping:$n,ClampToEdgeWrapping:en,MirroredRepeatWrapping:dr},lm={NearestFilter:zt,NearestMipmapNearestFilter:iu,NearestMipmapLinearFilter:Cs,LinearFilter:Ct,LinearMipmapNearestFilter:Jr,LinearMipmapLinearFilter:_n},df=new WeakMap,gh=class extends Wt{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Fn.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{if(df.has(o)===!0)i&&i(df.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(l),r.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Fn.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){i&&i(l),df.set(c,l),Fn.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Fn.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Bl,qr=class{static getContext(){return Bl===void 0&&(Bl=new(window.AudioContext||window.webkitAudioContext)),Bl}static setContext(e){Bl=e}},xh=class extends Wt{constructor(e){super(e)}load(e,t,n,i){let r=this,o=new An(this.manager);o.setResponseType("arraybuffer"),o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(c){try{let l=c.slice(0);qr.getContext().decodeAudioData(l,function(u){t(u)}).catch(a)}catch(l){a(l)}},n,i);function a(c){i?i(c):console.error(c),r.manager.itemError(e)}}},hm=new Ge,um=new Ge,is=new Ge,yh=class{constructor(){this.type="StereoCamera",this.aspect=1,this.eyeSep=.064,this.cameraL=new Et,this.cameraL.layers.enable(1),this.cameraL.matrixAutoUpdate=!1,this.cameraR=new Et,this.cameraR.layers.enable(2),this.cameraR.matrixAutoUpdate=!1,this._cache={focus:null,fov:null,aspect:null,near:null,far:null,zoom:null,eyeSep:null}}update(e){let t=this._cache;if(t.focus!==e.focus||t.fov!==e.fov||t.aspect!==e.aspect*this.aspect||t.near!==e.near||t.far!==e.far||t.zoom!==e.zoom||t.eyeSep!==this.eyeSep){t.focus=e.focus,t.fov=e.fov,t.aspect=e.aspect*this.aspect,t.near=e.near,t.far=e.far,t.zoom=e.zoom,t.eyeSep=this.eyeSep,is.copy(e.projectionMatrix);let i=t.eyeSep/2,r=i*t.near/t.focus,o=t.near*Math.tan(hs*t.fov*.5)/t.zoom,a,c;um.elements[12]=-i,hm.elements[12]=i,a=-o*t.aspect+r,c=o*t.aspect+r,is.elements[0]=2*t.near/(c-a),is.elements[8]=(c+a)/(c-a),this.cameraL.projectionMatrix.copy(is),a=-o*t.aspect-r,c=o*t.aspect-r,is.elements[0]=2*t.near/(c-a),is.elements[8]=(c+a)/(c-a),this.cameraR.projectionMatrix.copy(is)}this.cameraL.matrixWorld.copy(e.matrixWorld).multiply(um),this.cameraR.matrixWorld.copy(e.matrixWorld).multiply(hm)}},Ga=class extends Et{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},Ha=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}},ss=new L,pf=new Ht,iv=new L,rs=new L,os=new L,vh=class extends ot{constructor(){super(),this.type="AudioListener",this.context=qr.getContext(),this.gain=this.context.createGain(),this.gain.connect(this.context.destination),this.filter=null,this.timeDelta=0,this._clock=new Ha}getInput(){return this.gain}removeFilter(){return this.filter!==null&&(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination),this.gain.connect(this.context.destination),this.filter=null),this}getFilter(){return this.filter}setFilter(e){return this.filter!==null?(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination)):this.gain.disconnect(this.context.destination),this.filter=e,this.gain.connect(this.filter),this.filter.connect(this.context.destination),this}getMasterVolume(){return this.gain.gain.value}setMasterVolume(e){return this.gain.gain.setTargetAtTime(e,this.context.currentTime,.01),this}updateMatrixWorld(e){super.updateMatrixWorld(e);let t=this.context.listener;if(this.timeDelta=this._clock.getDelta(),this.matrixWorld.decompose(ss,pf,iv),rs.set(0,0,-1).applyQuaternion(pf),os.set(0,1,0).applyQuaternion(pf),t.positionX){let n=this.context.currentTime+this.timeDelta;t.positionX.linearRampToValueAtTime(ss.x,n),t.positionY.linearRampToValueAtTime(ss.y,n),t.positionZ.linearRampToValueAtTime(ss.z,n),t.forwardX.linearRampToValueAtTime(rs.x,n),t.forwardY.linearRampToValueAtTime(rs.y,n),t.forwardZ.linearRampToValueAtTime(rs.z,n),t.upX.linearRampToValueAtTime(os.x,n),t.upY.linearRampToValueAtTime(os.y,n),t.upZ.linearRampToValueAtTime(os.z,n)}else t.setPosition(ss.x,ss.y,ss.z),t.setOrientation(rs.x,rs.y,rs.z,os.x,os.y,os.z)}},Wa=class extends ot{constructor(e){super(),this.type="Audio",this.listener=e,this.context=e.context,this.gain=this.context.createGain(),this.gain.connect(e.getInput()),this.autoplay=!1,this.buffer=null,this.detune=0,this.loop=!1,this.loopStart=0,this.loopEnd=0,this.offset=0,this.duration=void 0,this.playbackRate=1,this.isPlaying=!1,this.hasPlaybackControl=!0,this.source=null,this.sourceType="empty",this._startedAt=0,this._progress=0,this._connected=!1,this.filters=[]}getOutput(){return this.gain}setNodeSource(e){return this.hasPlaybackControl=!1,this.sourceType="audioNode",this.source=e,this.connect(),this}setMediaElementSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaNode",this.source=this.context.createMediaElementSource(e),this.connect(),this}setMediaStreamSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaStreamNode",this.source=this.context.createMediaStreamSource(e),this.connect(),this}setBuffer(e){return this.buffer=e,this.sourceType="buffer",this.autoplay&&this.play(),this}play(e=0){if(this.isPlaying===!0){console.warn("THREE.Audio: Audio is already playing.");return}if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}this._startedAt=this.context.currentTime+e;let t=this.context.createBufferSource();return t.buffer=this.buffer,t.loop=this.loop,t.loopStart=this.loopStart,t.loopEnd=this.loopEnd,t.onended=this.onEnded.bind(this),t.start(this._startedAt,this._progress+this.offset,this.duration),this.isPlaying=!0,this.source=t,this.setDetune(this.detune),this.setPlaybackRate(this.playbackRate),this.connect()}pause(){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.isPlaying===!0&&(this._progress+=Math.max(this.context.currentTime-this._startedAt,0)*this.playbackRate,this.loop===!0&&(this._progress=this._progress%(this.duration||this.buffer.duration)),this.source.stop(),this.source.onended=null,this.isPlaying=!1),this}stop(e=0){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this._progress=0,this.source!==null&&(this.source.stop(this.context.currentTime+e),this.source.onended=null),this.isPlaying=!1,this}connect(){if(this.filters.length>0){this.source.connect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].connect(this.filters[e]);this.filters[this.filters.length-1].connect(this.getOutput())}else this.source.connect(this.getOutput());return this._connected=!0,this}disconnect(){if(this._connected!==!1){if(this.filters.length>0){this.source.disconnect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].disconnect(this.filters[e]);this.filters[this.filters.length-1].disconnect(this.getOutput())}else this.source.disconnect(this.getOutput());return this._connected=!1,this}}getFilters(){return this.filters}setFilters(e){return e||(e=[]),this._connected===!0?(this.disconnect(),this.filters=e.slice(),this.connect()):this.filters=e.slice(),this}setDetune(e){return this.detune=e,this.isPlaying===!0&&this.source.detune!==void 0&&this.source.detune.setTargetAtTime(this.detune,this.context.currentTime,.01),this}getDetune(){return this.detune}getFilter(){return this.getFilters()[0]}setFilter(e){return this.setFilters(e?[e]:[])}setPlaybackRate(e){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.playbackRate=e,this.isPlaying===!0&&this.source.playbackRate.setTargetAtTime(this.playbackRate,this.context.currentTime,.01),this}getPlaybackRate(){return this.playbackRate}onEnded(){this.isPlaying=!1,this._progress=0}getLoop(){return this.hasPlaybackControl===!1?(console.warn("THREE.Audio: this Audio has no playback control."),!1):this.loop}setLoop(e){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.loop=e,this.isPlaying===!0&&(this.source.loop=this.loop),this}setLoopStart(e){return this.loopStart=e,this}setLoopEnd(e){return this.loopEnd=e,this}getVolume(){return this.gain.gain.value}setVolume(e){return this.gain.gain.setTargetAtTime(e,this.context.currentTime,.01),this}copy(e,t){return super.copy(e,t),e.sourceType!=="buffer"?(console.warn("THREE.Audio: Audio source type cannot be copied."),this):(this.autoplay=e.autoplay,this.buffer=e.buffer,this.detune=e.detune,this.loop=e.loop,this.loopStart=e.loopStart,this.loopEnd=e.loopEnd,this.offset=e.offset,this.duration=e.duration,this.playbackRate=e.playbackRate,this.hasPlaybackControl=e.hasPlaybackControl,this.sourceType=e.sourceType,this.filters=e.filters.slice(),this)}clone(e){return new this.constructor(this.listener).copy(this,e)}},as=new L,fm=new Ht,sv=new L,cs=new L,_h=class extends Wa{constructor(e){super(e),this.panner=this.context.createPanner(),this.panner.panningModel="HRTF",this.panner.connect(this.gain)}connect(){return super.connect(),this.panner.connect(this.gain),this}disconnect(){return super.disconnect(),this.panner.disconnect(this.gain),this}getOutput(){return this.panner}getRefDistance(){return this.panner.refDistance}setRefDistance(e){return this.panner.refDistance=e,this}getRolloffFactor(){return this.panner.rolloffFactor}setRolloffFactor(e){return this.panner.rolloffFactor=e,this}getDistanceModel(){return this.panner.distanceModel}setDistanceModel(e){return this.panner.distanceModel=e,this}getMaxDistance(){return this.panner.maxDistance}setMaxDistance(e){return this.panner.maxDistance=e,this}setDirectionalCone(e,t,n){return this.panner.coneInnerAngle=e,this.panner.coneOuterAngle=t,this.panner.coneOuterGain=n,this}updateMatrixWorld(e){if(super.updateMatrixWorld(e),this.hasPlaybackControl===!0&&this.isPlaying===!1)return;this.matrixWorld.decompose(as,fm,sv),cs.set(0,0,1).applyQuaternion(fm);let t=this.panner;if(t.positionX){let n=this.context.currentTime+this.listener.timeDelta;t.positionX.linearRampToValueAtTime(as.x,n),t.positionY.linearRampToValueAtTime(as.y,n),t.positionZ.linearRampToValueAtTime(as.z,n),t.orientationX.linearRampToValueAtTime(cs.x,n),t.orientationY.linearRampToValueAtTime(cs.y,n),t.orientationZ.linearRampToValueAtTime(cs.z,n)}else t.setPosition(as.x,as.y,as.z),t.setOrientation(cs.x,cs.y,cs.z)}},bh=class{constructor(e,t=2048){this.analyser=e.context.createAnalyser(),this.analyser.fftSize=t,this.data=new Uint8Array(this.analyser.frequencyBinCount),e.getOutput().connect(this.analyser)}getFrequencyData(){return this.analyser.getByteFrequencyData(this.data),this.data}getAverageFrequency(){let e=0,t=this.getFrequencyData();for(let n=0;n<t.length;n++)e+=t[n];return e/t.length}},Xa=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,r,o;switch(t){case"quaternion":i=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,i=this.valueSize,r=e*i+i,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==i;++a)n[r+a]=n[a];o=t}else{o+=t;let a=t/o;this._mixBufferRegion(n,r,0,a,i)}this.cumulativeWeight=o}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,i=e*t+t,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let c=t*this._origIndex;this._mixBufferRegion(n,i,c,1-r,t)}o>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let c=t,l=t+t;c!==l;++c)if(n[c]!==n[c+t]){a.setValue(n,i);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let r=n,o=i;r!==o;++r)t[r]=t[i+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,r){if(i>=.5)for(let o=0;o!==r;++o)e[t+o]=e[n+o]}_slerp(e,t,n,i){Ht.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,r){let o=this._workIndex*r;Ht.multiplyQuaternionsFlat(e,o,e,t,e,n),Ht.slerpFlat(e,t,e,t,e,o,i)}_lerp(e,t,n,i,r){let o=1-i;for(let a=0;a!==r;++a){let c=t+a;e[c]=e[c]*o+e[n+a]*i}}_lerpAdditive(e,t,n,i,r){for(let o=0;o!==r;++o){let a=t+o;e[a]=e[a]+e[n+o]*i}}},Rd="\\[\\]\\.:\\/",rv=new RegExp("["+Rd+"]","g"),Id="[^"+Rd+"]",ov="[^"+Rd.replace("\\.","")+"]",av=/((?:WC+[\/:])*)/.source.replace("WC",Id),cv=/(WCOD+)?/.source.replace("WCOD",ov),lv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Id),hv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Id),uv=new RegExp("^"+av+cv+lv+hv+"$"),fv=["material","materials","bones","map"],Cf=class{constructor(e,t,n){let i=n||ht.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ht=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(rv,"")}static parseTrackName(e){let t=uv.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);fv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[i];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ht.Composite=Cf;ht.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ht.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ht.prototype.GetterByBindingType=[ht.prototype._getValue_direct,ht.prototype._getValue_array,ht.prototype._getValue_arrayElement,ht.prototype._getValue_toArray];ht.prototype.SetterByBindingTypeAndVersioning=[[ht.prototype._setValue_direct,ht.prototype._setValue_direct_setNeedsUpdate,ht.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ht.prototype._setValue_array,ht.prototype._setValue_array_setNeedsUpdate,ht.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ht.prototype._setValue_arrayElement,ht.prototype._setValue_arrayElement_setNeedsUpdate,ht.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ht.prototype._setValue_fromArray,ht.prototype._setValue_fromArray_setNeedsUpdate,ht.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Mh=class{constructor(){this.isAnimationObjectGroup=!0,this.uuid=mn(),this._objects=Array.prototype.slice.call(arguments),this.nCachedObjects_=0;let e={};this._indicesByUUID=e;for(let n=0,i=arguments.length;n!==i;++n)e[arguments[n].uuid]=n;this._paths=[],this._parsedPaths=[],this._bindings=[],this._bindingsIndicesByPath={};let t=this;this.stats={objects:{get total(){return t._objects.length},get inUse(){return this.total-t.nCachedObjects_}},get bindingsPerObject(){return t._bindings.length}}}add(){let e=this._objects,t=this._indicesByUUID,n=this._paths,i=this._parsedPaths,r=this._bindings,o=r.length,a,c=e.length,l=this.nCachedObjects_;for(let h=0,u=arguments.length;h!==u;++h){let f=arguments[h],d=f.uuid,m=t[d];if(m===void 0){m=c++,t[d]=m,e.push(f);for(let x=0,g=o;x!==g;++x)r[x].push(new ht(f,n[x],i[x]))}else if(m<l){a=e[m];let x=--l,g=e[x];t[g.uuid]=m,e[m]=g,t[d]=x,e[x]=f;for(let p=0,_=o;p!==_;++p){let v=r[p],y=v[x],b=v[m];v[m]=y,b===void 0&&(b=new ht(f,n[p],i[p])),v[x]=b}}else e[m]!==a&&console.error("THREE.AnimationObjectGroup: Different objects with the same UUID detected. Clean the caches or recreate your infrastructure when reloading scenes.")}this.nCachedObjects_=l}remove(){let e=this._objects,t=this._indicesByUUID,n=this._bindings,i=n.length,r=this.nCachedObjects_;for(let o=0,a=arguments.length;o!==a;++o){let c=arguments[o],l=c.uuid,h=t[l];if(h!==void 0&&h>=r){let u=r++,f=e[u];t[f.uuid]=h,e[h]=f,t[l]=u,e[u]=c;for(let d=0,m=i;d!==m;++d){let x=n[d],g=x[u],p=x[h];x[h]=g,x[u]=p}}}this.nCachedObjects_=r}uncache(){let e=this._objects,t=this._indicesByUUID,n=this._bindings,i=n.length,r=this.nCachedObjects_,o=e.length;for(let a=0,c=arguments.length;a!==c;++a){let l=arguments[a],h=l.uuid,u=t[h];if(u!==void 0)if(delete t[h],u<r){let f=--r,d=e[f],m=--o,x=e[m];t[d.uuid]=u,e[u]=d,t[x.uuid]=f,e[f]=x,e.pop();for(let g=0,p=i;g!==p;++g){let _=n[g],v=_[f],y=_[m];_[u]=v,_[f]=y,_.pop()}}else{let f=--o,d=e[f];f>0&&(t[d.uuid]=u),e[u]=d,e.pop();for(let m=0,x=i;m!==x;++m){let g=n[m];g[u]=g[f],g.pop()}}}this.nCachedObjects_=r}subscribe_(e,t){let n=this._bindingsIndicesByPath,i=n[e],r=this._bindings;if(i!==void 0)return r[i];let o=this._paths,a=this._parsedPaths,c=this._objects,l=c.length,h=this.nCachedObjects_,u=new Array(l);i=r.length,n[e]=i,o.push(e),a.push(t),r.push(u);for(let f=h,d=c.length;f!==d;++f){let m=c[f];u[f]=new ht(m,e,t)}return u}unsubscribe_(e){let t=this._bindingsIndicesByPath,n=t[e];if(n!==void 0){let i=this._paths,r=this._parsedPaths,o=this._bindings,a=o.length-1,c=o[a],l=e[a];t[l]=n,o[n]=c,o.pop(),r[n]=r[a],r.pop(),i[n]=i[a],i.pop()}}},qa=class{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;let r=t.tracks,o=r.length,a=new Array(o),c={endingStart:Di,endingEnd:Di};for(let l=0;l!==o;++l){let h=r[l].createInterpolant(null);a[l]=h,h.settings=c}this._interpolantSettings=c,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=ld,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let i=this._clip.duration,r=e._clip.duration,o=r/i,a=i/r;e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let i=this._mixer,r=i.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=i._lendControlInterpolant(),this._timeScaleInterpolant=a);let c=a.parameterPositions,l=a.sampleValues;return c[0]=r,c[1]=r+n,l[0]=e/o,l[1]=t/o,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let c=(e-r)*n;c<0||n===0?t=0:(this._startTime=null,t=n*c)}t*=this._updateTimeScale(e);let o=this._updateTime(t),a=this._updateWeight(e);if(a>0){let c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case uu:for(let h=0,u=c.length;h!==u;++h)c[h].evaluate(o),l[h].accumulateAdditive(a);break;case Fc:default:for(let h=0,u=c.length;h!==u;++h)c[h].evaluate(o),l[h].accumulate(i,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,i=this.time+e,r=this._loopCount,o=n===hd;if(e===0)return r===-1?i:o&&(r&1)===1?t-i:i;if(n===cd){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),i>=t||i<0){let a=Math.floor(i/t);i-=t*a,r+=Math.abs(a);let c=this.repetitions-r;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(c===1){let l=e<0;this._setEndings(l,!l,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=i;if(o&&(r&1)===1)return t-i}return i}_setEndings(e,t,n){let i=this._interpolantSettings;n?(i.endingStart=Li,i.endingEnd=Li):(e?i.endingStart=this.zeroSlopeAtStart?Li:Di:i.endingStart=mr,t?i.endingEnd=this.zeroSlopeAtEnd?Li:Di:i.endingEnd=mr)}_scheduleFading(e,t,n){let i=this._mixer,r=i.time,o=this._weightInterpolant;o===null&&(o=i._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,c=o.sampleValues;return a[0]=r,c[0]=t,a[1]=r+e,c[1]=n,this}},dv=new Float32Array(1),Sh=class extends gn{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){let n=e._localRoot||this._root,i=e._clip.tracks,r=i.length,o=e._propertyBindings,a=e._interpolants,c=n.uuid,l=this._bindingsByRootAndName,h=l[c];h===void 0&&(h={},l[c]=h);for(let u=0;u!==r;++u){let f=i[u],d=f.name,m=h[d];if(m!==void 0)++m.referenceCount,o[u]=m;else{if(m=o[u],m!==void 0){m._cacheIndex===null&&(++m.referenceCount,this._addInactiveBinding(m,c,d));continue}let x=t&&t._propertyBindings[u].binding.parsedPath;m=new Xa(ht.create(n,d,x),f.ValueTypeName,f.getValueSize()),++m.referenceCount,this._addInactiveBinding(m,c,d),o[u]=m}a[u].resultBuffer=m.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,i=e._clip.uuid,r=this._actionsByClip[i];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,i,n)}let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let i=this._actions,r=this._actionsByClip,o=r[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=o;else{let a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=i.length,i.push(e),o.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,o=this._actionsByClip,a=o[r],c=a.knownActions,l=c[c.length-1],h=e._byClipCacheIndex;l._byClipCacheIndex=h,c[h]=l,c.pop(),e._byClipCacheIndex=null;let u=a.actionByRoot,f=(e._localRoot||this._root).uuid;delete u[f],c.length===0&&delete o[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let i=this._bindingsByRootAndName,r=this._bindings,o=i[t];o===void 0&&(o={},i[t]=o),o[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,i=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o[i],c=t[t.length-1],l=e._cacheIndex;c._cacheIndex=l,t[l]=c,t.pop(),delete a[r],Object.keys(a).length===0&&delete o[i]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new Gr(new Float32Array(2),new Float32Array(2),1,dv),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,r=t[i];e.__cacheIndex=i,t[i]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let i=t||this._root,r=i.uuid,o=typeof e=="string"?Xi.findByName(i,e):e,a=o!==null?o.uuid:e,c=this._actionsByClip[a],l=null;if(n===void 0&&(o!==null?n=o.blendMode:n=Fc),c!==void 0){let u=c.actionByRoot[r];if(u!==void 0&&u.blendMode===n)return u;l=c.knownActions[0],o===null&&(o=l._clip)}if(o===null)return null;let h=new qa(this,o,t,n);return this._bindAction(h,l),this._addInactiveAction(h,a,r),h}existingAction(e,t){let n=t||this._root,i=n.uuid,r=typeof e=="string"?Xi.findByName(n,e):e,o=r?r.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[i]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,i=this.time+=e,r=Math.sign(e),o=this._accuIndex^=1;for(let l=0;l!==n;++l)t[l]._update(i,e,r,o);let a=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)a[l].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,i=this._actionsByClip,r=i[n];if(r!==void 0){let o=r.knownActions;for(let a=0,c=o.length;a!==c;++a){let l=o[a];this._deactivateAction(l);let h=l._cacheIndex,u=t[t.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(l)}delete i[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let o in n){let a=n[o].actionByRoot,c=a[t];c!==void 0&&(this._deactivateAction(c),this._removeInactiveAction(c))}let i=this._bindingsByRootAndName,r=i[t];if(r!==void 0)for(let o in r){let a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}},wh=class extends _r{constructor(e=1,t=1,n=1,i={}){super(e,t,i),this.isRenderTarget3D=!0,this.depth=n,this.texture=new ms(null,e,t,n),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}},Th=class s{constructor(e){this.value=e}clone(){return new s(this.value.clone===void 0?this.value:this.value.clone())}},pv=0,Ah=class extends gn{constructor(){super(),this.isUniformsGroup=!0,Object.defineProperty(this,"id",{value:pv++}),this.name="",this.usage=xr,this.uniforms=[]}add(e){return this.uniforms.push(e),this}remove(e){let t=this.uniforms.indexOf(e);return t!==-1&&this.uniforms.splice(t,1),this}setName(e){return this.name=e,this}setUsage(e){return this.usage=e,this}dispose(){this.dispatchEvent({type:"dispose"})}copy(e){this.name=e.name,this.usage=e.usage;let t=e.uniforms;this.uniforms.length=0;for(let n=0,i=t.length;n<i;n++){let r=Array.isArray(t[n])?t[n]:[t[n]];for(let o=0;o<r.length;o++)this.uniforms.push(r[o].clone())}return this}clone(){return new this.constructor().copy(this)}},Eh=class extends _s{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}},Ch=class{constructor(e,t,n,i,r,o=!1){this.isGLBufferAttribute=!0,this.name="",this.buffer=e,this.type=t,this.itemSize=n,this.elementSize=i,this.count=r,this.normalized=o,this.version=0}set needsUpdate(e){e===!0&&this.version++}setBuffer(e){return this.buffer=e,this}setType(e,t){return this.type=e,this.elementSize=t,this}setItemSize(e){return this.itemSize=e,this}setCount(e){return this.count=e,this}},dm=new Ge,Rh=class{constructor(e,t,n=0,i=1/0){this.ray=new gi(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new gs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return dm.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(dm),this}intersectObject(e,t=!0,n=[]){return Rf(e,this,n,t),n.sort(pm),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)Rf(e[i],this,n,t);return n.sort(pm),n}};function pm(s,e){return s.distance-e.distance}function Rf(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let o=0,a=r.length;o<a;o++)Rf(r[o],e,t,!0)}}var Ih=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=mv.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function mv(){this._document.hidden===!1&&this.reset()}var Ph=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Xe(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Xe(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},Dh=class{constructor(e=1,t=0,n=0){this.radius=e,this.theta=t,this.y=n}set(e,t,n){return this.radius=e,this.theta=t,this.y=n,this}copy(e){return this.radius=e.radius,this.theta=e.theta,this.y=e.y,this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+n*n),this.theta=Math.atan2(e,n),this.y=t,this}clone(){return new this.constructor().copy(this)}},Lh=class s{constructor(e,t,n,i){s.prototype.isMatrix2=!0,this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=i,this}},mm=new pe,Uh=class{constructor(e=new pe(1/0,1/0),t=new pe(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=mm.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,mm).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},gm=new L,kl=new L,lr=new L,hr=new L,mf=new L,gv=new L,xv=new L,Fh=class{constructor(e=new L,t=new L){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){gm.subVectors(e,this.start),kl.subVectors(this.end,this.start);let n=kl.dot(kl),r=kl.dot(gm)/n;return t&&(r=Xe(r,0,1)),r}closestPointToPoint(e,t,n){let i=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(i).add(this.start)}distanceSqToLine3(e,t=gv,n=xv){let i=10000000000000001e-32,r,o,a=this.start,c=e.start,l=this.end,h=e.end;lr.subVectors(l,a),hr.subVectors(h,c),mf.subVectors(a,c);let u=lr.dot(lr),f=hr.dot(hr),d=hr.dot(mf);if(u<=i&&f<=i)return t.copy(a),n.copy(c),t.sub(n),t.dot(t);if(u<=i)r=0,o=d/f,o=Xe(o,0,1);else{let m=lr.dot(mf);if(f<=i)o=0,r=Xe(-m/u,0,1);else{let x=lr.dot(hr),g=u*f-x*x;g!==0?r=Xe((x*d-m*f)/g,0,1):r=0,o=(x*r+d)/f,o<0?(o=0,r=Xe(-m/u,0,1)):o>1&&(o=1,r=Xe((x-m)/u,0,1))}}return t.copy(a).add(lr.multiplyScalar(r)),n.copy(c).add(hr.multiplyScalar(o)),t.sub(n),t.dot(t)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}},xm=new L,Nh=class extends ot{constructor(e,t){super(),this.light=e,this.matrixAutoUpdate=!1,this.color=t,this.type="SpotLightHelper";let n=new qe,i=[0,0,0,0,0,1,0,0,0,1,0,1,0,0,0,-1,0,1,0,0,0,0,1,1,0,0,0,0,-1,1];for(let o=0,a=1,c=32;o<c;o++,a++){let l=o/c*Math.PI*2,h=a/c*Math.PI*2;i.push(Math.cos(l),Math.sin(l),1,Math.cos(h),Math.sin(h),1)}n.setAttribute("position",new Ee(i,3));let r=new Vt({fog:!1,toneMapped:!1});this.cone=new vn(n,r),this.add(this.cone),this.update()}dispose(){this.cone.geometry.dispose(),this.cone.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),this.parent?(this.parent.updateWorldMatrix(!0),this.matrix.copy(this.parent.matrixWorld).invert().multiply(this.light.matrixWorld)):this.matrix.copy(this.light.matrixWorld),this.matrixWorld.copy(this.light.matrixWorld);let e=this.light.distance?this.light.distance:1e3,t=e*Math.tan(this.light.angle);this.cone.scale.set(t,t,e),xm.setFromMatrixPosition(this.light.target.matrixWorld),this.cone.lookAt(xm),this.color!==void 0?this.cone.material.color.set(this.color):this.cone.material.color.copy(this.light.color)}},Ii=new L,zl=new Ge,gf=new Ge,Oh=class extends vn{constructor(e){let t=y0(e),n=new qe,i=[],r=[];for(let l=0;l<t.length;l++){let h=t[l];h.parent&&h.parent.isBone&&(i.push(0,0,0),i.push(0,0,0),r.push(0,0,0),r.push(0,0,0))}n.setAttribute("position",new Ee(i,3)),n.setAttribute("color",new Ee(r,3));let o=new Vt({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0});super(n,o),this.isSkeletonHelper=!0,this.type="SkeletonHelper",this.root=e,this.bones=t,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1;let a=new xe(255),c=new xe(65280);this.setColors(a,c)}updateMatrixWorld(e){let t=this.bones,n=this.geometry,i=n.getAttribute("position");gf.copy(this.root.matrixWorld).invert();for(let r=0,o=0;r<t.length;r++){let a=t[r];a.parent&&a.parent.isBone&&(zl.multiplyMatrices(gf,a.matrixWorld),Ii.setFromMatrixPosition(zl),i.setXYZ(o,Ii.x,Ii.y,Ii.z),zl.multiplyMatrices(gf,a.parent.matrixWorld),Ii.setFromMatrixPosition(zl),i.setXYZ(o+1,Ii.x,Ii.y,Ii.z),o+=2)}n.getAttribute("position").needsUpdate=!0,super.updateMatrixWorld(e)}setColors(e,t){let i=this.geometry.getAttribute("color");for(let r=0;r<i.count;r+=2)i.setXYZ(r,e.r,e.g,e.b),i.setXYZ(r+1,t.r,t.g,t.b);return i.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}};function y0(s){let e=[];s.isBone===!0&&e.push(s);for(let t=0;t<s.children.length;t++)e.push(...y0(s.children[t]));return e}var Bh=class extends ft{constructor(e,t,n){let i=new zi(t,4,2),r=new yn({wireframe:!0,fog:!1,toneMapped:!1});super(i,r),this.light=e,this.color=n,this.type="PointLightHelper",this.matrix=this.light.matrixWorld,this.matrixAutoUpdate=!1,this.update()}dispose(){this.geometry.dispose(),this.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.color!==void 0?this.material.color.set(this.color):this.material.color.copy(this.light.color)}},yv=new L,ym=new xe,vm=new xe,kh=class extends ot{constructor(e,t,n){super(),this.light=e,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="HemisphereLightHelper";let i=new Br(t);i.rotateY(Math.PI*.5),this.material=new yn({wireframe:!0,fog:!1,toneMapped:!1}),this.color===void 0&&(this.material.vertexColors=!0);let r=i.getAttribute("position"),o=new Float32Array(r.count*3);i.setAttribute("color",new rt(o,3)),this.add(new ft(i,this.material)),this.update()}dispose(){this.children[0].geometry.dispose(),this.children[0].material.dispose()}update(){let e=this.children[0];if(this.color!==void 0)this.material.color.set(this.color);else{let t=e.geometry.getAttribute("color");ym.copy(this.light.color),vm.copy(this.light.groundColor);for(let n=0,i=t.count;n<i;n++){let r=n<i/2?ym:vm;t.setXYZ(n,r.r,r.g,r.b)}t.needsUpdate=!0}this.light.updateWorldMatrix(!0,!1),e.lookAt(yv.setFromMatrixPosition(this.light.matrixWorld).negate())}},zh=class extends vn{constructor(e=10,t=10,n=4473924,i=8947848){n=new xe(n),i=new xe(i);let r=t/2,o=e/t,a=e/2,c=[],l=[];for(let f=0,d=0,m=-a;f<=t;f++,m+=o){c.push(-a,0,m,a,0,m),c.push(m,0,-a,m,0,a);let x=f===r?n:i;x.toArray(l,d),d+=3,x.toArray(l,d),d+=3,x.toArray(l,d),d+=3,x.toArray(l,d),d+=3}let h=new qe;h.setAttribute("position",new Ee(c,3)),h.setAttribute("color",new Ee(l,3));let u=new Vt({vertexColors:!0,toneMapped:!1});super(h,u),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}},Vh=class extends vn{constructor(e=10,t=16,n=8,i=64,r=4473924,o=8947848){r=new xe(r),o=new xe(o);let a=[],c=[];if(t>1)for(let u=0;u<t;u++){let f=u/t*(Math.PI*2),d=Math.sin(f)*e,m=Math.cos(f)*e;a.push(0,0,0),a.push(d,0,m);let x=u&1?r:o;c.push(x.r,x.g,x.b),c.push(x.r,x.g,x.b)}for(let u=0;u<n;u++){let f=u&1?r:o,d=e-e/n*u;for(let m=0;m<i;m++){let x=m/i*(Math.PI*2),g=Math.sin(x)*d,p=Math.cos(x)*d;a.push(g,0,p),c.push(f.r,f.g,f.b),x=(m+1)/i*(Math.PI*2),g=Math.sin(x)*d,p=Math.cos(x)*d,a.push(g,0,p),c.push(f.r,f.g,f.b)}}let l=new qe;l.setAttribute("position",new Ee(a,3)),l.setAttribute("color",new Ee(c,3));let h=new Vt({vertexColors:!0,toneMapped:!1});super(l,h),this.type="PolarGridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}},_m=new L,Vl=new L,bm=new L,Gh=class extends ot{constructor(e,t,n){super(),this.light=e,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="DirectionalLightHelper",t===void 0&&(t=1);let i=new qe;i.setAttribute("position",new Ee([-t,t,0,t,t,0,t,-t,0,-t,-t,0,-t,t,0],3));let r=new Vt({fog:!1,toneMapped:!1});this.lightPlane=new Nn(i,r),this.add(this.lightPlane),i=new qe,i.setAttribute("position",new Ee([0,0,0,0,0,1],3)),this.targetLine=new Nn(i,r),this.add(this.targetLine),this.update()}dispose(){this.lightPlane.geometry.dispose(),this.lightPlane.material.dispose(),this.targetLine.geometry.dispose(),this.targetLine.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),_m.setFromMatrixPosition(this.light.matrixWorld),Vl.setFromMatrixPosition(this.light.target.matrixWorld),bm.subVectors(Vl,_m),this.lightPlane.lookAt(Vl),this.color!==void 0?(this.lightPlane.material.color.set(this.color),this.targetLine.material.color.set(this.color)):(this.lightPlane.material.color.copy(this.light.color),this.targetLine.material.color.copy(this.light.color)),this.targetLine.lookAt(Vl),this.targetLine.scale.z=bm.length()}},Gl=new L,At=new xs,Hh=class extends vn{constructor(e){let t=new qe,n=new Vt({color:16777215,vertexColors:!0,toneMapped:!1}),i=[],r=[],o={};a("n1","n2"),a("n2","n4"),a("n4","n3"),a("n3","n1"),a("f1","f2"),a("f2","f4"),a("f4","f3"),a("f3","f1"),a("n1","f1"),a("n2","f2"),a("n3","f3"),a("n4","f4"),a("p","n1"),a("p","n2"),a("p","n3"),a("p","n4"),a("u1","u2"),a("u2","u3"),a("u3","u1"),a("c","t"),a("p","c"),a("cn1","cn2"),a("cn3","cn4"),a("cf1","cf2"),a("cf3","cf4");function a(m,x){c(m),c(x)}function c(m){i.push(0,0,0),r.push(0,0,0),o[m]===void 0&&(o[m]=[]),o[m].push(i.length/3-1)}t.setAttribute("position",new Ee(i,3)),t.setAttribute("color",new Ee(r,3)),super(t,n),this.type="CameraHelper",this.camera=e,this.camera.updateProjectionMatrix&&this.camera.updateProjectionMatrix(),this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.pointMap=o,this.update();let l=new xe(16755200),h=new xe(16711680),u=new xe(43775),f=new xe(16777215),d=new xe(3355443);this.setColors(l,h,u,f,d)}setColors(e,t,n,i,r){let a=this.geometry.getAttribute("color");return a.setXYZ(0,e.r,e.g,e.b),a.setXYZ(1,e.r,e.g,e.b),a.setXYZ(2,e.r,e.g,e.b),a.setXYZ(3,e.r,e.g,e.b),a.setXYZ(4,e.r,e.g,e.b),a.setXYZ(5,e.r,e.g,e.b),a.setXYZ(6,e.r,e.g,e.b),a.setXYZ(7,e.r,e.g,e.b),a.setXYZ(8,e.r,e.g,e.b),a.setXYZ(9,e.r,e.g,e.b),a.setXYZ(10,e.r,e.g,e.b),a.setXYZ(11,e.r,e.g,e.b),a.setXYZ(12,e.r,e.g,e.b),a.setXYZ(13,e.r,e.g,e.b),a.setXYZ(14,e.r,e.g,e.b),a.setXYZ(15,e.r,e.g,e.b),a.setXYZ(16,e.r,e.g,e.b),a.setXYZ(17,e.r,e.g,e.b),a.setXYZ(18,e.r,e.g,e.b),a.setXYZ(19,e.r,e.g,e.b),a.setXYZ(20,e.r,e.g,e.b),a.setXYZ(21,e.r,e.g,e.b),a.setXYZ(22,e.r,e.g,e.b),a.setXYZ(23,e.r,e.g,e.b),a.setXYZ(24,t.r,t.g,t.b),a.setXYZ(25,t.r,t.g,t.b),a.setXYZ(26,t.r,t.g,t.b),a.setXYZ(27,t.r,t.g,t.b),a.setXYZ(28,t.r,t.g,t.b),a.setXYZ(29,t.r,t.g,t.b),a.setXYZ(30,t.r,t.g,t.b),a.setXYZ(31,t.r,t.g,t.b),a.setXYZ(32,n.r,n.g,n.b),a.setXYZ(33,n.r,n.g,n.b),a.setXYZ(34,n.r,n.g,n.b),a.setXYZ(35,n.r,n.g,n.b),a.setXYZ(36,n.r,n.g,n.b),a.setXYZ(37,n.r,n.g,n.b),a.setXYZ(38,i.r,i.g,i.b),a.setXYZ(39,i.r,i.g,i.b),a.setXYZ(40,r.r,r.g,r.b),a.setXYZ(41,r.r,r.g,r.b),a.setXYZ(42,r.r,r.g,r.b),a.setXYZ(43,r.r,r.g,r.b),a.setXYZ(44,r.r,r.g,r.b),a.setXYZ(45,r.r,r.g,r.b),a.setXYZ(46,r.r,r.g,r.b),a.setXYZ(47,r.r,r.g,r.b),a.setXYZ(48,r.r,r.g,r.b),a.setXYZ(49,r.r,r.g,r.b),a.needsUpdate=!0,this}update(){let e=this.geometry,t=this.pointMap,n=1,i=1,r,o;if(At.projectionMatrixInverse.copy(this.camera.projectionMatrixInverse),this.camera.reversedDepth===!0)r=1,o=0;else if(this.camera.coordinateSystem===cn)r=-1,o=1;else if(this.camera.coordinateSystem===fs)r=0,o=1;else throw new Error("THREE.CameraHelper.update(): Invalid coordinate system: "+this.camera.coordinateSystem);Rt("c",t,e,At,0,0,r),Rt("t",t,e,At,0,0,o),Rt("n1",t,e,At,-n,-i,r),Rt("n2",t,e,At,n,-i,r),Rt("n3",t,e,At,-n,i,r),Rt("n4",t,e,At,n,i,r),Rt("f1",t,e,At,-n,-i,o),Rt("f2",t,e,At,n,-i,o),Rt("f3",t,e,At,-n,i,o),Rt("f4",t,e,At,n,i,o),Rt("u1",t,e,At,n*.7,i*1.1,r),Rt("u2",t,e,At,-n*.7,i*1.1,r),Rt("u3",t,e,At,0,i*2,r),Rt("cf1",t,e,At,-n,0,o),Rt("cf2",t,e,At,n,0,o),Rt("cf3",t,e,At,0,-i,o),Rt("cf4",t,e,At,0,i,o),Rt("cn1",t,e,At,-n,0,r),Rt("cn2",t,e,At,n,0,r),Rt("cn3",t,e,At,0,-i,r),Rt("cn4",t,e,At,0,i,r),e.getAttribute("position").needsUpdate=!0}dispose(){this.geometry.dispose(),this.material.dispose()}};function Rt(s,e,t,n,i,r,o){Gl.set(i,r,o).unproject(n);let a=e[s];if(a!==void 0){let c=t.getAttribute("position");for(let l=0,h=a.length;l<h;l++)c.setXYZ(a[l],Gl.x,Gl.y,Gl.z)}}var Hl=new Lt,Wh=class extends vn{constructor(e,t=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=new Float32Array(24),r=new qe;r.setIndex(new rt(n,1)),r.setAttribute("position",new rt(i,3)),super(r,new Vt({color:t,toneMapped:!1})),this.object=e,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(){if(this.object!==void 0&&Hl.setFromObject(this.object),Hl.isEmpty())return;let e=Hl.min,t=Hl.max,n=this.geometry.attributes.position,i=n.array;i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=e.x,i[4]=t.y,i[5]=t.z,i[6]=e.x,i[7]=e.y,i[8]=t.z,i[9]=t.x,i[10]=e.y,i[11]=t.z,i[12]=t.x,i[13]=t.y,i[14]=e.z,i[15]=e.x,i[16]=t.y,i[17]=e.z,i[18]=e.x,i[19]=e.y,i[20]=e.z,i[21]=t.x,i[22]=e.y,i[23]=e.z,n.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(e){return this.object=e,this.update(),this}copy(e,t){return super.copy(e,t),this.object=e.object,this}dispose(){this.geometry.dispose(),this.material.dispose()}},Xh=class extends vn{constructor(e,t=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],r=new qe;r.setIndex(new rt(n,1)),r.setAttribute("position",new Ee(i,3)),super(r,new Vt({color:t,toneMapped:!1})),this.box=e,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(e){let t=this.box;t.isEmpty()||(t.getCenter(this.position),t.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(e))}dispose(){this.geometry.dispose(),this.material.dispose()}},qh=class extends Nn{constructor(e,t=1,n=16776960){let i=n,r=[1,-1,0,-1,1,0,-1,-1,0,1,1,0,-1,1,0,-1,-1,0,1,-1,0,1,1,0],o=new qe;o.setAttribute("position",new Ee(r,3)),o.computeBoundingSphere(),super(o,new Vt({color:i,toneMapped:!1})),this.type="PlaneHelper",this.plane=e,this.size=t;let a=[1,1,0,-1,1,0,-1,-1,0,1,1,0,-1,-1,0,1,-1,0],c=new qe;c.setAttribute("position",new Ee(a,3)),c.computeBoundingSphere(),this.add(new ft(c,new yn({color:i,opacity:.2,transparent:!0,depthWrite:!1,toneMapped:!1})))}updateMatrixWorld(e){this.position.set(0,0,0),this.scale.set(.5*this.size,.5*this.size,1),this.lookAt(this.plane.normal),this.translateZ(-this.plane.constant),super.updateMatrixWorld(e)}dispose(){this.geometry.dispose(),this.material.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}},Mm=new L,Wl,xf,Yh=class extends ot{constructor(e=new L(0,0,1),t=new L(0,0,0),n=1,i=16776960,r=n*.2,o=r*.2){super(),this.type="ArrowHelper",Wl===void 0&&(Wl=new qe,Wl.setAttribute("position",new Ee([0,0,0,0,1,0],3)),xf=new Pr(.5,1,5,1),xf.translate(0,-.5,0)),this.position.copy(t),this.line=new Nn(Wl,new Vt({color:i,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new ft(xf,new yn({color:i,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(e),this.setLength(n,r,o)}setDirection(e){if(e.y>.99999)this.quaternion.set(0,0,0,1);else if(e.y<-.99999)this.quaternion.set(1,0,0,0);else{Mm.set(e.z,0,-e.x).normalize();let t=Math.acos(e.y);this.quaternion.setFromAxisAngle(Mm,t)}}setLength(e,t=e*.2,n=t*.2){this.line.scale.set(1,Math.max(1e-4,e-t),1),this.line.updateMatrix(),this.cone.scale.set(n,t,n),this.cone.position.y=e,this.cone.updateMatrix()}setColor(e){this.line.material.color.set(e),this.cone.material.color.set(e)}copy(e){return super.copy(e,!1),this.line.copy(e.line),this.cone.copy(e.cone),this}dispose(){this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}},Zh=class extends vn{constructor(e=1){let t=[0,0,0,e,0,0,0,0,0,0,e,0,0,0,0,0,0,e],n=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],i=new qe;i.setAttribute("position",new Ee(t,3)),i.setAttribute("color",new Ee(n,3));let r=new Vt({vertexColors:!0,toneMapped:!1});super(i,r),this.type="AxesHelper"}setColors(e,t,n){let i=new xe,r=this.geometry.attributes.color.array;return i.set(e),i.toArray(r,0),i.toArray(r,3),i.set(t),i.toArray(r,6),i.toArray(r,9),i.set(n),i.toArray(r,12),i.toArray(r,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}},$h=class{constructor(){this.type="ShapePath",this.color=new xe,this.subPaths=[],this.currentPath=null}moveTo(e,t){return this.currentPath=new Ss,this.subPaths.push(this.currentPath),this.currentPath.moveTo(e,t),this}lineTo(e,t){return this.currentPath.lineTo(e,t),this}quadraticCurveTo(e,t,n,i){return this.currentPath.quadraticCurveTo(e,t,n,i),this}bezierCurveTo(e,t,n,i,r,o){return this.currentPath.bezierCurveTo(e,t,n,i,r,o),this}splineThru(e){return this.currentPath.splineThru(e),this}toShapes(e){function t(p){let _=[];for(let v=0,y=p.length;v<y;v++){let b=p[v],S=new Yn;S.curves=b.curves,_.push(S)}return _}function n(p,_){let v=_.length,y=!1;for(let b=v-1,S=0;S<v;b=S++){let T=_[b],A=_[S],M=A.x-T.x,w=A.y-T.y;if(Math.abs(w)>Number.EPSILON){if(w<0&&(T=_[S],M=-M,A=_[b],w=-w),p.y<T.y||p.y>A.y)continue;if(p.y===T.y){if(p.x===T.x)return!0}else{let I=w*(p.x-T.x)-M*(p.y-T.y);if(I===0)return!0;if(I<0)continue;y=!y}}else{if(p.y!==T.y)continue;if(A.x<=p.x&&p.x<=T.x||T.x<=p.x&&p.x<=A.x)return!0}}return y}let i=Tn.isClockWise,r=this.subPaths;if(r.length===0)return[];let o,a,c,l=[];if(r.length===1)return a=r[0],c=new Yn,c.curves=a.curves,l.push(c),l;let h=!i(r[0].getPoints());h=e?!h:h;let u=[],f=[],d=[],m=0,x;f[m]=void 0,d[m]=[];for(let p=0,_=r.length;p<_;p++)a=r[p],x=a.getPoints(),o=i(x),o=e?!o:o,o?(!h&&f[m]&&m++,f[m]={s:new Yn,p:x},f[m].s.curves=a.curves,h&&m++,d[m]=[]):d[m].push({h:a,p:x[0]});if(!f[0])return t(r);if(f.length>1){let p=!1,_=0;for(let v=0,y=f.length;v<y;v++)u[v]=[];for(let v=0,y=f.length;v<y;v++){let b=d[v];for(let S=0;S<b.length;S++){let T=b[S],A=!0;for(let M=0;M<f.length;M++)n(T.p,f[M].p)&&(v!==M&&_++,A?(A=!1,u[M].push(T)):p=!0);A&&u[v].push(T)}}_>0&&p===!1&&(d=u)}let g;for(let p=0,_=f.length;p<_;p++){c=f[p].s,l.push(c),g=d[p];for(let v=0,y=g.length;v<y;v++)c.holes.push(g[v].h)}return l}},Jh=class extends gn{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function vv(s,e){let t=s.image&&s.image.width?s.image.width/s.image.height:1;return t>e?(s.repeat.x=1,s.repeat.y=t/e,s.offset.x=0,s.offset.y=(1-s.repeat.y)/2):(s.repeat.x=e/t,s.repeat.y=1,s.offset.x=(1-s.repeat.x)/2,s.offset.y=0),s}function _v(s,e){let t=s.image&&s.image.width?s.image.width/s.image.height:1;return t>e?(s.repeat.x=e/t,s.repeat.y=1,s.offset.x=(1-s.repeat.x)/2,s.offset.y=0):(s.repeat.x=1,s.repeat.y=t/e,s.offset.x=0,s.offset.y=(1-s.repeat.y)/2),s}function bv(s){return s.repeat.x=1,s.repeat.y=1,s.offset.x=0,s.offset.y=0,s}function pu(s,e,t,n){let i=Mv(n);switch(t){case cu:return s*e;case sc:return s*e/i.components*i.byteLength;case Kr:return s*e/i.components*i.byteLength;case hu:return s*e*2/i.components*i.byteLength;case rc:return s*e*2/i.components*i.byteLength;case lu:return s*e*3/i.components*i.byteLength;case Zt:return s*e*4/i.components*i.byteLength;case oc:return s*e*4/i.components*i.byteLength;case jr:case Qr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case eo:case to:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case cc:case hc:return Math.max(s,16)*Math.max(e,8)/4;case ac:case lc:return Math.max(s,8)*Math.max(e,8)/2;case uc:case fc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case dc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case pc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case mc:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case gc:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case xc:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case yc:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case vc:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case _c:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case bc:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Mc:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Sc:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case wc:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Tc:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Ac:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Ec:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Cc:case Rc:case Ic:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Pc:case Dc:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Lc:case Uc:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Mv(s){switch(s){case En:case su:return{byteLength:1,components:1};case Rs:case ru:case Is:return{byteLength:2,components:1};case nc:case ic:return{byteLength:2,components:4};case ni:case tc:case nn:return{byteLength:4,components:1};case ou:case au:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}var Kh=class{static contain(e,t){return vv(e,t)}static cover(e,t){return _v(e,t)}static fill(e){return bv(e)}static getByteLength(e,t,n,i){return pu(e,t,n,i)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function G0(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Sv(s){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=s.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=s.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=s.SHORT;else if(l instanceof Uint32Array)d=s.UNSIGNED_INT;else if(l instanceof Int32Array)d=s.INT;else if(l instanceof Int8Array)d=s.BYTE;else if(l instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(s.bindBuffer(l,a),u.length===0)s.bufferSubData(l,0,h);else{u.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<u.length;d++){let m=u[f],x=u[d];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,m=u.length;d<m;d++){let x=u[d];s.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(s.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:r,update:o}}var wv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Tv=`#ifdef USE_ALPHAHASH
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
#endif`,Av=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ev=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Cv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Rv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Iv=`#ifdef USE_AOMAP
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
#endif`,Pv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Dv=`#ifdef USE_BATCHING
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
#endif`,Lv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Uv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Fv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Nv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ov=`#ifdef USE_IRIDESCENCE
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
#endif`,Bv=`#ifdef USE_BUMPMAP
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
#endif`,kv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,zv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Vv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Gv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Hv=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Wv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Xv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,qv=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Yv=`#define PI 3.141592653589793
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
} // validated`,Zv=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,$v=`vec3 transformedNormal = objectNormal;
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
#endif`,Jv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Kv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,jv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Qv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,e_="gl_FragColor = linearToOutputTexel( gl_FragColor );",t_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,n_=`#ifdef USE_ENVMAP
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
#endif`,i_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,s_=`#ifdef USE_ENVMAP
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
#endif`,r_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,o_=`#ifdef USE_ENVMAP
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
#endif`,a_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,c_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,l_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,h_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,u_=`#ifdef USE_GRADIENTMAP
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
}`,f_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,d_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,p_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,m_=`uniform bool receiveShadow;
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
#endif`,g_=`#ifdef USE_ENVMAP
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
#endif`,x_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,y_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,v_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,__=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,b_=`PhysicalMaterial material;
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
#endif`,M_=`struct PhysicalMaterial {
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
}`,S_=`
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
#endif`,w_=`#if defined( RE_IndirectDiffuse )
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
#endif`,T_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,A_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,E_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,C_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,R_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,I_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,P_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,D_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,L_=`#if defined( USE_POINTS_UV )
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
#endif`,U_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,F_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,N_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,O_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,B_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,k_=`#ifdef USE_MORPHTARGETS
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
#endif`,z_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,V_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,G_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,H_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,W_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,X_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,q_=`#ifdef USE_NORMALMAP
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
#endif`,Y_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Z_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,J_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,K_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,j_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Q_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,eb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,tb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,nb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ib=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,sb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,rb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ob=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ab=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,cb=`float getShadowMask() {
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
}`,lb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,hb=`#ifdef USE_SKINNING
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
#endif`,ub=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,fb=`#ifdef USE_SKINNING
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
#endif`,db=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,pb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,mb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,gb=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,xb=`#ifdef USE_TRANSMISSION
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
#endif`,yb=`#ifdef USE_TRANSMISSION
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
#endif`,vb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_b=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Sb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,wb=`uniform sampler2D t2D;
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
}`,Tb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ab=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Eb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rb=`#include <common>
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
}`,Ib=`#if DEPTH_PACKING == 3200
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
}`,Pb=`#define DISTANCE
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
}`,Db=`#define DISTANCE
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
}`,Lb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ub=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fb=`uniform float scale;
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
}`,Nb=`uniform vec3 diffuse;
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
}`,Ob=`#include <common>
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
}`,Bb=`uniform vec3 diffuse;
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
}`,kb=`#define LAMBERT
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
}`,zb=`#define LAMBERT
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
}`,Vb=`#define MATCAP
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
}`,Gb=`#define MATCAP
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
}`,Hb=`#define NORMAL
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
}`,Wb=`#define NORMAL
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
}`,Xb=`#define PHONG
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
}`,qb=`#define PHONG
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
}`,Yb=`#define STANDARD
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
}`,Zb=`#define STANDARD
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
}`,$b=`#define TOON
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
}`,Jb=`#define TOON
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
}`,Kb=`uniform float size;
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
}`,jb=`uniform vec3 diffuse;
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
}`,Qb=`#include <common>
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
}`,e1=`uniform vec3 color;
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
}`,t1=`uniform float rotation;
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
}`,n1=`uniform vec3 diffuse;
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
}`,je={alphahash_fragment:wv,alphahash_pars_fragment:Tv,alphamap_fragment:Av,alphamap_pars_fragment:Ev,alphatest_fragment:Cv,alphatest_pars_fragment:Rv,aomap_fragment:Iv,aomap_pars_fragment:Pv,batching_pars_vertex:Dv,batching_vertex:Lv,begin_vertex:Uv,beginnormal_vertex:Fv,bsdfs:Nv,iridescence_fragment:Ov,bumpmap_pars_fragment:Bv,clipping_planes_fragment:kv,clipping_planes_pars_fragment:zv,clipping_planes_pars_vertex:Vv,clipping_planes_vertex:Gv,color_fragment:Hv,color_pars_fragment:Wv,color_pars_vertex:Xv,color_vertex:qv,common:Yv,cube_uv_reflection_fragment:Zv,defaultnormal_vertex:$v,displacementmap_pars_vertex:Jv,displacementmap_vertex:Kv,emissivemap_fragment:jv,emissivemap_pars_fragment:Qv,colorspace_fragment:e_,colorspace_pars_fragment:t_,envmap_fragment:n_,envmap_common_pars_fragment:i_,envmap_pars_fragment:s_,envmap_pars_vertex:r_,envmap_physical_pars_fragment:g_,envmap_vertex:o_,fog_vertex:a_,fog_pars_vertex:c_,fog_fragment:l_,fog_pars_fragment:h_,gradientmap_pars_fragment:u_,lightmap_pars_fragment:f_,lights_lambert_fragment:d_,lights_lambert_pars_fragment:p_,lights_pars_begin:m_,lights_toon_fragment:x_,lights_toon_pars_fragment:y_,lights_phong_fragment:v_,lights_phong_pars_fragment:__,lights_physical_fragment:b_,lights_physical_pars_fragment:M_,lights_fragment_begin:S_,lights_fragment_maps:w_,lights_fragment_end:T_,logdepthbuf_fragment:A_,logdepthbuf_pars_fragment:E_,logdepthbuf_pars_vertex:C_,logdepthbuf_vertex:R_,map_fragment:I_,map_pars_fragment:P_,map_particle_fragment:D_,map_particle_pars_fragment:L_,metalnessmap_fragment:U_,metalnessmap_pars_fragment:F_,morphinstance_vertex:N_,morphcolor_vertex:O_,morphnormal_vertex:B_,morphtarget_pars_vertex:k_,morphtarget_vertex:z_,normal_fragment_begin:V_,normal_fragment_maps:G_,normal_pars_fragment:H_,normal_pars_vertex:W_,normal_vertex:X_,normalmap_pars_fragment:q_,clearcoat_normal_fragment_begin:Y_,clearcoat_normal_fragment_maps:Z_,clearcoat_pars_fragment:$_,iridescence_pars_fragment:J_,opaque_fragment:K_,packing:j_,premultiplied_alpha_fragment:Q_,project_vertex:eb,dithering_fragment:tb,dithering_pars_fragment:nb,roughnessmap_fragment:ib,roughnessmap_pars_fragment:sb,shadowmap_pars_fragment:rb,shadowmap_pars_vertex:ob,shadowmap_vertex:ab,shadowmask_pars_fragment:cb,skinbase_vertex:lb,skinning_pars_vertex:hb,skinning_vertex:ub,skinnormal_vertex:fb,specularmap_fragment:db,specularmap_pars_fragment:pb,tonemapping_fragment:mb,tonemapping_pars_fragment:gb,transmission_fragment:xb,transmission_pars_fragment:yb,uv_pars_fragment:vb,uv_pars_vertex:_b,uv_vertex:bb,worldpos_vertex:Mb,background_vert:Sb,background_frag:wb,backgroundCube_vert:Tb,backgroundCube_frag:Ab,cube_vert:Eb,cube_frag:Cb,depth_vert:Rb,depth_frag:Ib,distanceRGBA_vert:Pb,distanceRGBA_frag:Db,equirect_vert:Lb,equirect_frag:Ub,linedashed_vert:Fb,linedashed_frag:Nb,meshbasic_vert:Ob,meshbasic_frag:Bb,meshlambert_vert:kb,meshlambert_frag:zb,meshmatcap_vert:Vb,meshmatcap_frag:Gb,meshnormal_vert:Hb,meshnormal_frag:Wb,meshphong_vert:Xb,meshphong_frag:qb,meshphysical_vert:Yb,meshphysical_frag:Zb,meshtoon_vert:$b,meshtoon_frag:Jb,points_vert:Kb,points_frag:jb,shadow_vert:Qb,shadow_frag:e1,sprite_vert:t1,sprite_frag:n1},Ae={common:{diffuse:{value:new xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ze}},envmap:{envMap:{value:null},envMapRotation:{value:new Ze},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ze},normalScale:{value:new pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0},uvTransform:{value:new Ze}},sprite:{diffuse:{value:new xe(16777215)},opacity:{value:1},center:{value:new pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}}},zn={basic:{uniforms:Jt([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:Jt([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new xe(0)}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:Jt([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new xe(0)},specular:{value:new xe(1118481)},shininess:{value:30}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:Jt([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:Jt([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new xe(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:Jt([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:Jt([Ae.points,Ae.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:Jt([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:Jt([Ae.common,Ae.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:Jt([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:Jt([Ae.sprite,Ae.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new Ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ze}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distanceRGBA:{uniforms:Jt([Ae.common,Ae.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distanceRGBA_vert,fragmentShader:je.distanceRGBA_frag},shadow:{uniforms:Jt([Ae.lights,Ae.fog,{color:{value:new xe(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};zn.physical={uniforms:Jt([zn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ze},clearcoatNormalScale:{value:new pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ze},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ze},sheen:{value:0},sheenColor:{value:new xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ze},transmissionSamplerSize:{value:new pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ze},attenuationDistance:{value:0},attenuationColor:{value:new xe(0)},specularColor:{value:new xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ze},anisotropyVector:{value:new pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ze}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};var mu={r:0,b:0,g:0},Us=new ln,i1=new Ge;function s1(s,e,t,n,i,r,o){let a=new xe(0),c=r===!0?0:1,l,h,u=null,f=0,d=null;function m(v){let y=v.isScene===!0?v.background:null;return y&&y.isTexture&&(y=(v.backgroundBlurriness>0?t:e).get(y)),y}function x(v){let y=!1,b=m(v);b===null?p(a,c):b&&b.isColor&&(p(b,1),y=!0);let S=s.xr.getEnvironmentBlendMode();S==="additive"?n.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(v,y){let b=m(y);b&&(b.isCubeTexture||b.mapping===Es)?(h===void 0&&(h=new ft(new Oi(1,1,1),new Ft({name:"BackgroundCubeMaterial",uniforms:Ls(zn.backgroundCube.uniforms),vertexShader:zn.backgroundCube.vertexShader,fragmentShader:zn.backgroundCube.fragmentShader,side:Mt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,T,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Us.copy(y.backgroundRotation),Us.x*=-1,Us.y*=-1,Us.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Us.y*=-1,Us.z*=-1),h.material.uniforms.envMap.value=b,h.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(i1.makeRotationFromEuler(Us)),h.material.toneMapped=nt.getTransfer(b.colorSpace)!==ut,(u!==b||f!==b.version||d!==s.toneMapping)&&(h.material.needsUpdate=!0,u=b,f=b.version,d=s.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new ft(new Ts(2,2),new Ft({name:"BackgroundMaterial",uniforms:Ls(zn.background.uniforms),vertexShader:zn.background.vertexShader,fragmentShader:zn.background.fragmentShader,side:Zn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=nt.getTransfer(b.colorSpace)!==ut,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||f!==b.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,u=b,f=b.version,d=s.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function p(v,y){v.getRGB(mu,wd(s)),n.buffers.color.setClear(mu.r,mu.g,mu.b,y,o)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,y=1){a.set(v),c=y,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,p(a,c)},render:x,addToRenderList:g,dispose:_}}function r1(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null),r=i,o=!1;function a(w,I,z,G,k){let F=!1,R=u(G,z,I);r!==R&&(r=R,l(r.object)),F=d(w,G,z,k),F&&m(w,G,z,k),k!==null&&e.update(k,s.ELEMENT_ARRAY_BUFFER),(F||o)&&(o=!1,y(w,I,z,G),k!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function c(){return s.createVertexArray()}function l(w){return s.bindVertexArray(w)}function h(w){return s.deleteVertexArray(w)}function u(w,I,z){let G=z.wireframe===!0,k=n[w.id];k===void 0&&(k={},n[w.id]=k);let F=k[I.id];F===void 0&&(F={},k[I.id]=F);let R=F[G];return R===void 0&&(R=f(c()),F[G]=R),R}function f(w){let I=[],z=[],G=[];for(let k=0;k<t;k++)I[k]=0,z[k]=0,G[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:z,attributeDivisors:G,object:w,attributes:{},index:null}}function d(w,I,z,G){let k=r.attributes,F=I.attributes,R=0,B=z.getAttributes();for(let U in B)if(B[U].location>=0){let te=k[U],W=F[U];if(W===void 0&&(U==="instanceMatrix"&&w.instanceMatrix&&(W=w.instanceMatrix),U==="instanceColor"&&w.instanceColor&&(W=w.instanceColor)),te===void 0||te.attribute!==W||W&&te.data!==W.data)return!0;R++}return r.attributesNum!==R||r.index!==G}function m(w,I,z,G){let k={},F=I.attributes,R=0,B=z.getAttributes();for(let U in B)if(B[U].location>=0){let te=F[U];te===void 0&&(U==="instanceMatrix"&&w.instanceMatrix&&(te=w.instanceMatrix),U==="instanceColor"&&w.instanceColor&&(te=w.instanceColor));let W={};W.attribute=te,te&&te.data&&(W.data=te.data),k[U]=W,R++}r.attributes=k,r.attributesNum=R,r.index=G}function x(){let w=r.newAttributes;for(let I=0,z=w.length;I<z;I++)w[I]=0}function g(w){p(w,0)}function p(w,I){let z=r.newAttributes,G=r.enabledAttributes,k=r.attributeDivisors;z[w]=1,G[w]===0&&(s.enableVertexAttribArray(w),G[w]=1),k[w]!==I&&(s.vertexAttribDivisor(w,I),k[w]=I)}function _(){let w=r.newAttributes,I=r.enabledAttributes;for(let z=0,G=I.length;z<G;z++)I[z]!==w[z]&&(s.disableVertexAttribArray(z),I[z]=0)}function v(w,I,z,G,k,F,R){R===!0?s.vertexAttribIPointer(w,I,z,k,F):s.vertexAttribPointer(w,I,z,G,k,F)}function y(w,I,z,G){x();let k=G.attributes,F=z.getAttributes(),R=I.defaultAttributeValues;for(let B in F){let U=F[B];if(U.location>=0){let X=k[B];if(X===void 0&&(B==="instanceMatrix"&&w.instanceMatrix&&(X=w.instanceMatrix),B==="instanceColor"&&w.instanceColor&&(X=w.instanceColor)),X!==void 0){let te=X.normalized,W=X.itemSize,ie=e.get(X);if(ie===void 0)continue;let he=ie.buffer,K=ie.type,ne=ie.bytesPerElement,N=K===s.INT||K===s.UNSIGNED_INT||X.gpuType===tc;if(X.isInterleavedBufferAttribute){let O=X.data,Y=O.stride,ee=X.offset;if(O.isInstancedInterleavedBuffer){for(let oe=0;oe<U.locationSize;oe++)p(U.location+oe,O.meshPerAttribute);w.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let oe=0;oe<U.locationSize;oe++)g(U.location+oe);s.bindBuffer(s.ARRAY_BUFFER,he);for(let oe=0;oe<U.locationSize;oe++)v(U.location+oe,W/U.locationSize,K,te,Y*ne,(ee+W/U.locationSize*oe)*ne,N)}else{if(X.isInstancedBufferAttribute){for(let O=0;O<U.locationSize;O++)p(U.location+O,X.meshPerAttribute);w.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let O=0;O<U.locationSize;O++)g(U.location+O);s.bindBuffer(s.ARRAY_BUFFER,he);for(let O=0;O<U.locationSize;O++)v(U.location+O,W/U.locationSize,K,te,W*ne,W/U.locationSize*O*ne,N)}}else if(R!==void 0){let te=R[B];if(te!==void 0)switch(te.length){case 2:s.vertexAttrib2fv(U.location,te);break;case 3:s.vertexAttrib3fv(U.location,te);break;case 4:s.vertexAttrib4fv(U.location,te);break;default:s.vertexAttrib1fv(U.location,te)}}}}_()}function b(){A();for(let w in n){let I=n[w];for(let z in I){let G=I[z];for(let k in G)h(G[k].object),delete G[k];delete I[z]}delete n[w]}}function S(w){if(n[w.id]===void 0)return;let I=n[w.id];for(let z in I){let G=I[z];for(let k in G)h(G[k].object),delete G[k];delete I[z]}delete n[w.id]}function T(w){for(let I in n){let z=n[I];if(z[w.id]===void 0)continue;let G=z[w.id];for(let k in G)h(G[k].object),delete G[k];delete z[w.id]}}function A(){M(),o=!0,r!==i&&(r=i,l(r.object))}function M(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:A,resetDefaultState:M,dispose:b,releaseStatesOfGeometry:S,releaseStatesOfProgram:T,initAttributes:x,enableAttribute:g,disableUnusedAttributes:_}}function o1(s,e,t){let n;function i(l){n=l}function r(l,h){s.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,u){u!==0&&(s.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let m=0;m<u;m++)d+=h[m];t.update(d,n,1)}function c(l,h,u,f){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<l.length;m++)o(l[m],h[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let m=0;for(let x=0;x<u;x++)m+=h[x]*f[x];t.update(m,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function a1(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let T=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(T){return!(T!==Zt&&n.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let A=T===Is&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==En&&n.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==nn&&!A)}function c(T){if(T==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),_=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),v=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),b=m>0,S=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:_,maxVaryings:v,maxFragmentUniforms:y,vertexTextures:b,maxSamples:S}}function c1(s){let e=this,t=null,n=0,i=!1,r=!1,o=new Dn,a=new Ze,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let m=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,p=s.get(u);if(!i||m===null||m.length===0||r&&!g)r?h(null):l();else{let _=r?0:n,v=_*4,y=p.clippingState||null;c.value=y,y=h(m,f,v,d);for(let b=0;b!==v;++b)y[b]=t[b];p.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,m){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=c.value,m!==!0||g===null){let p=d+x*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(g===null||g.length<p)&&(g=new Float32Array(p));for(let v=0,y=d;v!==x;++v,y+=4)o.copy(u[v]).applyMatrix4(_,a),o.normal.toArray(g,y),g[y+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function l1(s){let e=new WeakMap;function t(o,a){return a===Zr?o.mapping=ti:a===$r&&(o.mapping=vi),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Zr||a===$r)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new ko(c.height);return l.fromEquirectangularTexture(s,o),e.set(o,l),o.addEventListener("dispose",i),t(l.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var so=4,v0=[.125,.215,.35,.446,.526,.582],Os=20,Pd=new As,_0=new xe,Dd=null,Ld=0,Ud=0,Fd=!1,Ns=(1+Math.sqrt(5))/2,io=1/Ns,b0=[new L(-Ns,io,0),new L(Ns,io,0),new L(-io,0,Ns),new L(io,0,Ns),new L(0,Ns,-io),new L(0,Ns,io),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],h1=new L,Oc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,r={}){let{size:o=256,position:a=h1}=r;Dd=this._renderer.getRenderTarget(),Ld=this._renderer.getActiveCubeFace(),Ud=this._renderer.getActiveMipmapLevel(),Fd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,i,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=w0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=S0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Dd,Ld,Ud),this._renderer.xr.enabled=Fd,e.scissorTest=!1,gu(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ti||e.mapping===vi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Dd=this._renderer.getRenderTarget(),Ld=this._renderer.getActiveCubeFace(),Ud=this._renderer.getActiveMipmapLevel(),Fd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Ct,minFilter:Ct,generateMipmaps:!1,type:Is,format:Zt,colorSpace:Ni,depthBuffer:!1},i=M0(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=M0(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=u1(r)),this._blurMaterial=f1(r,e,t)}return i}_compileMaterial(e){let t=new ft(this._lodPlanes[0],e);this._renderer.compile(t,Pd)}_sceneToCubeUV(e,t,n,i,r){let c=new Et(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(_0),u.toneMapping=ei,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null));let x=new yn({name:"PMREM.Background",side:Mt,depthWrite:!1,depthTest:!1}),g=new ft(new Oi,x),p=!1,_=e.background;_?_.isColor&&(x.color.copy(_),e.background=null,p=!0):(x.color.copy(_0),p=!0);for(let v=0;v<6;v++){let y=v%3;y===0?(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[v],r.y,r.z)):y===1?(c.up.set(0,0,l[v]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[v],r.z)):(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[v]));let b=this._cubeSize;gu(i,y*b,v>2?b:0,b,b),u.setRenderTarget(i),p&&u.render(g,c),u.render(e,c)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=f,e.background=_}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===ti||e.mapping===vi;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=w0()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=S0());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new ft(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;gu(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Pd)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=b0[(i-r-1)%b0.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ft(this._lodPlanes[i],l),f=l.uniforms,d=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Os-1),x=r/m,g=isFinite(r)?1+Math.floor(h*x):Os;g>Os&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Os}`);let p=[],_=0;for(let T=0;T<Os;++T){let A=T/x,M=Math.exp(-A*A/2);p.push(M),T===0?_+=M:T<g&&(_+=2*M)}for(let T=0;T<p.length;T++)p[T]=p[T]/_;f.envMap.value=e.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:v}=this;f.dTheta.value=m,f.mipInt.value=v-n;let y=this._sizeLods[i],b=3*y*(i>v-so?i-v+so:0),S=4*(this._cubeSize-y);gu(t,b,S,3*y,2*y),c.setRenderTarget(t),c.render(u,Pd)}};function u1(s){let e=[],t=[],n=[],i=s,r=s-so+1+v0.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);t.push(a);let c=1/a;o>s-so?c=v0[o-s+so-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,m=6,x=3,g=2,p=1,_=new Float32Array(x*m*d),v=new Float32Array(g*m*d),y=new Float32Array(p*m*d);for(let S=0;S<d;S++){let T=S%3*2/3-1,A=S>2?0:-1,M=[T,A,0,T+2/3,A,0,T+2/3,A+1,0,T,A,0,T+2/3,A+1,0,T,A+1,0];_.set(M,x*m*S),v.set(f,g*m*S);let w=[S,S,S,S,S,S];y.set(w,p*m*S)}let b=new qe;b.setAttribute("position",new rt(_,x)),b.setAttribute("uv",new rt(v,g)),b.setAttribute("faceIndex",new rt(y,p)),e.push(b),i>so&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function M0(s,e,t){let n=new xn(s,e,t);return n.texture.mapping=Es,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function gu(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function f1(s,e,t){let n=new Float32Array(Os),i=new L(0,1,0);return new Ft({name:"SphericalGaussianBlur",defines:{n:Os,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Xd(),fragmentShader:`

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
		`,blending:Qn,depthTest:!1,depthWrite:!1})}function S0(){return new Ft({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Xd(),fragmentShader:`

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
		`,blending:Qn,depthTest:!1,depthWrite:!1})}function w0(){return new Ft({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Xd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Qn,depthTest:!1,depthWrite:!1})}function Xd(){return`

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
	`}function d1(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Zr||c===$r,h=c===ti||c===vi;if(l||h){let u=e.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Oc(s)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return l&&d&&d.height>0||h&&d&&i(d)?(t===null&&(t=new Oc(s)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function i(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function p1(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&vr("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function m1(s,e,t,n){let i={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let m in f.attributes)e.remove(f.attributes[m]);f.removeEventListener("dispose",o),delete i[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,t.memory.geometries++),f}function c(u){let f=u.attributes;for(let d in f)e.update(f[d],s.ARRAY_BUFFER)}function l(u){let f=[],d=u.index,m=u.attributes.position,x=0;if(d!==null){let _=d.array;x=d.version;for(let v=0,y=_.length;v<y;v+=3){let b=_[v+0],S=_[v+1],T=_[v+2];f.push(b,S,S,T,T,b)}}else if(m!==void 0){let _=m.array;x=m.version;for(let v=0,y=_.length/3-1;v<y;v+=3){let b=v+0,S=v+1,T=v+2;f.push(b,S,S,T,T,b)}}else return;let g=new(Md(f)?Mr:br)(f,1);g.version=x;let p=r.get(u);p&&e.remove(p),r.set(u,g)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function g1(s,e,t){let n;function i(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){s.drawElements(n,d,r,f*o),t.update(d,n,1)}function l(f,d,m){m!==0&&(s.drawElementsInstanced(n,d,r,f*o,m),t.update(d,n,m))}function h(f,d,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];t.update(g,n,1)}function u(f,d,m,x){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,x,0,m);let p=0;for(let _=0;_<m;_++)p+=d[_]*x[_];t.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function x1(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function y1(s,e,t){let n=new WeakMap,i=new st;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let M=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",M)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],v=0;d===!0&&(v=1),m===!0&&(v=2),x===!0&&(v=3);let y=a.attributes.position.count*v,b=1;y>e.maxTextureSize&&(b=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let S=new Float32Array(y*b*4*u),T=new ps(S,y,b,u);T.type=nn,T.needsUpdate=!0;let A=v*4;for(let w=0;w<u;w++){let I=g[w],z=p[w],G=_[w],k=y*b*4*w;for(let F=0;F<I.count;F++){let R=F*A;d===!0&&(i.fromBufferAttribute(I,F),S[k+R+0]=i.x,S[k+R+1]=i.y,S[k+R+2]=i.z,S[k+R+3]=0),m===!0&&(i.fromBufferAttribute(z,F),S[k+R+4]=i.x,S[k+R+5]=i.y,S[k+R+6]=i.z,S[k+R+7]=0),x===!0&&(i.fromBufferAttribute(G,F),S[k+R+8]=i.x,S[k+R+9]=i.y,S[k+R+10]=i.z,S[k+R+11]=G.itemSize===4?i.w:1)}}f={count:u,texture:T,size:new pe(y,b)},n.set(a,f),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let m=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(s,"morphTargetBaseInfluence",m),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function v1(s,e,t,n){let i=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(i.get(u)!==l&&(e.update(u),i.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;i.get(f)!==l&&(f.update(),i.set(f,l))}return u}function o(){i=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var H0=new It,T0=new Cr(1,1),W0=new ps,X0=new ms,q0=new Bi,A0=[],E0=[],C0=new Float32Array(16),R0=new Float32Array(9),I0=new Float32Array(4);function oo(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=A0[i];if(r===void 0&&(r=new Float32Array(i),A0[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function Nt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Ot(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function yu(s,e){let t=E0[e];t===void 0&&(t=new Int32Array(e),E0[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function _1(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function b1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;s.uniform2fv(this.addr,e),Ot(t,e)}}function M1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Nt(t,e))return;s.uniform3fv(this.addr,e),Ot(t,e)}}function S1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;s.uniform4fv(this.addr,e),Ot(t,e)}}function w1(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Nt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Ot(t,e)}else{if(Nt(t,n))return;I0.set(n),s.uniformMatrix2fv(this.addr,!1,I0),Ot(t,n)}}function T1(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Nt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Ot(t,e)}else{if(Nt(t,n))return;R0.set(n),s.uniformMatrix3fv(this.addr,!1,R0),Ot(t,n)}}function A1(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Nt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Ot(t,e)}else{if(Nt(t,n))return;C0.set(n),s.uniformMatrix4fv(this.addr,!1,C0),Ot(t,n)}}function E1(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function C1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;s.uniform2iv(this.addr,e),Ot(t,e)}}function R1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nt(t,e))return;s.uniform3iv(this.addr,e),Ot(t,e)}}function I1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;s.uniform4iv(this.addr,e),Ot(t,e)}}function P1(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function D1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;s.uniform2uiv(this.addr,e),Ot(t,e)}}function L1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nt(t,e))return;s.uniform3uiv(this.addr,e),Ot(t,e)}}function U1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;s.uniform4uiv(this.addr,e),Ot(t,e)}}function F1(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(T0.compareFunction=fu,r=T0):r=H0,t.setTexture2D(e||r,i)}function N1(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||X0,i)}function O1(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||q0,i)}function B1(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||W0,i)}function k1(s){switch(s){case 5126:return _1;case 35664:return b1;case 35665:return M1;case 35666:return S1;case 35674:return w1;case 35675:return T1;case 35676:return A1;case 5124:case 35670:return E1;case 35667:case 35671:return C1;case 35668:case 35672:return R1;case 35669:case 35673:return I1;case 5125:return P1;case 36294:return D1;case 36295:return L1;case 36296:return U1;case 35678:case 36198:case 36298:case 36306:case 35682:return F1;case 35679:case 36299:case 36307:return N1;case 35680:case 36300:case 36308:case 36293:return O1;case 36289:case 36303:case 36311:case 36292:return B1}}function z1(s,e){s.uniform1fv(this.addr,e)}function V1(s,e){let t=oo(e,this.size,2);s.uniform2fv(this.addr,t)}function G1(s,e){let t=oo(e,this.size,3);s.uniform3fv(this.addr,t)}function H1(s,e){let t=oo(e,this.size,4);s.uniform4fv(this.addr,t)}function W1(s,e){let t=oo(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function X1(s,e){let t=oo(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function q1(s,e){let t=oo(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function Y1(s,e){s.uniform1iv(this.addr,e)}function Z1(s,e){s.uniform2iv(this.addr,e)}function $1(s,e){s.uniform3iv(this.addr,e)}function J1(s,e){s.uniform4iv(this.addr,e)}function K1(s,e){s.uniform1uiv(this.addr,e)}function j1(s,e){s.uniform2uiv(this.addr,e)}function Q1(s,e){s.uniform3uiv(this.addr,e)}function eM(s,e){s.uniform4uiv(this.addr,e)}function tM(s,e,t){let n=this.cache,i=e.length,r=yu(t,i);Nt(n,r)||(s.uniform1iv(this.addr,r),Ot(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||H0,r[o])}function nM(s,e,t){let n=this.cache,i=e.length,r=yu(t,i);Nt(n,r)||(s.uniform1iv(this.addr,r),Ot(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||X0,r[o])}function iM(s,e,t){let n=this.cache,i=e.length,r=yu(t,i);Nt(n,r)||(s.uniform1iv(this.addr,r),Ot(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||q0,r[o])}function sM(s,e,t){let n=this.cache,i=e.length,r=yu(t,i);Nt(n,r)||(s.uniform1iv(this.addr,r),Ot(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||W0,r[o])}function rM(s){switch(s){case 5126:return z1;case 35664:return V1;case 35665:return G1;case 35666:return H1;case 35674:return W1;case 35675:return X1;case 35676:return q1;case 5124:case 35670:return Y1;case 35667:case 35671:return Z1;case 35668:case 35672:return $1;case 35669:case 35673:return J1;case 5125:return K1;case 36294:return j1;case 36295:return Q1;case 36296:return eM;case 35678:case 36198:case 36298:case 36306:case 35682:return tM;case 35679:case 36299:case 36307:return nM;case 35680:case 36300:case 36308:case 36293:return iM;case 36289:case 36303:case 36311:case 36292:return sM}}var Od=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=k1(t.type)}},Bd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=rM(t.type)}},kd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(e,t[a.id],n)}}},Nd=/(\w+)(\])?(\[|\.)?/g;function P0(s,e){s.seq.push(e),s.map[e.id]=e}function oM(s,e,t){let n=s.name,i=n.length;for(Nd.lastIndex=0;;){let r=Nd.exec(n),o=Nd.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){P0(t,l===void 0?new Od(a,s,e):new Bd(a,s,e));break}else{let u=t.map[a];u===void 0&&(u=new kd(a),P0(t,u)),t=u}}}var ro=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);oM(r,o,this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function D0(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var aM=37297,cM=0;function lM(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var L0=new Ze;function hM(s){nt._getMatrix(L0,nt.workingColorSpace,s);let e=`mat3( ${L0.elements.map(t=>t.toFixed(4))} )`;switch(nt.getTransfer(s)){case gr:return[e,"LinearTransferOETF"];case ut:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function U0(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+lM(s.getShaderSource(e),a)}else return r}function uM(s,e){let t=hM(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function fM(s,e){let t;switch(e){case ed:t="Linear";break;case td:t="Reinhard";break;case nd:t="Cineon";break;case id:t="ACESFilmic";break;case rd:t="AgX";break;case od:t="Neutral";break;case sd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var xu=new L;function dM(){nt.getLuminanceCoefficients(xu);let s=xu.x.toFixed(4),e=xu.y.toFixed(4),t=xu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function pM(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Nc).join(`
`)}function mM(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function gM(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function Nc(s){return s!==""}function F0(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function N0(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var xM=/^[ \t]*#include +<([\w\d./]+)>/gm;function zd(s){return s.replace(xM,vM)}var yM=new Map;function vM(s,e){let t=je[e];if(t===void 0){let n=yM.get(e);if(n!==void 0)t=je[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return zd(t)}var _M=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function O0(s){return s.replace(_M,bM)}function bM(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function B0(s){let e=`precision ${s.precision} float;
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
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function MM(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Qh?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===Lf?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===kn&&(e="SHADOWMAP_TYPE_VSM"),e}function SM(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case ti:case vi:e="ENVMAP_TYPE_CUBE";break;case Es:e="ENVMAP_TYPE_CUBE_UV";break}return e}function wM(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case vi:e="ENVMAP_MODE_REFRACTION";break}return e}function TM(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Yr:e="ENVMAP_BLENDING_MULTIPLY";break;case jf:e="ENVMAP_BLENDING_MIX";break;case Qf:e="ENVMAP_BLENDING_ADD";break}return e}function AM(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function EM(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=MM(t),l=SM(t),h=wM(t),u=TM(t),f=AM(t),d=pM(t),m=mM(r),x=i.createProgram(),g,p,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Nc).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Nc).join(`
`),p.length>0&&(p+=`
`)):(g=[B0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Nc).join(`
`),p=[B0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ei?"#define TONE_MAPPING":"",t.toneMapping!==ei?je.tonemapping_pars_fragment:"",t.toneMapping!==ei?fM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,uM("linearToOutputTexel",t.outputColorSpace),dM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Nc).join(`
`)),o=zd(o),o=F0(o,t),o=N0(o,t),a=zd(a),a=F0(a,t),a=N0(a,t),o=O0(o),a=O0(a),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===du?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===du?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=_+g+o,y=_+p+a,b=D0(i,i.VERTEX_SHADER,v),S=D0(i,i.FRAGMENT_SHADER,y);i.attachShader(x,b),i.attachShader(x,S),t.index0AttributeName!==void 0?i.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function T(I){if(s.debug.checkShaderErrors){let z=i.getProgramInfoLog(x)||"",G=i.getShaderInfoLog(b)||"",k=i.getShaderInfoLog(S)||"",F=z.trim(),R=G.trim(),B=k.trim(),U=!0,X=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(U=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,x,b,S);else{let te=U0(i,b,"vertex"),W=U0(i,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+F+`
`+te+`
`+W)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(R===""||B==="")&&(X=!1);X&&(I.diagnostics={runnable:U,programLog:F,vertexShader:{log:R,prefix:g},fragmentShader:{log:B,prefix:p}})}i.deleteShader(b),i.deleteShader(S),A=new ro(i,x),M=gM(i,x)}let A;this.getUniforms=function(){return A===void 0&&T(this),A};let M;this.getAttributes=function(){return M===void 0&&T(this),M};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=i.getProgramParameter(x,aM)),w},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=cM++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=b,this.fragmentShader=S,this}var CM=0,Vd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Gd(e),t.set(e,n)),n}},Gd=class{constructor(e){this.id=CM++,this.code=e,this.usedTimes=0}};function RM(s,e,t,n,i,r,o){let a=new gs,c=new Vd,l=new Set,h=[],u=i.logarithmicDepthBuffer,f=i.vertexTextures,d=i.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return l.add(M),M===0?"uv":`uv${M}`}function g(M,w,I,z,G){let k=z.fog,F=G.geometry,R=M.isMeshStandardMaterial?z.environment:null,B=(M.isMeshStandardMaterial?t:e).get(M.envMap||R),U=B&&B.mapping===Es?B.image.height:null,X=m[M.type];M.precision!==null&&(d=i.getMaxPrecision(M.precision),d!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));let te=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,W=te!==void 0?te.length:0,ie=0;F.morphAttributes.position!==void 0&&(ie=1),F.morphAttributes.normal!==void 0&&(ie=2),F.morphAttributes.color!==void 0&&(ie=3);let he,K,ne,N;if(X){let lt=zn[X];he=lt.vertexShader,K=lt.fragmentShader}else he=M.vertexShader,K=M.fragmentShader,c.update(M),ne=c.getVertexShaderID(M),N=c.getFragmentShaderID(M);let O=s.getRenderTarget(),Y=s.state.buffers.depth.getReversed(),ee=G.isInstancedMesh===!0,oe=G.isBatchedMesh===!0,ue=!!M.map,le=!!M.matcap,P=!!B,V=!!M.aoMap,q=!!M.lightMap,j=!!M.bumpMap,Q=!!M.normalMap,fe=!!M.displacementMap,ge=!!M.emissiveMap,ye=!!M.metalnessMap,ke=!!M.roughnessMap,Le=M.anisotropy>0,D=M.clearcoat>0,E=M.dispersion>0,$=M.iridescence>0,re=M.sheen>0,de=M.transmission>0,ce=Le&&!!M.anisotropyMap,Ie=D&&!!M.clearcoatMap,be=D&&!!M.clearcoatNormalMap,Pe=D&&!!M.clearcoatRoughnessMap,De=$&&!!M.iridescenceMap,ve=$&&!!M.iridescenceThicknessMap,Ce=re&&!!M.sheenColorMap,He=re&&!!M.sheenRoughnessMap,Be=!!M.specularMap,Te=!!M.specularColorMap,Ke=!!M.specularIntensityMap,H=de&&!!M.transmissionMap,Se=de&&!!M.thicknessMap,we=!!M.gradientMap,Fe=!!M.alphaMap,_e=M.alphaTest>0,me=!!M.alphaHash,Oe=!!M.extensions,$e=ei;M.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&($e=s.toneMapping);let gt={shaderID:X,shaderType:M.type,shaderName:M.name,vertexShader:he,fragmentShader:K,defines:M.defines,customVertexShaderID:ne,customFragmentShaderID:N,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:oe,batchingColor:oe&&G._colorsTexture!==null,instancing:ee,instancingColor:ee&&G.instanceColor!==null,instancingMorph:ee&&G.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:O===null?s.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:Ni,alphaToCoverage:!!M.alphaToCoverage,map:ue,matcap:le,envMap:P,envMapMode:P&&B.mapping,envMapCubeUVHeight:U,aoMap:V,lightMap:q,bumpMap:j,normalMap:Q,displacementMap:f&&fe,emissiveMap:ge,normalMapObjectSpace:Q&&M.normalMapType===dd,normalMapTangentSpace:Q&&M.normalMapType===_i,metalnessMap:ye,roughnessMap:ke,anisotropy:Le,anisotropyMap:ce,clearcoat:D,clearcoatMap:Ie,clearcoatNormalMap:be,clearcoatRoughnessMap:Pe,dispersion:E,iridescence:$,iridescenceMap:De,iridescenceThicknessMap:ve,sheen:re,sheenColorMap:Ce,sheenRoughnessMap:He,specularMap:Be,specularColorMap:Te,specularIntensityMap:Ke,transmission:de,transmissionMap:H,thicknessMap:Se,gradientMap:we,opaque:M.transparent===!1&&M.blending===Ui&&M.alphaToCoverage===!1,alphaMap:Fe,alphaTest:_e,alphaHash:me,combine:M.combine,mapUv:ue&&x(M.map.channel),aoMapUv:V&&x(M.aoMap.channel),lightMapUv:q&&x(M.lightMap.channel),bumpMapUv:j&&x(M.bumpMap.channel),normalMapUv:Q&&x(M.normalMap.channel),displacementMapUv:fe&&x(M.displacementMap.channel),emissiveMapUv:ge&&x(M.emissiveMap.channel),metalnessMapUv:ye&&x(M.metalnessMap.channel),roughnessMapUv:ke&&x(M.roughnessMap.channel),anisotropyMapUv:ce&&x(M.anisotropyMap.channel),clearcoatMapUv:Ie&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:be&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Pe&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:De&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:ve&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:He&&x(M.sheenRoughnessMap.channel),specularMapUv:Be&&x(M.specularMap.channel),specularColorMapUv:Te&&x(M.specularColorMap.channel),specularIntensityMapUv:Ke&&x(M.specularIntensityMap.channel),transmissionMapUv:H&&x(M.transmissionMap.channel),thicknessMapUv:Se&&x(M.thicknessMap.channel),alphaMapUv:Fe&&x(M.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(Q||Le),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!F.attributes.uv&&(ue||Fe),fog:!!k,useFog:M.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Y,skinning:G.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:W,morphTextureStride:ie,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:s.shadowMap.enabled&&I.length>0,shadowMapType:s.shadowMap.type,toneMapping:$e,decodeVideoTexture:ue&&M.map.isVideoTexture===!0&&nt.getTransfer(M.map.colorSpace)===ut,decodeVideoTextureEmissive:ge&&M.emissiveMap.isVideoTexture===!0&&nt.getTransfer(M.emissiveMap.colorSpace)===ut,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===$t,flipSided:M.side===Mt,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Oe&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Oe&&M.extensions.multiDraw===!0||oe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return gt.vertexUv1s=l.has(1),gt.vertexUv2s=l.has(2),gt.vertexUv3s=l.has(3),l.clear(),gt}function p(M){let w=[];if(M.shaderID?w.push(M.shaderID):(w.push(M.customVertexShaderID),w.push(M.customFragmentShaderID)),M.defines!==void 0)for(let I in M.defines)w.push(I),w.push(M.defines[I]);return M.isRawShaderMaterial===!1&&(_(w,M),v(w,M),w.push(s.outputColorSpace)),w.push(M.customProgramCacheKey),w.join()}function _(M,w){M.push(w.precision),M.push(w.outputColorSpace),M.push(w.envMapMode),M.push(w.envMapCubeUVHeight),M.push(w.mapUv),M.push(w.alphaMapUv),M.push(w.lightMapUv),M.push(w.aoMapUv),M.push(w.bumpMapUv),M.push(w.normalMapUv),M.push(w.displacementMapUv),M.push(w.emissiveMapUv),M.push(w.metalnessMapUv),M.push(w.roughnessMapUv),M.push(w.anisotropyMapUv),M.push(w.clearcoatMapUv),M.push(w.clearcoatNormalMapUv),M.push(w.clearcoatRoughnessMapUv),M.push(w.iridescenceMapUv),M.push(w.iridescenceThicknessMapUv),M.push(w.sheenColorMapUv),M.push(w.sheenRoughnessMapUv),M.push(w.specularMapUv),M.push(w.specularColorMapUv),M.push(w.specularIntensityMapUv),M.push(w.transmissionMapUv),M.push(w.thicknessMapUv),M.push(w.combine),M.push(w.fogExp2),M.push(w.sizeAttenuation),M.push(w.morphTargetsCount),M.push(w.morphAttributeCount),M.push(w.numDirLights),M.push(w.numPointLights),M.push(w.numSpotLights),M.push(w.numSpotLightMaps),M.push(w.numHemiLights),M.push(w.numRectAreaLights),M.push(w.numDirLightShadows),M.push(w.numPointLightShadows),M.push(w.numSpotLightShadows),M.push(w.numSpotLightShadowsWithMaps),M.push(w.numLightProbes),M.push(w.shadowMapType),M.push(w.toneMapping),M.push(w.numClippingPlanes),M.push(w.numClipIntersection),M.push(w.depthPacking)}function v(M,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),w.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),M.push(a.mask)}function y(M){let w=m[M.type],I;if(w){let z=zn[w];I=Td.clone(z.uniforms)}else I=M.uniforms;return I}function b(M,w){let I;for(let z=0,G=h.length;z<G;z++){let k=h[z];if(k.cacheKey===w){I=k,++I.usedTimes;break}}return I===void 0&&(I=new EM(s,w,M,r),h.push(I)),I}function S(M){if(--M.usedTimes===0){let w=h.indexOf(M);h[w]=h[h.length-1],h.pop(),M.destroy()}}function T(M){c.remove(M)}function A(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:y,acquireProgram:b,releaseProgram:S,releaseShaderCache:T,programs:h,dispose:A}}function IM(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function PM(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function k0(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function z0(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(u,f,d,m,x,g){let p=s[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:m,renderOrder:u.renderOrder,z:x,group:g},s[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=x,p.group=g),e++,p}function a(u,f,d,m,x,g){let p=o(u,f,d,m,x,g);d.transmission>0?n.push(p):d.transparent===!0?i.push(p):t.push(p)}function c(u,f,d,m,x,g){let p=o(u,f,d,m,x,g);d.transmission>0?n.unshift(p):d.transparent===!0?i.unshift(p):t.unshift(p)}function l(u,f){t.length>1&&t.sort(u||PM),n.length>1&&n.sort(f||k0),i.length>1&&i.sort(f||k0)}function h(){for(let u=e,f=s.length;u<f;u++){let d=s[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:h,sort:l}}function DM(){let s=new WeakMap;function e(n,i){let r=s.get(n),o;return r===void 0?(o=new z0,s.set(n,[o])):i>=r.length?(o=new z0,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function LM(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new xe};break;case"SpotLight":t={position:new L,direction:new L,color:new xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new xe,groundColor:new xe};break;case"RectAreaLight":t={color:new xe,position:new L,halfWidth:new L,halfHeight:new L};break}return s[e.id]=t,t}}}function UM(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var FM=0;function NM(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function OM(s){let e=new LM,t=UM(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new L);let i=new L,r=new Ge,o=new Ge;function a(l){let h=0,u=0,f=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let d=0,m=0,x=0,g=0,p=0,_=0,v=0,y=0,b=0,S=0,T=0;l.sort(NM);for(let M=0,w=l.length;M<w;M++){let I=l[M],z=I.color,G=I.intensity,k=I.distance,F=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=z.r*G,u+=z.g*G,f+=z.b*G;else if(I.isLightProbe){for(let R=0;R<9;R++)n.probe[R].addScaledVector(I.sh.coefficients[R],G);T++}else if(I.isDirectionalLight){let R=e.get(I);if(R.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let B=I.shadow,U=t.get(I);U.shadowIntensity=B.intensity,U.shadowBias=B.bias,U.shadowNormalBias=B.normalBias,U.shadowRadius=B.radius,U.shadowMapSize=B.mapSize,n.directionalShadow[d]=U,n.directionalShadowMap[d]=F,n.directionalShadowMatrix[d]=I.shadow.matrix,_++}n.directional[d]=R,d++}else if(I.isSpotLight){let R=e.get(I);R.position.setFromMatrixPosition(I.matrixWorld),R.color.copy(z).multiplyScalar(G),R.distance=k,R.coneCos=Math.cos(I.angle),R.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),R.decay=I.decay,n.spot[x]=R;let B=I.shadow;if(I.map&&(n.spotLightMap[b]=I.map,b++,B.updateMatrices(I),I.castShadow&&S++),n.spotLightMatrix[x]=B.matrix,I.castShadow){let U=t.get(I);U.shadowIntensity=B.intensity,U.shadowBias=B.bias,U.shadowNormalBias=B.normalBias,U.shadowRadius=B.radius,U.shadowMapSize=B.mapSize,n.spotShadow[x]=U,n.spotShadowMap[x]=F,y++}x++}else if(I.isRectAreaLight){let R=e.get(I);R.color.copy(z).multiplyScalar(G),R.halfWidth.set(I.width*.5,0,0),R.halfHeight.set(0,I.height*.5,0),n.rectArea[g]=R,g++}else if(I.isPointLight){let R=e.get(I);if(R.color.copy(I.color).multiplyScalar(I.intensity),R.distance=I.distance,R.decay=I.decay,I.castShadow){let B=I.shadow,U=t.get(I);U.shadowIntensity=B.intensity,U.shadowBias=B.bias,U.shadowNormalBias=B.normalBias,U.shadowRadius=B.radius,U.shadowMapSize=B.mapSize,U.shadowCameraNear=B.camera.near,U.shadowCameraFar=B.camera.far,n.pointShadow[m]=U,n.pointShadowMap[m]=F,n.pointShadowMatrix[m]=I.shadow.matrix,v++}n.point[m]=R,m++}else if(I.isHemisphereLight){let R=e.get(I);R.skyColor.copy(I.color).multiplyScalar(G),R.groundColor.copy(I.groundColor).multiplyScalar(G),n.hemi[p]=R,p++}}g>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ae.LTC_FLOAT_1,n.rectAreaLTC2=Ae.LTC_FLOAT_2):(n.rectAreaLTC1=Ae.LTC_HALF_1,n.rectAreaLTC2=Ae.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let A=n.hash;(A.directionalLength!==d||A.pointLength!==m||A.spotLength!==x||A.rectAreaLength!==g||A.hemiLength!==p||A.numDirectionalShadows!==_||A.numPointShadows!==v||A.numSpotShadows!==y||A.numSpotMaps!==b||A.numLightProbes!==T)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=y+b-S,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=T,A.directionalLength=d,A.pointLength=m,A.spotLength=x,A.rectAreaLength=g,A.hemiLength=p,A.numDirectionalShadows=_,A.numPointShadows=v,A.numSpotShadows=y,A.numSpotMaps=b,A.numLightProbes=T,n.version=FM++)}function c(l,h){let u=0,f=0,d=0,m=0,x=0,g=h.matrixWorldInverse;for(let p=0,_=l.length;p<_;p++){let v=l[p];if(v.isDirectionalLight){let y=n.directional[u];y.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(g),u++}else if(v.isSpotLight){let y=n.spot[d];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(g),d++}else if(v.isRectAreaLight){let y=n.rectArea[m];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(g),o.identity(),r.copy(v.matrixWorld),r.premultiply(g),o.extractRotation(r),y.halfWidth.set(v.width*.5,0,0),y.halfHeight.set(0,v.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),m++}else if(v.isPointLight){let y=n.point[f];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(g),f++}else if(v.isHemisphereLight){let y=n.hemi[x];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(g),x++}}}return{setup:a,setupView:c,state:n}}function V0(s){let e=new OM(s),t=[],n=[];function i(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function BM(s){let e=new WeakMap;function t(i,r=0){let o=e.get(i),a;return o===void 0?(a=new V0(s),e.set(i,[a])):r>=o.length?(a=new V0(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var kM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,zM=`uniform sampler2D shadow_pass;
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
}`;function VM(s,e,t){let n=new xi,i=new pe,r=new pe,o=new st,a=new zr({depthPacking:fd}),c=new Vr,l={},h=t.maxTextureSize,u={[Zn]:Mt,[Mt]:Zn,[$t]:$t},f=new Ft({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pe},radius:{value:4}},vertexShader:kM,fragmentShader:zM}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new qe;m.setAttribute("position",new rt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ft(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Qh;let p=this.type;this.render=function(S,T,A){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;let M=s.getRenderTarget(),w=s.getActiveCubeFace(),I=s.getActiveMipmapLevel(),z=s.state;z.setBlending(Qn),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let G=p!==kn&&this.type===kn,k=p===kn&&this.type!==kn;for(let F=0,R=S.length;F<R;F++){let B=S[F],U=B.shadow;if(U===void 0){console.warn("THREE.WebGLShadowMap:",B,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;i.copy(U.mapSize);let X=U.getFrameExtents();if(i.multiply(X),r.copy(U.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/X.x),i.x=r.x*X.x,U.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/X.y),i.y=r.y*X.y,U.mapSize.y=r.y)),U.map===null||G===!0||k===!0){let W=this.type!==kn?{minFilter:zt,magFilter:zt}:{};U.map!==null&&U.map.dispose(),U.map=new xn(i.x,i.y,W),U.map.texture.name=B.name+".shadowMap",U.camera.updateProjectionMatrix()}s.setRenderTarget(U.map),s.clear();let te=U.getViewportCount();for(let W=0;W<te;W++){let ie=U.getViewport(W);o.set(r.x*ie.x,r.y*ie.y,r.x*ie.z,r.y*ie.w),z.viewport(o),U.updateMatrices(B,W),n=U.getFrustum(),y(T,A,U.camera,B,this.type)}U.isPointLightShadow!==!0&&this.type===kn&&_(U,A),U.needsUpdate=!1}p=this.type,g.needsUpdate=!1,s.setRenderTarget(M,w,I)};function _(S,T){let A=e.update(x);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new xn(i.x,i.y)),f.uniforms.shadow_pass.value=S.map.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,s.setRenderTarget(S.mapPass),s.clear(),s.renderBufferDirect(T,null,A,f,x,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,s.setRenderTarget(S.map),s.clear(),s.renderBufferDirect(T,null,A,d,x,null)}function v(S,T,A,M){let w=null,I=A.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(I!==void 0)w=I;else if(w=A.isPointLight===!0?c:a,s.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){let z=w.uuid,G=T.uuid,k=l[z];k===void 0&&(k={},l[z]=k);let F=k[G];F===void 0&&(F=w.clone(),k[G]=F,T.addEventListener("dispose",b)),w=F}if(w.visible=T.visible,w.wireframe=T.wireframe,M===kn?w.side=T.shadowSide!==null?T.shadowSide:T.side:w.side=T.shadowSide!==null?T.shadowSide:u[T.side],w.alphaMap=T.alphaMap,w.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,w.map=T.map,w.clipShadows=T.clipShadows,w.clippingPlanes=T.clippingPlanes,w.clipIntersection=T.clipIntersection,w.displacementMap=T.displacementMap,w.displacementScale=T.displacementScale,w.displacementBias=T.displacementBias,w.wireframeLinewidth=T.wireframeLinewidth,w.linewidth=T.linewidth,A.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let z=s.properties.get(w);z.light=A}return w}function y(S,T,A,M,w){if(S.visible===!1)return;if(S.layers.test(T.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&w===kn)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,S.matrixWorld);let G=e.update(S),k=S.material;if(Array.isArray(k)){let F=G.groups;for(let R=0,B=F.length;R<B;R++){let U=F[R],X=k[U.materialIndex];if(X&&X.visible){let te=v(S,X,M,w);S.onBeforeShadow(s,S,T,A,G,te,U),s.renderBufferDirect(A,null,G,te,S,U),S.onAfterShadow(s,S,T,A,G,te,U)}}}else if(k.visible){let F=v(S,k,M,w);S.onBeforeShadow(s,S,T,A,G,F,null),s.renderBufferDirect(A,null,G,F,S,null),S.onAfterShadow(s,S,T,A,G,F,null)}}let z=S.children;for(let G=0,k=z.length;G<k;G++)y(z[G],T,A,M,w)}function b(S){S.target.removeEventListener("dispose",b);for(let A in l){let M=l[A],w=S.target.uuid;w in M&&(M[w].dispose(),delete M[w])}}}var GM={[Ya]:Za,[$a]:ja,[Ja]:Qa,[Fi]:Ka,[Za]:Ya,[ja]:$a,[Qa]:Ja,[Ka]:Fi};function HM(s,e){function t(){let H=!1,Se=new st,we=null,Fe=new st(0,0,0,0);return{setMask:function(_e){we!==_e&&!H&&(s.colorMask(_e,_e,_e,_e),we=_e)},setLocked:function(_e){H=_e},setClear:function(_e,me,Oe,$e,gt){gt===!0&&(_e*=$e,me*=$e,Oe*=$e),Se.set(_e,me,Oe,$e),Fe.equals(Se)===!1&&(s.clearColor(_e,me,Oe,$e),Fe.copy(Se))},reset:function(){H=!1,we=null,Fe.set(-1,0,0,0)}}}function n(){let H=!1,Se=!1,we=null,Fe=null,_e=null;return{setReversed:function(me){if(Se!==me){let Oe=e.get("EXT_clip_control");me?Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.ZERO_TO_ONE_EXT):Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.NEGATIVE_ONE_TO_ONE_EXT),Se=me;let $e=_e;_e=null,this.setClear($e)}},getReversed:function(){return Se},setTest:function(me){me?O(s.DEPTH_TEST):Y(s.DEPTH_TEST)},setMask:function(me){we!==me&&!H&&(s.depthMask(me),we=me)},setFunc:function(me){if(Se&&(me=GM[me]),Fe!==me){switch(me){case Ya:s.depthFunc(s.NEVER);break;case Za:s.depthFunc(s.ALWAYS);break;case $a:s.depthFunc(s.LESS);break;case Fi:s.depthFunc(s.LEQUAL);break;case Ja:s.depthFunc(s.EQUAL);break;case Ka:s.depthFunc(s.GEQUAL);break;case ja:s.depthFunc(s.GREATER);break;case Qa:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Fe=me}},setLocked:function(me){H=me},setClear:function(me){_e!==me&&(Se&&(me=1-me),s.clearDepth(me),_e=me)},reset:function(){H=!1,we=null,Fe=null,_e=null,Se=!1}}}function i(){let H=!1,Se=null,we=null,Fe=null,_e=null,me=null,Oe=null,$e=null,gt=null;return{setTest:function(lt){H||(lt?O(s.STENCIL_TEST):Y(s.STENCIL_TEST))},setMask:function(lt){Se!==lt&&!H&&(s.stencilMask(lt),Se=lt)},setFunc:function(lt,oi,Wn){(we!==lt||Fe!==oi||_e!==Wn)&&(s.stencilFunc(lt,oi,Wn),we=lt,Fe=oi,_e=Wn)},setOp:function(lt,oi,Wn){(me!==lt||Oe!==oi||$e!==Wn)&&(s.stencilOp(lt,oi,Wn),me=lt,Oe=oi,$e=Wn)},setLocked:function(lt){H=lt},setClear:function(lt){gt!==lt&&(s.clearStencil(lt),gt=lt)},reset:function(){H=!1,Se=null,we=null,Fe=null,_e=null,me=null,Oe=null,$e=null,gt=null}}}let r=new t,o=new n,a=new i,c=new WeakMap,l=new WeakMap,h={},u={},f=new WeakMap,d=[],m=null,x=!1,g=null,p=null,_=null,v=null,y=null,b=null,S=null,T=new xe(0,0,0),A=0,M=!1,w=null,I=null,z=null,G=null,k=null,F=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),R=!1,B=0,U=s.getParameter(s.VERSION);U.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(U)[1]),R=B>=1):U.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),R=B>=2);let X=null,te={},W=s.getParameter(s.SCISSOR_BOX),ie=s.getParameter(s.VIEWPORT),he=new st().fromArray(W),K=new st().fromArray(ie);function ne(H,Se,we,Fe){let _e=new Uint8Array(4),me=s.createTexture();s.bindTexture(H,me),s.texParameteri(H,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(H,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Oe=0;Oe<we;Oe++)H===s.TEXTURE_3D||H===s.TEXTURE_2D_ARRAY?s.texImage3D(Se,0,s.RGBA,1,1,Fe,0,s.RGBA,s.UNSIGNED_BYTE,_e):s.texImage2D(Se+Oe,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,_e);return me}let N={};N[s.TEXTURE_2D]=ne(s.TEXTURE_2D,s.TEXTURE_2D,1),N[s.TEXTURE_CUBE_MAP]=ne(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),N[s.TEXTURE_2D_ARRAY]=ne(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),N[s.TEXTURE_3D]=ne(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),O(s.DEPTH_TEST),o.setFunc(Fi),j(!1),Q(jh),O(s.CULL_FACE),V(Qn);function O(H){h[H]!==!0&&(s.enable(H),h[H]=!0)}function Y(H){h[H]!==!1&&(s.disable(H),h[H]=!1)}function ee(H,Se){return u[H]!==Se?(s.bindFramebuffer(H,Se),u[H]=Se,H===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=Se),H===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=Se),!0):!1}function oe(H,Se){let we=d,Fe=!1;if(H){we=f.get(Se),we===void 0&&(we=[],f.set(Se,we));let _e=H.textures;if(we.length!==_e.length||we[0]!==s.COLOR_ATTACHMENT0){for(let me=0,Oe=_e.length;me<Oe;me++)we[me]=s.COLOR_ATTACHMENT0+me;we.length=_e.length,Fe=!0}}else we[0]!==s.BACK&&(we[0]=s.BACK,Fe=!0);Fe&&s.drawBuffers(we)}function ue(H){return m!==H?(s.useProgram(H),m=H,!0):!1}let le={[mi]:s.FUNC_ADD,[Ff]:s.FUNC_SUBTRACT,[Nf]:s.FUNC_REVERSE_SUBTRACT};le[Of]=s.MIN,le[Bf]=s.MAX;let P={[kf]:s.ZERO,[zf]:s.ONE,[Vf]:s.SRC_COLOR,[Uo]:s.SRC_ALPHA,[Yf]:s.SRC_ALPHA_SATURATE,[Xf]:s.DST_COLOR,[Hf]:s.DST_ALPHA,[Gf]:s.ONE_MINUS_SRC_COLOR,[Fo]:s.ONE_MINUS_SRC_ALPHA,[qf]:s.ONE_MINUS_DST_COLOR,[Wf]:s.ONE_MINUS_DST_ALPHA,[Zf]:s.CONSTANT_COLOR,[$f]:s.ONE_MINUS_CONSTANT_COLOR,[Jf]:s.CONSTANT_ALPHA,[Kf]:s.ONE_MINUS_CONSTANT_ALPHA};function V(H,Se,we,Fe,_e,me,Oe,$e,gt,lt){if(H===Qn){x===!0&&(Y(s.BLEND),x=!1);return}if(x===!1&&(O(s.BLEND),x=!0),H!==Uf){if(H!==g||lt!==M){if((p!==mi||y!==mi)&&(s.blendEquation(s.FUNC_ADD),p=mi,y=mi),lt)switch(H){case Ui:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case eu:s.blendFunc(s.ONE,s.ONE);break;case tu:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case nu:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case Ui:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case eu:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case tu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case nu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}_=null,v=null,b=null,S=null,T.set(0,0,0),A=0,g=H,M=lt}return}_e=_e||Se,me=me||we,Oe=Oe||Fe,(Se!==p||_e!==y)&&(s.blendEquationSeparate(le[Se],le[_e]),p=Se,y=_e),(we!==_||Fe!==v||me!==b||Oe!==S)&&(s.blendFuncSeparate(P[we],P[Fe],P[me],P[Oe]),_=we,v=Fe,b=me,S=Oe),($e.equals(T)===!1||gt!==A)&&(s.blendColor($e.r,$e.g,$e.b,gt),T.copy($e),A=gt),g=H,M=!1}function q(H,Se){H.side===$t?Y(s.CULL_FACE):O(s.CULL_FACE);let we=H.side===Mt;Se&&(we=!we),j(we),H.blending===Ui&&H.transparent===!1?V(Qn):V(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),o.setFunc(H.depthFunc),o.setTest(H.depthTest),o.setMask(H.depthWrite),r.setMask(H.colorWrite);let Fe=H.stencilWrite;a.setTest(Fe),Fe&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),ge(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?O(s.SAMPLE_ALPHA_TO_COVERAGE):Y(s.SAMPLE_ALPHA_TO_COVERAGE)}function j(H){w!==H&&(H?s.frontFace(s.CW):s.frontFace(s.CCW),w=H)}function Q(H){H!==Pf?(O(s.CULL_FACE),H!==I&&(H===jh?s.cullFace(s.BACK):H===Df?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Y(s.CULL_FACE),I=H}function fe(H){H!==z&&(R&&s.lineWidth(H),z=H)}function ge(H,Se,we){H?(O(s.POLYGON_OFFSET_FILL),(G!==Se||k!==we)&&(s.polygonOffset(Se,we),G=Se,k=we)):Y(s.POLYGON_OFFSET_FILL)}function ye(H){H?O(s.SCISSOR_TEST):Y(s.SCISSOR_TEST)}function ke(H){H===void 0&&(H=s.TEXTURE0+F-1),X!==H&&(s.activeTexture(H),X=H)}function Le(H,Se,we){we===void 0&&(X===null?we=s.TEXTURE0+F-1:we=X);let Fe=te[we];Fe===void 0&&(Fe={type:void 0,texture:void 0},te[we]=Fe),(Fe.type!==H||Fe.texture!==Se)&&(X!==we&&(s.activeTexture(we),X=we),s.bindTexture(H,Se||N[H]),Fe.type=H,Fe.texture=Se)}function D(){let H=te[X];H!==void 0&&H.type!==void 0&&(s.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function E(){try{s.compressedTexImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function $(){try{s.compressedTexImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function re(){try{s.texSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function de(){try{s.texSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ce(){try{s.compressedTexSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ie(){try{s.compressedTexSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function be(){try{s.texStorage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Pe(){try{s.texStorage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function De(){try{s.texImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ve(){try{s.texImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ce(H){he.equals(H)===!1&&(s.scissor(H.x,H.y,H.z,H.w),he.copy(H))}function He(H){K.equals(H)===!1&&(s.viewport(H.x,H.y,H.z,H.w),K.copy(H))}function Be(H,Se){let we=l.get(Se);we===void 0&&(we=new WeakMap,l.set(Se,we));let Fe=we.get(H);Fe===void 0&&(Fe=s.getUniformBlockIndex(Se,H.name),we.set(H,Fe))}function Te(H,Se){let Fe=l.get(Se).get(H);c.get(Se)!==Fe&&(s.uniformBlockBinding(Se,Fe,H.__bindingPointIndex),c.set(Se,Fe))}function Ke(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},X=null,te={},u={},f=new WeakMap,d=[],m=null,x=!1,g=null,p=null,_=null,v=null,y=null,b=null,S=null,T=new xe(0,0,0),A=0,M=!1,w=null,I=null,z=null,G=null,k=null,he.set(0,0,s.canvas.width,s.canvas.height),K.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:O,disable:Y,bindFramebuffer:ee,drawBuffers:oe,useProgram:ue,setBlending:V,setMaterial:q,setFlipSided:j,setCullFace:Q,setLineWidth:fe,setPolygonOffset:ge,setScissorTest:ye,activeTexture:ke,bindTexture:Le,unbindTexture:D,compressedTexImage2D:E,compressedTexImage3D:$,texImage2D:De,texImage3D:ve,updateUBOMapping:Be,uniformBlockBinding:Te,texStorage2D:be,texStorage3D:Pe,texSubImage2D:re,texSubImage3D:de,compressedTexSubImage2D:ce,compressedTexSubImage3D:Ie,scissor:Ce,viewport:He,reset:Ke}}function WM(s,e,t,n,i,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new pe,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(D,E){return d?new OffscreenCanvas(D,E):yr("canvas")}function x(D,E,$){let re=1,de=Le(D);if((de.width>$||de.height>$)&&(re=$/Math.max(de.width,de.height)),re<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let ce=Math.floor(re*de.width),Ie=Math.floor(re*de.height);u===void 0&&(u=m(ce,Ie));let be=E?m(ce,Ie):u;return be.width=ce,be.height=Ie,be.getContext("2d").drawImage(D,0,0,ce,Ie),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+de.width+"x"+de.height+") to ("+ce+"x"+Ie+")."),be}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+de.width+"x"+de.height+")."),D;return D}function g(D){return D.generateMipmaps}function p(D){s.generateMipmap(D)}function _(D){return D.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?s.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function v(D,E,$,re,de=!1){if(D!==null){if(s[D]!==void 0)return s[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let ce=E;if(E===s.RED&&($===s.FLOAT&&(ce=s.R32F),$===s.HALF_FLOAT&&(ce=s.R16F),$===s.UNSIGNED_BYTE&&(ce=s.R8)),E===s.RED_INTEGER&&($===s.UNSIGNED_BYTE&&(ce=s.R8UI),$===s.UNSIGNED_SHORT&&(ce=s.R16UI),$===s.UNSIGNED_INT&&(ce=s.R32UI),$===s.BYTE&&(ce=s.R8I),$===s.SHORT&&(ce=s.R16I),$===s.INT&&(ce=s.R32I)),E===s.RG&&($===s.FLOAT&&(ce=s.RG32F),$===s.HALF_FLOAT&&(ce=s.RG16F),$===s.UNSIGNED_BYTE&&(ce=s.RG8)),E===s.RG_INTEGER&&($===s.UNSIGNED_BYTE&&(ce=s.RG8UI),$===s.UNSIGNED_SHORT&&(ce=s.RG16UI),$===s.UNSIGNED_INT&&(ce=s.RG32UI),$===s.BYTE&&(ce=s.RG8I),$===s.SHORT&&(ce=s.RG16I),$===s.INT&&(ce=s.RG32I)),E===s.RGB_INTEGER&&($===s.UNSIGNED_BYTE&&(ce=s.RGB8UI),$===s.UNSIGNED_SHORT&&(ce=s.RGB16UI),$===s.UNSIGNED_INT&&(ce=s.RGB32UI),$===s.BYTE&&(ce=s.RGB8I),$===s.SHORT&&(ce=s.RGB16I),$===s.INT&&(ce=s.RGB32I)),E===s.RGBA_INTEGER&&($===s.UNSIGNED_BYTE&&(ce=s.RGBA8UI),$===s.UNSIGNED_SHORT&&(ce=s.RGBA16UI),$===s.UNSIGNED_INT&&(ce=s.RGBA32UI),$===s.BYTE&&(ce=s.RGBA8I),$===s.SHORT&&(ce=s.RGBA16I),$===s.INT&&(ce=s.RGBA32I)),E===s.RGB&&($===s.UNSIGNED_INT_5_9_9_9_REV&&(ce=s.RGB9_E5),$===s.UNSIGNED_INT_10F_11F_11F_REV&&(ce=s.R11F_G11F_B10F)),E===s.RGBA){let Ie=de?gr:nt.getTransfer(re);$===s.FLOAT&&(ce=s.RGBA32F),$===s.HALF_FLOAT&&(ce=s.RGBA16F),$===s.UNSIGNED_BYTE&&(ce=Ie===ut?s.SRGB8_ALPHA8:s.RGBA8),$===s.UNSIGNED_SHORT_4_4_4_4&&(ce=s.RGBA4),$===s.UNSIGNED_SHORT_5_5_5_1&&(ce=s.RGB5_A1)}return(ce===s.R16F||ce===s.R32F||ce===s.RG16F||ce===s.RG32F||ce===s.RGBA16F||ce===s.RGBA32F)&&e.get("EXT_color_buffer_float"),ce}function y(D,E){let $;return D?E===null||E===ni||E===Ps?$=s.DEPTH24_STENCIL8:E===nn?$=s.DEPTH32F_STENCIL8:E===Rs&&($=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===ni||E===Ps?$=s.DEPTH_COMPONENT24:E===nn?$=s.DEPTH_COMPONENT32F:E===Rs&&($=s.DEPTH_COMPONENT16),$}function b(D,E){return g(D)===!0||D.isFramebufferTexture&&D.minFilter!==zt&&D.minFilter!==Ct?Math.log2(Math.max(E.width,E.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?E.mipmaps.length:1}function S(D){let E=D.target;E.removeEventListener("dispose",S),A(E),E.isVideoTexture&&h.delete(E)}function T(D){let E=D.target;E.removeEventListener("dispose",T),w(E)}function A(D){let E=n.get(D);if(E.__webglInit===void 0)return;let $=D.source,re=f.get($);if(re){let de=re[E.__cacheKey];de.usedTimes--,de.usedTimes===0&&M(D),Object.keys(re).length===0&&f.delete($)}n.remove(D)}function M(D){let E=n.get(D);s.deleteTexture(E.__webglTexture);let $=D.source,re=f.get($);delete re[E.__cacheKey],o.memory.textures--}function w(D){let E=n.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),n.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let re=0;re<6;re++){if(Array.isArray(E.__webglFramebuffer[re]))for(let de=0;de<E.__webglFramebuffer[re].length;de++)s.deleteFramebuffer(E.__webglFramebuffer[re][de]);else s.deleteFramebuffer(E.__webglFramebuffer[re]);E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer[re])}else{if(Array.isArray(E.__webglFramebuffer))for(let re=0;re<E.__webglFramebuffer.length;re++)s.deleteFramebuffer(E.__webglFramebuffer[re]);else s.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&s.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let re=0;re<E.__webglColorRenderbuffer.length;re++)E.__webglColorRenderbuffer[re]&&s.deleteRenderbuffer(E.__webglColorRenderbuffer[re]);E.__webglDepthRenderbuffer&&s.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let $=D.textures;for(let re=0,de=$.length;re<de;re++){let ce=n.get($[re]);ce.__webglTexture&&(s.deleteTexture(ce.__webglTexture),o.memory.textures--),n.remove($[re])}n.remove(D)}let I=0;function z(){I=0}function G(){let D=I;return D>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+i.maxTextures),I+=1,D}function k(D){let E=[];return E.push(D.wrapS),E.push(D.wrapT),E.push(D.wrapR||0),E.push(D.magFilter),E.push(D.minFilter),E.push(D.anisotropy),E.push(D.internalFormat),E.push(D.format),E.push(D.type),E.push(D.generateMipmaps),E.push(D.premultiplyAlpha),E.push(D.flipY),E.push(D.unpackAlignment),E.push(D.colorSpace),E.join()}function F(D,E){let $=n.get(D);if(D.isVideoTexture&&ye(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&$.__version!==D.version){let re=D.image;if(re===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{N($,D,E);return}}else D.isExternalTexture&&($.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,$.__webglTexture,s.TEXTURE0+E)}function R(D,E){let $=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&$.__version!==D.version){N($,D,E);return}t.bindTexture(s.TEXTURE_2D_ARRAY,$.__webglTexture,s.TEXTURE0+E)}function B(D,E){let $=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&$.__version!==D.version){N($,D,E);return}t.bindTexture(s.TEXTURE_3D,$.__webglTexture,s.TEXTURE0+E)}function U(D,E){let $=n.get(D);if(D.version>0&&$.__version!==D.version){O($,D,E);return}t.bindTexture(s.TEXTURE_CUBE_MAP,$.__webglTexture,s.TEXTURE0+E)}let X={[$n]:s.REPEAT,[en]:s.CLAMP_TO_EDGE,[dr]:s.MIRRORED_REPEAT},te={[zt]:s.NEAREST,[iu]:s.NEAREST_MIPMAP_NEAREST,[Cs]:s.NEAREST_MIPMAP_LINEAR,[Ct]:s.LINEAR,[Jr]:s.LINEAR_MIPMAP_NEAREST,[_n]:s.LINEAR_MIPMAP_LINEAR},W={[pd]:s.NEVER,[_d]:s.ALWAYS,[md]:s.LESS,[fu]:s.LEQUAL,[gd]:s.EQUAL,[vd]:s.GEQUAL,[xd]:s.GREATER,[yd]:s.NOTEQUAL};function ie(D,E){if(E.type===nn&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===Ct||E.magFilter===Jr||E.magFilter===Cs||E.magFilter===_n||E.minFilter===Ct||E.minFilter===Jr||E.minFilter===Cs||E.minFilter===_n)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(D,s.TEXTURE_WRAP_S,X[E.wrapS]),s.texParameteri(D,s.TEXTURE_WRAP_T,X[E.wrapT]),(D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY)&&s.texParameteri(D,s.TEXTURE_WRAP_R,X[E.wrapR]),s.texParameteri(D,s.TEXTURE_MAG_FILTER,te[E.magFilter]),s.texParameteri(D,s.TEXTURE_MIN_FILTER,te[E.minFilter]),E.compareFunction&&(s.texParameteri(D,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(D,s.TEXTURE_COMPARE_FUNC,W[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===zt||E.minFilter!==Cs&&E.minFilter!==_n||E.type===nn&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let $=e.get("EXT_texture_filter_anisotropic");s.texParameterf(D,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,i.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function he(D,E){let $=!1;D.__webglInit===void 0&&(D.__webglInit=!0,E.addEventListener("dispose",S));let re=E.source,de=f.get(re);de===void 0&&(de={},f.set(re,de));let ce=k(E);if(ce!==D.__cacheKey){de[ce]===void 0&&(de[ce]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,$=!0),de[ce].usedTimes++;let Ie=de[D.__cacheKey];Ie!==void 0&&(de[D.__cacheKey].usedTimes--,Ie.usedTimes===0&&M(E)),D.__cacheKey=ce,D.__webglTexture=de[ce].texture}return $}function K(D,E,$){return Math.floor(Math.floor(D/$)/E)}function ne(D,E,$,re){let ce=D.updateRanges;if(ce.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,E.width,E.height,$,re,E.data);else{ce.sort((ve,Ce)=>ve.start-Ce.start);let Ie=0;for(let ve=1;ve<ce.length;ve++){let Ce=ce[Ie],He=ce[ve],Be=Ce.start+Ce.count,Te=K(He.start,E.width,4),Ke=K(Ce.start,E.width,4);He.start<=Be+1&&Te===Ke&&K(He.start+He.count-1,E.width,4)===Te?Ce.count=Math.max(Ce.count,He.start+He.count-Ce.start):(++Ie,ce[Ie]=He)}ce.length=Ie+1;let be=s.getParameter(s.UNPACK_ROW_LENGTH),Pe=s.getParameter(s.UNPACK_SKIP_PIXELS),De=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,E.width);for(let ve=0,Ce=ce.length;ve<Ce;ve++){let He=ce[ve],Be=Math.floor(He.start/4),Te=Math.ceil(He.count/4),Ke=Be%E.width,H=Math.floor(Be/E.width),Se=Te,we=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,Ke),s.pixelStorei(s.UNPACK_SKIP_ROWS,H),t.texSubImage2D(s.TEXTURE_2D,0,Ke,H,Se,we,$,re,E.data)}D.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,be),s.pixelStorei(s.UNPACK_SKIP_PIXELS,Pe),s.pixelStorei(s.UNPACK_SKIP_ROWS,De)}}function N(D,E,$){let re=s.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(re=s.TEXTURE_2D_ARRAY),E.isData3DTexture&&(re=s.TEXTURE_3D);let de=he(D,E),ce=E.source;t.bindTexture(re,D.__webglTexture,s.TEXTURE0+$);let Ie=n.get(ce);if(ce.version!==Ie.__version||de===!0){t.activeTexture(s.TEXTURE0+$);let be=nt.getPrimaries(nt.workingColorSpace),Pe=E.colorSpace===ii?null:nt.getPrimaries(E.colorSpace),De=E.colorSpace===ii||be===Pe?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,De);let ve=x(E.image,!1,i.maxTextureSize);ve=ke(E,ve);let Ce=r.convert(E.format,E.colorSpace),He=r.convert(E.type),Be=v(E.internalFormat,Ce,He,E.colorSpace,E.isVideoTexture);ie(re,E);let Te,Ke=E.mipmaps,H=E.isVideoTexture!==!0,Se=Ie.__version===void 0||de===!0,we=ce.dataReady,Fe=b(E,ve);if(E.isDepthTexture)Be=y(E.format===Ds,E.type),Se&&(H?t.texStorage2D(s.TEXTURE_2D,1,Be,ve.width,ve.height):t.texImage2D(s.TEXTURE_2D,0,Be,ve.width,ve.height,0,Ce,He,null));else if(E.isDataTexture)if(Ke.length>0){H&&Se&&t.texStorage2D(s.TEXTURE_2D,Fe,Be,Ke[0].width,Ke[0].height);for(let _e=0,me=Ke.length;_e<me;_e++)Te=Ke[_e],H?we&&t.texSubImage2D(s.TEXTURE_2D,_e,0,0,Te.width,Te.height,Ce,He,Te.data):t.texImage2D(s.TEXTURE_2D,_e,Be,Te.width,Te.height,0,Ce,He,Te.data);E.generateMipmaps=!1}else H?(Se&&t.texStorage2D(s.TEXTURE_2D,Fe,Be,ve.width,ve.height),we&&ne(E,ve,Ce,He)):t.texImage2D(s.TEXTURE_2D,0,Be,ve.width,ve.height,0,Ce,He,ve.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){H&&Se&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Fe,Be,Ke[0].width,Ke[0].height,ve.depth);for(let _e=0,me=Ke.length;_e<me;_e++)if(Te=Ke[_e],E.format!==Zt)if(Ce!==null)if(H){if(we)if(E.layerUpdates.size>0){let Oe=pu(Te.width,Te.height,E.format,E.type);for(let $e of E.layerUpdates){let gt=Te.data.subarray($e*Oe/Te.data.BYTES_PER_ELEMENT,($e+1)*Oe/Te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,_e,0,0,$e,Te.width,Te.height,1,Ce,gt)}E.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,_e,0,0,0,Te.width,Te.height,ve.depth,Ce,Te.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,_e,Be,Te.width,Te.height,ve.depth,0,Te.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else H?we&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,_e,0,0,0,Te.width,Te.height,ve.depth,Ce,He,Te.data):t.texImage3D(s.TEXTURE_2D_ARRAY,_e,Be,Te.width,Te.height,ve.depth,0,Ce,He,Te.data)}else{H&&Se&&t.texStorage2D(s.TEXTURE_2D,Fe,Be,Ke[0].width,Ke[0].height);for(let _e=0,me=Ke.length;_e<me;_e++)Te=Ke[_e],E.format!==Zt?Ce!==null?H?we&&t.compressedTexSubImage2D(s.TEXTURE_2D,_e,0,0,Te.width,Te.height,Ce,Te.data):t.compressedTexImage2D(s.TEXTURE_2D,_e,Be,Te.width,Te.height,0,Te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):H?we&&t.texSubImage2D(s.TEXTURE_2D,_e,0,0,Te.width,Te.height,Ce,He,Te.data):t.texImage2D(s.TEXTURE_2D,_e,Be,Te.width,Te.height,0,Ce,He,Te.data)}else if(E.isDataArrayTexture)if(H){if(Se&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Fe,Be,ve.width,ve.height,ve.depth),we)if(E.layerUpdates.size>0){let _e=pu(ve.width,ve.height,E.format,E.type);for(let me of E.layerUpdates){let Oe=ve.data.subarray(me*_e/ve.data.BYTES_PER_ELEMENT,(me+1)*_e/ve.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,me,ve.width,ve.height,1,Ce,He,Oe)}E.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ve.width,ve.height,ve.depth,Ce,He,ve.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Be,ve.width,ve.height,ve.depth,0,Ce,He,ve.data);else if(E.isData3DTexture)H?(Se&&t.texStorage3D(s.TEXTURE_3D,Fe,Be,ve.width,ve.height,ve.depth),we&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ve.width,ve.height,ve.depth,Ce,He,ve.data)):t.texImage3D(s.TEXTURE_3D,0,Be,ve.width,ve.height,ve.depth,0,Ce,He,ve.data);else if(E.isFramebufferTexture){if(Se)if(H)t.texStorage2D(s.TEXTURE_2D,Fe,Be,ve.width,ve.height);else{let _e=ve.width,me=ve.height;for(let Oe=0;Oe<Fe;Oe++)t.texImage2D(s.TEXTURE_2D,Oe,Be,_e,me,0,Ce,He,null),_e>>=1,me>>=1}}else if(Ke.length>0){if(H&&Se){let _e=Le(Ke[0]);t.texStorage2D(s.TEXTURE_2D,Fe,Be,_e.width,_e.height)}for(let _e=0,me=Ke.length;_e<me;_e++)Te=Ke[_e],H?we&&t.texSubImage2D(s.TEXTURE_2D,_e,0,0,Ce,He,Te):t.texImage2D(s.TEXTURE_2D,_e,Be,Ce,He,Te);E.generateMipmaps=!1}else if(H){if(Se){let _e=Le(ve);t.texStorage2D(s.TEXTURE_2D,Fe,Be,_e.width,_e.height)}we&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Ce,He,ve)}else t.texImage2D(s.TEXTURE_2D,0,Be,Ce,He,ve);g(E)&&p(re),Ie.__version=ce.version,E.onUpdate&&E.onUpdate(E)}D.__version=E.version}function O(D,E,$){if(E.image.length!==6)return;let re=he(D,E),de=E.source;t.bindTexture(s.TEXTURE_CUBE_MAP,D.__webglTexture,s.TEXTURE0+$);let ce=n.get(de);if(de.version!==ce.__version||re===!0){t.activeTexture(s.TEXTURE0+$);let Ie=nt.getPrimaries(nt.workingColorSpace),be=E.colorSpace===ii?null:nt.getPrimaries(E.colorSpace),Pe=E.colorSpace===ii||Ie===be?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe);let De=E.isCompressedTexture||E.image[0].isCompressedTexture,ve=E.image[0]&&E.image[0].isDataTexture,Ce=[];for(let me=0;me<6;me++)!De&&!ve?Ce[me]=x(E.image[me],!0,i.maxCubemapSize):Ce[me]=ve?E.image[me].image:E.image[me],Ce[me]=ke(E,Ce[me]);let He=Ce[0],Be=r.convert(E.format,E.colorSpace),Te=r.convert(E.type),Ke=v(E.internalFormat,Be,Te,E.colorSpace),H=E.isVideoTexture!==!0,Se=ce.__version===void 0||re===!0,we=de.dataReady,Fe=b(E,He);ie(s.TEXTURE_CUBE_MAP,E);let _e;if(De){H&&Se&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Fe,Ke,He.width,He.height);for(let me=0;me<6;me++){_e=Ce[me].mipmaps;for(let Oe=0;Oe<_e.length;Oe++){let $e=_e[Oe];E.format!==Zt?Be!==null?H?we&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,Oe,0,0,$e.width,$e.height,Be,$e.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,Oe,Ke,$e.width,$e.height,0,$e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):H?we&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,Oe,0,0,$e.width,$e.height,Be,Te,$e.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,Oe,Ke,$e.width,$e.height,0,Be,Te,$e.data)}}}else{if(_e=E.mipmaps,H&&Se){_e.length>0&&Fe++;let me=Le(Ce[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Fe,Ke,me.width,me.height)}for(let me=0;me<6;me++)if(ve){H?we&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,Ce[me].width,Ce[me].height,Be,Te,Ce[me].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,Ke,Ce[me].width,Ce[me].height,0,Be,Te,Ce[me].data);for(let Oe=0;Oe<_e.length;Oe++){let gt=_e[Oe].image[me].image;H?we&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,Oe+1,0,0,gt.width,gt.height,Be,Te,gt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,Oe+1,Ke,gt.width,gt.height,0,Be,Te,gt.data)}}else{H?we&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,Be,Te,Ce[me]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,Ke,Be,Te,Ce[me]);for(let Oe=0;Oe<_e.length;Oe++){let $e=_e[Oe];H?we&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,Oe+1,0,0,Be,Te,$e.image[me]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,Oe+1,Ke,Be,Te,$e.image[me])}}}g(E)&&p(s.TEXTURE_CUBE_MAP),ce.__version=de.version,E.onUpdate&&E.onUpdate(E)}D.__version=E.version}function Y(D,E,$,re,de,ce){let Ie=r.convert($.format,$.colorSpace),be=r.convert($.type),Pe=v($.internalFormat,Ie,be,$.colorSpace),De=n.get(E),ve=n.get($);if(ve.__renderTarget=E,!De.__hasExternalTextures){let Ce=Math.max(1,E.width>>ce),He=Math.max(1,E.height>>ce);de===s.TEXTURE_3D||de===s.TEXTURE_2D_ARRAY?t.texImage3D(de,ce,Pe,Ce,He,E.depth,0,Ie,be,null):t.texImage2D(de,ce,Pe,Ce,He,0,Ie,be,null)}t.bindFramebuffer(s.FRAMEBUFFER,D),ge(E)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,re,de,ve.__webglTexture,0,fe(E)):(de===s.TEXTURE_2D||de>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&de<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,re,de,ve.__webglTexture,ce),t.bindFramebuffer(s.FRAMEBUFFER,null)}function ee(D,E,$){if(s.bindRenderbuffer(s.RENDERBUFFER,D),E.depthBuffer){let re=E.depthTexture,de=re&&re.isDepthTexture?re.type:null,ce=y(E.stencilBuffer,de),Ie=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,be=fe(E);ge(E)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,be,ce,E.width,E.height):$?s.renderbufferStorageMultisample(s.RENDERBUFFER,be,ce,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,ce,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ie,s.RENDERBUFFER,D)}else{let re=E.textures;for(let de=0;de<re.length;de++){let ce=re[de],Ie=r.convert(ce.format,ce.colorSpace),be=r.convert(ce.type),Pe=v(ce.internalFormat,Ie,be,ce.colorSpace),De=fe(E);$&&ge(E)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,De,Pe,E.width,E.height):ge(E)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,De,Pe,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,Pe,E.width,E.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function oe(D,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,D),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let re=n.get(E.depthTexture);re.__renderTarget=E,(!re.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),F(E.depthTexture,0);let de=re.__webglTexture,ce=fe(E);if(E.depthTexture.format===us)ge(E)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,de,0,ce):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,de,0);else if(E.depthTexture.format===Ds)ge(E)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,de,0,ce):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,de,0);else throw new Error("Unknown depthTexture format")}function ue(D){let E=n.get(D),$=D.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==D.depthTexture){let re=D.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),re){let de=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,re.removeEventListener("dispose",de)};re.addEventListener("dispose",de),E.__depthDisposeCallback=de}E.__boundDepthTexture=re}if(D.depthTexture&&!E.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");let re=D.texture.mipmaps;re&&re.length>0?oe(E.__webglFramebuffer[0],D):oe(E.__webglFramebuffer,D)}else if($){E.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(t.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[re]),E.__webglDepthbuffer[re]===void 0)E.__webglDepthbuffer[re]=s.createRenderbuffer(),ee(E.__webglDepthbuffer[re],D,!1);else{let de=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ce=E.__webglDepthbuffer[re];s.bindRenderbuffer(s.RENDERBUFFER,ce),s.framebufferRenderbuffer(s.FRAMEBUFFER,de,s.RENDERBUFFER,ce)}}else{let re=D.texture.mipmaps;if(re&&re.length>0?t.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=s.createRenderbuffer(),ee(E.__webglDepthbuffer,D,!1);else{let de=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ce=E.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ce),s.framebufferRenderbuffer(s.FRAMEBUFFER,de,s.RENDERBUFFER,ce)}}t.bindFramebuffer(s.FRAMEBUFFER,null)}function le(D,E,$){let re=n.get(D);E!==void 0&&Y(re.__webglFramebuffer,D,D.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),$!==void 0&&ue(D)}function P(D){let E=D.texture,$=n.get(D),re=n.get(E);D.addEventListener("dispose",T);let de=D.textures,ce=D.isWebGLCubeRenderTarget===!0,Ie=de.length>1;if(Ie||(re.__webglTexture===void 0&&(re.__webglTexture=s.createTexture()),re.__version=E.version,o.memory.textures++),ce){$.__webglFramebuffer=[];for(let be=0;be<6;be++)if(E.mipmaps&&E.mipmaps.length>0){$.__webglFramebuffer[be]=[];for(let Pe=0;Pe<E.mipmaps.length;Pe++)$.__webglFramebuffer[be][Pe]=s.createFramebuffer()}else $.__webglFramebuffer[be]=s.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){$.__webglFramebuffer=[];for(let be=0;be<E.mipmaps.length;be++)$.__webglFramebuffer[be]=s.createFramebuffer()}else $.__webglFramebuffer=s.createFramebuffer();if(Ie)for(let be=0,Pe=de.length;be<Pe;be++){let De=n.get(de[be]);De.__webglTexture===void 0&&(De.__webglTexture=s.createTexture(),o.memory.textures++)}if(D.samples>0&&ge(D)===!1){$.__webglMultisampledFramebuffer=s.createFramebuffer(),$.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let be=0;be<de.length;be++){let Pe=de[be];$.__webglColorRenderbuffer[be]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,$.__webglColorRenderbuffer[be]);let De=r.convert(Pe.format,Pe.colorSpace),ve=r.convert(Pe.type),Ce=v(Pe.internalFormat,De,ve,Pe.colorSpace,D.isXRRenderTarget===!0),He=fe(D);s.renderbufferStorageMultisample(s.RENDERBUFFER,He,Ce,D.width,D.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+be,s.RENDERBUFFER,$.__webglColorRenderbuffer[be])}s.bindRenderbuffer(s.RENDERBUFFER,null),D.depthBuffer&&($.__webglDepthRenderbuffer=s.createRenderbuffer(),ee($.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ce){t.bindTexture(s.TEXTURE_CUBE_MAP,re.__webglTexture),ie(s.TEXTURE_CUBE_MAP,E);for(let be=0;be<6;be++)if(E.mipmaps&&E.mipmaps.length>0)for(let Pe=0;Pe<E.mipmaps.length;Pe++)Y($.__webglFramebuffer[be][Pe],D,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+be,Pe);else Y($.__webglFramebuffer[be],D,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+be,0);g(E)&&p(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ie){for(let be=0,Pe=de.length;be<Pe;be++){let De=de[be],ve=n.get(De),Ce=s.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(Ce=D.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Ce,ve.__webglTexture),ie(Ce,De),Y($.__webglFramebuffer,D,De,s.COLOR_ATTACHMENT0+be,Ce,0),g(De)&&p(Ce)}t.unbindTexture()}else{let be=s.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(be=D.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(be,re.__webglTexture),ie(be,E),E.mipmaps&&E.mipmaps.length>0)for(let Pe=0;Pe<E.mipmaps.length;Pe++)Y($.__webglFramebuffer[Pe],D,E,s.COLOR_ATTACHMENT0,be,Pe);else Y($.__webglFramebuffer,D,E,s.COLOR_ATTACHMENT0,be,0);g(E)&&p(be),t.unbindTexture()}D.depthBuffer&&ue(D)}function V(D){let E=D.textures;for(let $=0,re=E.length;$<re;$++){let de=E[$];if(g(de)){let ce=_(D),Ie=n.get(de).__webglTexture;t.bindTexture(ce,Ie),p(ce),t.unbindTexture()}}}let q=[],j=[];function Q(D){if(D.samples>0){if(ge(D)===!1){let E=D.textures,$=D.width,re=D.height,de=s.COLOR_BUFFER_BIT,ce=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ie=n.get(D),be=E.length>1;if(be)for(let De=0;De<E.length;De++)t.bindFramebuffer(s.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+De,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Ie.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+De,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer);let Pe=D.texture.mipmaps;Pe&&Pe.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let De=0;De<E.length;De++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(de|=s.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(de|=s.STENCIL_BUFFER_BIT)),be){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ie.__webglColorRenderbuffer[De]);let ve=n.get(E[De]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ve,0)}s.blitFramebuffer(0,0,$,re,0,0,$,re,de,s.NEAREST),c===!0&&(q.length=0,j.length=0,q.push(s.COLOR_ATTACHMENT0+De),D.depthBuffer&&D.resolveDepthBuffer===!1&&(q.push(ce),j.push(ce),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,j)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,q))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),be)for(let De=0;De<E.length;De++){t.bindFramebuffer(s.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+De,s.RENDERBUFFER,Ie.__webglColorRenderbuffer[De]);let ve=n.get(E[De]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Ie.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+De,s.TEXTURE_2D,ve,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&c){let E=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[E])}}}function fe(D){return Math.min(i.maxSamples,D.samples)}function ge(D){let E=n.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function ye(D){let E=o.render.frame;h.get(D)!==E&&(h.set(D,E),D.update())}function ke(D,E){let $=D.colorSpace,re=D.format,de=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||$!==Ni&&$!==ii&&(nt.getTransfer($)===ut?(re!==Zt||de!==En)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",$)),E}function Le(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(l.width=D.naturalWidth||D.width,l.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(l.width=D.displayWidth,l.height=D.displayHeight):(l.width=D.width,l.height=D.height),l}this.allocateTextureUnit=G,this.resetTextureUnits=z,this.setTexture2D=F,this.setTexture2DArray=R,this.setTexture3D=B,this.setTextureCube=U,this.rebindTextures=le,this.setupRenderTarget=P,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=Q,this.setupDepthRenderbuffer=ue,this.setupFrameBufferTexture=Y,this.useMultisampledRTT=ge}function Y0(s,e){function t(n,i=ii){let r,o=nt.getTransfer(i);if(n===En)return s.UNSIGNED_BYTE;if(n===nc)return s.UNSIGNED_SHORT_4_4_4_4;if(n===ic)return s.UNSIGNED_SHORT_5_5_5_1;if(n===ou)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===au)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===su)return s.BYTE;if(n===ru)return s.SHORT;if(n===Rs)return s.UNSIGNED_SHORT;if(n===tc)return s.INT;if(n===ni)return s.UNSIGNED_INT;if(n===nn)return s.FLOAT;if(n===Is)return s.HALF_FLOAT;if(n===cu)return s.ALPHA;if(n===lu)return s.RGB;if(n===Zt)return s.RGBA;if(n===us)return s.DEPTH_COMPONENT;if(n===Ds)return s.DEPTH_STENCIL;if(n===sc)return s.RED;if(n===Kr)return s.RED_INTEGER;if(n===hu)return s.RG;if(n===rc)return s.RG_INTEGER;if(n===oc)return s.RGBA_INTEGER;if(n===jr||n===Qr||n===eo||n===to)if(o===ut)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===jr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===to)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===jr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Qr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===eo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===to)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ac||n===cc||n===lc||n===hc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ac)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===cc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===lc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===hc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===uc||n===fc||n===dc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===uc||n===fc)return o===ut?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===dc)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===pc||n===mc||n===gc||n===xc||n===yc||n===vc||n===_c||n===bc||n===Mc||n===Sc||n===wc||n===Tc||n===Ac||n===Ec)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===pc)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===mc)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===gc)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===xc)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===yc)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===vc)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===_c)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===bc)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Mc)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Sc)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===wc)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Tc)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ac)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ec)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Cc||n===Rc||n===Ic)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Cc)return o===ut?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Rc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ic)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Pc||n===Dc||n===Lc||n===Uc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Pc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Dc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Lc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Uc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ps?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var XM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,qM=`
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

}`,Hd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Rr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ft({vertexShader:XM,fragmentShader:qM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ft(new Ts(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Wd=class extends gn{constructor(e,t){super();let n=this,i=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,m=null,x=typeof XRWebGLBinding<"u",g=new Hd,p={},_=t.getContextAttributes(),v=null,y=null,b=[],S=[],T=new pe,A=null,M=new Et;M.viewport=new st;let w=new Et;w.viewport=new st;let I=[M,w],z=new Ga,G=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(N){let O=b[N];return O===void 0&&(O=new ys,b[N]=O),O.getTargetRaySpace()},this.getControllerGrip=function(N){let O=b[N];return O===void 0&&(O=new ys,b[N]=O),O.getGripSpace()},this.getHand=function(N){let O=b[N];return O===void 0&&(O=new ys,b[N]=O),O.getHandSpace()};function F(N){let O=S.indexOf(N.inputSource);if(O===-1)return;let Y=b[O];Y!==void 0&&(Y.update(N.inputSource,N.frame,l||o),Y.dispatchEvent({type:N.type,data:N.inputSource}))}function R(){i.removeEventListener("select",F),i.removeEventListener("selectstart",F),i.removeEventListener("selectend",F),i.removeEventListener("squeeze",F),i.removeEventListener("squeezestart",F),i.removeEventListener("squeezeend",F),i.removeEventListener("end",R),i.removeEventListener("inputsourceschange",B);for(let N=0;N<b.length;N++){let O=S[N];O!==null&&(S[N]=null,b[N].disconnect(O))}G=null,k=null,g.reset();for(let N in p)delete p[N];e.setRenderTarget(v),d=null,f=null,u=null,i=null,y=null,ne.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(N){r=N,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(N){a=N,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(N){l=N},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(i,t)),u},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(N){if(i=N,i!==null){if(v=e.getRenderTarget(),i.addEventListener("select",F),i.addEventListener("selectstart",F),i.addEventListener("selectend",F),i.addEventListener("squeeze",F),i.addEventListener("squeezestart",F),i.addEventListener("squeezeend",F),i.addEventListener("end",R),i.addEventListener("inputsourceschange",B),_.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(T),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Y=null,ee=null,oe=null;_.depth&&(oe=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Y=_.stencil?Ds:us,ee=_.stencil?Ps:ni);let ue={colorFormat:t.RGBA8,depthFormat:oe,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(ue),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new xn(f.textureWidth,f.textureHeight,{format:Zt,type:En,depthTexture:new Cr(f.textureWidth,f.textureHeight,ee,void 0,void 0,void 0,void 0,void 0,void 0,Y),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let Y={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,t,Y),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new xn(d.framebufferWidth,d.framebufferHeight,{format:Zt,type:En,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),ne.setContext(i),ne.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function B(N){for(let O=0;O<N.removed.length;O++){let Y=N.removed[O],ee=S.indexOf(Y);ee>=0&&(S[ee]=null,b[ee].disconnect(Y))}for(let O=0;O<N.added.length;O++){let Y=N.added[O],ee=S.indexOf(Y);if(ee===-1){for(let ue=0;ue<b.length;ue++)if(ue>=S.length){S.push(Y),ee=ue;break}else if(S[ue]===null){S[ue]=Y,ee=ue;break}if(ee===-1)break}let oe=b[ee];oe&&oe.connect(Y)}}let U=new L,X=new L;function te(N,O,Y){U.setFromMatrixPosition(O.matrixWorld),X.setFromMatrixPosition(Y.matrixWorld);let ee=U.distanceTo(X),oe=O.projectionMatrix.elements,ue=Y.projectionMatrix.elements,le=oe[14]/(oe[10]-1),P=oe[14]/(oe[10]+1),V=(oe[9]+1)/oe[5],q=(oe[9]-1)/oe[5],j=(oe[8]-1)/oe[0],Q=(ue[8]+1)/ue[0],fe=le*j,ge=le*Q,ye=ee/(-j+Q),ke=ye*-j;if(O.matrixWorld.decompose(N.position,N.quaternion,N.scale),N.translateX(ke),N.translateZ(ye),N.matrixWorld.compose(N.position,N.quaternion,N.scale),N.matrixWorldInverse.copy(N.matrixWorld).invert(),oe[10]===-1)N.projectionMatrix.copy(O.projectionMatrix),N.projectionMatrixInverse.copy(O.projectionMatrixInverse);else{let Le=le+ye,D=P+ye,E=fe-ke,$=ge+(ee-ke),re=V*P/D*Le,de=q*P/D*Le;N.projectionMatrix.makePerspective(E,$,re,de,Le,D),N.projectionMatrixInverse.copy(N.projectionMatrix).invert()}}function W(N,O){O===null?N.matrixWorld.copy(N.matrix):N.matrixWorld.multiplyMatrices(O.matrixWorld,N.matrix),N.matrixWorldInverse.copy(N.matrixWorld).invert()}this.updateCamera=function(N){if(i===null)return;let O=N.near,Y=N.far;g.texture!==null&&(g.depthNear>0&&(O=g.depthNear),g.depthFar>0&&(Y=g.depthFar)),z.near=w.near=M.near=O,z.far=w.far=M.far=Y,(G!==z.near||k!==z.far)&&(i.updateRenderState({depthNear:z.near,depthFar:z.far}),G=z.near,k=z.far),z.layers.mask=N.layers.mask|6,M.layers.mask=z.layers.mask&3,w.layers.mask=z.layers.mask&5;let ee=N.parent,oe=z.cameras;W(z,ee);for(let ue=0;ue<oe.length;ue++)W(oe[ue],ee);oe.length===2?te(z,M,w):z.projectionMatrix.copy(M.projectionMatrix),ie(N,z,ee)};function ie(N,O,Y){Y===null?N.matrix.copy(O.matrixWorld):(N.matrix.copy(Y.matrixWorld),N.matrix.invert(),N.matrix.multiply(O.matrixWorld)),N.matrix.decompose(N.position,N.quaternion,N.scale),N.updateMatrixWorld(!0),N.projectionMatrix.copy(O.projectionMatrix),N.projectionMatrixInverse.copy(O.projectionMatrixInverse),N.isPerspectiveCamera&&(N.fov=ds*2*Math.atan(1/N.projectionMatrix.elements[5]),N.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(N){c=N,f!==null&&(f.fixedFoveation=N),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=N)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(z)},this.getCameraTexture=function(N){return p[N]};let he=null;function K(N,O){if(h=O.getViewerPose(l||o),m=O,h!==null){let Y=h.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let ee=!1;Y.length!==z.cameras.length&&(z.cameras.length=0,ee=!0);for(let P=0;P<Y.length;P++){let V=Y[P],q=null;if(d!==null)q=d.getViewport(V);else{let Q=u.getViewSubImage(f,V);q=Q.viewport,P===0&&(e.setRenderTargetTextures(y,Q.colorTexture,Q.depthStencilTexture),e.setRenderTarget(y))}let j=I[P];j===void 0&&(j=new Et,j.layers.enable(P),j.viewport=new st,I[P]=j),j.matrix.fromArray(V.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(V.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set(q.x,q.y,q.width,q.height),P===0&&(z.matrix.copy(j.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),ee===!0&&z.cameras.push(j)}let oe=i.enabledFeatures;if(oe&&oe.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let P=u.getDepthInformation(Y[0]);P&&P.isValid&&P.texture&&g.init(P,i.renderState)}if(oe&&oe.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let P=0;P<Y.length;P++){let V=Y[P].camera;if(V){let q=p[V];q||(q=new Rr,p[V]=q);let j=u.getCameraImage(V);q.sourceTexture=j}}}}for(let Y=0;Y<b.length;Y++){let ee=S[Y],oe=b[Y];ee!==null&&oe!==void 0&&oe.update(ee,O,l||o)}he&&he(N,O),O.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:O}),m=null}let ne=new G0;ne.setAnimationLoop(K),this.setAnimationLoop=function(N){he=N},this.dispose=function(){}}},Fs=new ln,YM=new Ge;function ZM(s,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,wd(s)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function i(g,p,_,v,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,y)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,_,v):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Mt&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Mt&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let _=e.get(p),v=_.envMap,y=_.envMapRotation;v&&(g.envMap.value=v,Fs.copy(y),Fs.x*=-1,Fs.y*=-1,Fs.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Fs.y*=-1,Fs.z*=-1),g.envMapRotation.value.setFromMatrix4(YM.makeRotationFromEuler(Fs)),g.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,_,v){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*_,g.scale.value=v*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,_){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Mt&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let _=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function $M(s,e,t,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,v){let y=v.program;n.uniformBlockBinding(_,y)}function l(_,v){let y=i[_.id];y===void 0&&(m(_),y=h(_),i[_.id]=y,_.addEventListener("dispose",g));let b=v.program;n.updateUBOMapping(_,b);let S=e.render.frame;r[_.id]!==S&&(f(_),r[_.id]=S)}function h(_){let v=u();_.__bindingPointIndex=v;let y=s.createBuffer(),b=_.__size,S=_.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,b,S),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,v,y),y}function u(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){let v=i[_.id],y=_.uniforms,b=_.__cache;s.bindBuffer(s.UNIFORM_BUFFER,v);for(let S=0,T=y.length;S<T;S++){let A=Array.isArray(y[S])?y[S]:[y[S]];for(let M=0,w=A.length;M<w;M++){let I=A[M];if(d(I,S,M,b)===!0){let z=I.__offset,G=Array.isArray(I.value)?I.value:[I.value],k=0;for(let F=0;F<G.length;F++){let R=G[F],B=x(R);typeof R=="number"||typeof R=="boolean"?(I.__data[0]=R,s.bufferSubData(s.UNIFORM_BUFFER,z+k,I.__data)):R.isMatrix3?(I.__data[0]=R.elements[0],I.__data[1]=R.elements[1],I.__data[2]=R.elements[2],I.__data[3]=0,I.__data[4]=R.elements[3],I.__data[5]=R.elements[4],I.__data[6]=R.elements[5],I.__data[7]=0,I.__data[8]=R.elements[6],I.__data[9]=R.elements[7],I.__data[10]=R.elements[8],I.__data[11]=0):(R.toArray(I.__data,k),k+=B.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,z,I.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(_,v,y,b){let S=_.value,T=v+"_"+y;if(b[T]===void 0)return typeof S=="number"||typeof S=="boolean"?b[T]=S:b[T]=S.clone(),!0;{let A=b[T];if(typeof S=="number"||typeof S=="boolean"){if(A!==S)return b[T]=S,!0}else if(A.equals(S)===!1)return A.copy(S),!0}return!1}function m(_){let v=_.uniforms,y=0,b=16;for(let T=0,A=v.length;T<A;T++){let M=Array.isArray(v[T])?v[T]:[v[T]];for(let w=0,I=M.length;w<I;w++){let z=M[w],G=Array.isArray(z.value)?z.value:[z.value];for(let k=0,F=G.length;k<F;k++){let R=G[k],B=x(R),U=y%b,X=U%B.boundary,te=U+X;y+=X,te!==0&&b-te<B.storage&&(y+=b-te),z.__data=new Float32Array(B.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=y,y+=B.storage}}}let S=y%b;return S>0&&(y+=b-S),_.__size=y,_.__cache={},this}function x(_){let v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=48,v.storage=48):_.isMatrix4?(v.boundary=64,v.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),v}function g(_){let v=_.target;v.removeEventListener("dispose",g);let y=o.indexOf(v.__bindingPointIndex);o.splice(y,1),s.deleteBuffer(i[v.id]),delete i[v.id],delete r[v.id]}function p(){for(let _ in i)s.deleteBuffer(i[_]);o=[],i={},r={}}return{bind:c,update:l,dispose:p}}var Bc=class{constructor(e={}){let{canvas:t=Sd(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let m=new Uint32Array(4),x=new Int32Array(4),g=null,p=null,_=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ei,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,b=!1;this._outputColorSpace=Gt;let S=0,T=0,A=null,M=-1,w=null,I=new st,z=new st,G=null,k=new xe(0),F=0,R=t.width,B=t.height,U=1,X=null,te=null,W=new st(0,0,R,B),ie=new st(0,0,R,B),he=!1,K=new xi,ne=!1,N=!1,O=new Ge,Y=new L,ee=new st,oe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ue=!1;function le(){return A===null?U:1}let P=n;function V(C,Z){return t.getContext(C,Z)}try{let C={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",we,!1),t.addEventListener("webglcontextrestored",Fe,!1),t.addEventListener("webglcontextcreationerror",_e,!1),P===null){let Z="webgl2";if(P=V(Z,C),P===null)throw V(Z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let q,j,Q,fe,ge,ye,ke,Le,D,E,$,re,de,ce,Ie,be,Pe,De,ve,Ce,He,Be,Te,Ke;function H(){q=new p1(P),q.init(),Be=new Y0(P,q),j=new a1(P,q,e,Be),Q=new HM(P,q),j.reversedDepthBuffer&&f&&Q.buffers.depth.setReversed(!0),fe=new x1(P),ge=new IM,ye=new WM(P,q,Q,ge,j,Be,fe),ke=new l1(y),Le=new d1(y),D=new Sv(P),Te=new r1(P,D),E=new m1(P,D,fe,Te),$=new v1(P,E,D,fe),ve=new y1(P,j,ye),be=new c1(ge),re=new RM(y,ke,Le,q,j,Te,be),de=new ZM(y,ge),ce=new DM,Ie=new BM(q),De=new s1(y,ke,Le,Q,$,d,c),Pe=new VM(y,$,j),Ke=new $M(P,fe,j,Q),Ce=new o1(P,q,fe),He=new g1(P,q,fe),fe.programs=re.programs,y.capabilities=j,y.extensions=q,y.properties=ge,y.renderLists=ce,y.shadowMap=Pe,y.state=Q,y.info=fe}H();let Se=new Wd(y,P);this.xr=Se,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let C=q.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=q.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(C){C!==void 0&&(U=C,this.setSize(R,B,!1))},this.getSize=function(C){return C.set(R,B)},this.setSize=function(C,Z,se=!0){if(Se.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}R=C,B=Z,t.width=Math.floor(C*U),t.height=Math.floor(Z*U),se===!0&&(t.style.width=C+"px",t.style.height=Z+"px"),this.setViewport(0,0,C,Z)},this.getDrawingBufferSize=function(C){return C.set(R*U,B*U).floor()},this.setDrawingBufferSize=function(C,Z,se){R=C,B=Z,U=se,t.width=Math.floor(C*se),t.height=Math.floor(Z*se),this.setViewport(0,0,C,Z)},this.getCurrentViewport=function(C){return C.copy(I)},this.getViewport=function(C){return C.copy(W)},this.setViewport=function(C,Z,se,ae){C.isVector4?W.set(C.x,C.y,C.z,C.w):W.set(C,Z,se,ae),Q.viewport(I.copy(W).multiplyScalar(U).round())},this.getScissor=function(C){return C.copy(ie)},this.setScissor=function(C,Z,se,ae){C.isVector4?ie.set(C.x,C.y,C.z,C.w):ie.set(C,Z,se,ae),Q.scissor(z.copy(ie).multiplyScalar(U).round())},this.getScissorTest=function(){return he},this.setScissorTest=function(C){Q.setScissorTest(he=C)},this.setOpaqueSort=function(C){X=C},this.setTransparentSort=function(C){te=C},this.getClearColor=function(C){return C.copy(De.getClearColor())},this.setClearColor=function(){De.setClearColor(...arguments)},this.getClearAlpha=function(){return De.getClearAlpha()},this.setClearAlpha=function(){De.setClearAlpha(...arguments)},this.clear=function(C=!0,Z=!0,se=!0){let ae=0;if(C){let J=!1;if(A!==null){let Me=A.texture.format;J=Me===oc||Me===rc||Me===Kr}if(J){let Me=A.texture.type,Re=Me===En||Me===ni||Me===Rs||Me===Ps||Me===nc||Me===ic,Ne=De.getClearColor(),Ue=De.getClearAlpha(),We=Ne.r,Ye=Ne.g,ze=Ne.b;Re?(m[0]=We,m[1]=Ye,m[2]=ze,m[3]=Ue,P.clearBufferuiv(P.COLOR,0,m)):(x[0]=We,x[1]=Ye,x[2]=ze,x[3]=Ue,P.clearBufferiv(P.COLOR,0,x))}else ae|=P.COLOR_BUFFER_BIT}Z&&(ae|=P.DEPTH_BUFFER_BIT),se&&(ae|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(ae)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",we,!1),t.removeEventListener("webglcontextrestored",Fe,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),De.dispose(),ce.dispose(),Ie.dispose(),ge.dispose(),ke.dispose(),Le.dispose(),$.dispose(),Te.dispose(),Ke.dispose(),re.dispose(),Se.dispose(),Se.removeEventListener("sessionstart",Wn),Se.removeEventListener("sessionend",hp),$i.stop()};function we(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function Fe(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let C=fe.autoReset,Z=Pe.enabled,se=Pe.autoUpdate,ae=Pe.needsUpdate,J=Pe.type;H(),fe.autoReset=C,Pe.enabled=Z,Pe.autoUpdate=se,Pe.needsUpdate=ae,Pe.type=J}function _e(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function me(C){let Z=C.target;Z.removeEventListener("dispose",me),Oe(Z)}function Oe(C){$e(C),ge.remove(C)}function $e(C){let Z=ge.get(C).programs;Z!==void 0&&(Z.forEach(function(se){re.releaseProgram(se)}),C.isShaderMaterial&&re.releaseShaderCache(C))}this.renderBufferDirect=function(C,Z,se,ae,J,Me){Z===null&&(Z=oe);let Re=J.isMesh&&J.matrixWorld.determinant()<0,Ne=Sx(C,Z,se,ae,J);Q.setMaterial(ae,Re);let Ue=se.index,We=1;if(ae.wireframe===!0){if(Ue=E.getWireframeAttribute(se),Ue===void 0)return;We=2}let Ye=se.drawRange,ze=se.attributes.position,et=Ye.start*We,dt=(Ye.start+Ye.count)*We;Me!==null&&(et=Math.max(et,Me.start*We),dt=Math.min(dt,(Me.start+Me.count)*We)),Ue!==null?(et=Math.max(et,0),dt=Math.min(dt,Ue.count)):ze!=null&&(et=Math.max(et,0),dt=Math.min(dt,ze.count));let Tt=dt-et;if(Tt<0||Tt===1/0)return;Te.setup(J,ae,Ne,se,Ue);let yt,pt=Ce;if(Ue!==null&&(yt=D.get(Ue),pt=He,pt.setIndex(yt)),J.isMesh)ae.wireframe===!0?(Q.setLineWidth(ae.wireframeLinewidth*le()),pt.setMode(P.LINES)):pt.setMode(P.TRIANGLES);else if(J.isLine){let Ve=ae.linewidth;Ve===void 0&&(Ve=1),Q.setLineWidth(Ve*le()),J.isLineSegments?pt.setMode(P.LINES):J.isLineLoop?pt.setMode(P.LINE_LOOP):pt.setMode(P.LINE_STRIP)}else J.isPoints?pt.setMode(P.POINTS):J.isSprite&&pt.setMode(P.TRIANGLES);if(J.isBatchedMesh)if(J._multiDrawInstances!==null)vr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),pt.renderMultiDrawInstances(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount,J._multiDrawInstances);else if(q.get("WEBGL_multi_draw"))pt.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let Ve=J._multiDrawStarts,vt=J._multiDrawCounts,at=J._multiDrawCount,un=Ue?D.get(Ue).bytesPerElement:1,Ws=ge.get(ae).currentProgram.getUniforms();for(let fn=0;fn<at;fn++)Ws.setValue(P,"_gl_DrawID",fn),pt.render(Ve[fn]/un,vt[fn])}else if(J.isInstancedMesh)pt.renderInstances(et,Tt,J.count);else if(se.isInstancedBufferGeometry){let Ve=se._maxInstanceCount!==void 0?se._maxInstanceCount:1/0,vt=Math.min(se.instanceCount,Ve);pt.renderInstances(et,Tt,vt)}else pt.render(et,Tt)};function gt(C,Z,se){C.transparent===!0&&C.side===$t&&C.forceSinglePass===!1?(C.side=Mt,C.needsUpdate=!0,nl(C,Z,se),C.side=Zn,C.needsUpdate=!0,nl(C,Z,se),C.side=$t):nl(C,Z,se)}this.compile=function(C,Z,se=null){se===null&&(se=C),p=Ie.get(se),p.init(Z),v.push(p),se.traverseVisible(function(J){J.isLight&&J.layers.test(Z.layers)&&(p.pushLight(J),J.castShadow&&p.pushShadow(J))}),C!==se&&C.traverseVisible(function(J){J.isLight&&J.layers.test(Z.layers)&&(p.pushLight(J),J.castShadow&&p.pushShadow(J))}),p.setupLights();let ae=new Set;return C.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let Me=J.material;if(Me)if(Array.isArray(Me))for(let Re=0;Re<Me.length;Re++){let Ne=Me[Re];gt(Ne,se,J),ae.add(Ne)}else gt(Me,se,J),ae.add(Me)}),p=v.pop(),ae},this.compileAsync=function(C,Z,se=null){let ae=this.compile(C,Z,se);return new Promise(J=>{function Me(){if(ae.forEach(function(Re){ge.get(Re).currentProgram.isReady()&&ae.delete(Re)}),ae.size===0){J(C);return}setTimeout(Me,10)}q.get("KHR_parallel_shader_compile")!==null?Me():setTimeout(Me,10)})};let lt=null;function oi(C){lt&&lt(C)}function Wn(){$i.stop()}function hp(){$i.start()}let $i=new G0;$i.setAnimationLoop(oi),typeof self<"u"&&$i.setContext(self),this.setAnimationLoop=function(C){lt=C,Se.setAnimationLoop(C),C===null?$i.stop():$i.start()},Se.addEventListener("sessionstart",Wn),Se.addEventListener("sessionend",hp),this.render=function(C,Z){if(Z!==void 0&&Z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),Se.enabled===!0&&Se.isPresenting===!0&&(Se.cameraAutoUpdate===!0&&Se.updateCamera(Z),Z=Se.getCamera()),C.isScene===!0&&C.onBeforeRender(y,C,Z,A),p=Ie.get(C,v.length),p.init(Z),v.push(p),O.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),K.setFromProjectionMatrix(O,cn,Z.reversedDepth),N=this.localClippingEnabled,ne=be.init(this.clippingPlanes,N),g=ce.get(C,_.length),g.init(),_.push(g),Se.enabled===!0&&Se.isPresenting===!0){let Me=y.xr.getDepthSensingMesh();Me!==null&&Pu(Me,Z,-1/0,y.sortObjects)}Pu(C,Z,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(X,te),ue=Se.enabled===!1||Se.isPresenting===!1||Se.hasDepthSensing()===!1,ue&&De.addToRenderList(g,C),this.info.render.frame++,ne===!0&&be.beginShadows();let se=p.state.shadowsArray;Pe.render(se,C,Z),ne===!0&&be.endShadows(),this.info.autoReset===!0&&this.info.reset();let ae=g.opaque,J=g.transmissive;if(p.setupLights(),Z.isArrayCamera){let Me=Z.cameras;if(J.length>0)for(let Re=0,Ne=Me.length;Re<Ne;Re++){let Ue=Me[Re];fp(ae,J,C,Ue)}ue&&De.render(C);for(let Re=0,Ne=Me.length;Re<Ne;Re++){let Ue=Me[Re];up(g,C,Ue,Ue.viewport)}}else J.length>0&&fp(ae,J,C,Z),ue&&De.render(C),up(g,C,Z);A!==null&&T===0&&(ye.updateMultisampleRenderTarget(A),ye.updateRenderTargetMipmap(A)),C.isScene===!0&&C.onAfterRender(y,C,Z),Te.resetDefaultState(),M=-1,w=null,v.pop(),v.length>0?(p=v[v.length-1],ne===!0&&be.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?g=_[_.length-1]:g=null};function Pu(C,Z,se,ae){if(C.visible===!1)return;if(C.layers.test(Z.layers)){if(C.isGroup)se=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(Z);else if(C.isLight)p.pushLight(C),C.castShadow&&p.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||K.intersectsSprite(C)){ae&&ee.setFromMatrixPosition(C.matrixWorld).applyMatrix4(O);let Re=$.update(C),Ne=C.material;Ne.visible&&g.push(C,Re,Ne,se,ee.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||K.intersectsObject(C))){let Re=$.update(C),Ne=C.material;if(ae&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),ee.copy(C.boundingSphere.center)):(Re.boundingSphere===null&&Re.computeBoundingSphere(),ee.copy(Re.boundingSphere.center)),ee.applyMatrix4(C.matrixWorld).applyMatrix4(O)),Array.isArray(Ne)){let Ue=Re.groups;for(let We=0,Ye=Ue.length;We<Ye;We++){let ze=Ue[We],et=Ne[ze.materialIndex];et&&et.visible&&g.push(C,Re,et,se,ee.z,ze)}}else Ne.visible&&g.push(C,Re,Ne,se,ee.z,null)}}let Me=C.children;for(let Re=0,Ne=Me.length;Re<Ne;Re++)Pu(Me[Re],Z,se,ae)}function up(C,Z,se,ae){let J=C.opaque,Me=C.transmissive,Re=C.transparent;p.setupLightsView(se),ne===!0&&be.setGlobalState(y.clippingPlanes,se),ae&&Q.viewport(I.copy(ae)),J.length>0&&tl(J,Z,se),Me.length>0&&tl(Me,Z,se),Re.length>0&&tl(Re,Z,se),Q.buffers.depth.setTest(!0),Q.buffers.depth.setMask(!0),Q.buffers.color.setMask(!0),Q.setPolygonOffset(!1)}function fp(C,Z,se,ae){if((se.isScene===!0?se.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[ae.id]===void 0&&(p.state.transmissionRenderTarget[ae.id]=new xn(1,1,{generateMipmaps:!0,type:q.has("EXT_color_buffer_half_float")||q.has("EXT_color_buffer_float")?Is:En,minFilter:_n,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:nt.workingColorSpace}));let Me=p.state.transmissionRenderTarget[ae.id],Re=ae.viewport||I;Me.setSize(Re.z*y.transmissionResolutionScale,Re.w*y.transmissionResolutionScale);let Ne=y.getRenderTarget(),Ue=y.getActiveCubeFace(),We=y.getActiveMipmapLevel();y.setRenderTarget(Me),y.getClearColor(k),F=y.getClearAlpha(),F<1&&y.setClearColor(16777215,.5),y.clear(),ue&&De.render(se);let Ye=y.toneMapping;y.toneMapping=ei;let ze=ae.viewport;if(ae.viewport!==void 0&&(ae.viewport=void 0),p.setupLightsView(ae),ne===!0&&be.setGlobalState(y.clippingPlanes,ae),tl(C,se,ae),ye.updateMultisampleRenderTarget(Me),ye.updateRenderTargetMipmap(Me),q.has("WEBGL_multisampled_render_to_texture")===!1){let et=!1;for(let dt=0,Tt=Z.length;dt<Tt;dt++){let yt=Z[dt],pt=yt.object,Ve=yt.geometry,vt=yt.material,at=yt.group;if(vt.side===$t&&pt.layers.test(ae.layers)){let un=vt.side;vt.side=Mt,vt.needsUpdate=!0,dp(pt,se,ae,Ve,vt,at),vt.side=un,vt.needsUpdate=!0,et=!0}}et===!0&&(ye.updateMultisampleRenderTarget(Me),ye.updateRenderTargetMipmap(Me))}y.setRenderTarget(Ne,Ue,We),y.setClearColor(k,F),ze!==void 0&&(ae.viewport=ze),y.toneMapping=Ye}function tl(C,Z,se){let ae=Z.isScene===!0?Z.overrideMaterial:null;for(let J=0,Me=C.length;J<Me;J++){let Re=C[J],Ne=Re.object,Ue=Re.geometry,We=Re.group,Ye=Re.material;Ye.allowOverride===!0&&ae!==null&&(Ye=ae),Ne.layers.test(se.layers)&&dp(Ne,Z,se,Ue,Ye,We)}}function dp(C,Z,se,ae,J,Me){C.onBeforeRender(y,Z,se,ae,J,Me),C.modelViewMatrix.multiplyMatrices(se.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),J.onBeforeRender(y,Z,se,ae,C,Me),J.transparent===!0&&J.side===$t&&J.forceSinglePass===!1?(J.side=Mt,J.needsUpdate=!0,y.renderBufferDirect(se,Z,ae,J,C,Me),J.side=Zn,J.needsUpdate=!0,y.renderBufferDirect(se,Z,ae,J,C,Me),J.side=$t):y.renderBufferDirect(se,Z,ae,J,C,Me),C.onAfterRender(y,Z,se,ae,J,Me)}function nl(C,Z,se){Z.isScene!==!0&&(Z=oe);let ae=ge.get(C),J=p.state.lights,Me=p.state.shadowsArray,Re=J.state.version,Ne=re.getParameters(C,J.state,Me,Z,se),Ue=re.getProgramCacheKey(Ne),We=ae.programs;ae.environment=C.isMeshStandardMaterial?Z.environment:null,ae.fog=Z.fog,ae.envMap=(C.isMeshStandardMaterial?Le:ke).get(C.envMap||ae.environment),ae.envMapRotation=ae.environment!==null&&C.envMap===null?Z.environmentRotation:C.envMapRotation,We===void 0&&(C.addEventListener("dispose",me),We=new Map,ae.programs=We);let Ye=We.get(Ue);if(Ye!==void 0){if(ae.currentProgram===Ye&&ae.lightsStateVersion===Re)return mp(C,Ne),Ye}else Ne.uniforms=re.getUniforms(C),C.onBeforeCompile(Ne,y),Ye=re.acquireProgram(Ne,Ue),We.set(Ue,Ye),ae.uniforms=Ne.uniforms;let ze=ae.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(ze.clippingPlanes=be.uniform),mp(C,Ne),ae.needsLights=Tx(C),ae.lightsStateVersion=Re,ae.needsLights&&(ze.ambientLightColor.value=J.state.ambient,ze.lightProbe.value=J.state.probe,ze.directionalLights.value=J.state.directional,ze.directionalLightShadows.value=J.state.directionalShadow,ze.spotLights.value=J.state.spot,ze.spotLightShadows.value=J.state.spotShadow,ze.rectAreaLights.value=J.state.rectArea,ze.ltc_1.value=J.state.rectAreaLTC1,ze.ltc_2.value=J.state.rectAreaLTC2,ze.pointLights.value=J.state.point,ze.pointLightShadows.value=J.state.pointShadow,ze.hemisphereLights.value=J.state.hemi,ze.directionalShadowMap.value=J.state.directionalShadowMap,ze.directionalShadowMatrix.value=J.state.directionalShadowMatrix,ze.spotShadowMap.value=J.state.spotShadowMap,ze.spotLightMatrix.value=J.state.spotLightMatrix,ze.spotLightMap.value=J.state.spotLightMap,ze.pointShadowMap.value=J.state.pointShadowMap,ze.pointShadowMatrix.value=J.state.pointShadowMatrix),ae.currentProgram=Ye,ae.uniformsList=null,Ye}function pp(C){if(C.uniformsList===null){let Z=C.currentProgram.getUniforms();C.uniformsList=ro.seqWithValue(Z.seq,C.uniforms)}return C.uniformsList}function mp(C,Z){let se=ge.get(C);se.outputColorSpace=Z.outputColorSpace,se.batching=Z.batching,se.batchingColor=Z.batchingColor,se.instancing=Z.instancing,se.instancingColor=Z.instancingColor,se.instancingMorph=Z.instancingMorph,se.skinning=Z.skinning,se.morphTargets=Z.morphTargets,se.morphNormals=Z.morphNormals,se.morphColors=Z.morphColors,se.morphTargetsCount=Z.morphTargetsCount,se.numClippingPlanes=Z.numClippingPlanes,se.numIntersection=Z.numClipIntersection,se.vertexAlphas=Z.vertexAlphas,se.vertexTangents=Z.vertexTangents,se.toneMapping=Z.toneMapping}function Sx(C,Z,se,ae,J){Z.isScene!==!0&&(Z=oe),ye.resetTextureUnits();let Me=Z.fog,Re=ae.isMeshStandardMaterial?Z.environment:null,Ne=A===null?y.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Ni,Ue=(ae.isMeshStandardMaterial?Le:ke).get(ae.envMap||Re),We=ae.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,Ye=!!se.attributes.tangent&&(!!ae.normalMap||ae.anisotropy>0),ze=!!se.morphAttributes.position,et=!!se.morphAttributes.normal,dt=!!se.morphAttributes.color,Tt=ei;ae.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Tt=y.toneMapping);let yt=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,pt=yt!==void 0?yt.length:0,Ve=ge.get(ae),vt=p.state.lights;if(ne===!0&&(N===!0||C!==w)){let Kt=C===w&&ae.id===M;be.setState(ae,C,Kt)}let at=!1;ae.version===Ve.__version?(Ve.needsLights&&Ve.lightsStateVersion!==vt.state.version||Ve.outputColorSpace!==Ne||J.isBatchedMesh&&Ve.batching===!1||!J.isBatchedMesh&&Ve.batching===!0||J.isBatchedMesh&&Ve.batchingColor===!0&&J.colorTexture===null||J.isBatchedMesh&&Ve.batchingColor===!1&&J.colorTexture!==null||J.isInstancedMesh&&Ve.instancing===!1||!J.isInstancedMesh&&Ve.instancing===!0||J.isSkinnedMesh&&Ve.skinning===!1||!J.isSkinnedMesh&&Ve.skinning===!0||J.isInstancedMesh&&Ve.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&Ve.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&Ve.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&Ve.instancingMorph===!1&&J.morphTexture!==null||Ve.envMap!==Ue||ae.fog===!0&&Ve.fog!==Me||Ve.numClippingPlanes!==void 0&&(Ve.numClippingPlanes!==be.numPlanes||Ve.numIntersection!==be.numIntersection)||Ve.vertexAlphas!==We||Ve.vertexTangents!==Ye||Ve.morphTargets!==ze||Ve.morphNormals!==et||Ve.morphColors!==dt||Ve.toneMapping!==Tt||Ve.morphTargetsCount!==pt)&&(at=!0):(at=!0,Ve.__version=ae.version);let un=Ve.currentProgram;at===!0&&(un=nl(ae,Z,J));let Ws=!1,fn=!1,mo=!1,_t=un.getUniforms(),bn=Ve.uniforms;if(Q.useProgram(un.program)&&(Ws=!0,fn=!0,mo=!0),ae.id!==M&&(M=ae.id,fn=!0),Ws||w!==C){Q.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),_t.setValue(P,"projectionMatrix",C.projectionMatrix),_t.setValue(P,"viewMatrix",C.matrixWorldInverse);let rn=_t.map.cameraPosition;rn!==void 0&&rn.setValue(P,Y.setFromMatrixPosition(C.matrixWorld)),j.logarithmicDepthBuffer&&_t.setValue(P,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(ae.isMeshPhongMaterial||ae.isMeshToonMaterial||ae.isMeshLambertMaterial||ae.isMeshBasicMaterial||ae.isMeshStandardMaterial||ae.isShaderMaterial)&&_t.setValue(P,"isOrthographic",C.isOrthographicCamera===!0),w!==C&&(w=C,fn=!0,mo=!0)}if(J.isSkinnedMesh){_t.setOptional(P,J,"bindMatrix"),_t.setOptional(P,J,"bindMatrixInverse");let Kt=J.skeleton;Kt&&(Kt.boneTexture===null&&Kt.computeBoneTexture(),_t.setValue(P,"boneTexture",Kt.boneTexture,ye))}J.isBatchedMesh&&(_t.setOptional(P,J,"batchingTexture"),_t.setValue(P,"batchingTexture",J._matricesTexture,ye),_t.setOptional(P,J,"batchingIdTexture"),_t.setValue(P,"batchingIdTexture",J._indirectTexture,ye),_t.setOptional(P,J,"batchingColorTexture"),J._colorsTexture!==null&&_t.setValue(P,"batchingColorTexture",J._colorsTexture,ye));let Mn=se.morphAttributes;if((Mn.position!==void 0||Mn.normal!==void 0||Mn.color!==void 0)&&ve.update(J,se,un),(fn||Ve.receiveShadow!==J.receiveShadow)&&(Ve.receiveShadow=J.receiveShadow,_t.setValue(P,"receiveShadow",J.receiveShadow)),ae.isMeshGouraudMaterial&&ae.envMap!==null&&(bn.envMap.value=Ue,bn.flipEnvMap.value=Ue.isCubeTexture&&Ue.isRenderTargetTexture===!1?-1:1),ae.isMeshStandardMaterial&&ae.envMap===null&&Z.environment!==null&&(bn.envMapIntensity.value=Z.environmentIntensity),fn&&(_t.setValue(P,"toneMappingExposure",y.toneMappingExposure),Ve.needsLights&&wx(bn,mo),Me&&ae.fog===!0&&de.refreshFogUniforms(bn,Me),de.refreshMaterialUniforms(bn,ae,U,B,p.state.transmissionRenderTarget[C.id]),ro.upload(P,pp(Ve),bn,ye)),ae.isShaderMaterial&&ae.uniformsNeedUpdate===!0&&(ro.upload(P,pp(Ve),bn,ye),ae.uniformsNeedUpdate=!1),ae.isSpriteMaterial&&_t.setValue(P,"center",J.center),_t.setValue(P,"modelViewMatrix",J.modelViewMatrix),_t.setValue(P,"normalMatrix",J.normalMatrix),_t.setValue(P,"modelMatrix",J.matrixWorld),ae.isShaderMaterial||ae.isRawShaderMaterial){let Kt=ae.uniformsGroups;for(let rn=0,Du=Kt.length;rn<Du;rn++){let Ji=Kt[rn];Ke.update(Ji,un),Ke.bind(Ji,un)}}return un}function wx(C,Z){C.ambientLightColor.needsUpdate=Z,C.lightProbe.needsUpdate=Z,C.directionalLights.needsUpdate=Z,C.directionalLightShadows.needsUpdate=Z,C.pointLights.needsUpdate=Z,C.pointLightShadows.needsUpdate=Z,C.spotLights.needsUpdate=Z,C.spotLightShadows.needsUpdate=Z,C.rectAreaLights.needsUpdate=Z,C.hemisphereLights.needsUpdate=Z}function Tx(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(C,Z,se){let ae=ge.get(C);ae.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,ae.__autoAllocateDepthBuffer===!1&&(ae.__useRenderToTexture=!1),ge.get(C.texture).__webglTexture=Z,ge.get(C.depthTexture).__webglTexture=ae.__autoAllocateDepthBuffer?void 0:se,ae.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,Z){let se=ge.get(C);se.__webglFramebuffer=Z,se.__useDefaultFramebuffer=Z===void 0};let Ax=P.createFramebuffer();this.setRenderTarget=function(C,Z=0,se=0){A=C,S=Z,T=se;let ae=!0,J=null,Me=!1,Re=!1;if(C){let Ue=ge.get(C);if(Ue.__useDefaultFramebuffer!==void 0)Q.bindFramebuffer(P.FRAMEBUFFER,null),ae=!1;else if(Ue.__webglFramebuffer===void 0)ye.setupRenderTarget(C);else if(Ue.__hasExternalTextures)ye.rebindTextures(C,ge.get(C.texture).__webglTexture,ge.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let ze=C.depthTexture;if(Ue.__boundDepthTexture!==ze){if(ze!==null&&ge.has(ze)&&(C.width!==ze.image.width||C.height!==ze.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ye.setupDepthRenderbuffer(C)}}let We=C.texture;(We.isData3DTexture||We.isDataArrayTexture||We.isCompressedArrayTexture)&&(Re=!0);let Ye=ge.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Ye[Z])?J=Ye[Z][se]:J=Ye[Z],Me=!0):C.samples>0&&ye.useMultisampledRTT(C)===!1?J=ge.get(C).__webglMultisampledFramebuffer:Array.isArray(Ye)?J=Ye[se]:J=Ye,I.copy(C.viewport),z.copy(C.scissor),G=C.scissorTest}else I.copy(W).multiplyScalar(U).floor(),z.copy(ie).multiplyScalar(U).floor(),G=he;if(se!==0&&(J=Ax),Q.bindFramebuffer(P.FRAMEBUFFER,J)&&ae&&Q.drawBuffers(C,J),Q.viewport(I),Q.scissor(z),Q.setScissorTest(G),Me){let Ue=ge.get(C.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Ue.__webglTexture,se)}else if(Re){let Ue=Z;for(let We=0;We<C.textures.length;We++){let Ye=ge.get(C.textures[We]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+We,Ye.__webglTexture,se,Ue)}}else if(C!==null&&se!==0){let Ue=ge.get(C.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Ue.__webglTexture,se)}M=-1},this.readRenderTargetPixels=function(C,Z,se,ae,J,Me,Re,Ne=0){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ue=ge.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Re!==void 0&&(Ue=Ue[Re]),Ue){Q.bindFramebuffer(P.FRAMEBUFFER,Ue);try{let We=C.textures[Ne],Ye=We.format,ze=We.type;if(!j.textureFormatReadable(Ye)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!j.textureTypeReadable(ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=C.width-ae&&se>=0&&se<=C.height-J&&(C.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Ne),P.readPixels(Z,se,ae,J,Be.convert(Ye),Be.convert(ze),Me))}finally{let We=A!==null?ge.get(A).__webglFramebuffer:null;Q.bindFramebuffer(P.FRAMEBUFFER,We)}}},this.readRenderTargetPixelsAsync=async function(C,Z,se,ae,J,Me,Re,Ne=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ue=ge.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Re!==void 0&&(Ue=Ue[Re]),Ue)if(Z>=0&&Z<=C.width-ae&&se>=0&&se<=C.height-J){Q.bindFramebuffer(P.FRAMEBUFFER,Ue);let We=C.textures[Ne],Ye=We.format,ze=We.type;if(!j.textureFormatReadable(Ye))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!j.textureTypeReadable(ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let et=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,et),P.bufferData(P.PIXEL_PACK_BUFFER,Me.byteLength,P.STREAM_READ),C.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Ne),P.readPixels(Z,se,ae,J,Be.convert(Ye),Be.convert(ze),0);let dt=A!==null?ge.get(A).__webglFramebuffer:null;Q.bindFramebuffer(P.FRAMEBUFFER,dt);let Tt=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await l0(P,Tt,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,et),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,Me),P.deleteBuffer(et),P.deleteSync(Tt),Me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,Z=null,se=0){let ae=Math.pow(2,-se),J=Math.floor(C.image.width*ae),Me=Math.floor(C.image.height*ae),Re=Z!==null?Z.x:0,Ne=Z!==null?Z.y:0;ye.setTexture2D(C,0),P.copyTexSubImage2D(P.TEXTURE_2D,se,0,0,Re,Ne,J,Me),Q.unbindTexture()};let Ex=P.createFramebuffer(),Cx=P.createFramebuffer();this.copyTextureToTexture=function(C,Z,se=null,ae=null,J=0,Me=null){Me===null&&(J!==0?(vr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Me=J,J=0):Me=0);let Re,Ne,Ue,We,Ye,ze,et,dt,Tt,yt=C.isCompressedTexture?C.mipmaps[Me]:C.image;if(se!==null)Re=se.max.x-se.min.x,Ne=se.max.y-se.min.y,Ue=se.isBox3?se.max.z-se.min.z:1,We=se.min.x,Ye=se.min.y,ze=se.isBox3?se.min.z:0;else{let Mn=Math.pow(2,-J);Re=Math.floor(yt.width*Mn),Ne=Math.floor(yt.height*Mn),C.isDataArrayTexture?Ue=yt.depth:C.isData3DTexture?Ue=Math.floor(yt.depth*Mn):Ue=1,We=0,Ye=0,ze=0}ae!==null?(et=ae.x,dt=ae.y,Tt=ae.z):(et=0,dt=0,Tt=0);let pt=Be.convert(Z.format),Ve=Be.convert(Z.type),vt;Z.isData3DTexture?(ye.setTexture3D(Z,0),vt=P.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(ye.setTexture2DArray(Z,0),vt=P.TEXTURE_2D_ARRAY):(ye.setTexture2D(Z,0),vt=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,Z.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,Z.unpackAlignment);let at=P.getParameter(P.UNPACK_ROW_LENGTH),un=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Ws=P.getParameter(P.UNPACK_SKIP_PIXELS),fn=P.getParameter(P.UNPACK_SKIP_ROWS),mo=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,yt.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,yt.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,We),P.pixelStorei(P.UNPACK_SKIP_ROWS,Ye),P.pixelStorei(P.UNPACK_SKIP_IMAGES,ze);let _t=C.isDataArrayTexture||C.isData3DTexture,bn=Z.isDataArrayTexture||Z.isData3DTexture;if(C.isDepthTexture){let Mn=ge.get(C),Kt=ge.get(Z),rn=ge.get(Mn.__renderTarget),Du=ge.get(Kt.__renderTarget);Q.bindFramebuffer(P.READ_FRAMEBUFFER,rn.__webglFramebuffer),Q.bindFramebuffer(P.DRAW_FRAMEBUFFER,Du.__webglFramebuffer);for(let Ji=0;Ji<Ue;Ji++)_t&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,ge.get(C).__webglTexture,J,ze+Ji),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,ge.get(Z).__webglTexture,Me,Tt+Ji)),P.blitFramebuffer(We,Ye,Re,Ne,et,dt,Re,Ne,P.DEPTH_BUFFER_BIT,P.NEAREST);Q.bindFramebuffer(P.READ_FRAMEBUFFER,null),Q.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(J!==0||C.isRenderTargetTexture||ge.has(C)){let Mn=ge.get(C),Kt=ge.get(Z);Q.bindFramebuffer(P.READ_FRAMEBUFFER,Ex),Q.bindFramebuffer(P.DRAW_FRAMEBUFFER,Cx);for(let rn=0;rn<Ue;rn++)_t?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Mn.__webglTexture,J,ze+rn):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Mn.__webglTexture,J),bn?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Kt.__webglTexture,Me,Tt+rn):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Kt.__webglTexture,Me),J!==0?P.blitFramebuffer(We,Ye,Re,Ne,et,dt,Re,Ne,P.COLOR_BUFFER_BIT,P.NEAREST):bn?P.copyTexSubImage3D(vt,Me,et,dt,Tt+rn,We,Ye,Re,Ne):P.copyTexSubImage2D(vt,Me,et,dt,We,Ye,Re,Ne);Q.bindFramebuffer(P.READ_FRAMEBUFFER,null),Q.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else bn?C.isDataTexture||C.isData3DTexture?P.texSubImage3D(vt,Me,et,dt,Tt,Re,Ne,Ue,pt,Ve,yt.data):Z.isCompressedArrayTexture?P.compressedTexSubImage3D(vt,Me,et,dt,Tt,Re,Ne,Ue,pt,yt.data):P.texSubImage3D(vt,Me,et,dt,Tt,Re,Ne,Ue,pt,Ve,yt):C.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,Me,et,dt,Re,Ne,pt,Ve,yt.data):C.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,Me,et,dt,yt.width,yt.height,pt,yt.data):P.texSubImage2D(P.TEXTURE_2D,Me,et,dt,Re,Ne,pt,Ve,yt);P.pixelStorei(P.UNPACK_ROW_LENGTH,at),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,un),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Ws),P.pixelStorei(P.UNPACK_SKIP_ROWS,fn),P.pixelStorei(P.UNPACK_SKIP_IMAGES,mo),Me===0&&Z.generateMipmaps&&P.generateMipmap(vt),Q.unbindTexture()},this.initRenderTarget=function(C){ge.get(C).__webglFramebuffer===void 0&&ye.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?ye.setTextureCube(C,0):C.isData3DTexture?ye.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?ye.setTexture2DArray(C,0):ye.setTexture2D(C,0),Q.unbindTexture()},this.resetState=function(){S=0,T=0,A=null,Q.reset(),Te.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return cn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=nt._getDrawingBufferColorSpace(e),t.unpackColorSpace=nt._getUnpackColorSpace()}};function Z0(s){let e=s.grid,t=s.values.length,n=s.values[0].length,i=new Float32Array(t*n);s.values.forEach((l,h)=>l.forEach((u,f)=>i[h*n+f]=u/10));let r=(l,h)=>i[Math.min(t-1,Math.max(0,h))*n+Math.min(n-1,Math.max(0,l))];function o(l,h){let u=(l-e.west)/e.step,f=(e.north-h)/e.step,d=Math.floor(u),m=Math.floor(f),x=u-d,g=f-m,p=r(d,m),_=r(d+1,m),v=r(d,m+1),y=r(d+1,m+1);return p*(1-x)*(1-g)+_*x*(1-g)+v*(1-x)*g+y*x*g}function a(l,h){let u=(l-e.west)/e.step,f=(h-e.north)/e.step,d=Math.floor(u),m=Math.floor(f),x=u-d,g=f-m,p=-m,_=r(d,p),v=r(d+1,p),y=r(d,p-1),b=r(d+1,p-1);return x>=g?_+x*(v-_)+g*(b-v):_+g*(y-_)+x*(b-y)}let c={west:e.west,north:e.north,east:e.west+(n-1)*e.step,south:e.north-(t-1)*e.step};return{height:o,surface:a,step:e.step,west:e.west,north:e.north,bounds:c,min:s.min_ft,max:s.max_ft}}var co=(s,e)=>[Math.floor(s/1e3),Math.floor(e/1e3)],lo=(s,e)=>s+"_"+e;function vu(s,e,t){let n=[],[i,r]=co(s-t,e-t),[o,a]=co(s+t,e+t);for(let c=i;c<=o;c++)for(let l=r;l<=a;l++){let h=Math.max(c*1e3-s,0,s-(c+1)*1e3),u=Math.max(l*1e3-e,0,e-(l+1)*1e3),f=Math.hypot(h,u);f<=t&&n.push({i:c,j:l,key:lo(c,l),d:f})}return n.sort((c,l)=>c.d-l.d||c.i-l.i||c.j-l.j)}var JM=["illustrated","geometry"];function qd(s,e,t,n={place:"medford-square",heading_deg:0}){let i=new URLSearchParams(String(s||"").replace(/^\?/,"")),r=JM.includes(i.get("mode"))?i.get("mode"):"illustrated",o=i.get("city")!=="0",a=String(e||"").replace(/^#/,"").split(",").map(Number),c=t.find(u=>u.key===n.place)||t[0],l={x:c.point[0]/10,y:c.point[1]/10,heading:n.heading_deg||0,place:c.key},h=t.find(u=>"#"+u.key===e);return h?l={x:h.point[0]/10,y:h.point[1]/10,heading:0,place:h.key}:a.length>=2&&a.slice(0,2).every(Number.isFinite)&&(l={x:a[0],y:a[1],heading:Number.isFinite(a[2])?(a[2]%360+360)%360:0,place:null}),{mode:r,city:o,...l}}function $0(s){let e=new URLSearchParams;s.mode!=="illustrated"&&e.set("mode",s.mode),s.city||e.set("city","0");let t=e.toString(),n=(Math.round(s.heading)%360+360)%360;return(t?"?"+t:"")+"#"+s.x.toFixed(1)+","+s.y.toFixed(1)+","+n}function J0(s,e,t){let n=!1;for(let i of t)for(let r=0,o=i.length-2;r<i.length;o=r,r+=2){let a=i[r],c=i[r+1],l=i[o],h=i[o+1];c>e!=h>e&&s<(l-a)*(e-c)/(h-c)+a&&(n=!n)}return n}function K0(s,e,t){return s.p.filter(n=>n[3].some(i=>J0(e,t,i)))}function j0(s){let e=s.trim().split(/\r?\n/),t=e[0].split(","),n=t.indexOf("source_row"),i=t.indexOf("height_ft"),r=t.indexOf("struct_id"),o=new Map;for(let a=1;a<e.length;a++){let c=e[a].split(",");c[i]!==""&&Number(c[i])>0&&o.set(Number(c[n]),{ft:Number(c[i]),struct:c[r]})}return o}function Q0(s){let e=s.fields,t=s.strings,n=l=>e.indexOf(l),[i,r,o,a,c]=["OBJECTID","east","north","Common_Name","Diameter_at_Breast_Height"].map(n);return s.trees.map(l=>{let h=l[a]==null?"":t[l[a]],u=/^vacant site/i.test(h)?"vacant":/^stump/i.test(h)?"stump":"tree";return{id:l[i],x:l[r]/10,y:l[o]/10,name:h,kind:u,dbh:c>=0&&l[c]>0?l[c]:0}})}function Yi(s,e,t){for(let n of s){let i=1/0,r=1/0,o=-1/0,a=-1/0,c=typeof n.g[0]=="number"?[n.g]:n.g;for(let d of c)for(let m=0;m<d.length;m+=2)d[m]<i&&(i=d[m]),d[m]>o&&(o=d[m]),d[m+1]<r&&(r=d[m+1]),d[m+1]>a&&(a=d[m+1]);let[l,h]=co(i/10,r/10),[u,f]=co(o/10,a/10);for(let d=l;d<=u;d++)for(let m=h;m<=f;m++){let x=lo(d,m);e.has(x)||e.set(x,[]),e.get(x).push({layer:t,f:n})}}return e}function kc(s){if(!s.length)return{frames:0,median:null,p95:null};let e=[...s].sort((n,i)=>n-i),t=n=>e[Math.min(e.length-1,Math.floor(n*e.length))];return{frames:e.length,median:+t(.5).toFixed(2),p95:+t(.95).toFixed(2)}}function ao(s,e,t,n){let i=s*10,r=e*10,o=t*10;for(let a of n){let c=a.bbox;if(!(s<c[0]-t||s>c[2]+t||e<c[1]-t||e>c[3]+t))for(let l of a.rings){if(J0(i,r,l))return a;for(let h of l)for(let u=0,f=h.length-2;u<h.length;f=u,u+=2){let d=h[f],m=h[f+1],x=h[u]-d,g=h[u+1]-m,p=Math.max(0,Math.min(1,((i-d)*x+(r-m)*g)/(x*x+g*g||1)));if(Math.hypot(d+p*x-i,m+p*g-r)<o)return a}}}return null}function eg(s,e,t,n,i,r){return ao(s,e,i,r)?[s+t,e+n]:ao(s+t,e+n,i,r)?ao(s+t,e,i,r)?ao(s,e+n,i,r)?[s,e]:[s,e+n]:[s+t,e]:[s+t,e+n]}var Yd={MassGIS:"MassGIS structures and parcels",City:"City of Medford GIS (reuse terms unconfirmed)",OSM:"(c) OpenStreetMap contributors",MBTA:"MBTA schedule feed (approximate)",USGS:"USGS 3DEP terrain"},tg={motorway:44,trunk:40,primary:40,secondary:34,tertiary:30,unclassified:24,residential:24,living_street:20,service:12,track:10,busway:12};function si(s){let e=parseFloat(s.width);if(Number.isFinite(e)&&e>2&&e<40)return e*3.2808;let t=String(s.highway||"").replace(/_link$/,"");return tg[t]||0}var KM=s=>s.tags&&tg[String(s.tags.highway||"").replace(/_link$/,"")]!==void 0&&!/^(proposed|construction)$/.test(s.tags.highway),jM=s=>s.kind==="tree",QM=s=>s.kind!=="tree",eS={name:"geometry",background:"#e4e6e8",ground:"#d7d4ca",groundSource:"USGS",passes:[{layer:"osm:parks",kind:"fill",color:"#f6d3b0",source:"OSM"},{layer:"city:parks-rec",kind:"outline",color:"#2f8f8a",width:1.5,source:"City"},{layer:"city:open-space",kind:"outline",color:"#2f8f8a",width:1.5,source:"City"},{layer:"city:cemeteries",kind:"outline",color:"#2f8f8a",width:1.5,source:"City"},{layer:"city:recreation",kind:"outline",color:"#3aa39d",width:1,source:"City"},{layer:"osm:water",kind:"fill",color:"#f2b98a",source:"OSM"},{layer:"city:ponds",kind:"fill",color:"#7cbfc0",source:"City"},{layer:"city:mystic-river",kind:"fill",color:"#7cbfc0",source:"City"},{layer:"city:streams",kind:"line",color:"#4fa7a8",width:3,source:"City"},{layer:"city:driveways",kind:"fill",color:"#a9d4d0",source:"City"},{layer:"city:sidewalks",kind:"fill",color:"#6fbab4",source:"City"},{layer:"city:bridges",kind:"fill",color:"#0d4f6b88",source:"City"},{layer:"city:bridges",kind:"outline",color:"#0d4f6b",width:2.5,source:"City"},{layer:"city:trails",kind:"line",color:"#2f8f8a",width:1.5,dash:[6,4],source:"City"},{layer:"city:asphalt-paint",kind:"line",color:"#0e5652",width:1,source:"City"},{layer:"massgis:parcels",kind:"lot",color:"#3f4f73",width:.9,source:"MassGIS"},{layer:"osm:paths",kind:"line",color:"#e9a15c",width:1.2,source:"OSM"},{layer:"osm:sidewalks",kind:"line",color:"#e48a3a",width:1.6,source:"OSM"},{layer:"osm:water-line",kind:"line",color:"#f2b98a",width:3,source:"OSM"},{layer:"osm:streets",kind:"line",color:"#c8571a",width:2.2,source:"OSM"},{layer:"osm:crossings-line",kind:"line",color:"#a83c0c",width:1.4,source:"OSM"},{layer:"mbta:bus",kind:"line",color:"#a479c2",width:1.6,source:"MBTA"},{layer:"mbta:rail",kind:"line",color:"#6d2f94",width:3.5,source:"MBTA"},{layer:"mbta:stops",kind:"dot",color:"#6d2f94",radius:2.5,source:"MBTA"},{layer:"osm:crossings",kind:"dot",color:"#a83c0c",radius:2,source:"OSM"},{layer:"osm:signals",kind:"dot",color:"#6e1f00",radius:3,source:"OSM"},{layer:"city:trees",kind:"dot",color:"#0b4a47",radius:1.6,filter:jM,source:"City"},{layer:"city:trees",kind:"ring",color:"#0b4a47",radius:1.6,width:.5,filter:QM,source:"City"}],building:{wall:"#c5cad4",roof:"#a3abba",slab:"#efebe0",slabRoof:"#f4f1e8",slabEdge:"#4b4336"},fog:[900,2100],light:{hemi:2.2,sun:1.6}},tS={name:"illustrated",background:"#bcd3e2",ground:"#a8b68c",groundIllustration:"ground colour",passes:[{layer:"osm:parks",kind:"fill",color:"#93ad72",source:"OSM",illustration:"park colour"},{layer:"city:parks-rec",kind:"fill",color:"#93ad72",source:"City",illustration:"park colour"},{layer:"city:open-space",kind:"fill",color:"#8ea86e",source:"City",illustration:"park colour"},{layer:"city:cemeteries",kind:"fill",color:"#9bb27c",source:"City",illustration:"park colour"},{layer:"city:recreation",kind:"fill",color:"#a5b98b",source:"City",illustration:"field colour"},{layer:"osm:water",kind:"fill",color:"#7fa9c2",source:"OSM",illustration:"water colour"},{layer:"city:ponds",kind:"fill",color:"#7fa9c2",source:"City",illustration:"water colour"},{layer:"city:mystic-river",kind:"fill",color:"#7fa9c2",source:"City",illustration:"water colour"},{layer:"city:streams",kind:"line",color:"#7fa9c2",width:4,source:"City",illustration:"water colour"},{layer:"osm:water-line",kind:"line",color:"#7fa9c2",width:4,source:"OSM",illustration:"water colour"},{layer:"osm:streets",kind:"road",color:"#6c6e72",filter:KM,source:"OSM",illustration:"street width (class default where OpenStreetMap maps none)"},{layer:"city:driveways",kind:"fill",color:"#9c9890",source:"City",illustration:"paving colour"},{layer:"city:sidewalks",kind:"fill",color:"#cfcbc2",raise:.5,source:"City",illustration:"paving colour and kerb height"},{layer:"osm:sidewalks",kind:"line",color:"#cfcbc2",width:5,source:"OSM",illustration:"sidewalk width"},{layer:"osm:paths",kind:"line",color:"#c9b99a",width:4,source:"OSM",illustration:"path width"},{layer:"city:bridges",kind:"fill",color:"#8d8a84",source:"City",illustration:"deck colour"},{layer:"city:bridges",kind:"outline",color:"#0d4f6b",width:2,source:"City"},{layer:"city:trails",kind:"line",color:"#b9a67f",width:3,source:"City",illustration:"trail width"},{layer:"osm:crossings-line",kind:"line",color:"#e9e5da",width:6,source:"OSM",illustration:"crossing width"},{layer:"city:asphalt-paint",kind:"line",color:"#f4f1e6",width:1,source:"City"},{layer:"massgis:parcels",kind:"lot",color:"#4a5a7a55",width:.6,source:"MassGIS"},{layer:"mbta:bus",kind:"line",color:"#a479c288",width:.8,source:"MBTA"},{layer:"mbta:rail",kind:"line",color:"#6d2f94",width:3,source:"MBTA"},{layer:"mbta:stops",kind:"dot",color:"#6d2f94",radius:2,source:"MBTA"},{layer:"osm:crossings",kind:"dot",color:"#f4f1e6",radius:2,source:"OSM"},{layer:"osm:signals",kind:"dot",color:"#3b3b3b",radius:2.5,source:"OSM"}],building:{walls:["#d9ccb6","#cbb79c","#bba78f","#e2d8c6","#aaa59b","#c08a68","#d3c2a3","#b9b2a4"],roof:"#77706a",edge:"#5e5750",slab:"#efebe0",slabRoof:"#f4f1e8",slabEdge:"#4b4336"},illustrations:["sky and clouds","sunlight and shadows","ground colour","surface colours and textures","street widths","kerb lines and height","paint line width","wall colours","roof edge band","window rhythm","signal posts","tree height, branches and leaves (the City records each tree's place, trunk diameter and species)","tree pits","shrubs along park edges"],fog:[700,2e3],light:{hemi:1.9,sun:2.2}},ng={geometry:eS,illustrated:tS};function iS(s){return s=Math.imul(s^2654435769,2246822507),s^=s>>>13,Math.imul(s,3266489909)>>>0}function sS(s){let e=0;for(let t=0,n=s.length-2;t<s.length;n=t,t+=2)e+=s[n]*s[t+1]-s[t]*s[n+1];return e/2}function rS(s,e,t){let n=1/0,i=-1/0,r=0,o=0,a=0;for(let u of s[5]){let f=u[0];for(let d=0;d<f.length;d+=2){let m=t(f[d]/10,f[d+1]/10);n=Math.min(n,m),i=Math.max(i,m),r+=f[d],o+=f[d+1],a++}}let c=e?e.get(s[0]):void 0,l=n-.3;if(!c)return{base:l,top:i+1.5,height:null};let h=Math.max(t(r/a/10,o/a/10)+c.ft,l+2);return{base:l,top:h,height:c.ft}}function ig(s,e,t,n,i,r={}){let o=[],a=[],c=[],l=[],h=[],u=[],f=[],m=new s.Color,x=i.name==="illustrated",g=0,p=(T,A,M)=>o.push(T,A,-M),_=(T,A)=>{m.set(T);for(let M=0;M<A;M++)a.push(m.r,m.g,m.b)};for(let T of e.b){let A=rS(T,t,n);c.push(g);let M=1/0,w=1/0,I=-1/0,z=-1/0;for(let B of T[5])for(let U=0;U<B[0].length;U+=2)M=Math.min(M,B[0][U]/10),I=Math.max(I,B[0][U]/10),w=Math.min(w,B[0][U+1]/10),z=Math.max(z,B[0][U+1]/10);l.push({row:T[0],struct:T[1],imageryDate:T[2],imagery:T[3],type:T[4],...A,bbox:[M,w,I,z],rings:T[5]});let G=A.height!==null,k=i.building,F=G?x?k.walls[iS(T[0])%k.walls.length]:k.wall:k.slab,R=G?k.roof:k.slabRoof;for(let B of T[5]){for(let W of B){let ie=x&&G&&A.top-A.base>4?.8:0;for(let he=0,K=W.length-2;he<W.length;K=he,he+=2){let ne=W[K]/10,N=W[K+1]/10,O=W[he]/10,Y=W[he+1]/10,ee=A.top-ie;p(ne,A.base,N),p(O,A.base,Y),p(O,ee,Y),p(ne,A.base,N),p(O,ee,Y),p(ne,ee,N),_(F,6),g+=2,ie&&(p(ne,ee,N),p(O,ee,Y),p(O,A.top,Y),p(ne,ee,N),p(O,A.top,Y),p(ne,A.top,N),_(k.edge,6),g+=2),G||f.push(ne,A.top+.05,-N,O,A.top+.05,-Y)}}let U=[],X=[];B.forEach((W,ie)=>{let he=[];for(let K=0;K<W.length;K+=2)he.push(new s.Vector2(W[K]/10,W[K+1]/10));ie?X.push(he):U.push(...he)});let te=U.concat(...X);for(let W of s.ShapeUtils.triangulateShape(U,X)){for(let ie of W)p(te[ie].x,A.top,te[ie].y);_(R,3),g++}if(x&&G&&A.height>=8){let W=B[0],ie=sS(W)>0?1:-1,he=A.top-A.height+.6,K=A.top-.8-.2,ne=Math.max(1,Math.round(A.height/10.5));for(let N=0,O=W.length-2;N<W.length;O=N,N+=2){let Y=W[O]/10,ee=W[O+1]/10,oe=W[N]/10,ue=W[N+1]/10,le=Math.hypot(oe-Y,ue-ee);if(le<6||K-he<5)continue;let P=ie*(ue-ee)/le*.2,V=-ie*(oe-Y)/le*.2,q=[Y+P,ee+V],j=[oe+P,ue+V],Q=Math.max(1,Math.round(le/9));h.push(q[0],he,-q[1],j[0],he,-j[1],j[0],K,-j[1],q[0],he,-q[1],j[0],K,-j[1],q[0],K,-q[1]),u.push(0,0,Q,0,Q,ne,0,0,Q,ne,0,ne)}}}}let v=new s.BufferGeometry;v.setAttribute("position",new s.Float32BufferAttribute(o,3)),v.setAttribute("color",new s.Float32BufferAttribute(a,3)),v.computeVertexNormals(),v.computeBoundingSphere();let y=new s.Mesh(v,r.material||new s.MeshLambertMaterial({vertexColors:!0,side:s.DoubleSide}));y.name="structures "+e.tile.join("_"),y.userData={source:"MassGIS",heights:t?"City":null,kind:"structures",starts:c,records:l},x&&(y.userData.illustration="wall colours and roof edge band");let b=null;if(f.length){let T=new s.BufferGeometry;T.setAttribute("position",new s.Float32BufferAttribute(f,3)),b=new s.LineSegments(T,r.edgeMaterial||new s.LineBasicMaterial({color:i.building.slabEdge})),b.name="height not mapped "+e.tile.join("_"),b.userData={source:"MassGIS",kind:"no-height outline"},b.raycast=()=>{}}let S=null;if(h.length){let T=new s.BufferGeometry;T.setAttribute("position",new s.Float32BufferAttribute(h,3)),T.setAttribute("uv",new s.Float32BufferAttribute(u,2)),S=new s.Mesh(T,r.windowMaterial||new s.MeshBasicMaterial({color:3424334})),S.name="window rhythm "+e.tile.join("_"),S.userData={illustration:"window rhythm",kind:"windows"},S.raycast=()=>{}}return{mesh:y,windows:S,outlines:b,starts:c,records:l}}function sg(s,e,t,n,i,r,o){let a=Math.round(1e3/i),c=[],l=[],h=[];for(let d=0;d<=a;d++)for(let m=0;m<=a;m++){let x=e*1e3+m*i,g=t*1e3+d*i;c.push(x,n(x,g),-g),l.push(m/a,d/a)}for(let d=0;d<a;d++)for(let m=0;m<a;m++){let x=d*(a+1)+m,g=x+1,p=x+a+1,_=p+1;h.push(x,g,_,x,_,p)}let u=new s.BufferGeometry;u.setAttribute("position",new s.Float32BufferAttribute(c,3)),u.setAttribute("uv",new s.Float32BufferAttribute(l,2)),u.setIndex(h),u.computeVertexNormals(),u.computeBoundingSphere();let f=new s.Mesh(u,new s.MeshLambertMaterial(r?{map:r}:{color:o.ground}));return f.name="ground "+e+"_"+t,f.userData={source:"USGS",kind:"ground",tile:[e,t]},o.groundIllustration&&(f.userData.illustration="ground and surface colours"),f}function rg(s,e,t){let n=new s.Group;n.name="stations",n.userData={source:"MBTA",approximate:!0};let i=new s.MeshLambertMaterial({color:7155604});for(let r of e){let o=t(r.point[0],r.point[1]),a=new s.Mesh(new s.BoxGeometry(1,14,1),i);a.position.set(r.point[0],o+7,-r.point[1]);let c=new s.Mesh(new s.BoxGeometry(6,3,.6),i);c.position.set(r.point[0],o+14,-r.point[1]);for(let l of[a,c])l.userData={source:"MBTA",kind:"station",station:r,approximate:!0},n.add(l)}return n}function og(s,e,t){if(!e.length)return null;let n=new s.InstancedMesh(new s.CylinderGeometry(.25,.3,1,6),new s.MeshLambertMaterial({color:4014147}),e.length),i=new s.InstancedMesh(new s.BoxGeometry(1.1,3.2,1.1),new s.MeshLambertMaterial({color:2829615}),e.length),r=new s.Matrix4,o=new s.Quaternion,a=new s.Vector3,c=new s.Vector3;e.forEach(([h,u],f)=>{let d=t(h,u);r.compose(c.set(h,d+7,-u),o,a.set(1,14,1)),n.setMatrixAt(f,r),r.compose(c.set(h,d+12.5,-u),o,a.set(1,1,1)),i.setMatrixAt(f,r)});let l=new s.Group;l.name="signal posts",l.userData={illustration:"signal posts",source:"OSM"};for(let h of[n,i])h.userData={illustration:"signal posts"},h.raycast=()=>{},l.add(h);return l}function ag(s){let e=[];return s.traverseVisible(t=>{t.userData&&t.userData.illustration&&e.push([t.name,t.userData.illustration])}),e}function cg(s,e,t,n){let i=[];if(e.position.length){let r=new s.BufferGeometry;r.setAttribute("position",new s.Float32BufferAttribute(e.position,3)),r.setAttribute("color",new s.Float32BufferAttribute(e.color,4)),r.computeVertexNormals(),r.computeBoundingSphere();let o=new s.Mesh(r,new s.MeshLambertMaterial({vertexColors:!0,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}));o.name="mapped ground "+n.join("_"),o.renderOrder=1,o.userData={kind:"overlay",sources:[...new Set(e.passes.map(a=>a.source))],passes:e.passes},t.name==="illustrated"&&(o.userData.illustration="ground and surface colours"),o.raycast=()=>{},i.push(o)}if(e.kerbs.length){let r=new s.BufferGeometry;r.setAttribute("position",new s.Float32BufferAttribute(e.kerbs,3)),r.computeVertexNormals();let o=new s.Mesh(r,new s.MeshLambertMaterial({color:12170410,side:s.DoubleSide}));o.name="kerbs "+n.join("_"),o.userData={illustration:"kerb height"},o.raycast=()=>{},i.push(o)}return i}var oS=180/Math.PI;function lg(s,e={}){if(!Array.isArray(s))throw new TypeError("paths must be an array");let t=e.nodeTolerance??1,n=e.headingLookahead??30,i=e.uTurnDegrees??150,r=e.sameStreetBias??60,o=e.maxHops??1e4,a=s.length,c=new Array(a),l=new Array(a),h=new Array(a),u=new Array(a),f=new Float64Array(a),d=new Uint8Array(a),m=new Int32Array(a),x=new Int32Array(a),g=1/0,p=1/0,_=-1/0,v=-1/0;for(let K=0;K<a;K++){let ne=Array.isArray(s[K])?s[K]:[],N=ne[1];h[K]=ne[0]==null?"":String(ne[0]),u[K]=h[K].trim().toLowerCase(),d[K]=ne[2]?1:0;let O=N&&typeof N.length=="number"?N.length>>1:0,Y=new Float64Array(O*2);for(let le=0;le<O*2;le++){let P=+N[le];if(!Number.isFinite(P)){O=0;break}Y[le]=P/10}let ee=new Float64Array(Math.max(O,1)),oe=-1,ue=-1;for(let le=1;le<O;le++){let P=Math.hypot(Y[2*le]-Y[2*le-2],Y[2*le+1]-Y[2*le-1]);ee[le]=ee[le-1]+P,P>0&&(oe<0&&(oe=le-1),ue=le-1)}if(c[K]=O?Y:new Float64Array(0),l[K]=ee,f[K]=O?ee[O-1]:0,m[K]=oe,x[K]=ue,f[K]>0)for(let le=0;le<O;le++){let P=Y[2*le],V=Y[2*le+1];P<g&&(g=P),P>_&&(_=P),V<p&&(p=V),V>v&&(v=V)}}function y(K,ne,N){let O=l[K],Y=c[K].length>>1,ee=0,oe=Y-1;if(N>0){for(;ee<oe;){let ue=ee+oe+1>>1;O[ue]<=ne?ee=ue:oe=ue-1}return ee>x[K]?x[K]:ee}for(;ee<oe;){let ue=ee+oe>>1;O[ue]>=ne?oe=ue:ee=ue+1}return ee-1<m[K]?m[K]:ee-1}function b(K,ne,N){let O=y(K,ne,1),Y=l[K],ee=c[K],oe=(ne-Y[O])/(Y[O+1]-Y[O]);return N[0]=ee[2*O]+oe*(ee[2*O+2]-ee[2*O]),N[1]=ee[2*O+1]+oe*(ee[2*O+3]-ee[2*O+1]),N}let S=new Int32Array(2*a).fill(-1),T=new Float64Array(4*a),A=[];{let K=new Map,ne=[0,0],N=[0,0];for(let O=0;O<a;O++){if(!(f[O]>0))continue;let Y=s[O],ee=Y[1],oe=c[O].length>>1;for(let ue=0;ue<2;ue++){let le=Y[3+ue],P=c[O][ue?2*oe-2:0],V=c[O][ue?2*oe-1:1],q=le==null||le===""?"p"+ee[ue?2*oe-2:0]+","+ee[ue?2*oe-1:1]:"n"+le,j=K.get(q);if(j===void 0&&(j=A.length,A.push({x:P,y:V,ends:[]}),K.set(q,j)),Math.hypot(A[j].x-P,A[j].y-V)>t)continue;A[j].ends.push(2*O+ue),S[2*O+ue]=j;let Q=Math.min(n,f[O]);b(O,ue?f[O]:0,ne),b(O,ue?f[O]-Q:Q,N);let fe=Math.hypot(N[0]-ne[0],N[1]-ne[1])||1;T[4*O+2*ue]=(N[0]-ne[0])/fe,T[4*O+2*ue+1]=(N[1]-ne[1])/fe}}}let M=(K,ne,N,O)=>-Math.atan2(K*O-ne*N,K*N+ne*O)*oS;function w(K,ne){let N=S[2*K+ne];if(N<0)return[];let O=-T[4*K+2*ne],Y=-T[4*K+2*ne+1],ee=[];for(let oe of A[N].ends){if(oe===2*K+ne)continue;let ue=oe>>1,le=oe&1,P=M(O,Y,T[2*oe],T[2*oe+1]);Math.abs(P)>i||ee.push({i:ue,d:le?f[ue]:0,dir:le?-1:1,angle:P})}return ee}function I(K,ne){let N=null,O=1/0;for(let Y of w(K,ne)){let ee=Math.abs(Y.angle);u[K]&&u[Y.i]===u[K]||(ee+=r),d[Y.i]!==d[K]&&(ee+=5),ee<O&&(O=ee,N=Y)}return N}function z(K){let ne=K&&K.i;if(!Number.isInteger(ne)||ne<0||ne>=a)throw new RangeError("bad path index: "+ne);let N=+K.d;return N>0||(N=0),N>f[ne]&&(N=f[ne]),{i:ne,d:N,dir:K.dir<0?-1:1}}let G=e.cellSize??200,k=()=>Math.floor((_-g)/G)+1,F=()=>Math.floor((v-p)/G)+1;if(g!==1/0)for(;k()*F()>4e6;)G*=2;let R=g===1/0?0:k(),B=g===1/0?0:F(),U=new Array(R*B);for(let K=0;K<a;K++){if(!(f[K]>0))continue;let ne=c[K],N=l[K];for(let O=m[K];O<=x[K];O++){if(N[O+1]===N[O])continue;let Y=ne[2*O],ee=ne[2*O+1],oe=ne[2*O+2],ue=ne[2*O+3],le=Math.floor((Math.min(Y,oe)-g)/G),P=Math.floor((Math.max(Y,oe)-g)/G),V=Math.floor((Math.min(ee,ue)-p)/G),q=Math.floor((Math.max(ee,ue)-p)/G);for(let j=le;j<=P;j++)for(let Q=V;Q<=q;Q++){let fe=Q*R+j;(U[fe]||(U[fe]=[])).push(K,O)}}}function X(K,ne,N={}){if(!R||!Number.isFinite(K)||!Number.isFinite(ne))return null;let O=N.maxDist??1/0,Y=Math.floor((K-g)/G),ee=Math.floor((ne-p)/G),oe=Math.max(Math.abs(Y),Math.abs(Y-R+1),Math.abs(ee),Math.abs(ee-B+1)),ue=1/0,le=-1,P=0,V=0,q=(Q,fe)=>{if(Q<0||fe<0||Q>=R||fe>=B)return;let ge=U[fe*R+Q];if(ge)for(let ye=0;ye<ge.length;ye+=2){let ke=ge[ye],Le=ge[ye+1],D=c[ke],E=D[2*Le],$=D[2*Le+1],re=D[2*Le+2]-E,de=D[2*Le+3]-$,ce=re*re+de*de,Ie=((K-E)*re+(ne-$)*de)/ce;Ie=Ie<0?0:Ie>1?1:Ie;let be=Math.hypot(E+Ie*re-K,$+Ie*de-ne);(be<ue||be===ue&&ke<le)&&(ue=be,le=ke,V=Le,P=l[ke][Le]+Ie*(l[ke][Le+1]-l[ke][Le]))}};for(let Q=0;Q<=oe;Q++){if(Q===0)q(Y,ee);else for(let fe=-Q;fe<=Q;fe++)q(Y+fe,ee-Q),q(Y+fe,ee+Q),fe>-Q&&fe<Q&&(q(Y-Q,ee+fe),q(Y+Q,ee+fe));if(ue<=Q*G||Q*G>O)break}if(le<0||ue>O)return null;let j=1;if(N.dx!=null||N.dy!=null){let Q=c[le];j=(Q[2*V+2]-Q[2*V])*(N.dx||0)+(Q[2*V+3]-Q[2*V+1])*(N.dy||0)<0?-1:1}return{i:le,d:P,dir:j,dist:ue}}function te(K){let{i:ne,d:N,dir:O}=z(K),Y=c[ne];if(!(f[ne]>0))return{x:Y.length?Y[0]:NaN,y:Y.length?Y[1]:NaN,dx:0,dy:0,name:h[ne]};let ee=y(ne,N,O),oe=l[ne],ue=oe[ee+1]-oe[ee],le=(N-oe[ee])/ue,P=Y[2*ee+2]-Y[2*ee],V=Y[2*ee+3]-Y[2*ee+1];return{x:Y[2*ee]+le*P,y:Y[2*ee+1]+le*V,dx:O*P/ue,dy:O*V/ue,name:h[ne]}}function W(K,ne){let{i:N,d:O,dir:Y}=z(K);if(ne=+ne,!ne||!(f[N]>0))return{i:N,d:O,dir:Y};if(ne<0){let oe=W({i:N,d:O,dir:-Y},-ne);return{i:oe.i,d:oe.d,dir:-oe.dir}}let ee=ne;for(let oe=0;;oe++){let ue=Y>0?f[N]-O:O;if(ee<=ue)return O+=Y*ee,{i:N,d:O<0?0:O>f[N]?f[N]:O,dir:Y};ee-=ue,O=Y>0?f[N]:0;let le=oe<o?I(N,Y>0?1:0):null;if(!le)return{i:N,d:O,dir:Y};N=le.i,O=le.d,Y=le.dir}}function ie(K,{maxAhead:ne=5280,limit:N=3}={}){let{i:O,d:Y,dir:ee}=z(K),oe=[],ue=new Set;if(!(f[O]>0))return oe;let le=0;for(let P=0;P<o&&oe.length<N;P++){le+=ee>0?f[O]-Y:Y;let V=ee>0?1:0;if(le>ne||ue.has(2*O+V))break;ue.add(2*O+V);let q=w(O,V);if(!q.length)break;q.length>1&&oe.push(q.slice().sort((j,Q)=>j.angle-Q.angle).map(j=>({pos:{i:j.i,d:j.d,dir:j.dir},name:h[j.i],angle:Math.round(j.angle*10)/10+0,major:!!d[j.i],distance:le}))),{i:O,d:Y,dir:ee}=q.length===1?q[0]:I(O,V)}return oe}function he(K,{maxAhead:ne=600}={}){return ie(K,{maxAhead:ne,limit:1})[0]??[]}return{nearest:X,sample:te,advance:W,turns:he,junctions:ie}}var zc={roads:"road surface widened from OpenStreetMap centerlines",curbs:"kerbs along City sidewalk edges beside a street",markings:"paint line width",footpaths:"path width",walksFromLines:"sidewalk width from OpenStreetMap lines"},aS=/^(motorway|trunk|primary|secondary)(_link)?$/,ug=s=>s.kind==="line"&&si(s.tags||{})>0&&!/^(proposed|construction|raceway)$/.test(s.tags.highway),Bs=s=>typeof s[0]=="number"?[s]:s;function cS(s){let e=s.length;return e>4&&s[0]===s[e-2]&&s[1]===s[e-1]?s.slice(0,e-2):s}function hg(s,e,t){let n=!1;for(let i=0,r=t.length-2;i<t.length;r=i,i+=2)t[i+1]>e!=t[r+1]>e&&s<(t[r]-t[i])*(e-t[i+1])/(t[r+1]-t[i+1])+t[i]&&(n=!n);return n}function lS(s){let e=s.map(cS).filter(i=>i.length>=6);if(e.length<2)return e.map(i=>[i]);let t=e.map((i,r)=>e.reduce((o,a,c)=>o+(c!==r&&hg(i[0],i[1],a)?1:0),0)),n=e.filter((i,r)=>t[r]%2===0).map(i=>[i]);return e.forEach((i,r)=>{if(t[r]%2===0)return;let o=n.find(a=>hg(i[0],i[1],a[0]));o&&o.push(i)}),n}function hS(s,e,t){let n=[];for(let i=0;i<8;i++)n.push(Math.round(s+t*Math.cos(i*Math.PI/4)),Math.round(e+t*Math.sin(i*Math.PI/4)));return[n]}function _u(s,e,t=!0){let n=[],i=e*5;for(let r=2;r<s.length;r+=2){let o=s[r-2],a=s[r-1],c=s[r],l=s[r+1],h=Math.hypot(c-o,l-a);if(h<1)continue;let u=-(l-a)/h*i,f=(c-o)/h*i;n.push([[o+u,a+f,o-u,a-f,c-u,l-f,c+u,l+f].map(Math.round)])}if(t&&e>1.5)for(let r=0;r<s.length;r+=2)n.push(hS(s[r],s[r+1],i));return n}function uS(s){let t=new Map;for(let{line:n,half:i}of s)for(let r=2;r<n.length;r+=2){let o=[n[r-2],n[r-1],n[r],n[r+1],i],a=Math.floor(Math.min(o[0],o[2])/500),c=Math.floor(Math.max(o[0],o[2])/500),l=Math.floor(Math.min(o[1],o[3])/500),h=Math.floor(Math.max(o[1],o[3])/500);for(let u=a;u<=c;u++)for(let f=l;f<=h;f++){let d=u+","+f;t.has(d)||t.set(d,[]),t.get(d).push(o)}}return{edge(n,i){let r=1/0,o=Math.floor(n/500),a=Math.floor(i/500);for(let c=o-1;c<=o+1;c++)for(let l=a-1;l<=a+1;l++)for(let[h,u,f,d,m]of t.get(c+","+l)||[]){let x=f-h,g=d-u,p=Math.max(0,Math.min(1,((n-h)*x+(i-u)*g)/(x*x+g*g||1)));r=Math.min(r,Math.hypot(h+p*x-n,u+p*g-i)-m)}return r}}}function fS(s,e,t=9){let n=[];for(let i of s){let r=i[0],o=r.length/2,a=null,c=()=>{a&&a.length>=4&&n.push(a),a=null};for(let l=0;l<o;l++){let h=r[2*l],u=r[2*l+1],f=r[(2*l+2)%r.length],d=r[(2*l+3)%r.length];e.edge((h+f)/2,(u+d)/2)<=t*10&&Math.hypot(f-h,d-u)>=3?(a||(a=[h,u]),a.push(f,d)):c()}c()}return n}function dS(s){let e=s.filter(ug).flatMap(o=>Bs(o.g).map(a=>({f:o,line:a}))),t=new Map;for(let{line:o}of e)for(let a=0;a<o.length;a+=2){let c=o[a]+","+o[a+1];t.set(c,(t.get(c)||0)+(a===0||a===o.length-2?2:1))}let n=new Map,i=(o,a)=>{let c=o+","+a;return n.has(c)||n.set(c,n.size+1),n.get(c)},r=[];for(let{f:o,line:a}of e){let c=o.tags.name||"",l=aS.test(o.tags.highway)?1:0,h=0;for(let u=2;u<a.length;u+=2){if(!(u===a.length-2)&&t.get(a[u]+","+a[u+1])<2)continue;let d=a.slice(h,u+2);d.length>=4&&r.push([c,d,l,i(d[0],d[1]),i(d[d.length-2],d[d.length-1])]),h=u}}return r}function fg(s,e=[]){let t=h=>s[h]||[],n=t("city:sidewalks").length>0,i=h=>h.flatMap(u=>t(u).filter(f=>f.kind!=="line"&&f.kind!=="point").flatMap(f=>lS(Bs(f.g)))),r=t("osm:streets").filter(ug),o=r.flatMap(h=>Bs(h.g).flatMap(u=>_u(u,si(h.tags)))),a=uS(r.flatMap(h=>Bs(h.g).map(u=>({line:u,half:si(h.tags)*5})))),c=n?i(["city:sidewalks"]):t("osm:sidewalks").flatMap(h=>Bs(h.g).flatMap(u=>_u(u,5))),l={roads:zc.roads,markings:zc.markings,footpaths:zc.footpaths};return n?l.curbs=zc.curbs:l.walks=zc.walksFromLines,{roads:o,walks:c,drives:i(["city:driveways"]),parking:[],footpaths:t("osm:paths").filter(h=>h.kind==="line"&&h.tags.highway!=="steps").flatMap(h=>Bs(h.g).flatMap(u=>_u(u,5))),lawns:i(["osm:parks","city:parks-rec","city:open-space","city:cemeteries","city:recreation"]),islands:[],markings:t("city:asphalt-paint").flatMap(h=>Bs(h.g).flatMap(u=>_u(u,.5,!1))),curbs:n?fS(c,a):[],paths:dS(t("osm:streets")),lights:[],water:i(["osm:water","city:ponds","city:mystic-river"]),trees:e.filter(h=>h.kind==="tree").map(h=>[Math.round(h.x*10),Math.round(h.y*10),h.dbh||0]),illustration:l}}var dg="../../";async function Zi(s){let e=await fetch(dg+s);if(!e.ok)throw new Error(s+" "+e.status);if(!s.endsWith(".gz"))return e.json();let t=await new Response(e.body.pipeThrough(new DecompressionStream("gzip"))).text();return JSON.parse(t)}async function pS(s){let e=await fetch(dg+s);if(!e.ok)throw new Error(s+" "+e.status);return e.text()}function mS(s,e){let n=(i,r,o=[0,0])=>(o[0]=(s.surface(i+2,r)-s.surface(i-2,r))/4,o[1]=(s.surface(i,r+2)-s.surface(i,r-2))/4,o);return{enabled:!0,data:{grid:{west:s.west,north:s.north}},elevationAt:(i,r)=>s.surface(i,r),slopeAt:n,normalAt(i,r,o){let[a,c]=n(i,r);return(o||e()).set(-a,1,c).normalize()}}}function pg(s){let e={manifest:null,terrain:null,viewerTerrain:null,layers:{},items:new Map,heights:null,trees:[],stations:[],boundary:null,streets:null,nav:null,tiles:new Map};return e.load=async()=>{e.manifest=await Zi("data/medford/walk/manifest.json");let t=Object.fromEntries(e.manifest.layers.map(n=>[n.key,n]));return e.terrain=Z0(await Zi(t.terrain.path)),e.viewerTerrain=mS(e.terrain,()=>new s.THREE.Vector3),e},e.loadLayers=async t=>{let n=e.manifest,i=new Map,r={},o=null,a=[],c=null,l=[],h=n.osm.layers.map(async f=>{let d=await Zi(f.path);if(f.key==="boundary")return void(o=d.features.flatMap(g=>g.g));r["osm:"+f.key]=d.features;let m=d.features.filter(g=>g.kind==="line"&&(f.key==="water"||f.key==="crossings")),x=d.features.filter(g=>!m.includes(g));Yi(x,i,"osm:"+f.key),Yi(m,i,"osm:"+f.key+"-line")}),u=Object.fromEntries(n.layers.map(f=>[f.key,f]));return h.push(Zi(u["service-shapes"].path).then(f=>{Yi(f.shapes.map(d=>({g:d.line.flat().map(m=>Math.round(m*10)),route:d.route})),i,"mbta:rail"),a=f.stations})),h.push(Zi(u["bus-routes"].path).then(f=>{let d=[];for(let m of f.routes)for(let x of m.patterns)x.typicality==="typical"&&d.push({g:x.line.flat().map(g=>Math.round(g*10)),route:m.name});Yi(d,i,"mbta:bus"),Yi(f.stops.map(m=>({g:m.point.map(x=>Math.round(x*10)),stop:m})),i,"mbta:stops")})),t&&n.city&&(h.push(...n.city.layers.map(async f=>{let d=(await Zi(f.path)).features;r["city:"+f.key]=d,Yi(d,i,"city:"+f.key)})),h.push(pS(n.city.heights.path).then(f=>c=j0(f))),h.push(Zi(n.city.trees.path).then(f=>{l=Q0(f),Yi(l.map(d=>({g:[d.x*10,d.y*10],kind:d.kind,tree:d})),i,"city:trees")}))),await Promise.all(h),Object.assign(e,{layers:r,items:i,boundary:o,stations:a,heights:c,trees:l}),e.streets=fg(r,l),e.nav=e.streets.paths.length?lg(e.streets.paths):null,e},e.walkTile=t=>{if(e.tiles.has(t))return e.tiles.get(t);let n=e.manifest.tiles.find(r=>lo(...r.tile)===t),i=n?Zi("data/medford/walk/"+n.file):Promise.resolve({tile:t.split("_").map(Number),b:[],p:[]});return e.tiles.set(t,i),i},e.radius=t=>(s.phone()?1400:2e3)*(t==="illustrated"?.75:1),e.level=(t,n)=>n==="geometry"&&t<=(s.phone()?200:320)?3:t<=900?2:1,e.plan=(t,n,i,r)=>{let o=e.radius(i),a=e.terrain.bounds,c=vu(t,n,o).filter(u=>(u.i+1)*1e3>a.west&&u.i*1e3<a.east&&(u.j+1)*1e3>a.south&&u.j*1e3<a.north).map(u=>({...u,level:e.level(u.d,i)})),l=new Set(c.map(u=>u.key)),h=[...r].filter(u=>{let[f,d]=u.split("_").map(Number);return!l.has(u)&&Math.hypot((f+.5)*1e3-t,(d+.5)*1e3-n)>o+900});return{wanted:c,drop:h}},e}function bi(s){let e;do e=s.next();while(!e.done);return e.value}function Jd(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length,r=gg(s,0,i,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=_S(s,e,r,t)),s.length>80*t){a=s[0],c=s[1];let h=a,u=c;for(let f=t;f<i;f+=t){let d=s[f],m=s[f+1];d<a&&(a=d),m<c&&(c=m),d>h&&(h=d),m>u&&(u=m)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return Gc(r,o,t,a,c,l,0),o}function gg(s,e,t,n,i){let r;if(i===PS(s,e,t,n)>0)for(let o=e;o<t;o+=n)r=mg(o/n|0,s[o],s[o+1],r);else for(let o=t-n;o>=e;o-=n)r=mg(o/n|0,s[o],s[o+1],r);return r&&ho(r,r.next)&&(Wc(r),r=r.next),r}function ks(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(ho(t,t.next)||St(t.prev,t,t.next)===0)){if(Wc(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Gc(s,e,t,n,i,r,o){if(!s)return;!o&&r&&TS(s,n,i,r);let a=s;for(;s.prev!==s.next;){let c=s.prev,l=s.next;if(r?xS(s,n,i,r):gS(s)){e.push(c.i,s.i,l.i),Wc(s),s=l.next,a=l.next;continue}if(s=l,s===a){o?o===1?(s=yS(ks(s),e),Gc(s,e,t,n,i,r,2)):o===2&&vS(s,e,t,n,i,r):Gc(ks(s),e,t,n,i,r,1);break}}}function gS(s){let e=s.prev,t=s,n=s.next;if(St(e,t,n)>=0)return!1;let i=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,h=Math.min(i,r,o),u=Math.min(a,c,l),f=Math.max(i,r,o),d=Math.max(a,c,l),m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=f&&m.y>=u&&m.y<=d&&Vc(i,a,r,c,o,l,m.x,m.y)&&St(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function xS(s,e,t,n){let i=s.prev,r=s,o=s.next;if(St(i,r,o)>=0)return!1;let a=i.x,c=r.x,l=o.x,h=i.y,u=r.y,f=o.y,d=Math.min(a,c,l),m=Math.min(h,u,f),x=Math.max(a,c,l),g=Math.max(h,u,f),p=Zd(d,m,e,t,n),_=Zd(x,g,e,t,n),v=s.prevZ,y=s.nextZ;for(;v&&v.z>=p&&y&&y.z<=_;){if(v.x>=d&&v.x<=x&&v.y>=m&&v.y<=g&&v!==i&&v!==o&&Vc(a,h,c,u,l,f,v.x,v.y)&&St(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=d&&y.x<=x&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&Vc(a,h,c,u,l,f,y.x,y.y)&&St(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=p;){if(v.x>=d&&v.x<=x&&v.y>=m&&v.y<=g&&v!==i&&v!==o&&Vc(a,h,c,u,l,f,v.x,v.y)&&St(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=d&&y.x<=x&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&Vc(a,h,c,u,l,f,y.x,y.y)&&St(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function yS(s,e){let t=s;do{let n=t.prev,i=t.next.next;!ho(n,i)&&yg(n,t,t.next,i)&&Hc(n,i)&&Hc(i,n)&&(e.push(n.i,t.i,i.i),Wc(t),Wc(t.next),t=s=i),t=t.next}while(t!==s);return ks(t)}function vS(s,e,t,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&CS(o,a)){let c=vg(o,a);o=ks(o,o.next),c=ks(c,c.next),Gc(o,e,t,n,i,r,0),Gc(c,e,t,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function _S(s,e,t,n){let i=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,c=r<o-1?e[r+1]*n:s.length,l=gg(s,a,c,n,!1);l===l.next&&(l.steiner=!0),i.push(ES(l))}i.sort(bS);for(let r=0;r<i.length;r++)t=MS(i[r],t);return t}function bS(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function MS(s,e){let t=SS(s,e);if(!t)return e;let n=vg(t,s);return ks(n,n.next),ks(t,t.next)}function SS(s,e){let t=e,n=s.x,i=s.y,r=-1/0,o;if(ho(s,t))return t;do{if(ho(s,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let u=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=c&&n!==t.x&&xg(i<l?n:r,i,c,l,i<l?r:n,i,t.x,t.y)){let u=Math.abs(i-t.y)/(n-t.x);Hc(t,s)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&wS(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function wS(s,e){return St(s.prev,s,e.prev)<0&&St(e.next,s,s.next)<0}function TS(s,e,t,n){let i=s;do i.z===0&&(i.z=Zd(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,AS(i)}function AS(s){let e,t=1;do{let n=s,i;s=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,c--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,t*=2}while(e>1);return s}function Zd(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function ES(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function xg(s,e,t,n,i,r,o,a){return(i-o)*(e-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(i-o)*(n-a)}function Vc(s,e,t,n,i,r,o,a){return!(s===o&&e===a)&&xg(s,e,t,n,i,r,o,a)}function CS(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!RS(s,e)&&(Hc(s,e)&&Hc(e,s)&&IS(s,e)&&(St(s.prev,s,e.prev)||St(s,e.prev,e))||ho(s,e)&&St(s.prev,s,s.next)>0&&St(e.prev,e,e.next)>0)}function St(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function ho(s,e){return s.x===e.x&&s.y===e.y}function yg(s,e,t,n){let i=Mu(St(s,e,t)),r=Mu(St(s,e,n)),o=Mu(St(t,n,s)),a=Mu(St(t,n,e));return!!(i!==r&&o!==a||i===0&&bu(s,t,e)||r===0&&bu(s,n,e)||o===0&&bu(t,s,n)||a===0&&bu(t,e,n))}function bu(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function Mu(s){return s>0?1:s<0?-1:0}function RS(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&yg(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function Hc(s,e){return St(s.prev,s,s.next)<0?St(s,e,s.next)>=0&&St(s,s.prev,e)>=0:St(s,e,s.prev)<0||St(s,s.next,e)<0}function IS(s,e){let t=s,n=!1,i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function vg(s,e){let t=$d(s.i,s.x,s.y),n=$d(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function mg(s,e,t,n){let i=$d(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Wc(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function $d(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function PS(s,e,t,n){let i=0;for(let r=e,o=t-n;r<t;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var Tw=new xe(15592156),Aw=new xe(16762454),Ew=new xe(11051153),Cw=new xe(8682864);var DS=512,Iw=DS-1;var Kd=new WeakMap;function _g(s){if(Kd.has(s))return Kd.get(s);let e=0,t=0;for(let r=0;r<s.length;r+=2){let o=(r+2)%s.length,a=s[o]-s[r],c=s[o+1]-s[r+1],l=a*a+c*c;if(!l)continue;let h=a*a-c*c,u=2*a*c;e+=(h*h-u*u)/l,t+=2*h*u/l}let n=Math.atan2(t,e)/4,i=[Math.cos(n),Math.sin(n)];return Kd.set(s,i),i}var bg=new WeakMap,qw=2*Math.PI,LS=new xe(16777215);var zs=class{constructor(e){this.f=e,this.pos=[],this.uv=[],this.rgb=[],this.ix=[]}point(e,t,n,i){if(this.pos.push(e,n,-t),this.types&&this.types.push(this.kind||0),this.ink)this.uv.push(0,this.paint?2:0);else if(this.axis){let[r,o]=this.axis;this.uv.push((e*r+t*o)/this.f.w,(t*r-e*o)/this.f.h)}else this.uv.push(e/this.f.w,t/this.f.h);return this.rgb.push(i.r,i.g,i.b),this.pos.length/3-1}quad(e,t,n,i,r,o,a){let c=this.point(...e,r);if(this.point(...t,r),this.point(...n,r),this.point(...i,r),o!==void 0)for(let l=0;l<4;l++)this.uv[(c+l)*2]=l===0||l===3?o:a,this.uv[(c+l)*2+1]=this.relief?-1+this.pos[(c+l)*3+1]:1;this.ix.push(c,c+1,c+2,c,c+2,c+3)}plane(e,t,n=LS,i){let r=bg.get(e);if(!r){let a=[],c=[];for(let l of e){a.length&&c.push(a.length/2);for(let h of l)a.push(h)}r=Jd(a,c,2),bg.set(e,r)}this.alignSlabs&&(this.axis=i??_g(e[0]));let o=this.pos.length/3;for(let a of e)for(let c=0;c<a.length;c+=2)this.point(a[c]*.1,a[c+1]*.1,t,n);for(let a of r)this.ix.push(o+a)}mount(e,t,n=!1){if(!this.ix.length)return;let i=new qe;i.setAttribute("position",new Ee(this.pos,3)),i.setAttribute("uv",new Ee(this.uv,2)),i.setAttribute("color",new Ee(this.rgb,3)),this.types&&i.setAttribute("pavingType",new Ee(this.types,1)),i.setIndex(this.ix),i.computeVertexNormals();let r=new ft(i,this.f.mat);r.name=t,r.receiveShadow=!0,r.castShadow=n,e.add(r)}},Mg=new xe(12828082),Sg=new xe(10327950);function wg(s,e){let t=e[0]/10,n=e[1]/10,i=0,r=0,o=0,a;for(let c=0;c<e.length;c+=2){let l=r,h=o;if(c+2<e.length){let x=e[c+2]/10-t,g=e[c+3]/10-n,p=Math.hypot(x,g)||1;l=-g/p,h=x/p,c===0&&(r=l,o=h)}let u=Math.max(.72,1+l*r+h*o),f=(r+l)*.26/u,d=(o+h)*.26/u,m=s.ink?[[t-f,n-d,-.05],[t-f,n-d,.38],[t-f*.84,n-d*.84,.429],[t+f*.84,n+d*.84,.429],[t+f,n+d,.38],[t+f,n+d,-.05]]:[[t-f,n-d,-.05],[t-f,n-d,.415],[t+f,n+d,.415],[t+f,n+d,-.05]];if(a&&s.ink){let x=i+Math.hypot(t-e[c-2]/10,n-e[c-1]/10);for(let g=0;g<5;g++)s.quad(a[g],m[g],m[g+1],a[g+1],g===0||g===4?Sg:Mg,i,x);i=x}else if(a)for(let x=0;x<3;x++)s.quad(a[x],m[x],m[x+1],a[x+1],x===1?Mg:Sg);a=m,t=e[c+2]/10,n=e[c+3]/10,r=l,o=h}}var Yw=new xe(5266272),Zw=new xe(8950678),$w=new xe(12041920),Jw=new xe(16773838),Kw=new xe(11906722);var Xc=`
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
`,Tg=`
varying vec3 ray;
uniform vec3 towardSun, towardMoon, high, low, halo, horizon;
uniform float cloudBias, nightFactor, mist, dusk, veil;
uniform vec2 cloudShift;
uniform bool lite;
${Xc}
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
`;var US=`
float ocHash(float n){ return fract(sin(n*12.9898+4.1414)*43758.5453); }
// Four fixed choices per room, worked out once per window wherever possible.
vec4 ocDice(float seed){ return vec4(ocHash(seed),ocHash(seed+1.7),ocHash(seed+3.1),ocHash(seed+5.3)); }
`,Ag=`
${US}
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
`;var Bt={on:{value:0},sun:{value:new L(.6,.6,.4)},cool:{value:new xe(1,1,1)},warm:{value:new xe(1,1,1)},high:{value:new xe},low:{value:new xe},lite:{value:!1},day:{value:1},glow:{value:0},depth:{value:1}},Eg={springAfterRain:{cool:[.94,.94,1.02],warm:[1.18,1.07,.88],day:1,glow:.3},morning:{cool:[.72,.86,1.12],warm:[1.05,1,.9],day:.95,glow:.2},day:{cool:[.76,.88,1.08],warm:[1.05,1.01,.92],day:1,glow:.15},golden:{cool:[.66,.77,1],warm:[1.12,1,.82],day:.62,glow:.62},blueHourEmber:{cool:[.86,.92,1.1],warm:[1.08,1,.9],day:.16,glow:.95},rain:{cool:[.88,.95,1.1],warm:[1.05,1,.92],day:.05,glow:1}};function Cg(s,e,t,n=0){let i=Eg[s]??Eg.day;Bt.cool.value.setRGB(...i.cool),Bt.warm.value.setRGB(...i.warm),Bt.day.value=i.day+(.05-i.day)*n,Bt.glow.value=i.glow+(1-i.glow)*n,Bt.depth.value=1-.5*n,Bt.lite.value=t,Bt.sun.value.copy(e.towardSun.value),Bt.high.value.copy(e.high.value),Bt.low.value.copy(e.low.value)}var FS=`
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
`;function Rg(s,e="wall"){let t=e==="facade";return e!=="ground"&&(s.userData.architecture=!0),s.defaultAttributeValues={wallBase:[0],wallInfo:[0,0]},s.customProgramCacheKey=()=>"oc-architecture-"+e,s.onBeforeCompile=n=>{Object.assign(n.uniforms,{ocOn:Bt.on,ocDepth:Bt.depth,ocSun:Bt.sun,ocCool:Bt.cool,ocWarm:Bt.warm}),t&&Object.assign(n.uniforms,{ocHigh:Bt.high,ocLow:Bt.low,ocLite:Bt.lite,ocDay:Bt.day,ocGlow:Bt.glow}),n.vertexShader=`
      attribute vec2 wallInfo;
      attribute float wallBase;
      uniform vec3 ocSun;
      varying vec3 vTurn${t?", vRay":""};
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
      ${t?"vRay = ocAt.xyz-cameraPosition;":""}
      vWall = wallInfo;
      vec3 ocFace = inverseTransformDirection(transformedNormal,viewMatrix);
      vTurn = vec3(1.-smoothstep(.35,.75,abs(ocFace.y)),dot(ocFace.xz,normalize(ocSun.xz)),ocFace.y);
    `),n.fragmentShader=(e==="ground"?`#define OC_GROUND
`:"")+FS+(t?`
      uniform vec3 ocSun, ocHigh, ocLow;
      uniform bool ocLite;
      varying vec3 vRay;
      ${Xc}
      ${Ag}
    `:"")+n.fragmentShader.replace("#include <opaque_fragment>",`
      if (ocOn>.5) {
        ${e==="ground"?`float ocSeat = 1.;
#ifdef USE_AOMAP
ocSeat = mix(1.,ambientOcclusion,.85);
#endif`:""}
        outgoingLight = ocLight((reflectedLight.directDiffuse+reflectedLight.directSpecular)${e==="ground"?"*ocSeat":""},
          reflectedLight.indirectDiffuse+reflectedLight.indirectSpecular,faceDirection);
        ${t?`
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
    `)},s}var NS=Rg(new On({vertexColors:!0,side:$t}));NS.userData.shared=!0;var qc=25,OS=925;function BS(...s){return bi(Ig(...s))}function*Ig(s,e,t){if(!e.enabled)return s;s.attributes.normal||s.computeVertexNormals();let n=Object.keys(s.attributes),{west:i,north:r}=e.data.grid;n.sort((F,R)=>(R==="position")-(F==="position")||(R==="normal")-(F==="normal"));let o=n.map(F=>s.attributes[F].itemSize),a=n.map(F=>{let R=s.attributes[F];return R.normalized?Float32Array.from(R.array,(B,U)=>R.getComponent(Math.floor(U/R.itemSize),U%R.itemSize)):R.array}),c=2+o.reduce((F,R)=>F+R,0),l=s.index?.array,h=l?l.length:s.attributes.position.count,u=c,f=c+1,d=l?new Int32Array(s.attributes.position.count).fill(-1):null,m=[0,0],x=Math.max(1024,2*h),g=0,p=new Uint32Array(3*x),_=0,v=o.map(F=>new Float32Array(F*x)),y=F=>{let R=new F.constructor(2*F.length);return R.set(F),R},b=[-1/0,-1/0],S=[1/0,1/0];if(t){let F=(t[0]-i)/qc,R=(r-t[1])/qc,B=OS/qc;b[0]=Math.floor(F-B),S[0]=Math.ceil(F+B),b[1]=Math.floor(R-B),S[1]=Math.ceil(R+B)}let T=[],A=0;function M(F,R,B,U){let X=[],te=[],W=F.length;for(let ie=0;ie<W;ie++){let he=F[ie],K=F[(ie+1)%W],ne=R*he[0]+B*he[1]-U,N=R*K[0]+B*K[1]-U;if(Math.abs(ne)<1e-7&&(ne=0),Math.abs(N)<1e-7&&(N=0),ne<=0&&X.push(he),ne>=0&&te.push(he),ne*N<0){let O=ne/(ne-N),Y=T[A++]??=new Float64Array(c+2);for(let ee=0;ee<c;ee++)Y[ee]=he[ee]+(K[ee]-he[ee])*O;Y[u]=Y[f]=-1,X.push(Y),te.push(Y)}}return[X,te]}function w(F){let R=F.length;if(!(R<3)){if(g+R>x){x*=2;for(let B=0;B<v.length;B++)v[B]=y(v[B])}_+3*R>p.length&&(p=y(p));for(let B=0;B<R;B++){let U=F[B];if(U[f]>=0)continue;U[f]=g,U[u]>=0&&(d[U[u]]=g);let X=U[2],te=-U[4],W=3*g;e.slopeAt(X,te,m),v[0][W]=X,v[0][W+1]=U[3]+e.elevationAt(X,te),v[0][W+2]=U[4];let ie=U[5]-m[0]*U[6],he=U[6],K=U[7]+m[1]*U[6],ne=Math.sqrt(ie*ie+he*he+K*K)||1;v[1][W]=ie/ne,v[1][W+1]=he/ne,v[1][W+2]=K/ne;for(let N=2,O=8;N<o.length;O+=o[N++])for(let Y=0;Y<o[N];Y++)v[N][o[N]*g+Y]=U[O+Y];g++}for(let B=2;B<R;B++)p[_++]=F[0][f],p[_++]=F[B-1][f],p[_++]=F[B][f]}}function I(F,R,B){let U=1/0,X=-1/0;for(let ne of F)U=Math.min(U,ne[R]),X=Math.max(X,ne[R]);if(X<=b[R]||U>=S[R])return;let te=1-R,W=R,ie=F,he=Math.floor(U+1e-7);he<b[R]&&(ie=M(ie,te,W,he=b[R])[1]);let K=Math.min(S[R],Math.max(he+1,Math.ceil(X-1e-7)));for(;he<K&&ie.length>2;he++){if(X<=he+1+1e-7)return B(ie,he);let[ne,N]=M(ie,te,W,he+1),O=A;B(ne,he),A=O,ie=N}}let z=[0,1,2].map(()=>new Float64Array(c+2));for(let F=0;F<h;F+=3){F&&!(F%384)&&(yield),A=0;let R=z;for(let X=0;X<3;X++){let te=l?l[F+X]:F+X,W=R[X];W[u]=l?te:-1,W[f]=d?d[te]:-1;for(let ie=0,he=2;ie<o.length;he+=o[ie++])for(let K=0;K<o[ie];K++)W[he+K]=a[ie][te*o[ie]+K];W[0]=(W[2]-i)/qc,W[1]=(r+W[4])/qc}let B=Math.floor(R[0][0]),U=Math.floor(R[0][1]);if(Math.floor(R[1][0])===B&&Math.floor(R[2][0])===B&&Math.floor(R[1][1])===U&&Math.floor(R[2][1])===U){if(B<b[0]||B>=S[0]||U<b[1]||U>=S[1])continue;let X=te=>te[0]-te[1]>=B-U;if(X(R[0])===X(R[1])&&X(R[1])===X(R[2])){w(R);continue}}I(R,0,(X,te)=>I(X,1,(W,ie)=>{let[he,K]=M(W,1,-1,te-ie);w(he),w(K)}))}let G=new qe;n.forEach((F,R)=>G.setAttribute(F,new rt(v[R].slice(0,g*o[R]),o[R])));let k=g<=65535?new Uint16Array(p.subarray(0,_)):p.slice(0,_);return G.setIndex(new rt(k,1)),s.dispose(),G}function*kS(s,e){let t=s.geometry.attributes.position;for(let n=0;n<t.count;n++)n&&n%8192===0&&(yield),t.setY(n,t.getY(n)+e.elevationAt(t.getX(n),-t.getZ(n)));t.needsUpdate=!0,s.geometry.computeBoundingSphere()}function*Pg(s,e,t,n){if(e.enabled){for(let i of s.children)yield,i.isInstancedMesh?zS(i,e):i.name==="Street lights"?yield*kS(i,e):i.geometry=yield*Ig(i.geometry,e,[t,n]);for(let i of s.userData.lampHeads||[])i.y+=e.elevationAt(i.x,-i.z)}}function zS(s,e){if(!e.enabled)return;s.updateWorldMatrix(!0,!0);let t=new L,n=new L,i=new Ge;s.traverse(r=>{if(!r.geometry)return;let o=r.matrixWorld;if(i.copy(o).invert(),n.set(0,1,0).applyMatrix3(new Ze().setFromMatrix4(i)),r.isInstancedMesh){let c=r.instanceMatrix.array;for(let l=0;l<r.count;l++){let h=16*l+12;t.fromArray(c,h).applyMatrix4(o);let u=e.elevationAt(t.x,-t.z);c[h]+=n.x*u,c[h+1]+=n.y*u,c[h+2]+=n.z*u}r.instanceMatrix.needsUpdate=!0,r.boundingBox=r.boundingSphere=null;return}if(r.isMesh&&(r.name==="Charles River paths"||/paint|symbols/i.test(r.name))&&o.equals(new Ge)){r.geometry=BS(r.geometry,e);return}let a=r.geometry.attributes.position;for(let c=0;c<a.count;c++){t.fromBufferAttribute(a,c).applyMatrix4(o);let l=e.elevationAt(t.x,-t.z);a.setXYZ(c,a.getX(c)+l*n.x,a.getY(c)+l*n.y,a.getZ(c)+l*n.z)}a.needsUpdate=!0,r.geometry.boundingBox=r.geometry.boundingSphere=null})}var jd=s=>new xe(s),d2=jd(12165784),p2=jd(10985879),m2=jd(7307140);var Ug=Math.PI,x2=Ug/2;var Dg=7809;function mt(){return((Dg=Math.imul(1664525,Dg)+1013904223>>>0)>>>0)/4294967296}var Lg=s=>s[Math.floor(mt()*s.length)],Gn=(s,e)=>s+mt()*(e-s);function Mi(s,e,t,n=4){let i=document.createElement("canvas");i.width=s,i.height=e,t(i.getContext("2d",{willReadFrequently:!0}),s,e);let r=new Er(i);return r.colorSpace=Gt,r.wrapS=r.wrapT=$n,r.anisotropy=n,r}function Vs(s,e,t,n){let i=s.getImageData(0,0,e,t),r=i.data;for(let o=0;o<r.length;o+=4){let a=n*(mt()+mt()-1);r[o]+=a,r[o+1]+=a,r[o+2]+=a}s.putImageData(i,0,0)}function xt(s,e,t,n,i,r){s.fillStyle=e,s.fillRect(t,n,i,r)}var VS=s=>"rgb("+[s,s,s]+")";function Fg(){let s={},e=(t,n,i,r)=>s[t]={mat:new On({map:r,vertexColors:!0,side:$t}),w:n,h:i};return e("solid",1,1,null),e("boards",9,8,Mi(512,512,(t,n,i)=>{for(let r=0;r<i;r+=32){let o=t.createLinearGradient(0,r,0,r+32);o.addColorStop(0,"#8f8f8c"),o.addColorStop(.1,"#cececa"),o.addColorStop(.35,"#e9e8e6"),o.addColorStop(.95,"#fcfbf9"),o.addColorStop(1,"#fffefa"),xt(t,o,0,r,n,32),xt(t,"#858485",0,r,n,1);for(let a=0;a<65;a++)xt(t,"#7051340c",mt()*n,r+mt()*32,mt()*80,1)}Vs(t,n,i,7)})),e("shingle",10,8,Mi(512,512,(t,n,i)=>{xt(t,"#686765",0,0,n,i);for(let r=0;r<512;r+=32)for(let o=r%64?-32:0;o<n;o+=64)xt(t,VS(Gn(167,225)),o,r,63,30),xt(t,"#20202b44",o,r,63,4),xt(t,"#ffffff44",o,r+29,63,1);Vs(t,n,i,35)})),e("brick",8,8,Mi(576,576,(t,n,i)=>{xt(t,"#dbc4ac",0,0,n,i);for(let r=0;r<i;r+=16)for(let o=r%32?-24:0;o<n;o+=48)xt(t,`rgb(${Gn(163,202)},${Gn(71,112)},${Gn(52,82)})`,o,r,46,14.4),xt(t,"#451f1f66",o,r,46,1.5);Vs(t,n,i,21)})),e("tan",8,8,Mi(384,384,(t,n,i)=>{xt(t,"#c3b5a1",0,0,n,i);for(let r=0;r<i;r+=12)for(let o=r%24?0:-18;o<n;o+=36){let a=Gn(-15,16);xt(t,`rgb(${177+a},${143+a},${105+a})`,o,r,35,10.91),xt(t,"#4129143d",o,r,35,1)}Vs(t,n,i,22)})),e("walk",5,5,Mi(384,384,(t,n,i)=>{xt(t,"#c2bbae",0,0,n,i);for(let r=0;r<2400;r++)xt(t,"#47403618",mt()*n,mt()*i,mt()*3,mt()*2);for(let r of[0,2])xt(t,r?"#efe9dc":"#857d72",r,r,n,2),xt(t,r?"#efe9dc":"#857d72",r,r,2,i);Vs(t,n,i,24)})),e("pave",18,18,Mi(768,768,(t,n,i)=>{xt(t,"#797b80",0,0,n,i);for(let r=0;r<5e3;r++)xt(t,"#3f41491a",mt()*n,mt()*i,mt()*4,mt()*2);for(let r=0;r<45;r++){t.beginPath();let o=mt()*n,a=mt()*i;t.moveTo(o,a);for(let c=0;c<20;c++)t.lineTo(o+=mt()*8-3,a+=mt()*8-2);t.strokeStyle="#3e343315",t.lineWidth=mt()*2,t.stroke()}Vs(t,n,i,35)},8)),e("grass",9,9,Mi(384,384,(t,n,i)=>{xt(t,"#759341",0,0,n,i);for(let r=0;r<26e3;r++)xt(t,Lg(["#afb04b82","#b3bf6c9c","#304f276f","#70542867"]),mt()*n,mt()*i,1+mt()*2,mt()*5+1);Vs(t,n,i,26)})),e("glass",1,1,Mi(192,288,(t,n,i)=>{let r=t.createLinearGradient(0,0,12,i);r.addColorStop(0,"#263941"),r.addColorStop(.35,"#466071"),r.addColorStop(.65,"#91a4ad"),r.addColorStop(1,"#3d484b"),xt(t,r,0,0,n,i);for(let o=0;o<85;o++){let a=mt()*n,c=Gn(100,310),l=c-85;t.fillStyle=Lg(["#122b32aa","#28403a86","#3b4a3948"]),t.beginPath(),t.arc(a,c,mt()*l*.43,0,Ug*2),t.fill()}for(let o=8;o<i;o+=7)xt(t,"#eee7d529",0,o,n,2);for(let o=2;o<n;o+=5)xt(t,"#d9d4bb0e",o,0,3,i)})),s}function Ng(s){let e=Mi(2048,768,(n,i,r)=>{let o=n.createLinearGradient(0,0,0,768);o.addColorStop(0,"#4086c0"),o.addColorStop(.28,"#64a5dd"),o.addColorStop(.6,"#a6d4f2"),o.addColorStop(.82,"#f5f0dc"),o.addColorStop(1,"#eee6d3"),xt(n,o,0,0,i,r);for(let a=0;a<45;a++){let c=mt()*i,l=Gn(170,555),h=Gn(.3,1);for(let u=0;u<52;u++){let f=c+Gn(-140,140)*h,d=l+Gn(-26,25)*h,m=Gn(7,63)*h;for(let x of[0,i,-i]){let g=n.createRadialGradient(f+x,d,0,f+x,d,m);g.addColorStop(0,"#fffef434"),g.addColorStop(.63,"#fffef41e"),g.addColorStop(1,"#fffef400"),xt(n,g,f+x-m,d-m,2*m,2*m)}}}});e.wrapT=en;let t=new ft(new zi(840,48,32),new yn({map:e,side:Mt,fog:!1,depthWrite:!1}));return t.material.map.repeat.y=2,t.material.map.offset.y=-.85,t.renderOrder=-10,s.add(t),t}function Og(s,e){let t=s;for(let n=0;n<e.length&&t.length;n++){let[i,r]=e[n],[o,a]=e[(n+1)%e.length],c=h=>(o-i)*(h[1]-r)-(a-r)*(h[0]-i),l=t;t=[];for(let h=0;h<l.length;h++){let u=l[h],f=l[(h+1)%l.length],d=c(u),m=c(f);if(d>=0&&t.push(u),d>=0!=m>=0){let x=d/(d-m);t.push([u[0]+x*(f[0]-u[0]),u[1]+x*(f[1]-u[1])])}}}return t.length>=3?t:[]}function Bg(s){let e=0;for(let t=0,n=s.length-1;t<s.length;n=t++)e+=s[n][0]*s[t][1]-s[t][0]*s[n][1];return e/2}function kg(s,e,t){let n=!1;for(let i=0,r=t.length-1;i<t.length;r=i++){let[o,a]=t[i],[c,l]=t[r];a>e!=l>e&&s<(c-o)*(e-a)/(l-a)+o&&(n=!n)}return n}var zg=s=>{let e=[];for(let t=0;t<s.length;t+=2)e.push([s[t]/10,s[t+1]/10]);return e.length>1&&e[0][0]===e[e.length-1][0]&&e[0][1]===e[e.length-1][1]&&e.pop(),e};function GS(s){let e=s.map(zg).filter(i=>i.length>=3);if(e.length<2)return e.map(i=>[i]);let t=e.map((i,r)=>e.reduce((o,a,c)=>o+(c!==r&&kg(i[0][0],i[0][1],a)?1:0),0)),n=e.map((i,r)=>t[r]%2?null:[i]).filter(Boolean);return e.forEach((i,r)=>{if(t[r]%2===0)return;let o=n.find(a=>kg(i[0][0],i[0][1],a[0]));o&&o.push(i)}),n}function Tu(s,e,t){let n=[];for(let i=0;i<8;i++)n.push([s+t*Math.cos(i*Math.PI/4),e+t*Math.sin(i*Math.PI/4)]);return n}function Su(s,e){let t=zg(s),n=[],i=e/2;for(let r=1;r<t.length;r++){let[o,a]=t[r-1],[c,l]=t[r],h=Math.hypot(c-o,l-a);if(h<1e-6)continue;let u=-(l-a)/h*i,f=(c-o)/h*i;n.push([[[o+u,a+f],[o-u,a-f],[c-u,l-f],[c+u,l+f]]]),r<t.length-1&&e>1.5&&n.push([Tu(c,l,i)])}return n}var wu=s=>typeof s[0]=="number"?[s]:s;function HS(s,e,t){let n=s.width||1;switch(s.kind){case"fill":return GS(wu(e.g));case"outline":return wu(e.g).flatMap(i=>Su([...i,i[0],i[1]],n));case"line":return wu(e.g).flatMap(i=>Su(i,n));case"road":return wu(e.g).flatMap(i=>Su(i,si(e.tags)));case"dot":return[[Tu(e.g[0]/10,e.g[1]/10,s.radius)]];case"ring":return[[Tu(e.g[0]/10,e.g[1]/10,s.radius+n/2),Tu(e.g[0]/10,e.g[1]/10,Math.max(.1,s.radius-n/2)).reverse()]];case"lot":{let i=[],r=[t[0]*1e3*10,t[1]*1e3*10],o=[r[0]+1e3*10,r[1]+1e3*10];for(let a of e[3])for(let c of a)for(let l=0,h=c.length-2;l<c.length;h=l,l+=2){let u=c[h],f=c[h+1],d=c[l],m=c[l+1];u===d&&(u<=r[0]||u>=o[0])||f===m&&(f<=r[1]||f>=o[1])||i.push(...Su([u,f,d,m],n))}return i}}return[]}function Vg(s,e,t,n,i,r,o,a){let c=r.step,l=s*1e3,h=e*1e3,u=Math.round(1e3/c),f=[],d=[],m=[],x=[],g=new Map;for(let p of t||[])g.has(p.layer)||g.set(p.layer,[]),g.get(p.layer).push(p.f);return i.passes.forEach((p,_)=>{let v=p.layer==="massgis:parcels"?n||[]:g.get(p.layer)||[];if(p.filter&&(v=v.filter(p.filter)),!v.length)return;let y=a(p.color),b=.04+_*.004+(p.raise||0),S=0;for(let T of v)for(let A of HS(p,T,[s,e])){let M=1/0,w=1/0,I=-1/0,z=-1/0;for(let[B,U]of A[0])M=Math.min(M,B),I=Math.max(I,B),w=Math.min(w,U),z=Math.max(z,U);let G=Math.max(0,Math.floor((M-l)/c)),k=Math.min(u-1,Math.floor((I-l)/c)),F=Math.max(0,Math.floor((w-h)/c)),R=Math.min(u-1,Math.floor((z-h)/c));for(let B=G;B<=k;B++)for(let U=F;U<=R;U++){let X=l+B*c,te=h+U*c,W=X+c,ie=te+c;for(let he of[[[X,te],[W,te],[W,ie]],[[X,te],[W,ie],[X,ie]]]){let K=Og(A[0],he);if(!K.length||Math.abs(Bg(K))<1e-4)continue;let ne=A.slice(1).map(O=>Og(O,he)).filter(O=>O.length&&Math.abs(Bg(O))>1e-4),N=K.concat(...ne);for(let O of o(K.map(Y=>({x:Y[0],y:Y[1]})),ne.map(Y=>Y.map(ee=>({x:ee[0],y:ee[1]}))))){for(let Y of O){let[ee,oe]=N[Y];f.push(ee,r.surface(ee,oe)+b,-oe),d.push(...y)}S++}}}if(p.raise)for(let B of A)for(let U=0;U<B.length;U++){let[X,te]=B[U],[W,ie]=B[(U+1)%B.length],he=(X+W)/2,K=(te+ie)/2;if(he<l||he>=l+1e3||K<h||K>=h+1e3)continue;let ne=Math.hypot(W-X,ie-te),N=Math.max(1,Math.ceil(ne/20));for(let O=0;O<N;O++){let Y=O/N,ee=(O+1)/N,oe=[X+(W-X)*Y,te+(ie-te)*Y],ue=[X+(W-X)*ee,te+(ie-te)*ee],le=r.surface(oe[0],oe[1]),P=r.surface(ue[0],ue[1]);m.push(oe[0],le,-oe[1],ue[0],P,-ue[1],ue[0],P+b,-ue[1],oe[0],le,-oe[1],ue[0],P+b,-ue[1],oe[0],le+b,-oe[1])}}}x.push({layer:p.layer,n:v.length,triangles:S,source:p.source,illustration:p.illustration})}),{position:f,color:d,passes:x,kerbs:m}}function Au(s,e,t){s.beginPath();for(let n of e){s.moveTo(n[0],n[1]);for(let i=2;i<n.length;i+=2)s.lineTo(n[i],n[i+1]);t&&s.closePath()}}var Eu=s=>typeof s[0]=="number"?[s]:s;function Gg(s,e,t,n,i,r,o){let a=e/1e3,c=10/a;s.setTransform(a/10,0,0,-a/10,-t*1e3*a,(n+1)*1e3*a),s.fillStyle=o.ground,s.fillRect(t*1e3*10,n*1e3*10,1e3*10,1e3*10);let l=[{layer:"ground",n:1,source:o.groundSource||"USGS",illustration:o.groundIllustration}],h=new Map;for(let d of i||[])h.has(d.layer)||h.set(d.layer,[]),h.get(d.layer).push(d.f);let u=[t*1e3*10,n*1e3*10],f=[(t+1)*1e3*10,(n+1)*1e3*10];for(let d of o.passes){let m=d.layer==="massgis:parcels"?r||[]:h.get(d.layer)||[];if(d.filter&&(m=m.filter(d.filter)),!!m.length){if(s.fillStyle=s.strokeStyle=d.color,s.lineWidth=Math.max((d.width||1)*10,c),s.lineCap=s.lineJoin="round",s.setLineDash&&s.setLineDash(d.dash?d.dash.map(x=>x*10):[]),d.kind==="fill")for(let x of m)Au(s,Eu(x.g),!0),s.fill("evenodd");else if(d.kind==="outline")for(let x of m)Au(s,Eu(x.g),!0),s.stroke();else if(d.kind==="line")Au(s,m.flatMap(x=>Eu(x.g)),!1),s.stroke();else if(d.kind==="road"){let x=[...m].sort((g,p)=>si(p.tags)-si(g.tags));for(let g of x)s.lineWidth=Math.max(si(g.tags)*10,c),Au(s,Eu(g.g),!1),s.stroke()}else if(d.kind==="lot"){s.beginPath();for(let x of m)for(let g of x[3])for(let p of g)for(let _=0,v=p.length-2;_<p.length;v=_,_+=2){let y=p[v],b=p[v+1],S=p[_],T=p[_+1];y===S&&(y<=u[0]||y>=f[0])||b===T&&(b<=u[1]||b>=f[1])||(s.moveTo(y,b),s.lineTo(S,T))}s.stroke()}else if(d.kind==="dot"||d.kind==="ring"){let x=Math.max(d.radius*10,c);s.beginPath();for(let g of m)s.moveTo(g.g[0]+x,g.g[1]),s.arc(g.g[0],g.g[1],x,0,Math.PI*2);d.kind==="dot"?s.fill():s.stroke()}l.push({layer:d.layer,n:m.length,source:d.source,illustration:d.illustration})}}return s.setLineDash&&s.setLineDash([]),l}var WS=155,XS=.6,Hg=new WeakMap;function Wg(s,e,t,n,i){let r=Hg.get(s);r||(r=new Float32Array(4*s.length),s.forEach((l,h)=>{let u=Array.isArray(l[0])?l[0]:l,f=1/0,d=-1/0,m=1/0,x=-1/0;for(let g=0;g<u.length;g+=2)f=Math.min(f,u[g]),d=Math.max(d,u[g]),m=Math.min(m,u[g+1]),x=Math.max(x,u[g+1]);r.set([f,d,m,x],4*h)}),Hg.set(s,r));let o=e*10,a=t*10,c=n*n*100;for(let l=0;l<s.length;l++){let h=4*l,u=Math.max(0,r[h]-o,o-r[h+1]),f=Math.max(0,r[h+2]-a,a-r[h+3]);u*u+f*f<=c&&i(s[l])}}function Xg(s){let{THREE:e,data:t}=s,n=s.renderer.capabilities.getMaxAnisotropy(),i=null,r=null,o=null,a=null,c=(()=>{let p=new e.Color;return _=>(p.set(_.slice(0,7)),[p.r,p.g,p.b,_.length>7?parseInt(_.slice(7,9),16)/255:1])})(),l=p=>p.map(_=>new e.Vector2(_.x,_.y)),h=(p,_)=>e.ShapeUtils.triangulateShape(l(p),_.map(l)),u={1:[256,128],2:[1024,512],3:[256,128]};function f(p){let _=s.style(),v=_.name==="illustrated",y=u[p.level][s.phone()?1:0],b=document.createElement("canvas");b.width=b.height=y;let S=p.level===3?{..._,passes:[]}:_,T=Gg(b.getContext("2d"),y,p.i,p.j,p.items,p.data.p,S),A=new e.CanvasTexture(b);A.colorSpace=e.SRGBColorSpace,A.anisotropy=n,A.minFilter=e.LinearMipmapLinearFilter;let M=new e.Group,w=v?(z,G)=>t.terrain.height(z,G)-XS:t.terrain.height,I=sg(e,p.i,p.j,w,t.terrain.step,A,_);if(I.userData.painted=T,I.userData.parcels=p.data.p,I.receiveShadow=!0,M.add(I),p.level===3){let z=Vg(p.i,p.j,p.items,p.data.p,_,t.terrain,h,c);for(let G of cg(e,z,_,[p.i,p.j]))M.add(G);I.userData.painted=z.passes}return M}function d(){if(i)return i;i=Fg();for(let p of Object.values(i))p.mat.map&&(p.mat.map.anisotropy=Math.min(8,n)),p.mat.userData.shared=!0;return i}function*m(p,_){let v=t.streets,y=d(),b=s.phone()?420:640,S=new zs(y.grass),T=new zs(y.pave),A=new zs(y.walk),M=new zs(y.solid),w=new e.Color(16777215),I=new e.Color(5341075),z=new e.Color(15657433),G=0,k=function*(U,X,te,W=w){let ie=[];Wg(U,p,_,b,he=>ie.push(he));for(let he of ie)X.plane(he,te,W),++G%300===0&&(yield)};yield*k(v.lawns,S,.31),yield*k(v.water,M,-.13,I),yield*k(v.roads,T,0),yield*k(v.drives,T,.33),yield*k(v.footpaths,A,.365),yield*k(v.walks,A,.39),yield*k(v.markings,M,.025,z);let F=[];Wg(v.curbs,p,_,b,U=>F.push(U));for(let U=0;U<F.length;U++)wg(M,F[U]),U%64===63&&(yield);let R=new e.Group;R.name="street section",S.mount(R,"Lawns and parks"),T.mount(R,"Roads and driveways"),A.mount(R,"Sidewalks and paths"),M.mount(R,"Kerbs, paint and water");let B={"Lawns and parks":"lawn texture on mapped parks and open space","Roads and driveways":"asphalt texture; "+v.illustration.roads,"Sidewalks and paths":"paving texture"+(v.illustration.walks?"; "+v.illustration.walks:"")+"; "+v.illustration.footpaths,"Kerbs, paint and water":(v.illustration.curbs?v.illustration.curbs+" and kerb height; ":"")+v.illustration.markings+"; water colour"};for(let U of R.children)U.userData={illustration:B[U.name],kind:"street section"},U.raycast=()=>{};return yield,yield*Pg(R,t.viewerTerrain,p,_),R}function x(){r&&(s.world.remove(r.group),r.group.traverse(p=>p.geometry&&p.geometry.dispose()),r=null),o=null}function g(){if(s.state.mode!=="illustrated"||!t.streets||!s.ready())return;let p=s.camera.position.x,_=-s.camera.position.z;if(!o&&(!r||Math.hypot(p-r.x,_-r.y)>WS)&&(o={x:p,y:_,it:m(p,_),t0:performance.now(),work:0}),!o)return;let v=performance.now()+(s.phone()?4:6),y=performance.now();for(;performance.now()<v;){let b=o.it.next();if(!b.done)continue;let S=r;r={x:o.x,y:o.y,group:b.value},s.world.add(b.value),S&&(s.world.remove(S.group),S.group.traverse(T=>T.geometry&&T.geometry.dispose())),o.work+=performance.now()-y,a={x:o.x,y:o.y,wallMs:Math.round(performance.now()-o.t0),workMs:Math.round(o.work),meshes:b.value.children.length,triangles:b.value.children.reduce((T,A)=>T+(A.geometry.index?A.geometry.index.count:A.geometry.attributes.position.count)/3,0)},s.emit("block",a),o=null;return}o.work+=performance.now()-y}return{tile:f,frame:g,mode:x,streets:x,stats:()=>({block:a,building:!!o}),settled:()=>s.state.mode!=="illustrated"||!!r&&!o}}function qg(s){let{THREE:e,data:t}=s,n=(()=>{let a=document.createElement("canvas");a.width=a.height=64;let c=a.getContext("2d");c.fillStyle="#2f3a48",c.fillRect(18,12,28,34),c.fillStyle="#56657a",c.fillRect(20,14,24,13);let l=new e.CanvasTexture(a);return l.wrapS=l.wrapT=e.RepeatWrapping,l.colorSpace=e.SRGBColorSpace,l.anisotropy=s.renderer.capabilities.getMaxAnisotropy(),l})(),i={material:new e.MeshLambertMaterial({vertexColors:!0,side:e.DoubleSide}),edgeMaterial:new e.LineBasicMaterial({color:4932406}),windowMaterial:new e.MeshBasicMaterial({map:n,alphaTest:.5,side:e.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})};for(let a of Object.values(i))a.userData.shared=!0;let r=new Map;function o(a){if(!a.data.b.length)return null;let c=ig(e,a.data,t.heights,t.terrain.surface,s.style(),i);c.mesh.castShadow=c.mesh.receiveShadow=!0;let l=new e.Group;return l.add(...[c.mesh,c.windows,c.outlines].filter(Boolean)),l.userData.records=c.records,r.set(a.key,c.records),l.userData.dispose=()=>r.delete(a.key),l}return{tile:o,near(a,c,l=60){let h=[];for(let u of vu(a,c,l))r.has(u.key)&&h.push(...r.get(u.key));return h},count:()=>[...r.values()].reduce((a,c)=>a+c.length,0)}}var ri;function qS(){if(ri)return ri;let s=512,e=s*s,t=new Float32Array(e),n=new Float32Array(e),i=new Uint8Array(e*4),r=74325;for(let o=0;o<4;o++){t.fill(0);let a=.56;for(let c=8;c<=s;c*=2){for(let h=0;h<c*c;h++)r=Math.imul(1664525,r)+1013904223>>>0,n[h]=r/4294967296-.5;let l=c/s;for(let h=0;h<s;h++){let u=Math.floor(h*l),f=(u+1)%c,d=h*l-u,m=d*d*(3-2*d);for(let x=0;x<s;x++){let g=Math.floor(x*l),p=(g+1)%c,_=x*l-g,v=_*_*(3-2*_),y=(1-v)*n[u*c+g]+v*n[u*c+p],b=(1-v)*n[f*c+g]+v*n[f*c+p];t[h*s+x]+=a*(y+m*(b-y))}}a*=o===3?.77:.55}for(let c=0;c<e;c++)i[4*c+o]=Math.max(0,Math.min(255,Math.round((t[c]+.5)*255)))}return ri=new tn(i,s,s),ri.wrapS=ri.wrapT=$n,ri.magFilter=Ct,ri.minFilter=_n,ri.generateMipmaps=!0,ri.needsUpdate=!0,ri}var YS=`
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
}`;function Yg(s){let e={field:{value:qS()},towardSun:{value:s},high:{value:new xe},low:{value:new xe},humidity:{value:0},coverage:{value:0},warmth:{value:0},lite:{value:!1}},t=new Ft({name:"Charles River daylight",side:Mt,depthWrite:!1,uniforms:e,vertexShader:`
      varying vec3 ray;
      void main() {
        ray = position;
        gl_Position = (projectionMatrix * modelViewMatrix * vec4(position, 1.)).xyww;
      }`,fragmentShader:YS}),n={day:[4360646,14937586,.035,.085,.02],morning:[5083343,16772052,.24,.1,-.016],autumn:[2648489,13754860,.08,0,-.021],springAfterRain:[6397139,14805489,.06,.66,.065],golden:[5271468,16764576,.91,.14,-.008]};function i(r,o=!1){if(!Object.hasOwn(n,r))return!1;let[a,c,l,h,u]=n[r];return e.high.value.setHex(a),e.low.value.setHex(c),e.warmth.value=l,e.humidity.value=h,e.coverage.value=u,e.lite.value=o,!0}return i("day"),{material:t,set:i}}var uo={springAfterRain:{offset:[205,150,90],sun:16774116,strength:2.3,sky:15134970,ground:13159613,fill:1.8,haze:14871278,density:.00115,foliage:15660768,high:10338275,low:15659242,halo:16773850,mist:.8,mobile:{background:13229035,strength:1.55,fill:1.95}},blueHourEmber:{offset:[-330,36,55],sun:16757628,strength:.52,sky:7177398,ground:4342350,fill:1.36,haze:6056845,density:.00139,foliage:12108750,high:1979493,low:13012084,halo:16760200,mist:.55,mobile:{background:4871544,strength:.36,fill:1.48}},rain:{offset:[-248,70,130],sun:8887756,strength:.63,sky:9545700,ground:9668006,fill:.91,haze:7370395,foliage:6450838,high:1058124,low:9406368,halo:5515297},autumn:{offset:[101,148,222],sun:16771272,strength:3,sky:13033210,ground:13745583,fill:1.44,haze:12372952,density:.00148,foliage:16773851,high:1271203,low:13031910,halo:16768684,mobile:{background:11258853,strength:1.85,fill:1.62}},morning:{offset:[251,120,78],sun:16768681,strength:3.22,sky:14019327,ground:14800069,fill:1.46,haze:15196116,foliage:15591662,high:5344192,low:16772302,halo:16767895},day:{offset:[119,218,145],sun:16773596,strength:2.52,sky:16186367,ground:15391432,fill:1.63,haze:15198428,foliage:16777215},golden:{offset:[-250,87,125],sun:16759927,strength:3.9,sky:12703487,ground:15582899,fill:1.18,haze:15716798,foliage:15055256,high:5270439,low:16761764,halo:16756051}};function Qd(s){return s==null?"springAfterRain":s==="live"||s==="time"||Object.hasOwn(uo,s)?s:"day"}function ZS(s){return new Ft({uniforms:{autumn:{value:!1},clouds:{value:s},cloudBias:{value:0},cloudShift:{value:new pe},nightFactor:{value:0},towardSun:{value:new L},dusk:{value:0},lite:{value:!1},mist:{value:0},high:{value:new xe},low:{value:new xe},halo:{value:new xe}},side:Mt,depthWrite:!1,vertexShader:`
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
      ${Xc}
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
      }`})}function Zg(s,e,t,n,i){let r=i?.clone(),o=t.material;t.renderOrder=10,o.depthWrite=!1,o.onBeforeCompile=v=>{v.vertexShader=v.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
 gl_Position = gl_Position.xyww;`)};let a=ZS(o.map),c=a.uniforms,l=new L,h={value:0},u=new Ft({uniforms:{...c,towardMoon:{value:l},horizon:{value:n.color},veil:h},vertexShader:a.vertexShader,fragmentShader:Tg,side:Mt,depthWrite:!1}),f=new xe,d=uo.day,m=!1,x,g=o,p="day";function _(){if(m&&t.visible&&(g===o||g===a)&&(x??=Yg(c.towardSun.value),x.set(p,c.lite.value))){t.material=x.material;return}t.material=g}return{windowSky:c,skyVertex:a.vertexShader,corridor(v){m=v,_()},drift(v,y){return t.material!==u||c.cloudBias.value===-.5||!(v[0]||v[1])?!1:(c.cloudShift.value.x+=v[0]*y/800,c.cloudShift.value.y+=v[1]*y/800,!0)},set(v,y,b=!1,S){let T=v==="live"||v==="time",A=T&&!y?S:null,M=A?.name??(y||T?"day":Qd(v));d=uo[M],A&&(d={...d,...A.palette,offset:A.offset});let w=b?d.mobile:void 0;w?i?.setHex(w.background):i?.copy(r),s.castShadow=!y&&!w&&d.strength>0,s.color.setHex(d.sun),s.intensity=y?1.65:w?.strength??d.strength,e.color.setHex(d.sky),e.groundColor.setHex(d.ground),e.intensity=w?.fill??d.fill,n.color.setHex(d.haze),t.visible=!y,g=A?A.dome??u:d===uo.day?o:a,p=M,c.autumn.value=d===uo.autumn,c.cloudBias.value=A?.cloudBias??0,c.nightFactor.value=A?.nightFactor??0,g===u&&(A.moon&&l.fromArray(A.moon).normalize(),h.value=A.foggy?1:.6*no.smoothstep(A.cloudBias,.15,.48)),A||c.cloudShift.value.set(0,0),c.lite.value=b,c.dusk.value=M==="rain"?1:0,c.mist.value=d.mist??0,c.towardSun.value.fromArray(d.offset).normalize();for(let z of["high","low","halo"])c[z].value.setHex(d[z]??(z==="high"?8829154:d.haze));A&&M!=="rain"&&(s.intensity*=1-.78*no.smoothstep(c.cloudBias.value,.08,.47));let I=c.nightFactor.value;return I&&(c.high.value.lerp(f.setHex(1054260),I),c.low.value.lerp(f.setHex(4806011),I),n.color.lerp(f.setHex(3752805),I),e.color.lerp(f.setHex(6781872),I),e.groundColor.lerp(f.setHex(4735575),I),s.intensity*=1-.86*I,e.intensity=no.lerp(e.intensity,1.05,I)),Cg(M,c,b,I),_(),s.castShadow},setFog(v,y){n.density=v?0:d.density??(y?.00194:.0037)},tintTrees(v){for(let y of v.children){y.material.color.setHex(d.foliage);let b=y.material.userData?.autumn;b&&(b.value=d===uo.autumn),c.nightFactor.value&&y.material.color.lerp(f.setHex(4277622),c.nightFactor.value),y.material.userData?.crownSun?.fromArray(d.offset).normalize();let S=y.material.userData?.crownDim;S&&(S.value=Math.max(c.nightFactor.value,.6*c.dusk.value))}},aim(v,y){s.target.position.set(v,10,-y),s.position.fromArray(d.offset).add(s.target.position)}}}function $g(s){let{THREE:e,scene:t,renderer:n,camera:i}=s;n.shadowMap.enabled=!0,n.shadowMap.type=e.PCFSoftShadowMap,n.shadowMap.autoUpdate=!1;let r=new e.DirectionalLight,o=new e.HemisphereLight;t.add(r,r.target,o);let a=new e.Color("#cfe6ee"),c=new e.FogExp2("#e7e8dc",.0037),l=Ng(t);l.scale.setScalar(1.32),l.userData.illustration="sky and clouds";let h=Zg(r,o,l,c,a);r.shadow.mapSize.setScalar(s.phone()?1024:2048),Object.assign(r.shadow.camera,{left:-165,right:165,bottom:-155,top:155,near:1,far:650}),r.shadow.camera.updateProjectionMatrix(),r.shadow.normalBias=.08,r.shadow.bias=-46e-5;let u=Qd(new URLSearchParams(location.search).get("light")),f=[1/0,1/0],d=!1,m=!0;s.on("tile",()=>m=!0),s.on("block",()=>m=!0),s.on("green",()=>m=!0);function x(){let p=s.style();p.name==="illustrated"?(d=h.set(u,!1,s.phone()),h.setFog(!1,!1),t.background=a,t.fog=c):(h.set("day",!0,s.phone()),d=!1,r.castShadow=!1,r.color.set(16777215),o.color.set(16777215),o.groundColor.set(9077104),r.intensity=p.light.sun,o.intensity=p.light.hemi,r.position.set(-.45,1,.35).multiplyScalar(500),r.target.position.set(0,0,0),t.background=new e.Color(p.background),t.fog=new e.Fog(p.background,s.phone()?p.fog[0]*.75:p.fog[0],s.phone()?1400:p.fog[1])),l.visible=p.name==="illustrated",m=!0}function g(){if(l.position.copy(i.position),!d)return;let p=i.position.x,_=-i.position.z;if(!m&&Math.hypot(p-f[0],_-f[1])<25)return;h.aim(p,_);let v=s.data.terrain.surface(p,_);r.position.y+=v,r.target.position.y+=v,r.target.updateMatrixWorld(),n.shadowMap.needsUpdate=!0,f=[p,_],m=!1}return{mode:x,frame:g,render:()=>n.render(t,i),stats:()=>({look:u,shadows:d}),tintTrees:p=>h.tintTrees(p)}}var $S={vase:[1.04,1.19,.58,.98,1.01,.94],spreading:[1.23,.91,.08,.79,.9,.79],airy:[1.12,1.02,.24,1.24,1.14,.78],fan:[.8,1.18,.44,1.22,1.16,.69],cone:[.73,1.3,-.95,.54,.77,.8],compact:[.86,.74,-.09,1.14,1.04,.95],spire:[.69,1.14,-.29,.92,.91,.96],rounded:[1,1.04,-.15,1,.99,.87],plane:[1.19,1.1,.07,.92,1.08,.96]};function ep(s){return/^(Elm|Japanese Zelkova|Zelkova)$/i.test(s)?"vase":/^(Oak|Beech|Horsechestnut)$/i.test(s)?"spreading":/^(Honeylocust|Black Locust|Locust|Ash)$/i.test(s)?"airy":/ginkgo/i.test(s)?"fan":/^(Pine|Spruce|Fir|Cedar|Arborvitae|Hemlock|Juniper)$/i.test(s)?"cone":/cherry|serviceberry|lilac|dogwood|crabapple|redbud|magnolia/i.test(s)?"compact":/^(Pear|Poplar|Hornbeam)$/i.test(s)?"spire":/planetree|sycamore/i.test(s)?"plane":/maple|linden/i.test(s)?"rounded":""}function tp(s,e,t,n,i,r,o,a){let c=$S[o];if(!c)return;let[l,h,u,f,d,m]=c;for(let x=e;x<s.pos.length;x+=3){let g=s.pos[x+1],p=Math.max(0,g-i+5),v=1+Math.min(1,p/7)*(l*(1+u*Math.max(-.53,Math.min(.65,(g-i)/r*.5-.47)))-1);if(s.pos[x]=t+(s.pos[x]-t)*v,s.pos[x+2]=n+(s.pos[x+2]-n)*v,s.pos[x+1]+=p*(h-1),a)s.col[x]*=f,s.col[x+1]*=d,s.col[x+2]*=m;else if(o==="plane")for(let y=0;y<3;y++)s.col[x+y]*=1.43}}var JS=new Map;for(let[s,e]of Object.entries({spreading:"Quercus Fagus Aesculus Celtis Catalpa Carya Juglans Salix",airy:"Gleditsia Robinia Fraxinus Gymnocladus Styphnolobium Cladrastis Betula",spire:"Pyrus Populus Carpinus Liquidambar Ostrya Nyssa Liriodendron",cone:"Pinus Picea Abies Thuja Juniperus Tsuga Cedrus Taxus Taxodium Metasequoia",vase:"Ulmus Zelkova",compact:"Prunus Amelanchier Syringa Cornus Malus Cercis Magnolia Crataegus Hamamelis",plane:"Platanus",rounded:"Acer Tilia",fan:"Ginkgo"}))for(let t of e.split(" "))JS.set(t,s);var Jg="567bcca889a766777458cb770898bb776789a868acb315aba673769746ffb9a9b89a88bbaba8bc89bb6686857a984886555785376688878965668923656738a6668bcba9998876876539bb670a98aa9b6689b98a986431acb98377a843fe5cc9b8ab76bcbc66ab99bb8588966a696a9465578638589888898566995246662796777acba99a9887986549bb740b9999ab8599ba8ba575339cb87556a953535edab8ac57dbcb75ba9bcb858a9454354973665687476aa888786566982226652697688abbaaaaba97986559ba930ca9a99b87a8ca9ba788537bc86749b765645efa995658ecda64a98bcc85596466224554666767858b98888855669932135546a7787bbba9a9aba8a8556aba721cb9aa9985a8bc8aa98a834ac7595a8866556bfbaa6658bde665a75cdb73235578325443677856937ca888954577786442555487885bbbb9b98989a85569aa242bb8acb985988a79a97a7337978b546876678ceb898749adc765a75dca64366789325543696636955db998945888667553554478996acdc8998aa7876559aa355ba9adc987679b79bb99855659c7447766776dd957c949ba9776886fea846679972155633b6448955cca99a46889766644665589aa78cee8886aa767655aa94519a9aec887779a7aab99855689e8446777a65ee758ba4aba877759afda94778774305793077547835dca99a4677966455466547abc58baa678666666664bb756379a9ed77778985abbb875579865456878b55de859b96bcb878868cdc97478845561aa61078647548cdb99b4788877445366555ac959c967886656668739b6562898bfc68889975acbb9565798765558689458b95aa88dfc969965fed94489446575965118796555abdc97747997774334787658a989e85899866775884ac6573798afc78878976bdccb4559a967764978855abb6aa86efd979a95ffc54588557677866127996457badc966555567726677678799c99b869a9a88885786ac65818a8af967766ad7adecb5659aa78764a8d5556ad8aa87abcaa79a4ef944586557684666135a67457bada78657646866a97668a979ca89a89abc878867876766918aaab9669e7dd8bacda5668aa8987498d55568e9ab988856b8992ef854556546775676134677458bacb78578667859b89832786ab767aa9bbd988867886568a25ab9c975deceda89bea565abb9887499a66675acba99985599974ff875757547786776225557567babb5758776665baaa943687ad777ac9caa9887787b85888268c89976cdcee859acd775bcba9873aa7876867adc89a9656ab45ff87685644778687621466656abbba2368676646ba7a436677af7879d8a958886787c96879365587997defff85abbd764ccbbb8559879868767af979b756b834fd87685546879588520576568babab5367677667ccab345766ad6889a6896799677bb7677a565397aa8efcef86abca8649bbdd938879cb588658f979b766b747f956797447979966540685569ba9bc3467786854ccc91567627b79a8a59a66bb767bb468897445c8b9afecdf564ad9983aa49db1996bdb8bb848f98ac7688756f7257a735797992665068466aca9cd4577777737ced61666526b88a8758ab89db87cb47a79724687844feddc7655869a67858ca2996aba8bc955889bc8676759973678737897994665047465cbb7de46697675499ba11766645a96a9847bb88dc96b848939814787538fedeb7875446686556b72aa68998bc96539acb8655867b84578748997994666239554cdb6a9466975756a9a7027677568a69c958cd88dd77976ba188138b754cfeddb9977557765475573aa869a99ca7549ccc9656976c8457995788897518852b8438d9754556875778bb92037667766977cb59cd87bb89488ba3681479765cfecdc7576668886577754a7649baacb6548c9b9657765c9558a969989a5506a61aa6359794566677567acc61047965855a76cc69de889b8a569bb56415683237ffebc466665aa86668828b6558babcba5458797667776ca657a789549a43277605a83589768768678346ab32157964866a87554adc889b9a45ac977516653323fffcb676686a75666880aa766559bcba6478dbb677786a96588796548745377504cb569b668869768438aa41158966788555579bcc899baa46c8688537653332dfec878669ab75766890bb677668bdba648bebd6577879977969a7547855588305dc657a77986aa67549bb521399744876449bdbac99aca92aa78992187534434fdd799669ab75677981bb5776899daa426bcbc6588979a7765a775556646aa307ec734699996ab97469c74214aa725677359ba89999aac947779a90098533745ff69ba779ab76678954b9788898abab555cbbd7578988876567886755657ba20bfd94458b9868cb645ac63315aa73658515ab999999b8da56779ba0098542853cb29ca89a9a77778507a9877a99bba98b8edbd8678a88876567898a35754d930abb85557db876895447a53423aa72669559ac99a9a9b8da78878c900a86438524327a759ba78976541789975a9accaaaba9bcd9777b88876578989a2687277509a8855568d877874556654635c9616773accdb9ba9ab8ab58878ca00a964586443367778cc899864334aab76aadcc999ba9cdd8779a8786547997a92599324507a8856457c88899455676874248723664cbbdb9bbaaca9979879b910a864687675444886bb689976135b9a8689ddb989ba9cd8988ba9777556a97a8359a53520df9a76358a8989946667896205a833476dabcc9bc6bbca58a879b93067646877945459966989bb78047e788667ae9889baab9a978baa758657b88a8448a57620ca9a9639c79989958878887209a843476aacdcace69cdb68b877aa606766788984545aa66599acbc048c45a797a99989abac9a879bbc757657759b6566749520db9a953bd9988997887888732ba7625747bdfcced66cbc78c9777a706778789a656459b776a9abcc058854a7a8baa989bccc8778bccb56775765aa6776748410cb9bb33cda989a97897889523ca677654addcdd76469ca87d9887781668867785675564674abbbcc0787798775aba896cdda9759dca8579868659aa987543220ccbc933bdb99ab97999799627e9679455babcd9455688987b98876a3678867785664566642aebbcc055789a8756ba794bfda975aed9665899755aaa9a8662330dc96334adc99bb877b9799538e867a453ecbcf9468669a88b98986b2789984676665578950afcbeb04578ab8768da975afbb975bcb867457a767b99767443440cd763557eda9bc99677888467d868b458fdcdf957a748b88a99966b66aaa9866555668bb433cbcfc02568ba8868d85479dac965bc55675668788ba6768333440be774555eeb9c99a775898864b869a45cfecde547a837b98aa88258375aa99855566699844352add09547aa897688559bbbd978c955776778789b979883444309b776655cecbc9ba997aaa825b878835cfebee647b935ba9ab73149315cba95456764556555635ee37545bb9b66986777adba89aab5765779888c8898825453047787765cecbdb79aa8aba4357788836afebefe689524bcaac8324a036bc997465565568767746ee47543bcaa76986865bebb879cd575557898ab8876513342037987864cdcddd36bb8bbb4323899868affceff795536acdad7334604799997555545679869849df45543bcb967a87865abcb28ade9654579a8a987568324531389778659ebdde659a4bdc543589a9997ffefff5347488953664344057699a455655579877983aef90554ab9868a9687659d978bdec769879a988a95688245214aa778556f98de566539ed653476898a78bfffa23576877534754550487a9aa4576657a876893effd0446ba98555766874ceedabef979988baa58a958782442058b778556ec7ee777647ec553287778ca5afffc35877a85655744850379a9b9544465687776b5bffe0344baaa63488697399ddcced789a86cb968aa68562341056a76a656a85fe678758754635a7776f838fcd835877b85666753960478b9b977446568a876b8cffe0243baab8357955646acedde78a9a82baa88ba67163451156656a756886ee678868865646c9866f837dcdfa5976b86677765960459aa9a8953557aa967655ef60343babc6368966757bcfede4bdaa73aba88ab8735446125678598688a9ee87897697787aca927d74cfeffc6977b94699856a60428bb9a8884348a897664535203528bdd5469a667666dffeb6cda864bca96ada75543512548a699786abdfa78976987786b7627c65fffffb6a8778369a837a61535acaa88744489897775233404437bda547a96777648fffa68db974cdcb239b76553314529a68a856abcfb69857a8454203539c77ffff81587758448b538a615566cb997754589a98776334604319da8457866877749eff468db984c5cb013977654415558a68a933accfe69856ab45541465ac7affe5526778587579547a6246756898774456aba5786435603239ca8457847866559eff479db99530cd148978753543367a76bb43acbfe599746a87542666a88dffb686797967869a45776446755a968633659ba57864357032588a9558868737568eff379bba9642ae12599a962943365985bc44adbef7787558b8553675869bffa8ab777967879757867437857976a755667997795545703275aa9668757845357ffe34aadb87233523557cc62a52376986ab44bbddc8777678c8553675a8949979a9768857989767966546967888b6667789c8356557704384ba8668747865444ffd46aadb77344634556ad25b624767966834bccec5678788994536966aa76789a9888756889768965745766999a666775aea345677705453bb8789767875444bff569ba6997377326655708c516666965647bbbfd76888ba974545767bb7889aa97a87687997799656356669956775645bea355685406445dc88897677844517fb649b76a83277427655609c328769a76776baaff77888dc965655458bb78999a75a877989978a8656446679655776664ce6476684207557eb58997667856a46f964ac86a1038744765535aa66977ca76778cacc889886bd526666459d97999ab759757a89a89a56643477865556cd864bf5677794307548db35897758869b55f8658d8890149745765547b957978db76778caac68a996ed21676546bc8799abb869855989a75657753687887667dea75ce36887643014389644578858858b85999679799026964675546ab859977ba67879cabb6759a86b43675536da9899acc968965b89c744485537988a8769cda85d95599765203558a976679857768b95aba7948a602695466559a9776a967ba68889aadb6854996c44785536ca98aacda965584778c744396547a8799869bcb96e8446766750355ab887679867777ba69b8695ab61248788657cc67889989bc68989bcec7954462923886535bb87bacf68755774566754399557a869aa69bcca7f6455867870256b6898479965778ba88b8235bb42148898656cb679998aadc68a8895cc6a65780532996646cc58ccef67a569a895558435a556b839aa68ceca775245867891068769ba469976779bb87a623686435678987669877a99899ca69b8b95988a76881644896645cc49ddfc48957ba9a6668437a653c849ba58de8c775336876990067777a9557776769bba77766585566a77989778877b99a98bb7bd5a97879aa6861675898745d93bdc9766558b9996678359c657c96bcb26ee89664336986880046898a6555577779aba78767683576976995878888a89aa8ba8c8698997bbb44627764688559629843774359b9986777477c665cb7beb39fd8843443598768016779a856756778899cb89777785783997b8358888ab99a9899a965a8bb779b2220777569865565763598434cdaa967745778775799afc48fd676454348985611764a95667687688c8bb89588786894998b53499899b99a999ab7557bca6577222067766b9666577746a8422ddcbb763247875885669e778fd697554449a96310643b86668787689b8aa8848976679499a95459999acb99a9ac87666bb976874320776747867757785586424cbbcb9522578768975537578fe5865555498a8420433a97657897685888886698777774aac7546999a8cb9aa9bc976769b977877641a96457879757886577426dbac96124688756536639574fc5665546695a84126439a7756799777899a997987687759a9864588ab79babaaeb776777ba77879834b8636897965788767852adbbc93128778774039748555686776633794883127448a76667897786aa69a898768747aa7865559bc89babbcc8875777bc88779826a8756897765788887762ddbaa735697885892197443668778766336b6762248357b868787a77759a58a98976983bc97955549ca98b8bc97aa967889a79778826a8756aa8755788988763edba87588a78638a6697336a79888867329d97830693378676888888755778a78977b83cd776345c8a6a998c976bdb86998878779926b9758aa9755788999875bdcb9788697855899898436bc88987563278a8840693389856798699876786a68967994de785539fb77b979cc96add97999997789917ca86aaa878778898aa759edaa797598855599699436ad67b96555578b774099327995699969a976796549a568a4bf989d9bd758b98aca968eeb99aa9a8779a05ab87aa777a978858ba747fd9b7da59789549b789435bd78a9766567bc48508b3268956a9967a877797559b778965d99adbbd96899799a867beb99ab9b8969a158b98a8777aa7965996555ba8b9dc5889b929c59a636ab8b85677578da3860784578768a996a9787798567c87897134aadbaba79ba788ab668aa88bb9daaa7b149b9998757aa887687676676a9bdb597aa949d79a7469baa84688668a737608854888699996a978788a554c87898244a8db9bb68aa979ab879ab97bcbbdbb8a217bba887569b97798878588889eda587b9967e78a9329cb87479867985476097538a99a9a77b8889989634a88699457b8ecabb698acaabca99bba88bbbfb973014aba89655ab9687888868a9aadcaa58b9975e68aa129ec78489847a93476098637ba88aa67b688a978746aa849a36797edffa9aa8cbaab9a9aaa88bce96a6213469b89769ac8896888977a89adaab69c9993e79bb049fa78599968a73487098644bd59aa4a977ba878868bba7ab36997bfffa9ab89a6679a9bbb98baa676521434cba868cbc8a86998978adc8dabb7989994e699b3aaaa98379967c6448702877773599a8b767ab968668aaa88c06aa79fffc8ac9997779b9bbab9ba9997521435fcb879cb79968a98877adc8aabca88a995e63447a7ab9725a966535676017799127977b96679996866889b866149959cfff9aca9a7799cac89b9da7baa610546fd997adb89968c98875bcc79abfa49ba959a355798caa728ba574467760068c6648887b534677659778aab777368858dcffbadaaa8799ccb8abae98daa611457b8b95acc69a78857976bbb6abdf5389a976c166498bbb616ca776575670168a7878888974448b7898768bc56757877cdcefaadbaa78a9abb9bb7a96a9b621568a6a75bdb5b959768a88ccb58efc469ab97531665588cc616bb68667476023979878898c84358b9888766c856747868dddfc7cf9ab88a9bbb9c646d88aa74046788986ccc96658889c98bd876efc2989aa52306766648c735ac5767667502267ba5788898435ab88787766767755868eddf85ef8ab888abd99b547b78ba741575899889bea675676988abc963dfa3988bb54507789624a955983478645603337db3996799436bb99667774a8875698affef219f89c998cbe9ac647988c98415779a9467cf8786677986adda74bfb4a98ac5671689a5349965555398546800348a728966aa425bbaa968874a88747984ffff235779ca7acceba9867988aaa506777b8555de8886878a667edc96afb57ba76668159a6334a8766564a8658800449a724865ab524cbaba68986a78658432bffc24568acb7adbfb76988a9899950696597776ef8886879b567aeca78f936cc75787067a4447a87656529867871047aa7349759c725cbabb56a679877494338ffb25579acbbbd9788689799997930695676787ca9a7787784786aac87fc356c8579816774558b86656535567674075ba635b538c829cbaab46b7989893a5456ffe3579babed8a677768b899a77a4067567787897aa799767489778e97ec4667958a728864557b87657644673276033b9457c536c959cbbb725a89997a5b53653e74678bb7b957778756d999b87b3069867789978ac7aa85657a978bc8755656a66a828a65556a88657654673477014535778546976a9abc745759ba676b42664643787ca68757789846a799c86b2058a66979a68577ba74676aa899d87467668647815855656b99657764284587025625655457658a47cd656768cc787624665764788a87986779ba569799c76820b6965977779797cc746779b8bbba8567766657807856636db745687425558803775665565665abb5cc559847b64885258757748a8798987789ba579baa846830b88668967a9888ca746778aacc9dc566666678709967527bb566798425448902873775696565bbc9b958b649c31435347758757b96aa787888a8589bbb847900ab7668a87cc88bab87476ab8bebae55666898931a979358865988a93364589019248748b8565b9cba85c944ab324254577788589968b898988a849acaba588009e7567a98cd88a7986556cc76edaec6567899a51ba88569961876aa6565499207369749a9856c8bcaa69544bc135355568779579987b998868a966bcabb8a9008eb4789a8cb8a978b7658dd84afbcf755777a9307b9657a962565686665489a08479438a98549accbb76542c82362644588596699899aa76689965697b99ba019fe4788a9c97c879b755aed738dcce545a96763147a658a95367556766668ab074454379a9625bccbc479433324727534895557a88988b77789966458a9aeb02afea79964898a989c547afe64acdce736bc99732478a67a85467566756678ab054145579aa735ccbbd48a433334737634996547a77b8677877aa66458b98c4027fec98969aa99a8ac669cfd678cfec554cd59935aab976975554676855658bb043245578aa845cccb849b644443747634886547a77a8777a97aa65457bc981036ffe6667abc9964ad49cef87799ff9454ab36928baaa76876664785845569ca042136698ab846cdcc939d634465838645786548a38c9778ba6ba67756ccbb1052fff7668ace9b72bb5987b777a9ef8557567682aba995677886599565677aba0751367979c964dedcc368534446948545877549a38e8789cb49867a64aa9b2062bffa4568e68c83dc54885778baee94488569527aa9a66778956a9657778a7b08703589a8c876deccc57a65444573954677854aa37c6788b834567b655a9a31848ffa456445ae54ec65aa52778be8565685793389aab777697567674577426b08814389986876beccd99a7645566495567886ab938478979755588b85457c31955ad7567537bb68fb656754876bf55756769924a9bba7875a7567685277107c08844557aaa877dcdedb996535676066668857cc857479a885564a8ec5357b216548957796497997e96556469857b56899776a02999cc6765b9668596344228a089765578bc879e9efdc977336784036679826ccd78479759566399dd635560154599785656946d8c866665898666669a9656401799dd7767897696a83432476077873387bc87cc99c89888445793054778527dcfb8469679766599cd63662036557aa9455865496d6867768986667789a5563029a8be77697767a69854324551867753789c87ea97b777874457711546a944aedf9455748977759add93674036655ac9456676544b3468668987789879c846204aa9ba88678747878763323532865763799c97db98b878875469714646c8469cff656565898767adefa46850256438b6355676537964677689868ca88ad956023bbaa999499638879843333642967772799c88eba8b97898556b936648d7389ada567645999668cbcf95695057753766355778959a8567758a868cb98adb54033bcb8ab719a558989953433642864777778c89cc98c979b9654b836539c6399aa85786459aa66896aa966a806765477835577bb7ac8458858b966ca989fc640337a84bc744556899aa5444364376475ba57e79ed98b879a96513415548b66abba6778745ab776658bb978b907656587944586ba98a5458869c976acaa8cd510458a769c674587658bb6355564597486cc66e48fda89889998622434632a37bad84557844ab777539cb986a907777689b34577abba95568966a9865acb9bb001567987ac7755764456b6455660597776cc76623cd79899ba8aa5243642453ac8a75657856ba788549cc8764508a66856434676accea65688768896669dad92014974599b8685665466674566715a8776ad96731ce328b9cbaca7245863664eb9956657856c9488559dc6645607a34643435787adaba6569787899666699e64026b824aa97785676466775567605997769dc6753cf537b99a8ab8355997747aa8456767856d5477467ec6777613625535545987999aa556888779967779ae63045a8239b9688667656766556740898877abea655ce836c98778c84659a87589b64578679779567826857797762244345654698888aba7568899798778c89f8307547327a77986777367567567508a5797aabc776bd956aa7588b97659b9789aa32588569775377827956896665243546854557868ac9a7788a9667479b57f8308656435a7889877636768766750894698a9bb788ab976898699bb7669ca89ab523599447774288649a58894567134535754457677ab7a8798aa75648aa55d82166575378897989ea4569976684198588ab9bb78989a877665998c679ac726c934449855686238933aa79894569120345554567787999a87989b987668555852267445358a87765d954398976832a5589ababb5788ab988766999a68aa9528d855546766675238933aa78124666531255353578878a99a97997aba7644366323566596459a78844994349ca9661695677bbbcb4a89ab8888779aa87aba643ac5665467663643465449a86435665211666342678877aabb8799869d76442673217769b9469988855ab822dca9552976687baddb7b8ab97888789ab88a95655cb5675478684546676459b876556732003553438a9858abcc889a857f9743199630788bba468967857bbb34cca8353848655cbda99b8ac86999878aa88a95668b96786579665457886549a977556734504643429cb657abcc889a756b87446cb7507a8bba568878659bcc447ba9463758635ddc868b89c86aa9977ba8abb66678779965886554688476389977755638842655628dc";var Gs=2*Math.PI,Hn=(s,e,t)=>Math.min(Math.max(e,s),t);function fo(s){let e=s|0||12345;return()=>(e^=e<<13,e^=e>>>17,e^=e<<5,(e>>>0)/4294967296)}function ip(s,e,t,n,i=!1){let r=document.createElement("canvas");r.width=e,r.height=t,n(r.getContext("2d"));let o=new s.CanvasTexture(r);return o.colorSpace=s.SRGBColorSpace,i&&(o.wrapT=o.wrapS=s.RepeatWrapping),o.anisotropy=2,o}function Yc(s,e,t){let n=new Float32Array(s*e);for(let i=0;i<n.length;i++)n[i]=t();return Kg(s,e,n)}function Kg(s,e,t){return(n,i)=>{let r=Math.floor(n),o=Math.floor(i);n-=r,i-=o,n=n*n*(3-2*n),i=i*i*(3-2*i);let a=r+1&s-1,c=(o+1&e-1)*s;return r&=s-1,o=(o&e-1)*s,(t[o+r]*(1-n)+t[o+a]*n)*(1-i)+(t[c+r]*(1-n)+t[c+a]*n)*i}}function KS(s){return ip(s,512,1024,e=>{let t=Kg(128,128,Float32Array.from(Jg,h=>parseInt(h,16)/15)),n=fo(82019),i=Yc(8,8,n),r=Yc(32,16,n),o=Yc(64,128,n),a=Yc(16,32,n),c=e.createImageData(512,1024),l=c.data;for(let h=0,u=0;h<1024;h++)for(let f=0;f<512;f++){let d=f/512,m=h/1024,x=i(d*8,m*8),g=r(d*32,m*16),p=d+x*.047+g*.012+o(d*64,m*128)*.005,_=t(p*128,m*256),v=t(p*384+47,m*512+31),y=(_-.5)*102+(v-.5)*56+18*n()+24*g+12*x,b=-24*Hn((.36-_)*5,0,1),S=Math.max(0,a(d*16,m*32)+.35*n()+.15*g-1.08)*114,T=74+y+b+S;l[u++]=T+9,l[u++]=T-3+S*.2,l[u++]=T-15+S*.24,l[u++]=255}e.putImageData(c,0,0)},!0)}function jS(s,e){let t=fo(5733+617*e),n=e===4||e===5,i=(a,c,l,h,u,f)=>{s.strokeStyle=f,s.lineWidth=u,s.beginPath(),s.moveTo(a,c),s.quadraticCurveTo(a*.47+l*.53+(t()-.5)*23,(c+h)/2+5,l,h),s.stroke()},r=(a,c,l,h,u,f)=>{let d=Math.cos(l),m=Math.sin(l),x=h*d,g=h*m,p=u*-m,_=u*d,v=t()*15-7,y=Hn(7+108*f+v,14,230)|0,b=Hn(26+124*f+v*.28,32,235)|0,S=Hn(15+51*f-v*.3,16,136)|0;if(s.fillStyle="rgb("+y+","+b+","+S+")",s.beginPath(),s.moveTo(a,c),e===6){s.lineTo(a+x*.36,c+g*.36);for(let[T,A]of[[.76,.87],[1,.65],[1.09,.2],[.86,0],[1.09,-.2],[1,-.65],[.76,-.87],[.36,0]])s.lineTo(a+x*T+p*A,c+g*T+_*A);s.fill();return}if(e===7){for(let T=0;T<7;T++){let A=T*.1,M=T%2?1:-1;s.moveTo(a+A*x,c+A*g),s.lineTo(a+(A+.51)*x+M*p*.52,c+(A+.51)*g+M*_*.52),s.lineTo(a+(A+.18)*x,c+(A+.18)*g)}s.fill();return}if(e===8){for(let T of[-1,1])for(let A=0;A<3;A++){let M=.32*A,w=a+M*x,I=c+M*g;s.moveTo(w,I),s.quadraticCurveTo(w+x*.055+p*.44*T,I+g*.055+_*.44*T,w+x*.37+p*.48*T,I+g*.37+_*.48*T),s.quadraticCurveTo(w+x*.29+p*.04*T,I+g*.29+_*.04*T,w,I)}s.fill();return}s.quadraticCurveTo(a+x*.45+p,c+g*.45+_,a+x,c+g),s.quadraticCurveTo(a+x*.61-p*.85,c+g*.61-_*.85,a,c),s.fill(),t()<.65&&(s.fillStyle=t()<.8?"rgba(254,244,165,.15)":"rgba(30,30,24,.25)",s.beginPath(),s.moveTo(a,c),s.quadraticCurveTo(a+x*.45+p,c+g*.45+_,a+x,c+g),s.lineTo(a+x*.45,c+g*.45),s.fill())},o=[];for(let a=0;a<(n?28:20);a++){let c=a*2.39996+e*4.5,l=Math.sqrt((a+.25)/(n?28:20))*(.83+.19*t()),h=256+Math.cos(c)*l*(n?188:180),u=(n?272:236)+Math.sin(c)*l*(n?155:160)+Math.abs(h-256)*.14;i(255,398+t()*43,h,u,1+t()*2,"#544833"),o.push({x:h,y:u,v:t(),rad:l})}o.sort((a,c)=>c.y-a.y);for(let a of o){let c=.24+a.v*.33+(1-a.y/512)*.37;for(let l=0;l<(n?16:12);l++){let h=t()*Gs,u=Math.sqrt(t())*(n?52:50),f=a.x+Math.cos(h)*u,d=a.y+Math.sin(h)*u,m=h+(t()-.5)*1.6;i(a.x,a.y,f,d,1.35,"#484329");let x=c*(.65+.53*t())+(a.y-d)*.002,g=(n?13:16)+t()*8;for(let p=0;p<11;p++){let _=(p%2?-1:1)*(.45+t()*1.2)+m,v=p*.081,y=x*(.74+.48*t())+Math.pow(t(),8)*.55;r(f+(v-.5)*g*Math.cos(m)*2,d+(v-.5)*g*Math.sin(m)*2,_,g*(.7+.5*t()),g*(n?.53:.64),y)}}}}function QS(s){return ip(s,1536,1536,e=>{for(let t=0;t<9;t++)e.save(),e.translate(t%3*512+256,Math.floor(t/3)*512+256),e.scale(.93,.93),e.translate(-256,-256),jS(e,t),e.restore()})}function ew(s){return ip(s,512,256,e=>{let t=e.createImageData(512,256),n=t.data,i=fo(9254),r=Yc(128,128,i);for(let o=0,a=0;o<256;o++)for(let c=0;c<512;c++){let l=(c%256-128)/128,h=(o-128)/128,u=l*l+h*h,f;if(c<256){let d=r(l*4,h*4),m=r(l*21,h*21)*.64+r(l*52,h*52)*.36,x=Hn(1.07-u*1.6+(d-.56)*.85,0,1);f=Hn(x*(.12+.89*Hn((m+d*.36-.42)*3,0,1)),0,1)}else f=Math.pow(Math.max(0,1-Math.sqrt(u)),1.45);n[a++]=14,n[a++]=21,n[a++]=24,n[a++]=f*227}e.putImageData(t,0,0)})}var np=new WeakMap;function jg(s,e,t){let n=(y,b,S)=>new s.Vector3(y,b,S),i=()=>({pos:[],col:[],uv:[],ix:[]}),r=i(),o=i(),a=i(),c=(y,b,S,T,A,M,w)=>{let I=y.pos.length/3;return y.pos.push(b.x,b.y,b.z),y.col.push(A,M,w),y.uv.push(S,T),I},l=(y,b,S,T,A)=>y.ix.push(b,S,T,b,T,A);function h(y,b,S,T,A,M=!1){if(t)return;let w=y-S/2,I=y+S/2;function z(G,k,F){if(k<=G)return;let R=U=>(M?.5:0)+.002+.496*((U-w)/S),B=(U,X)=>c(a,n(U,F,b+T*(.5-X)),R(U),.005+.99*X,A,A,A);l(a,B(G,0),B(k,0),B(k,1),B(G,1))}e>0?(z(w,Math.min(I,-e),.033),z(Math.max(w,-e),Math.min(I,e),-.317),z(Math.max(w,e),I,.033)):z(w,I,.033)}let u=[],f=[],d;function m(y,b,S,T,A,M,w,I,z){I=d?.spray??I;let G=n(Math.cos(T),0,-Math.sin(T)),k=n(Math.sin(T)*Math.sin(A),Math.cos(A),Math.cos(T)*Math.sin(A)),F=G.clone().multiplyScalar(Math.cos(M)).addScaledVector(k,-Math.sin(M)).multiplyScalar(b),R=k.multiplyScalar(Math.cos(M)).addScaledVector(G,Math.sin(M)).multiplyScalar(S);function B(he,K){let ne=y.clone().addScaledVector(F,he-.5).addScaledVector(R,K-.5);K===.5&&ne.addScaledVector(F.clone().cross(R).normalize(),b*(.14+.05*Math.cos(T))),d?u.push((ne.x-d.x)/d.r,(ne.y-d.y)/d.r,(ne.z-d.z)/d.r):u.push(0,0,0),f.push(d?.tone??1);let N=w*(.68+K*.54);return c(o,ne,(I%3+.005+he*.99)/3,(2-Math.floor(I/3)+.005+K*.99)/3,N*z[0],N*z[1],N*z[2])}let U=B(0,0),X=B(1,0),te=B(1,1),W=B(0,1),ie=B(.5,.5);o.ix.push(U,X,ie,X,te,ie,te,W,ie,W,U,ie)}function x(y,b,S,T,A=!1){let M,w,I=T(),z=T()*Gs,G=Array.from({length:S},()=>.89+.19*T());for(let k=0;k<y.length;k++){let F=y[k],R=b[k],B=y[Math.min(k+1,y.length-1)].clone().sub(y[Math.max(k-1,0)]).normalize();k===0&&(M=Math.abs(B.x)>.95?n(0,0,1):n(1,0,0)),M.addScaledVector(B,-B.dot(M)).normalize();let U=n(0,0,0).crossVectors(M,B),X=r.pos.length/3;k&&(I+=F.distanceTo(y[k-1])/7);for(let te=0;te<=S;te++){let W=te*Gs/S+z,ie=M.clone().multiplyScalar(Math.cos(W)).addScaledVector(U,Math.sin(W)),he=A&&F.y<1.5,K=F.clone().addScaledVector(ie,R*G[te%S]*(he?1+.11*Math.cos(5*W):1)),ne=Math.max(0,ie.x*.53+ie.y*.78+ie.z*.33),N=(he?.65:1)*(F.y>18?.65:1),O=.9+.16*Math.sin(F.y*1.47+ie.x*3.7+z),Y=(.4+ne*1.23*O+.12*ie.y)*N;c(r,K,te/S*Math.max(1,Math.round(b[0]*1.58)),I,Y*1.04,Y,Y*.96),k&&te&&l(r,w+te-1,X+te-1,X+te,w+te)}w=X}}function g(y,b,S=14,T=!1,A="",M=-1){let w=r.pos.length,I=o.pos.length,z=r.ix.length/3,G=o.ix.length/3;function k(){M<0||(tp(r,w,y,b,X,U,A,!1),tp(o,I,y,b,X,U,A,!0),(r.ranges??=[]).push(z,r.ix.length/3,M),(o.ranges??=[]).push(G,o.ix.length/3,M))}let F=Hn(Number(S)||14,4,40),R=fo(Math.round(y*131+b*32277)^Math.round(919*F)|0),B=F/28,U=Hn(5+.53*F,7.4,17.5)*(.89+.25*R()),X=14.5+Math.min(3,F*.09)+R()*2,te=X+U*.94,W=(R()-.5)*2.6,ie=(R()-.5)*2.6;d={x:y+W,y:te,z:b+ie,r:U,tone:fo(Math.round(y*1573-b*991))()},A==="cone"&&(d.tone=1,d.spray=7),A==="fan"&&(d.tone=.54,d.spray=6),A==="airy"&&(d.spray=8),A==="rounded"&&(d.tone*=.42);let he=n(y,0,b),K=[[1.12,1,.81],[.83,.99,.87],[1.21,1.09,.81],[.83,.88,.77]][Math.floor(R()*4)];function ne(){let le=X*.47,P=X+U*1.99,V=j=>n(y+W*j/P,j,b+ie*j/P);x([V(te),V(P)],[B*.22,.025],5,R);let q=T?5:10;for(let j=0;j<q;j++){let Q=j/(q-1),fe=le+(P-le)*Q,ge=V(fe),ye=U*(.67-.46*Q);for(let ke=0;ke<(T?3:6);ke++){let Le=j*2.4+ke*Gs/(T?3:6)+.14*R(),D=ge.clone().add(n(Math.sin(Le)*ye,-ye*(.12+R()*.17),Math.cos(Le)*ye));T||x([ge,D],[B*(.23-.12*Q),.018],4,R);let E=ge.clone().lerp(D,.61);m(E,ye*(T?2.35:1.88),U*(T?1.31:.82),Le,.43+R()*.6,(R()-.5)*.46,.69+.46*Q,7,K)}}k(),d=null,T||h(y-U*.73,b-U*.42,U*2.15,U*1.95,.5)}if(T){if(x([he,n(y+W,te,b+ie)],[B,B*.55],5,R),A==="cone")return ne();for(let le=0;le<11;le++){let P=le*2.4,V=le<8?.46*U:.21*U,q=n(y+W+Math.sin(P)*V,te+U*(le/11-.42),b+ie+Math.cos(P)*V);m(q,U*1.57,U*1.43,P,1.02+.5*R(),R()-.5,.65+.046*le,le%4,K)}k(),d=null;return}let N=[],O=[],Y=[-.43,.09,.54,1.5,4.5,7.1,9.4,11.9,14,16.5,X+.7,te-1,te+U*.58];for(let le=0;le<Y.length;le++){let P=Y[le],V=Math.max(0,P/te),q=le<=3?.02:Math.min(.6,P*.028),j=(R()-.5)*q,Q=(R()-.5)*q;N.push(n(y+W*V+j,P,b+ie*V+Q)),O.push(B*[1.48,1.36,1.16,1.045,1,.96,.9,.82,.76,.65,.52,.33,.02][le])}if(x(N,O,12,R,!0),A==="cone")return ne();let ee=R()*Gs,oe=F>20?8:F>11?7:5;for(let le=0;le<oe;le++){let P=ee+2.4*le+(R()-.5)*.7,V=le/oe,q=N[5+Math.round(5*V)],j=n(y+W*.45+Math.sin(P)*U*.39,X-1.9+U*(V*.87+R()*.24),b+ie*.45+Math.cos(P)*U*.39),Q=q.clone().lerp(j,.44);Q.y-=.35+R()*.8,Q.x+=(R()-.5)*1.52,Q.z+=(R()-.5)*1.52;let fe=B*(.39+.16*R())*(1-V*.37),ge=q.clone().lerp(Q,.5).add(n((R()-.5)*.58,0,(R()-.5)*.58)),ye=Q.clone().lerp(j,.48).add(n(Math.cos(P)*.33,-.32,Math.sin(P)*.35));x([q,ge,Q,ye,j],[fe*1.17,fe*.94,fe*.78,fe*.69,fe*.54],7,R);let ke=F>10?3:2;for(let Le=0;Le<ke;Le++){let D=P+(Le-(ke-1)/2)*.56+(R()-.5)*.31,$=(Le===0?.83:Le===1?.68:.49)*(.86+.26*R())*U,re=X+U*(.41+V*.81+Le*.27+(R()-.5)*.26),de=n(y+W+Math.sin(D)*$,re,b+ie+Math.cos(D)*$),ce=j.clone().lerp(de,.55).add(n(R()-.5,-.3-.45*R(),R()-.5));x([j,ce,de],[fe*.62,fe*.38,.033],5,R);let Ie=.65+.39*(de.y-X)/U+.2*Math.sin(D)+.09*Math.cos(D),be=F>10?4:5;for(let Pe=0;Pe<be;Pe++){let De=D+Pe*2.39+R()*.94,ve=de.clone().add(n(Math.sin(De)*U*.15,U*(R()-.55)*.26,Math.cos(De)*U*.15)),Ce=U*(.6+R()*.39),He=Ce*(.81+.42*R()),Be=.32+R()*1.19;if(Pe===0||Pe===2){let Te=ve.clone().addScaledVector(n(Math.sin(De),.35,Math.cos(De)),U*.13);x([ce,ce.clone().lerp(Te,.54).add(n(0,-.18,.3*R())),Te],[fe*.24,.052,.016],4,R)}m(ve,Ce,He,De,Be,(R()-.5)*1.1,Hn(Ie*(.69+.59*R()),.31,1.68),Math.floor(R()*4),K)}}}for(let le=0;le<14;le++){let P=ee+le*2.4,V=n(y+W+Math.sin(P)*U*.21,te+U*(R()*.92-.1),b+ie+Math.cos(P)*U*.21);m(V,U*.69,U*.77,P,.23+R()*1.28,R()-.5,V.y<te+.35*U?.64:1.14,le%4,K)}d=null,k();let ue=te*(.3+R()*.12);h(y-ue,b-ue*.59,U*2.96,U*2.74,.4),h(y-ue*.8,b-ue*.67,U*2.2,U*2.2,.16);for(let le=1;le<=6;le++)h(y-le*.72,b-le*.41,2.2+B*2.9,1.15+B*2.1,.25,!0);h(he.x,he.z,4.1+B*3,3.3+B*3,.6,!0),h(he.x-.5,he.z-.23,3.45+B,1.98+B,.44,!0)}function p(y,b,S=4,T=3){let A=Math.max(.25,S),M=Math.max(.25,T),w=fo(Math.round(y*1733+b*7451)^Math.round(3841*M)|0),I=[[.83,.93,.71],[1.05,.9,.49],[.62,.82,.65],[1.28,1.17,.62],[.64,.74,.56]][Math.floor(w()*5)],z=Hn(Math.floor(A/M*5),5,13),G=w()*Gs;for(let k=0;k<z;k++){let F=G+k*Gs/z,R=n(y+Math.sin(F)*A*.21,M*(.35+w()*.1),b+Math.cos(F)*A*.21);m(R,A*(.64+.36*w()),M*(1.03+.24*w()),F,.1+w()*.52,(w()-.5)*.44,.63+.22*Math.sin(F)+w()*.27,4+k%2,I)}for(let k=0;k<4;k++){let F=G+2.4*k,R=n(y+Math.sin(F)*A*.12,M*(.63+w()*.07),b+Math.cos(F)*A*.12);m(R,A*.81,M*.85,F,.38+w()*.7,.2-w()*.4,.97+.38*w(),4+k%2,I)}h(y-.1*M,b-.07*M,A*1.94,A*1.62,.76,!0),h(y,b,A*1.19,A*1.13,.54,!0)}function _(y){if(!y.ix.length)return null;let b=y.pos.length/3>65535?Uint32Array:Uint16Array,S={pos:new Float32Array(y.pos),uv:new Float32Array(y.uv),ix:new b(y.ix)};if(y.ranges?.length&&(S.ranges=new Uint32Array(y.ranges),y.ranges.length=0),y===a){S.col=new Float32Array(y.col.length/3*4).fill(1);for(let T=0;T<y.col.length;T+=3)S.col[T/3*4+3]=y.col[T]}else S.col=new Float32Array(y.col);return y===o&&(S.crownOffset=new Float32Array(u),S.leafTone=new Float32Array(f),u.length=f.length=0),y.ix.length=y.uv.length=y.col.length=y.pos.length=0,S}return{tree:g,shrub:p,collect:()=>({wood:_(r),leaves:_(o),shadows:_(a)})}}function*Zc(s,e,t=0,n=!1){let{tree:i,shrub:r,collect:o}=jg(s,t,n),a=0;for(let c of e)++a%8===0&&(yield),c[0]==="shrub"?r(c[1],c[2],c[3],c[4]):i(...c);return yield,o()}function $c(s,e,t=0,{castShadows:n=!1}={}){let{tree:i,shrub:r,collect:o}=jg(s,t,n);function a(c){let{wood:l,leaves:h,shadows:u}=c??o();function f(d,m,x,g,p=!1){np.has(s)||np.set(s,new Map);let _=np.get(s);_.has(x)||_.set(x,x(s));let v=_.get(x),y=new s.BufferGeometry;y.setAttribute("position",new s.Float32BufferAttribute(m.pos.buffer,3)),y.setAttribute("uv",new s.Float32BufferAttribute(m.uv.buffer,2)),y.setAttribute("color",new s.Float32BufferAttribute(m.col.buffer,p?4:3));let b=m.ix instanceof Uint32Array?s.Uint32BufferAttribute:s.Uint16BufferAttribute;y.setIndex(new b(m.ix.buffer,1));let S=new s.MeshBasicMaterial({map:v,vertexColors:!0,...g});if(S.userData.sharedMap=!0,m===h){y.setAttribute("crownOffset",new s.Float32BufferAttribute(m.crownOffset.buffer,3)),y.setAttribute("leafTone",new s.Float32BufferAttribute(m.leafTone.buffer,1));let A=new s.Vector3(205,150,90).normalize(),M=S.userData.autumn={value:!1};S.userData.crownSun=A;let w=S.userData.crownDim={value:0};S.onBeforeCompile=I=>{I.uniforms.crownSun={value:A},I.uniforms.crownDim=w,I.uniforms.autumn=M,I.fragmentShader=`uniform bool autumn; varying float season;
`+I.fragmentShader.replace("#include <color_fragment>",`
              #include <color_fragment>
              if (autumn && season < .87) {
                float l = dot(diffuseColor.rgb,vec3(.27,.64,.09));
                vec3 rust = mix(vec3(2.35,.255,.04), vec3(1.96,.105,.038), min(1.,season * 3.));
                vec3 gold = mix(vec3(2.49,.79,.054),vec3(1.9,1.27,.083),season);
                vec3 amber = mix(rust,gold,smoothstep(.18,.38,season));
                diffuseColor.rgb = mix(l*amber, diffuseColor.rgb*.72,smoothstep(.68,.87,season));
              }`),I.vertexShader=`attribute float leafTone; varying float season; attribute vec3 crownOffset; uniform vec3 crownSun; uniform float crownDim;
`+I.vertexShader.replace("#include <color_vertex>",`
              #include <color_vertex>
              season = leafTone;
              float radius = length(crownOffset);
              if (radius > .001) {
                vec3 outward = crownOffset / radius;
                float edge = smoothstep(.24,1.05,radius);
                float sunward = max(dot(outward,crownSun),0.);
                vec3 sight = normalize(cameraPosition - (modelMatrix * vec4(position,1.)).xyz);
                // Deep pine beneath, clear leaf green through the middle, golden olive on top.
                float height = smoothstep(-.62,.95,crownOffset.y + .34*sunward);
                vec3 body = mix(mix(vec3(.26,.41,.38),vec3(.74,.80,.62),smoothstep(0.,.55,height)),
                                vec3(1.30,1.10,.66),smoothstep(.45,1.,height));
                // Light coming through the leaves when the sun is behind the crown.
                float through = pow(clamp(dot(-sight,crownSun),0.,1.),3.);
                float thin = edge*(.35+.65*height);
                vec3 lit = body*(.62+edge*(.20+sunward*.34))
                  + vec3(1.05,.74,.10)*thin*(1.15*through+.16*sunward);
                // After dark the crowns flatten, or their undersides would close up to black.
                vec3 dark = vec3(.59+edge*(.30+sunward*.51)) + vec3(.52,.42,.12)*edge*(through+.23*sunward);
                vColor.rgb *= mix(lit,dark,crownDim);
              }`)}}let T=new s.Mesh(y,S);T.castShadow=n,T.name=d,m.ranges&&(T.userData.treeRanges=m.ranges),e.add(T)}l&&f("Street trees \u2022 bark",l,KS,{}),h&&f("Street trees and hedges \u2022 foliage",h,QS,{side:s.DoubleSide,alphaTest:.38}),u&&f("Ground shade",u,ew,{transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1},!0)}return{tree:i,shrub:r,finish:a}}function Qg(s){for(let e of s.children){let t=e.material,n=!!t.userData.crownSun,i=new On({map:t.map,vertexColors:!0,side:t.side,flatShading:!n,alphaTest:t.alphaTest});i.userData=t.userData,i.customProgramCacheKey=()=>n?"canopy":"bark",i.onBeforeCompile=r=>{t.onBeforeCompile(r),n?(r.vertexShader=r.vertexShader.replace("#include <beginnormal_vertex>",`
          vec3 objectNormal = normalize(vec3(0.,.77,0.) + crownOffset*.36);`),r.fragmentShader=r.fragmentShader.replace("#include <opaque_fragment>",`
          // Use a softened shadow on both faces. Keep the diffuse light
          // carried through the leaves on the side away from the sun.
          float visibility = getShadowMask();
          vec3 tint = vec3(.79,.87,.98) + vec3(.24,.12,-.09) * visibility;
          float density = dot(diffuseColor.rgb,vec3(.2126,.7152,.0722));
          vec3 scatter = mix(diffuseColor.rgb,vec3(density),.14);
          outgoingLight = scatter * tint * (.55 + .46*visibility);
          #include <opaque_fragment>
        `).replace("#include <shadowmap_pars_fragment>",`
          #include <shadowmap_pars_fragment>
          #include <shadowmask_pars_fragment>
        `)):r.fragmentShader=r.fragmentShader.replace("#include <opaque_fragment>",`
          vec3 p = cameraPosition - vViewPosition * mat3(viewMatrix);
          float root = smoothstep(.19,2.3,p.y);
          outgoingLight = mix(diffuseColor.rgb, outgoingLight,.73);
          outgoingLight *= mix(vec3(.48,.52,.43),vec3(1.07,1.03,1.),root);
          #include <opaque_fragment>
        `)},e.material=i,e.receiveShadow=!0,t.dispose()}}var sp={desktop:{near:85,distant:300,reach:520,shrubs:160,shrubReach:300},phone:{near:50,distant:150,reach:460,shrubs:80,shrubReach:220}},tx=110,rp=11,tw={plum:"compact",apple:"compact",crabapple:"compact",hawthorn:"compact",redbud:"compact",cherry:"compact",lilac:"compact",serviceberry:"compact",dogwood:"compact",magnolia:"compact",redcedar:"cone",cedar:"cone",hemlock:"cone",spruce:"cone",pine:"cone",fir:"cone",arborvitae:"cone",juniper:"cone","dawn redwood":"cone",baldcypress:"cone",sweetgum:"spire",tupelo:"spire","tulip tree":"spire",cottonwood:"spire",poplar:"spire",aspen:"spire",hornbeam:"spire",hophornbeam:"spire",pear:"spire",birch:"airy","tree of heaven":"airy","kentucky coffeetree":"airy",yellowwood:"airy","pagoda tree":"airy",honeylocust:"airy",locust:"airy",ash:"airy",basswood:"rounded",boxelder:"rounded",maple:"rounded",linden:"rounded",walnut:"spreading",hickory:"spreading",hackberry:"spreading",catalpa:"spreading",willow:"spreading",oak:"spreading",beech:"spreading",horsechestnut:"spreading",buckeye:"spreading",zelkova:"vase",elm:"vase",planetree:"plane",sycamore:"plane",ginkgo:"fan"};function nw(s){let e=String(s||"").trim();if(!e)return"";let t=e.split(",")[0].trim();return ep(t)||tw[t.toLowerCase()]||ep(e)||""}function nx(s){let e=[];for(let t of s)t.kind==="tree"&&e.push({x:t.x,y:t.y,dbh:t.dbh,form:nw(t.name),id:t.id,name:t.name,i:e.length});return e}function op(s,e=250){let t=new Map;for(let n of s){let i=Math.floor(n.x/e)+"_"+Math.floor(n.y/e);t.has(i)||t.set(i,[]),t.get(i).push(n)}return{cell:e,cells:t}}function ix(s,e,t,n){let{cell:i,cells:r}=s,o=[];for(let a=Math.floor((e-n)/i);a<=Math.floor((e+n)/i);a++)for(let c=Math.floor((t-n)/i);c<=Math.floor((t+n)/i);c++){let l=r.get(a+"_"+c);if(l)for(let h of l)(h.x-e)**2+(h.y-t)**2<=n*n&&o.push(h)}return o}function sx(s,e,t,n){let i=ix(s,e,t,n.reach),r=l=>(l.x-e)**2+(l.y-t)**2;i.sort((l,h)=>r(l)-r(h));let o=i.slice(0,n.near),a=i.slice(n.near,n.near+n.distant),c=(l,h)=>[l.x,-l.y,l.dbh>0?l.dbh:rp,h,l.form,l.i];return{near:o.map(l=>c(l,!1)),distant:a.map(l=>c(l,!0))}}function ex(s,e){let t=Math.round(s*7.3)*374761393+Math.round(e*3.1)*668265263|0;return t=Math.imul(t^t>>>13,1274126177),((t^t>>>16)>>>0)/4294967296}function rx(s,e,t,n,i){let r=n.shrubReach,o=[];for(let a=0;a<s.length;a++){let c=Array.isArray(s[a][0])?s[a][0]:s[a],l=i?i[a]:null;if(l&&(l[0]/10>e+r||l[1]/10<e-r||l[2]/10>t+r||l[3]/10<t-r))continue;let h=0;for(let f=0;f<c.length;f+=2){let d=(f+2)%c.length;h+=c[f]*c[d+1]-c[d]*c[f+1]}if(Math.abs(h)/200<900)continue;let u=h>0?1:-1;for(let f=0;f<c.length;f+=2){let d=(f+2)%c.length,m=c[f]/10,x=c[f+1]/10,g=c[d]/10,p=c[d+1]/10,_=Math.hypot(g-m,p-x);if(_<12)continue;let v=(g-m)/_,y=(p-x)/_,b=-y*u,S=v*u;for(let T=8;T<_-6;T+=26){let A=m+v*T+b*4.5,M=x+y*T+S*4.5;if((A-e)**2+(M-t)**2>r*r)continue;let w=ex(A,M);if(w<.3)continue;let I=3.2+3.4*ex(M,A),z=2.4+2.2*w;o.push([A,M,I,z])}}}return o.sort((a,c)=>(a[0]-e)**2+(a[1]-t)**2-((c[0]-e)**2+(c[1]-t)**2)),o.slice(0,n.shrubs).map(([a,c,l,h])=>["shrub",a,-c,l,h])}function Jc(s){if(s=s.filter(Boolean),!s.length)return null;let e=l=>s.reduce((h,u)=>h+(u[l]?u[l].length:0),0),t=e("pos")/3,n={pos:new Float32Array(e("pos")),uv:new Float32Array(e("uv")),col:new Float32Array(e("col")),ix:t>65535?new Uint32Array(e("ix")):new Uint16Array(e("ix"))},i=s.every(l=>l.crownOffset);i&&(n.crownOffset=new Float32Array(e("crownOffset")),n.leafTone=new Float32Array(e("leafTone")));let r=[],o=0,a=0,c={pos:0,uv:0,col:0,ix:0,crownOffset:0,leafTone:0};for(let l of s){for(let h of["pos","uv","col"].concat(i?["crownOffset","leafTone"]:[]))n[h].set(l[h],c[h]),c[h]+=l[h].length;for(let h=0;h<l.ix.length;h++)n.ix[c.ix+h]=l.ix[h]+o;if(c.ix+=l.ix.length,l.ranges)for(let h=0;h<l.ranges.length;h+=3)r.push(l.ranges[h]+a,l.ranges[h+1]+a,l.ranges[h+2]);o+=l.pos.length/3,a+=l.ix.length/3}return r.length&&(n.ranges=new Uint32Array(r)),n}function ox(s){return Math.min(1,Math.max(.5,.4+.075*s))}function po(s,e,t){if(!s)return;let n=new Uint8Array(s.pos.length/3),i=s.pos,r=s.ranges||[];for(let o=0;o<r.length;o+=3){let{x:a,z:c,y:l,s:h}=e(r[o+2]);for(let u=r[o]*3;u<r[o+1]*3;u++){let f=s.ix[u];n[f]||(n[f]=1,i[3*f]=a+(i[3*f]-a)*h,i[3*f+1]=i[3*f+1]*h+l,i[3*f+2]=c+(i[3*f+2]-c)*h)}}for(let o=0;o<n.length;o++)n[o]||(i[3*o+1]+=t(i[3*o],i[3*o+2]))}function iw(s,e,t){let n=!1;for(let i=0,r=s.length-2;i<s.length;r=i,i+=2){let o=s[i],a=s[i+1],c=s[r],l=s[r+1];a>t!=l>t&&e<(c-o)*(t-a)/(l-a)+o&&(n=!n)}return n}function ax(s){let e=[],t=0;for(let n of s){let i=n[1];for(let r=0;r+3<i.length;r+=2){let o=i[r]/10,a=i[r+1]/10,c=i[r+2]/10,l=i[r+3]/10,h=Math.hypot(c-o,l-a);h<1||(t=Math.max(t,h/2),e.push({x:(o+c)/2,y:(a+l)/2,ax:o,ay:a,bx:c,by:l,len:h}))}}return{grid:op(e),reach:t}}function sw(s,e,t,n){let i=null,r=n;for(let o of ix(s.grid,e,t,n+s.reach)){let a=o.bx-o.ax,c=o.by-o.ay,l=Math.max(0,Math.min(1,((e-o.ax)*a+(t-o.ay)*c)/(o.len*o.len))),h=Math.hypot(o.ax+l*a-e,o.ay+l*c-t);h<r&&([r,i]=[h,[a/o.len,c/o.len]])}return i}function cx(s,e=100){let t=new Map;return s.forEach((n,i)=>{let r=Array.isArray(n[0])?n[0]:n,o=1/0,a=-1/0,c=1/0,l=-1/0;for(let h=0;h<r.length;h+=2)o=Math.min(o,r[h]),a=Math.max(a,r[h]),c=Math.min(c,r[h+1]),l=Math.max(l,r[h+1]);for(let h=Math.floor(o/10/e);h<=Math.floor(a/10/e);h++)for(let u=Math.floor(c/10/e);u<=Math.floor(l/10/e);u++){let f=h+"_"+u;t.has(f)||t.set(f,[]),t.get(f).push(i)}}),{cell:e,cells:t}}function lx(s,e,t,n=null){let i=[];for(let r of s){let o=r.x*10,a=r.y*10,c=null,l=t.cells.get(Math.floor(r.x/t.cell)+"_"+Math.floor(r.y/t.cell))||[];for(let d of l){let m=Array.isArray(e[d][0])?e[d][0]:e[d];if(iw(m,o,a)){for(let x=0;x<m.length;x+=2){let g=(x+2)%m.length,p=m[x],_=m[x+1],v=m[g]-p,y=m[g+1]-_,b=v*v+y*y;if(b<22500)continue;let S=Math.max(0,Math.min(1,((o-p)*v+(a-_)*y)/b)),T=Math.hypot(p+S*v-o,_+S*y-a);(!c||T<c.d)&&(c={d:T,ux:v/Math.sqrt(b),uy:y/Math.sqrt(b)})}break}}if(!c)continue;let h=n?sw(n,r.x,r.y,60):null;h&&([c.ux,c.uy]=h);let u=Math.max(2.5,Math.min(4,c.d/10*2-.3)),f=r.dbh>14?7:5.5;i.push([r.x,r.y,c.ux,c.uy,f,u])}return i}var Kc={wood:"tree trunks and branches: trunk diameter as recorded, height and branching illustrated",leaves:"tree crowns: leaf cards in the recorded species' habit, illustrated",shade:"ground shade under trees, illustrated",shrubs:"shrubs along park edges, illustrated (no record maps them)",pits:"planting pits where a recorded tree stands in a mapped sidewalk, illustrated"};function hx(s){let{THREE:e,data:t}=s,n=0,i=0,r=!1,o=[],a=null,c=null,l=null,h=null,u=null,f=null,d=null,m=()=>s.phone()?sp.phone:sp.desktop;function x(){o=nx(t.trees||[]),a=op(o),c=(t.streets&&t.streets.lawns||[]).map(F=>{let R=Array.isArray(F[0])?F[0]:F,B=1/0,U=-1/0,X=1/0,te=-1/0;for(let W=0;W<R.length;W+=2)B=Math.min(B,R[W]),U=Math.max(U,R[W]),X=Math.min(X,R[W+1]),te=Math.max(te,R[W+1]);return[B,U,X,te]}),h=ax(t.streets&&t.streets.paths||[]),l=cx(t.streets&&t.streets.walks||[])}let g=null;function p(){if(g||typeof document>"u")return g;let k=document.createElement("canvas");k.width=k.height=128;let F=k.getContext("2d");F.fillStyle="#3b2c20",F.fillRect(0,0,128,128);let R=1234567,B=()=>(R=R*1103515245+12345&2147483647)/2147483647;for(let U=0;U<900;U++){let X=30+B()*70,te=1+B()*3,W=1+B()*1.5;F.fillStyle=`rgb(${X+18|0},${X*.78|0},${X*.55|0})`,F.save(),F.translate(B()*128,B()*128),F.rotate(B()*Math.PI),F.fillRect(-te/2,-W/2,te,W),F.restore()}return g=new e.CanvasTexture(k),g.colorSpace=e.SRGBColorSpace,g.wrapS=g.wrapT=e.RepeatWrapping,g.userData={shared:!0},g}function _(k){if(!k.length)return null;let F=[],R=[],B=[],U=[],X=[],te=[1,1,1],W=[3.1,3,2.85],ie=(O,Y,ee,oe,ue,le,P,V)=>{let q=F.length/3,j=-oe,Q=ee,fe=t.terrain.surface(O,Y)+P;for(let[ge,ye]of[[-1,-1],[1,-1],[1,1],[-1,1]])F.push(O+ee*ge*ue/2+j*ye*le/2,fe,-(Y+oe*ge*ue/2+Q*ye*le/2)),B.push(ge*ue/6,ye*le/6),R.push(...V);U.push(q,q+1,q+2,q,q+2,q+3)};for(let[O,Y,ee,oe,ue,le]of k)ie(O,Y,ee,oe,ue,le,.415,te);let he=U.length;for(let[O,Y,ee,oe,ue,le]of k)ie(O,Y,ee,oe,ue+.6,le+.6,.405,W);let K=new e.BufferGeometry;K.setAttribute("position",new e.Float32BufferAttribute(F,3)),K.setAttribute("color",new e.Float32BufferAttribute(R,3)),K.setAttribute("uv",new e.Float32BufferAttribute(B,2)),K.setIndex(U),K.computeVertexNormals(),K.addGroup(0,he,0),K.addGroup(he,U.length-he,1);let ne={side:e.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2},N=new e.Mesh(K,[new e.MeshLambertMaterial({map:p(),...ne}),new e.MeshLambertMaterial({color:10131086,...ne})]);return N.name="Tree pits",N.receiveShadow=!0,N.userData.illustration=Kc.pits,N}function v(k){k&&(s.world.remove(k),k.traverse(F=>{F.geometry&&F.geometry.dispose();for(let R of[].concat(F.material||[]))R.dispose()}))}function y(){f&&f.it.return(),f=null,u&&v(u.group),u=null}let b=()=>{let k=s.get("light");return!!(k&&k.stats&&k.stats().shadows)};function*S(k,F){let R=m(),B=b(),{near:U,distant:X}=sx(a,k,F,R),te=t.streets&&t.streets.lawns||[],W=rx(te,k,F,R,c),ie={wood:[],leaves:[],shadows:[]},he={leaves:[],shadows:[]},K=(V,q)=>{for(let j of Object.keys(V))q[j]&&V[j].push(q[j])};for(let V=0;V<U.length;V+=3)K(ie,bi(Zc(e,U.slice(V,V+3),0,B))),yield;for(let V=0;V<X.length;V+=40)K(ie,bi(Zc(e,X.slice(V,V+40),0,B))),yield;for(let V=0;V<W.length;V+=40)K(he,bi(Zc(e,W.slice(V,V+40),0,B))),yield;let ne=(V,q)=>t.terrain.surface(V,q),N={};for(let V of["wood","leaves","shadows"])N[V]=Jc(ie[V]),yield;let O=V=>{let q=o[V];return{x:q.x,z:-q.y,y:ne(q.x,q.y),s:ox(q.dbh>0?q.dbh:rp)}};po(N.wood,O,(V,q)=>ne(V,-q)),yield,po(N.leaves,O,(V,q)=>ne(V,-q)),po(N.shadows,O,(V,q)=>ne(V,-q)+.42),yield;let Y={leaves:Jc(he.leaves),shadows:Jc(he.shadows)};po(Y.leaves,O,(V,q)=>ne(V,-q)+.31),po(Y.shadows,O,(V,q)=>ne(V,-q)+.42),yield;let ee=new e.Group;ee.name="trees and greenery",ee.userData.illustration="trees and greenery";let oe=new e.Group;if(N.wood&&N.leaves&&$c(e,oe,0,{castShadows:B}).finish({wood:N.wood,leaves:N.leaves,shadows:null}),Y.leaves){let V=new e.Group;$c(e,V,0,{castShadows:B}).finish({wood:null,leaves:Y.leaves,shadows:null});for(let q of V.children)q.name="Shrubs",q.userData.shrubs=!0,oe.add(q)}yield,Qg(oe);let ue=s.get("light");ue&&ue.tintTrees&&ue.tintTrees(oe);for(let V of[...oe.children])V.castShadow=B,V.receiveShadow=!0,V.userData.illustration=V.userData.shrubs?Kc.shrubs:V.material.userData.crownSun?Kc.leaves:Kc.wood,V.userData.kind="trees",V.userData.treeRanges&&V.material.alphaTest&&(V.raycast=A),ee.add(V);let le=Jc([N.shadows,Y.shadows]);if(le){let V=new e.Group;$c(e,V,0,{castShadows:!1}).finish({wood:null,leaves:null,shadows:le});for(let q of[...V.children])q.userData.illustration=Kc.shade,q.raycast=()=>{},ee.add(q)}yield;let P=_(lx(U.map(V=>o[V[5]]),t.streets&&t.streets.walks||[],l,h));P&&ee.add(P),yield;for(let V of ee.children)V.geometry.boundingSphere||V.geometry.computeBoundingSphere(),yield;return{group:ee,pits:P?P.geometry.index.count/12:0,near:U.length,distant:X.length,shrubs:W.length,shadows:B}}let T=new WeakMap;function A(k,F){let R=F.length;e.Mesh.prototype.raycast.call(this,k,F);let B=this.material.map;if(!B||!B.image||!B.image.getContext)return;T.has(B)||T.set(B,B.image.getContext("2d").getImageData(0,0,B.image.width,B.image.height).data);let U=T.get(B),{width:X,height:te}=B.image;for(let W=F.length-1;W>=R;W--){let ie=F[W].uv;if(!ie)continue;let he=Math.min(X-1,Math.max(0,Math.floor(ie.x*X))),K=Math.min(te-1,Math.max(0,Math.floor((1-ie.y)*te)));U[4*(K*X+he)+3]<255*this.material.alphaTest&&F.splice(W,1)}}let M=new e.Raycaster;function w(k,F){for(let R=0;R<F.length;R+=3)if(k>=F[R]&&k<F[R+1])return F[R+2];return-1}function I(k){let F=o[k];return F?{id:F.id,name:F.name||"Species not recorded",dbh:F.dbh,x:F.x,y:F.y,habit:F.form||"broadleaf"}:null}s.on("pick",({x:k,y:F})=>{if(!u||typeof document>"u")return;let R=s.renderer.domElement,B=R.getBoundingClientRect();M.setFromCamera(new e.Vector2((k-B.left)/B.width*2-1,-((F-B.top)/B.height)*2+1),s.camera);let U=M.intersectObjects(s.world.children,!0)[0];if(!U||U.object.userData.kind!=="trees"||!U.object.userData.treeRanges)return;let X=I(w(U.faceIndex,U.object.userData.treeRanges)),te=document.querySelector("#info");if(!X||!te)return;s.W.selected={tree:X.id};let W=ie=>String(ie).replace(/[&<>"]/g,he=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[he]);te.innerHTML=`<h2>${W(X.name)}</h2><p>City of Medford tree inventory, object ${W(X.id)}. `+(X.dbh>0?`Trunk diameter at breast height: ${W(X.dbh)} in, as recorded.`:"Trunk diameter not recorded; drawn at 11 in.")+`</p><p>Illustration: the height, branches and leaves are drawn, not recorded; the crown follows a ${W(X.habit)} habit for the species.</p>`,te.hidden=!1});function z(){if(s.state.mode!=="illustrated"||!s.ready()||!a)return;if(n<3){let U=performance.now(),X=bi(Zc(e,[[0,0,11,!1,"",0]],0,!1)),te=["wood","leaves","shadows"][n++],W=new e.Group;$c(e,W,0,{}).finish({wood:null,leaves:null,shadows:null,[te]:X[te]}),v(W),i=Math.max(i,Math.round(performance.now()-U));return}let k=s.camera.position.x,F=-s.camera.position.z;if(!f&&(!u||Math.hypot(k-u.x,F-u.y)>tx)&&(f={x:k,y:F,it:S(k,F),t0:performance.now(),work:0}),!f||r)return;let R=performance.now(),B=R+(s.phone()?3:4);for(;performance.now()<B;){let U=f.it.next();if(!U.done)continue;f.work+=performance.now()-R;let X=f,te=U.value,W=()=>{if(r=!1,f!==X)return v(te.group);let ie=u;u={x:X.x,y:X.y,group:te.group},s.world.add(te.group),ie&&v(ie.group),G(X,te)};!u&&s.renderer.compileAsync?(r=!0,s.renderer.compileAsync(te.group,s.camera,s.scene).then(W,W)):W();return}f.work+=performance.now()-R}function G(k,F){d={x:k.x,y:k.y,warmMs:i,pits:F.pits,near:F.near,distant:F.distant,shrubs:F.shrubs,shadows:F.shadows,wallMs:Math.round(performance.now()-k.t0),workMs:Math.round(k.work),triangles:F.group.children.reduce((R,B)=>R+B.geometry.index.count/3,0)},f=null,s.emit("green",d)}return s.on("layers",()=>{y(),x()}),{frame:z,mode:y,streets(){y(),x()},settled:()=>s.state.mode!=="illustrated"||!o.length||!!u&&!f&&!r,stats:()=>({...d,building:!!f,records:o.length}),record:I}}function fx(s){let{camera:e,state:t}=s,n=new Set,i={f:0,s:0,t:0},r=0,o=null,a=null,c=s.renderer.domElement;addEventListener("keydown",g=>{g.target.closest&&g.target.closest("input, select, textarea, button")||(n.add(g.code),(g.code.startsWith("Arrow")||g.code==="Space")&&g.preventDefault(),(g.code==="KeyW"||g.code==="KeyS"||g.code.startsWith("Arrow"))&&m(!1))}),addEventListener("keyup",g=>n.delete(g.code)),addEventListener("blur",()=>n.clear()),c.addEventListener("pointerdown",g=>{c.setPointerCapture(g.pointerId),o={x:g.clientX,y:g.clientY,sx:g.clientX,sy:g.clientY,moved:!1}}),c.addEventListener("pointermove",g=>{if(!o)return;let p=g.clientX-o.x,_=g.clientY-o.y;o.x=g.clientX,o.y=g.clientY,Math.hypot(g.clientX-o.sx,g.clientY-o.sy)>6&&(o.moved=!0),e.rotation.y+=p*.004,r=Math.max(-1.2,Math.min(1.2,r+_*.004)),e.rotation.x=r,l()}),c.addEventListener("pointerup",g=>{o&&!o.moved&&s.emit("pick",{x:g.clientX,y:g.clientY}),o=null}),c.addEventListener("pointercancel",()=>o=null);for(let g of document.querySelectorAll("[data-pad]")){let[p,_]=g.dataset.pad.split(":"),v=b=>{b.preventDefault(),i[p]=Number(_),p==="f"&&m(!1)},y=()=>i[p]=0;g.addEventListener("pointerdown",v),g.addEventListener("pointerup",y),g.addEventListener("pointerleave",y),g.addEventListener("pointercancel",y)}function l(){t.heading=(-e.rotation.y*180/Math.PI%360+360)%360,s.save()}function h(g,p){e.position.set(g,s.data.terrain.surface(g,p)+5.5,-p),t.x=g,t.y=p,s.save()}function u(g,p,_){e.rotation.y=-_*Math.PI/180,r=0,e.rotation.x=0,t.heading=_,a=null,h(g,p)}let f=(g,p)=>s.get("buildings").near(g,p,60),d=(g,p)=>!!ao(g,p,0,f(g,p));function m(g){let p=s.data.nav;if(!g||!p){a&&s.emit("walking",!1),a=null;return}let _=t.heading*Math.PI/180,v=p.nearest(t.x,t.y,{dx:Math.sin(_),dy:Math.cos(_)});v&&(a={pos:v},s.emit("walking",!0))}function x(g){let p=n.has("ShiftLeft")||n.has("ShiftRight")?4:1,_=(n.has("KeyW")||n.has("ArrowUp")?1:0)-(n.has("KeyS")||n.has("ArrowDown")?1:0)+i.f,v=(n.has("KeyD")?1:0)-(n.has("KeyA")?1:0)+i.s,y=(n.has("ArrowLeft")||n.has("KeyQ")?1:0)-(n.has("ArrowRight")||n.has("KeyE")?1:0)+i.t;if(y&&(e.rotation.y+=y*g*1.4,l()),a&&s.data.nav){let b=s.data.nav;a.pos=b.advance(a.pos,7*p*g);let S=b.sample(a.pos);if(Number.isFinite(S.x)){if(S.dx||S.dy){let T=Math.atan2(S.dx,S.dy),A=t.heading*Math.PI/180,M=Math.atan2(Math.sin(T-A),Math.cos(T-A));e.rotation.y=-(A+M*Math.min(1,g*3)),l()}h(S.x,S.y),s.emit("moved")}}else if(_||v){let b=7*p*g,S=e.rotation.y,T=-Math.sin(S),A=-Math.cos(S),M=(T*_-A*v)*b,w=-(A*_+T*v)*b,I=e.position.x,z=-e.position.z,[G,k]=eg(I,z,M,w,1,f(I,z));h(G,k),s.emit("moved")}e.position.y=s.data.terrain.surface(e.position.x,-e.position.z)+5.5}return{goTo:u,frame:x,inside:d,walking:()=>!!a,setWalking:m}}function dx(s){let{THREE:e,data:t}=s,n=null;return s.on("layers",()=>{n&&s.world.remove(n),n=null}),{tile(i){if(s.state.mode!=="illustrated")return null;let r=i.items.filter(a=>a.layer==="osm:signals").map(a=>[a.f.g[0]/10,a.f.g[1]/10]).filter(([a,c])=>lo(...co(a,c))===i.key),o=og(e,r,t.terrain.surface);return o&&o.traverse(a=>a.castShadow=!0),o},frame(){n||!s.ready()||!t.stations.length||(n=rg(e,t.stations,t.terrain.surface),s.world.add(n))}}}var px="../map/",wt=s=>document.querySelector(s),Cn=s=>String(s).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]);function mx(s){let{THREE:e,camera:t,state:n,data:i}=s,r=new e.Raycaster;function o(){let _=i.manifest,v=wt("#place");v.innerHTML='<option value="">Go to a place\u2026</option>'+_.places.map(b=>`<option value="${b.key}">${Cn(b.name)}</option>`).join(""),v.addEventListener("change",()=>{let b=_.places.find(S=>S.key===v.value);b&&s.get("movement").goTo(b.point[0]/10,b.point[1]/10,0),v.value="",v.blur()}),wt("#mode").addEventListener("click",()=>s.setMode(n.mode==="geometry"?"illustrated":"geometry")),wt("#city").addEventListener("change",b=>s.setCity(b.target.checked));let y=wt("#walk");y&&y.addEventListener("click",()=>{let b=s.get("movement");b.setWalking(!b.walking()),y.blur()}),s.on("walking",b=>y&&y.setAttribute("aria-pressed",String(b))),wt("#info").addEventListener("click",b=>{b.target.matches(".close")&&(wt("#info").hidden=!0)}),s.on("pick",({x:b,y:S})=>m(b,S))}function a(){let _=s.style();document.body.dataset.mode=_.name,wt("#mode").setAttribute("aria-pressed",String(_.name==="geometry")),wt("#mode").textContent=_.name==="geometry"?"Geometry only: on":"Geometry only: off";let v=wt("#illustration");v.hidden=_.name!=="illustrated",v.textContent="Illustrated: the sky, light, surfaces, street widths, kerbs, wall colours, windows, posts and trees are illustration, not records. The legend lists each one. Turn on Geometry only to see the records alone.",l()}function c(){let _=i.manifest,v=n.city&&_.city;wt("#credits").innerHTML=`<span>Map data <a href="${_.osm.copyright_url}">${_.osm.attribution}</a>, ODbL, extract ${_.osm.extract_timestamp.slice(0,10)}</span><span>Structures and parcels: MassGIS</span><span>Terrain: USGS 3DEP</span><span>Transit: MBTA feed, approximate</span>`+(v?`<span class="notice">${_.city.notice}. Credit: ${_.city.credit}</span>`:`<span>City of Medford layers ${_.city?"off":"not in this build"}</span>`),wt("#city").checked=!!v,wt("#city").disabled=!_.city,wt("#city-label").title=_.city?_.city.notice:"This build has no City of Medford layer (--no-city)."}function l(){let _=s.style(),v=new Map;for(let b of _.passes)b.source==="City"&&!(n.city&&i.manifest.city)||(v.has(b.source)||v.set(b.source,[]),v.get(b.source).push(`<i style="background:${b.color}"></i>${b.layer.split(":")[1]}${b.illustration?" *":""}`));let y=[`<li><b>${Yd.MassGIS}</b><span><i style="background:${_.building.wall||_.building.walls[0]}"></i>structure: a box to its City height<i style="background:${_.building.slab};border:2px solid ${_.building.slabEdge}"></i>structure with no height mapped: a pale 1.5 ft marker with a dark outline. It is not a low building; its height is unknown.</span></li>`];n.city&&i.manifest.city&&y.push(`<li><b>Bridges</b><span><i style="background:${_.name==="geometry"?"#0d4f6b88":"#8d8a84"};border:2px solid #0d4f6b"></i>City bridge outline, drawn on the ground with a dark blue edge. The deck height is not mapped.</span></li>`),_.name==="illustrated"&&y.push("<li><b>Street section *</b><span>Near you: asphalt on OpenStreetMap street centerlines widened to their mapped width or a class default, City sidewalk and driveway outlines raised as paving, City paint lines, and stone kerbs where a City sidewalk edge faces a street. Medford maps no road edges or kerb lines, so both are drawn as illustration.</span></li>");for(let[b,S]of v)y.push(`<li><b>${Yd[b]}</b><span>${S.join("")}</span></li>`);wt("#legend-list").innerHTML=y.join("")+(_.name==="illustrated"?`<li class="note">* illustration: ${_.illustrations.join(", ")}.</li>`:"")}let h=0;function u(_){if(_-h<500)return;h=_;let v=s.get("buildings").count(),y=kc(s.W.frameTimes.slice(-240)),b=s.W.loading;wt("#status").textContent=`${v.toLocaleString()} of ${i.manifest.counts.buildings.toLocaleString()} structures in view range`+(b>0?` \xB7 loading ${b} tiles`:"")+(y.median?` \xB7 ${y.median} ms a frame`:"")}function f(_){let v=i.manifest,y=_.height!==null?`${_.height.toFixed(1)} ft<br><small>Basis: ${Cn(v.city.heights.basis)}. Unit not stated by the City; read as feet.</small>`:`Height not recorded. Drawn as a ${1.5.toFixed(1)} ft marker. No height is invented.`;wt("#info").innerHTML=`<h2>Structure ${Cn(_.struct)}</h2><dl>
      <dt>Snapshot and row</dt><dd>${Cn(v.snapshot)}, row ${_.row}</dd>
      <dt>Outline</dt><dd>${Cn(_.type)}, traced from ${Cn(_.imagery||"imagery not stated")} (${Cn(_.imageryDate||"no year")})</dd>
      <dt>Height</dt><dd>${y}</dd></dl>
      <p class="links"><a href="${px}#struct=${encodeURIComponent(_.struct)}">Open in the parcel map</a></p>
      <p class="small">Outline: MassGIS Building Structures. The imagery year is when the picture was taken, not when the building was built.</p>`,wt("#info").hidden=!1}function d(_,v,y){let S=K0({p:y.userData.parcels||[]},_*10,v*10).map(T=>`<li><b>${Cn(T[0])}</b>${T[1]?" \xB7 "+Cn(T[1]):""}${T[2]?" \xB7 "+Cn(T[2]):""} <a href="${px}#lot=${encodeURIComponent(T[0])}">Open in the parcel map</a></li>`);wt("#info").innerHTML=`<h2>Ground</h2><dl><dt>Point</dt><dd>${_.toFixed(1)} ft east, ${v.toFixed(1)} ft north of the Medford origin;
      ground ${i.terrain.surface(_,v).toFixed(1)} ft NAVD88 (USGS 3DEP)</dd>
      <dt>Parcel LOC_ID</dt><dd>${S.length?`<ul>${S.join("")}</ul>`:"No MassGIS parcel here (street, water or outside the town)."}</dd></dl>
      <p class="small">Parcel lines are for planning, not legal or surveyed boundaries.</p>`,wt("#info").hidden=!1}function m(_,v){let y=s.renderer.domElement,b=y.getBoundingClientRect();r.setFromCamera(new e.Vector2((_-b.left)/b.width*2-1,-((v-b.top)/b.height)*2+1),t);let S=r.intersectObjects(s.world.children,!0)[0];if(!S)return wt("#info").hidden=!0;let T=S.object.userData;if(T.kind==="structures"){let A=0,M=T.starts.length-1;for(;A<M;){let w=A+M+1>>1;T.starts[w]<=S.faceIndex?A=w:M=w-1}s.W.selected=T.records[A],f(T.records[A])}else T.kind==="ground"?(s.W.selected={ground:[S.point.x,-S.point.z]},d(S.point.x,-S.point.z,S.object)):T.kind==="station"&&(wt("#info").innerHTML=`<h2>${Cn(T.station.name)} station</h2><p>MBTA schedule feed station point, approximate. Routes: ${Cn(T.station.routes.join(", "))}.</p>`,wt("#info").hidden=!1)}let x="",g=null;function p(){let _=wt("#overview");if(!_||!i.boundary||_.offsetWidth===0)return;let v=t.position.x,y=-t.position.z,b=Math.round(v/4)+","+Math.round(y/4)+","+Math.round(n.heading/3)+","+_.offsetWidth;if(b===x)return;x=b;let S=_.offsetWidth*Math.min(devicePixelRatio,2);_.width!==S&&(_.width=_.height=S);let T=_.getContext("2d");if(!g){let W=1/0,ie=1/0,he=-1/0,K=-1/0;for(let ne of i.boundary)for(let N=0;N<ne.length;N+=2)W=Math.min(W,ne[N]),he=Math.max(he,ne[N]),ie=Math.min(ie,ne[N+1]),K=Math.max(K,ne[N+1]);g=[W/10,ie/10,he/10,K/10]}let[A,M,w,I]=g,z=S*.06,G=(S-2*z)/Math.max(w-A,I-M),k=z+(S-2*z-(w-A)*G)/2,F=z+(S-2*z-(I-M)*G)/2,R=(W,ie)=>[k+(W-A)*G,S-F-(ie-M)*G];T.clearRect(0,0,S,S),T.beginPath();for(let W of i.boundary){for(let ie=0;ie<W.length;ie+=2)T[ie?"lineTo":"moveTo"](...R(W[ie]/10,W[ie+1]/10));T.closePath()}T.fillStyle="#f3efe3",T.fill("evenodd"),T.lineWidth=S/120,T.strokeStyle="#c8571a",T.stroke(),T.fillStyle="#263752";for(let W of i.manifest.places){let[ie,he]=R(W.point[0]/10,W.point[1]/10);T.fillRect(ie-S/140,he-S/140,S/70,S/70)}let[B,U]=R(v,y),X=n.heading*Math.PI/180,te=S/9;T.beginPath(),T.moveTo(B,U),T.arc(B,U,te,X-Math.PI/2-.5,X-Math.PI/2+.5),T.closePath(),T.fillStyle="#176e7b66",T.fill(),T.beginPath(),T.arc(B,U,S/40,0,Math.PI*2),T.fillStyle="#176e7b",T.fill(),T.lineWidth=S/100,T.strokeStyle="#fff",T.stroke()}return{wire:o,mode:a,credits:c,legend:l,pick:m,frame(_,v){p(),u(v)}}}var jc=s=>document.querySelector(s),lp=()=>Math.min(innerWidth,innerHeight)<640||matchMedia("(pointer: coarse)").matches,Qe={state:null,workTimes:[],buildTimes:[],frameTimes:[],tiles:new Map,ready:!1,loading:-1};window.medfordWalk=Qe;var Qc=new Bc({canvas:jc("#scene"),antialias:!lp(),powerPreference:"high-performance"});Qc.setPixelRatio(Math.min(devicePixelRatio,lp()?1.5:2));var Iu=new vs,Hs=new Et(70,1,.5,4200);Hs.rotation.order="YXZ";var el=new wn;el.name="world";Iu.add(el);var Cu=new Map,it={},gx=0,tt={THREE:Vn,renderer:Qc,scene:Iu,camera:Hs,world:el,W:Qe,phone:lp,state:null,style:()=>ng[tt.state.mode],ready:()=>Qe.ready,on(s,e){Cu.has(s)||Cu.set(s,[]),Cu.get(s).push(e)},emit(s,e){for(let t of Cu.get(s)||[])t(e)},get:s=>it[s],save(){clearTimeout(gx),gx=setTimeout(()=>history.replaceState(null,"",location.pathname+$0(tt.state)),150)},setMode:_x,setCity:bx},Si=tt.data=pg(tt);function xx(s){s.traverse(e=>{e.userData.dispose&&e.userData.dispose(),e.geometry&&e.geometry.dispose();let t=Array.isArray(e.material)?e.material:e.material?[e.material]:[];for(let n of t)n.userData.shared||(n.map&&n.map.dispose(),n.dispose())})}function yx(s){let e=Qe.tiles.get(s);e&&(el.remove(e.group),xx(e.group),Qe.tiles.delete(s),tt.emit("untile",s))}function vx(){for(let s of[...Qe.tiles.keys()])yx(s)}async function rw(s){let e=tt.state.mode,t=await Si.walkTile(s.key);if(tt.state.mode!==e||!Qe.ready)return;let n=performance.now(),i={...s,data:t,items:Si.items.get(s.key)||[]},r=Qe.tiles.get(s.key),o=r?r.group:new wn;o.name="tile "+s.key;let a=r?r.parts:{};for(let[c,l]of Object.entries(it))!l.tile||r&&c!=="ground"||(a[c]&&(o.remove(a[c]),xx(a[c])),a[c]=l.tile(i)||null,a[c]&&o.add(a[c]));r||el.add(o),Qe.tiles.set(s.key,{group:o,parts:a,level:s.level,data:t}),Qe.buildTimes.push({key:s.key,level:s.level,ms:+(performance.now()-n).toFixed(1)}),tt.emit("tile",s.key)}var ap=!1;async function ow(){if(ap||!Qe.ready)return;let s=Hs.position.x,e=-Hs.position.z,{wanted:t,drop:n}=Si.plan(s,e,tt.state.mode,Qe.tiles.keys());for(let r of n)yx(r);let i=t.find(r=>!Qe.tiles.has(r.key)||Qe.tiles.get(r.key).level!==r.level&&(r.level>Qe.tiles.get(r.key).level||r.d>500));if(Qe.loading=t.filter(r=>!Qe.tiles.has(r.key)).length,!!i){ap=!0;try{await rw(i)}finally{ap=!1}}}function _x(s){if(tt.state.mode!==s){tt.state.mode=s,vx();for(let e of Object.values(it))e.mode&&e.mode();tt.save()}}async function bx(s){tt.state.city=s&&!!Si.manifest.city,vx(),Qe.ready=!1,Qe.loading=-1,await Si.loadLayers(tt.state.city),tt.emit("layers");for(let e of Object.values(it))e.streets&&e.streets();Qe.ready=!0,it.ui.credits(),it.ui.legend(),tt.save()}var cp=performance.now();function Mx(s){let e=Math.min(.1,(s-cp)/1e3);Qe.ready&&Qe.frameTimes.push(s-cp),Qe.frameTimes.length>2e3&&Qe.frameTimes.splice(0,1e3),cp=s;for(let t of Object.values(it))t.frame&&t.frame(e,s);ow(),it.light.render(),Qe.ready&&Qe.workTimes.push(performance.now()-s),Qe.workTimes.length>2e3&&Qe.workTimes.splice(0,1e3),requestAnimationFrame(Mx)}function Ru(){let s=document.documentElement.style;s.setProperty("--bar",jc(".bar").offsetHeight+"px"),s.setProperty("--foot",jc(".foot").offsetHeight+"px"),Qc.setSize(innerWidth,innerHeight,!1),Hs.aspect=innerWidth/innerHeight,Hs.updateProjectionMatrix()}addEventListener("resize",Ru);window.ResizeObserver&&new ResizeObserver(()=>Ru()).observe(document.querySelector(".foot"));Qe.stats=()=>({mode:tt.state.mode,city:tt.state.city,tiles:Qe.tiles.size,loading:Qe.loading,structures:it.buildings.count(),settled:Qe.ready&&Qe.loading===0&&it.ground.settled()&&(!it.green.settled||it.green.settled()),green:it.green.stats?it.green.stats():null,block:it.ground.stats().block,light:it.light.stats(),illustrations:ag(Iu),frame:kc(Qe.frameTimes.slice(-300)),work:kc(Qe.workTimes.slice(-300)),calls:Qc.info.render.calls,triangles:Qc.info.render.triangles});Object.assign(Qe,{setMode:_x,setCity:bx,camera:Hs,scene:Iu,ctx:tt,modules:it,goTo:(s,e,t)=>it.movement.goTo(s,e,t),pick:(s,e)=>it.ui.pick(s,e),inside:(s,e)=>it.movement.inside(s,e),nearbyStructures:(s,e)=>it.buildings.near(s,e,60)});async function aw(){Ru(),await Si.load();let s=Si.manifest;Qe.manifest=s,Qe.ground=Si.terrain,tt.state=Qe.state=qd(location.search,location.hash,s.places,s.start),s.city||(tt.state.city=!1),it.movement=fx(tt),it.ground=Xg(tt),it.buildings=qg(tt),it.green=hx(tt),it.life=dx(tt),it.ui=mx(tt),it.light=$g(tt),it.ui.wire(),addEventListener("hashchange",()=>{let e=qd(location.search,location.hash,s.places,s.start);(Math.hypot(e.x-tt.state.x,e.y-tt.state.y)>1||Math.abs(e.heading-tt.state.heading)>1)&&it.movement.goTo(e.x,e.y,e.heading)}),it.movement.goTo(tt.state.x,tt.state.y,tt.state.heading);for(let e of Object.values(it))e.mode&&e.mode();it.ui.credits(),requestAnimationFrame(Mx),await Si.loadLayers(tt.state.city),tt.emit("layers"),Qe.ready=!0,it.ui.credits(),it.ui.legend(),Ru(),jc("#loading").hidden=!0}aw().catch(s=>{jc("#loading").textContent="The walk could not load: "+s.message,console.error(s)});})();
