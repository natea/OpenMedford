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
(()=>{var ny=Object.defineProperty;var iy=(s,t)=>{for(var e in t)ny(s,e,{get:t[e],enumerable:!0})};var Xn={};iy(Xn,{ACESFilmicToneMapping:()=>cd,AddEquation:()=>vi,AddOperation:()=>rd,AdditiveAnimationBlendMode:()=>du,AdditiveBlending:()=>nu,AgXToneMapping:()=>ud,AlphaFormat:()=>hu,AlwaysCompare:()=>Ad,AlwaysDepth:()=>el,AlwaysStencilFunc:()=>Zc,AmbientLight:()=>Ga,AnimationAction:()=>Qa,AnimationClip:()=>Zi,AnimationLoader:()=>fh,AnimationMixer:()=>Th,AnimationObjectGroup:()=>wh,AnimationUtils:()=>uh,ArcCurve:()=>la,ArrayCamera:()=>$a,ArrowHelper:()=>$h,AttachedBindMode:()=>Yc,Audio:()=>Ka,AudioAnalyser:()=>Sh,AudioContext:()=>jr,AudioListener:()=>Mh,AudioLoader:()=>vh,AxesHelper:()=>Jh,BackSide:()=>Te,BasicDepthPacking:()=>xd,BasicShadowMap:()=>Um,BatchedMesh:()=>ta,Bone:()=>Pr,BooleanKeyframeTrack:()=>ti,Box2:()=>Nh,Box3:()=>Be,Box3Helper:()=>Yh,BoxGeometry:()=>zi,BoxHelper:()=>qh,BufferAttribute:()=>se,BufferGeometry:()=>qt,BufferGeometryLoader:()=>Za,ByteType:()=>ou,Cache:()=>zn,Camera:()=>bs,CameraHelper:()=>Xh,CanvasTexture:()=>Dr,CapsuleGeometry:()=>sa,CatmullRomCurve3:()=>ca,CineonToneMapping:()=>ld,CircleGeometry:()=>ra,ClampToEdgeWrapping:()=>on,Clock:()=>Ja,Color:()=>_t,ColorKeyframeTrack:()=>$r,ColorManagement:()=>ie,CompressedArrayTexture:()=>lh,CompressedCubeTexture:()=>ch,CompressedTexture:()=>As,CompressedTextureLoader:()=>dh,ConeGeometry:()=>Br,ConstantAlphaFactor:()=>nd,ConstantColorFactor:()=>td,Controls:()=>jh,CubeCamera:()=>Wo,CubeReflectionMapping:()=>si,CubeRefractionMapping:()=>Si,CubeTexture:()=>Vi,CubeTextureLoader:()=>ph,CubeUVReflectionMapping:()=>Ls,CubicBezierCurve:()=>Or,CubicBezierCurve3:()=>ha,CubicInterpolant:()=>Ua,CullFaceBack:()=>tu,CullFaceFront:()=>Of,CullFaceFrontBack:()=>Dm,CullFaceNone:()=>Bf,Curve:()=>pn,CurvePath:()=>fa,CustomBlending:()=>zf,CustomToneMapping:()=>hd,CylinderGeometry:()=>Nr,Cylindrical:()=>Uh,Data3DTexture:()=>_s,DataArrayTexture:()=>vs,DataTexture:()=>He,DataTextureLoader:()=>mh,DataUtils:()=>Kc,DecrementStencilOp:()=>Zm,DecrementWrapStencilOp:()=>Jm,DefaultLoadingManager:()=>Ud,DepthFormat:()=>gs,DepthStencilFormat:()=>Bs,DepthTexture:()=>Ur,DetachedBindMode:()=>dd,DirectionalLight:()=>Va,DirectionalLightHelper:()=>Wh,DiscreteInterpolant:()=>Fa,DodecahedronGeometry:()=>oa,DoubleSide:()=>qe,DstAlphaFactor:()=>$f,DstColorFactor:()=>Kf,DynamicCopyUsage:()=>u0,DynamicDrawUsage:()=>r0,DynamicReadUsage:()=>l0,EdgesGeometry:()=>aa,EllipseCurve:()=>Es,EqualCompare:()=>bd,EqualDepth:()=>il,EqualStencilFunc:()=>t0,EquirectangularReflectionMapping:()=>to,EquirectangularRefractionMapping:()=>eo,Euler:()=>dn,EventDispatcher:()=>Mn,ExternalTexture:()=>Fr,ExtrudeGeometry:()=>ga,FileLoader:()=>Ln,Float16BufferAttribute:()=>ih,Float32BufferAttribute:()=>Ct,FloatType:()=>an,Fog:()=>Yo,FogExp2:()=>qo,FramebufferTexture:()=>ah,FrontSide:()=>Qn,Frustum:()=>Mi,FrustumArray:()=>Qo,GLBufferAttribute:()=>Ih,GLSL1:()=>d0,GLSL3:()=>mu,GreaterCompare:()=>Sd,GreaterDepth:()=>rl,GreaterEqualCompare:()=>Td,GreaterEqualDepth:()=>sl,GreaterEqualStencilFunc:()=>s0,GreaterStencilFunc:()=>n0,GridHelper:()=>Gh,Group:()=>Rn,HalfFloatType:()=>Fs,HemisphereLight:()=>Ba,HemisphereLightHelper:()=>Vh,IcosahedronGeometry:()=>xa,ImageBitmapLoader:()=>yh,ImageLoader:()=>$i,ImageUtils:()=>Ho,IncrementStencilOp:()=>Ym,IncrementWrapStencilOp:()=>$m,InstancedBufferAttribute:()=>wn,InstancedBufferGeometry:()=>Ya,InstancedInterleavedBuffer:()=>Rh,InstancedMesh:()=>jo,Int16BufferAttribute:()=>eh,Int32BufferAttribute:()=>nh,Int8BufferAttribute:()=>jc,IntType:()=>ll,InterleavedBuffer:()=>Ts,InterleavedBufferAttribute:()=>Gi,Interpolant:()=>Wi,InterpolateDiscrete:()=>Mr,InterpolateLinear:()=>Go,InterpolateSmooth:()=>No,InterpolationSamplingMode:()=>g0,InterpolationSamplingType:()=>m0,InvertStencilOp:()=>Km,KeepStencilOp:()=>Ui,KeyframeTrack:()=>ln,LOD:()=>$o,LatheGeometry:()=>ya,Layers:()=>Ms,LessCompare:()=>Md,LessDepth:()=>nl,LessEqualCompare:()=>pu,LessEqualDepth:()=>Oi,LessEqualStencilFunc:()=>e0,LessStencilFunc:()=>Qm,Light:()=>Gn,LightProbe:()=>Xa,Line:()=>Vn,Line3:()=>Bh,LineBasicMaterial:()=>Xe,LineCurve:()=>kr,LineCurve3:()=>ua,LineDashedMaterial:()=>Da,LineLoop:()=>ea,LineSegments:()=>Tn,LinearFilter:()=>_e,LinearInterpolant:()=>Zr,LinearMipMapLinearFilter:()=>Om,LinearMipMapNearestFilter:()=>Bm,LinearMipmapLinearFilter:()=>tn,LinearMipmapNearestFilter:()=>no,LinearSRGBColorSpace:()=>ki,LinearToneMapping:()=>od,LinearTransfer:()=>Sr,Loader:()=>Ze,LoaderUtils:()=>Kr,LoadingManager:()=>Jr,LoopOnce:()=>pd,LoopPingPong:()=>gd,LoopRepeat:()=>md,MOUSE:()=>Pm,Material:()=>Oe,MaterialLoader:()=>qa,MathUtils:()=>lo,Matrix2:()=>Fh,Matrix3:()=>Zt,Matrix4:()=>Gt,MaxEquation:()=>Wf,Mesh:()=>de,MeshBasicMaterial:()=>Sn,MeshDepthMaterial:()=>qr,MeshDistanceMaterial:()=>Yr,MeshLambertMaterial:()=>Pn,MeshMatcapMaterial:()=>La,MeshNormalMaterial:()=>Pa,MeshPhongMaterial:()=>Ra,MeshPhysicalMaterial:()=>Ca,MeshStandardMaterial:()=>Xr,MeshToonMaterial:()=>Ia,MinEquation:()=>Hf,MirroredRepeatWrapping:()=>_r,MixOperation:()=>sd,MultiplyBlending:()=>su,MultiplyOperation:()=>Qr,NearestFilter:()=>We,NearestMipMapLinearFilter:()=>Nm,NearestMipMapNearestFilter:()=>Fm,NearestMipmapLinearFilter:()=>Ds,NearestMipmapNearestFilter:()=>ru,NeutralToneMapping:()=>fd,NeverCompare:()=>_d,NeverDepth:()=>tl,NeverStencilFunc:()=>jm,NoBlending:()=>ni,NoColorSpace:()=>oi,NoToneMapping:()=>ii,NormalAnimationBlendMode:()=>Gl,NormalBlending:()=>Bi,NotEqualCompare:()=>wd,NotEqualDepth:()=>ol,NotEqualStencilFunc:()=>i0,NumberKeyframeTrack:()=>Xi,Object3D:()=>ae,ObjectLoader:()=>xh,ObjectSpaceNormalMap:()=>vd,OctahedronGeometry:()=>Wr,OneFactor:()=>qf,OneMinusConstantAlphaFactor:()=>id,OneMinusConstantColorFactor:()=>ed,OneMinusDstAlphaFactor:()=>Jf,OneMinusDstColorFactor:()=>jf,OneMinusSrcAlphaFactor:()=>Vo,OneMinusSrcColorFactor:()=>Zf,OrthographicCamera:()=>Ps,PCFShadowMap:()=>eu,PCFSoftShadowMap:()=>kf,PMREMGenerator:()=>Wl,Path:()=>Cs,PerspectiveCamera:()=>Ie,Plane:()=>Bn,PlaneGeometry:()=>Is,PlaneHelper:()=>Zh,PointLight:()=>za,PointLightHelper:()=>zh,Points:()=>na,PointsMaterial:()=>Lr,PolarGridHelper:()=>Hh,PolyhedronGeometry:()=>bi,PositionalAudio:()=>bh,PropertyBinding:()=>ue,PropertyMixer:()=>ja,QuadraticBezierCurve:()=>zr,QuadraticBezierCurve3:()=>Vr,Quaternion:()=>Ye,QuaternionKeyframeTrack:()=>qi,QuaternionLinearInterpolant:()=>Na,RED_GREEN_RGTC2_Format:()=>zl,RED_RGTC1_Format:()=>Ol,REVISION:()=>Nf,RGBADepthPacking:()=>yd,RGBAFormat:()=>Qe,RGBAIntegerFormat:()=>dl,RGBA_ASTC_10x10_Format:()=>Ll,RGBA_ASTC_10x5_Format:()=>Rl,RGBA_ASTC_10x6_Format:()=>Il,RGBA_ASTC_10x8_Format:()=>Pl,RGBA_ASTC_12x10_Format:()=>Dl,RGBA_ASTC_12x12_Format:()=>Ul,RGBA_ASTC_4x4_Format:()=>Ml,RGBA_ASTC_5x4_Format:()=>bl,RGBA_ASTC_5x5_Format:()=>Sl,RGBA_ASTC_6x5_Format:()=>wl,RGBA_ASTC_6x6_Format:()=>Tl,RGBA_ASTC_8x5_Format:()=>Al,RGBA_ASTC_8x6_Format:()=>El,RGBA_ASTC_8x8_Format:()=>Cl,RGBA_BPTC_Format:()=>Fl,RGBA_ETC2_EAC_Format:()=>_l,RGBA_PVRTC_2BPPV1_Format:()=>xl,RGBA_PVRTC_4BPPV1_Format:()=>gl,RGBA_S3TC_DXT1_Format:()=>ro,RGBA_S3TC_DXT3_Format:()=>oo,RGBA_S3TC_DXT5_Format:()=>ao,RGBDepthPacking:()=>Hm,RGBFormat:()=>uu,RGBIntegerFormat:()=>km,RGB_BPTC_SIGNED_Format:()=>Nl,RGB_BPTC_UNSIGNED_Format:()=>Bl,RGB_ETC1_Format:()=>yl,RGB_ETC2_Format:()=>vl,RGB_PVRTC_2BPPV1_Format:()=>ml,RGB_PVRTC_4BPPV1_Format:()=>pl,RGB_S3TC_DXT1_Format:()=>so,RGDepthPacking:()=>Wm,RGFormat:()=>fu,RGIntegerFormat:()=>fl,RawShaderMaterial:()=>Ea,Ray:()=>_i,Raycaster:()=>Ph,RectAreaLight:()=>Ha,RedFormat:()=>ul,RedIntegerFormat:()=>io,ReinhardToneMapping:()=>ad,RenderTarget:()=>Er,RenderTarget3D:()=>Ah,RepeatWrapping:()=>_n,ReplaceStencilOp:()=>qm,ReverseSubtractEquation:()=>Gf,RingGeometry:()=>va,SIGNED_RED_GREEN_RGTC2_Format:()=>Vl,SIGNED_RED_RGTC1_Format:()=>kl,SRGBColorSpace:()=>Ue,SRGBTransfer:()=>fe,Scene:()=>ws,ShaderChunk:()=>jt,ShaderLib:()=>Wn,ShaderMaterial:()=>ke,ShadowMaterial:()=>Aa,Shape:()=>jn,ShapeGeometry:()=>_a,ShapePath:()=>Kh,ShapeUtils:()=>In,ShortType:()=>au,Skeleton:()=>Ko,SkeletonHelper:()=>kh,SkinnedMesh:()=>Jo,Source:()=>kn,Sphere:()=>Fe,SphereGeometry:()=>Hi,Spherical:()=>Dh,SphericalHarmonics3:()=>Wa,SplineCurve:()=>Gr,SpotLight:()=>ka,SpotLightHelper:()=>Oh,Sprite:()=>Zo,SpriteMaterial:()=>Ir,SrcAlphaFactor:()=>zo,SrcAlphaSaturateFactor:()=>Qf,SrcColorFactor:()=>Yf,StaticCopyUsage:()=>h0,StaticDrawUsage:()=>wr,StaticReadUsage:()=>a0,StereoCamera:()=>_h,StreamCopyUsage:()=>f0,StreamDrawUsage:()=>o0,StreamReadUsage:()=>c0,StringKeyframeTrack:()=>ei,SubtractEquation:()=>Vf,SubtractiveBlending:()=>iu,TOUCH:()=>Lm,TangentSpaceNormalMap:()=>wi,TetrahedronGeometry:()=>Ma,Texture:()=>Le,TextureLoader:()=>gh,TextureUtils:()=>Qh,Timer:()=>Lh,TimestampQuery:()=>p0,TorusGeometry:()=>ba,TorusKnotGeometry:()=>Sa,Triangle:()=>On,TriangleFanDrawMode:()=>Gm,TriangleStripDrawMode:()=>Vm,TrianglesDrawMode:()=>zm,TubeGeometry:()=>wa,UVMapping:()=>al,Uint16BufferAttribute:()=>Cr,Uint32BufferAttribute:()=>Rr,Uint8BufferAttribute:()=>Qc,Uint8ClampedBufferAttribute:()=>th,Uniform:()=>Eh,UniformsGroup:()=>Ch,UniformsLib:()=>Et,UniformsUtils:()=>Pd,UnsignedByteType:()=>Dn,UnsignedInt101111Type:()=>cu,UnsignedInt248Type:()=>Ns,UnsignedInt5999Type:()=>lu,UnsignedIntType:()=>ri,UnsignedShort4444Type:()=>cl,UnsignedShort5551Type:()=>hl,UnsignedShortType:()=>Us,VSMShadowMap:()=>Hn,Vector2:()=>mt,Vector3:()=>F,Vector4:()=>re,VectorKeyframeTrack:()=>Yi,VideoFrameTexture:()=>oh,VideoTexture:()=>ia,WebGL3DRenderTarget:()=>Jc,WebGLArrayRenderTarget:()=>$c,WebGLCoordinateSystem:()=>fn,WebGLCubeRenderTarget:()=>Xo,WebGLRenderTarget:()=>bn,WebGLRenderer:()=>Xl,WebGLUtils:()=>eg,WebGPUCoordinateSystem:()=>xs,WebXRController:()=>Ss,WireframeGeometry:()=>Ta,WrapAroundEnding:()=>br,ZeroCurvatureEnding:()=>Fi,ZeroFactor:()=>Xf,ZeroSlopeEnding:()=>Ni,ZeroStencilOp:()=>Xm,createCanvasElement:()=>Rd});var Nf="180",Pm={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Lm={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Bf=0,tu=1,Of=2,Dm=3,Um=0,eu=1,kf=2,Hn=3,Qn=0,Te=1,qe=2,ni=0,Bi=1,nu=2,iu=3,su=4,zf=5,vi=100,Vf=101,Gf=102,Hf=103,Wf=104,Xf=200,qf=201,Yf=202,Zf=203,zo=204,Vo=205,$f=206,Jf=207,Kf=208,jf=209,Qf=210,td=211,ed=212,nd=213,id=214,tl=0,el=1,nl=2,Oi=3,il=4,sl=5,rl=6,ol=7,Qr=0,sd=1,rd=2,ii=0,od=1,ad=2,ld=3,cd=4,hd=5,ud=6,fd=7,Yc="attached",dd="detached",al=300,si=301,Si=302,to=303,eo=304,Ls=306,_n=1e3,on=1001,_r=1002,We=1003,ru=1004,Fm=1004,Ds=1005,Nm=1005,_e=1006,no=1007,Bm=1007,tn=1008,Om=1008,Dn=1009,ou=1010,au=1011,Us=1012,ll=1013,ri=1014,an=1015,Fs=1016,cl=1017,hl=1018,Ns=1020,lu=35902,cu=35899,hu=1021,uu=1022,Qe=1023,gs=1026,Bs=1027,ul=1028,io=1029,fu=1030,fl=1031,km=1032,dl=1033,so=33776,ro=33777,oo=33778,ao=33779,pl=35840,ml=35841,gl=35842,xl=35843,yl=36196,vl=37492,_l=37496,Ml=37808,bl=37809,Sl=37810,wl=37811,Tl=37812,Al=37813,El=37814,Cl=37815,Rl=37816,Il=37817,Pl=37818,Ll=37819,Dl=37820,Ul=37821,Fl=36492,Nl=36494,Bl=36495,Ol=36283,kl=36284,zl=36285,Vl=36286,pd=2200,md=2201,gd=2202,Mr=2300,Go=2301,No=2302,Fi=2400,Ni=2401,br=2402,Gl=2500,du=2501,zm=0,Vm=1,Gm=2,xd=3200,yd=3201,Hm=3202,Wm=3203,wi=0,vd=1,oi="",Ue="srgb",ki="srgb-linear",Sr="linear",fe="srgb",Xm=0,Ui=7680,qm=7681,Ym=7682,Zm=7683,$m=34055,Jm=34056,Km=5386,jm=512,Qm=513,t0=514,e0=515,n0=516,i0=517,s0=518,Zc=519,_d=512,Md=513,bd=514,pu=515,Sd=516,wd=517,Td=518,Ad=519,wr=35044,r0=35048,o0=35040,a0=35045,l0=35049,c0=35041,h0=35046,u0=35050,f0=35042,d0="100",mu="300 es",fn=2e3,xs=2001,p0={COMPUTE:"compute",RENDER:"render"},m0={PERSPECTIVE:"perspective",LINEAR:"linear",FLAT:"flat"},g0={NORMAL:"normal",CENTROID:"centroid",SAMPLE:"sample",FIRST:"first",EITHER:"either"},Mn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}},Je=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],wp=1234567,ms=Math.PI/180,ys=180/Math.PI;function vn(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Je[s&255]+Je[s>>8&255]+Je[s>>16&255]+Je[s>>24&255]+"-"+Je[t&255]+Je[t>>8&255]+"-"+Je[t>>16&15|64]+Je[t>>24&255]+"-"+Je[e&63|128]+Je[e>>8&255]+"-"+Je[e>>16&255]+Je[e>>24&255]+Je[n&255]+Je[n>>8&255]+Je[n>>16&255]+Je[n>>24&255]).toLowerCase()}function Wt(s,t,e){return Math.max(t,Math.min(e,s))}function Ed(s,t){return(s%t+t)%t}function sy(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function ry(s,t,e){return s!==t?(e-s)/(t-s):0}function Bo(s,t,e){return(1-e)*s+e*t}function oy(s,t,e,n){return Bo(s,t,1-Math.exp(-e*n))}function ay(s,t=1){return t-Math.abs(Ed(s,t*2)-t)}function ly(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function cy(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function hy(s,t){return s+Math.floor(Math.random()*(t-s+1))}function uy(s,t){return s+Math.random()*(t-s)}function fy(s){return s*(.5-Math.random())}function dy(s){s!==void 0&&(wp=s);let t=wp+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function py(s){return s*ms}function my(s){return s*ys}function gy(s){return(s&s-1)===0&&s!==0}function xy(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function yy(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function vy(s,t,e,n,i){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),d=o((t-n)/2),p=r((n-t)/2),g=o((n-t)/2);switch(i){case"XYX":s.set(a*h,l*u,l*d,a*c);break;case"YZY":s.set(l*d,a*h,l*u,a*c);break;case"ZXZ":s.set(l*u,l*d,a*h,a*c);break;case"XZX":s.set(a*h,l*g,l*p,a*c);break;case"YXY":s.set(l*p,a*h,l*g,a*c);break;case"ZYZ":s.set(l*g,l*p,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function rn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Jt(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var lo={DEG2RAD:ms,RAD2DEG:ys,generateUUID:vn,clamp:Wt,euclideanModulo:Ed,mapLinear:sy,inverseLerp:ry,lerp:Bo,damp:oy,pingpong:ay,smoothstep:ly,smootherstep:cy,randInt:hy,randFloat:uy,randFloatSpread:fy,seededRandom:dy,degToRad:py,radToDeg:my,isPowerOfTwo:gy,ceilPowerOfTwo:xy,floorPowerOfTwo:yy,setQuaternionFromProperEuler:vy,normalize:Jt,denormalize:rn},mt=class s{constructor(t=0,e=0){s.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Wt(this.x,t.x,e.x),this.y=Wt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Wt(this.x,t,e),this.y=Wt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Wt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Wt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ye=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],d=r[o+0],p=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=p,t[e+2]=g,t[e+3]=x;return}if(u!==x||l!==d||c!==p||h!==g){let f=1-a,m=l*d+c*p+h*g+u*x,_=m>=0?1:-1,y=1-m*m;if(y>Number.EPSILON){let M=Math.sqrt(y),w=Math.atan2(M,m*_);f=Math.sin(f*w)/M,a=Math.sin(a*w)/M}let v=a*_;if(l=l*f+d*v,c=c*f+p*v,h=h*f+g*v,u=u*f+x*v,f===1-a){let M=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=M,c*=M,h*=M,u*=M}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[o],d=r[o+1],p=r[o+2],g=r[o+3];return t[e]=a*g+h*u+l*p-c*d,t[e+1]=l*g+h*d+c*u-a*p,t[e+2]=c*g+h*p+a*d-l*u,t[e+3]=h*g-a*u-l*d-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(r/2),d=l(n/2),p=l(i/2),g=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"YXZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"ZXY":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"ZYX":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"YZX":this._x=d*h*u+c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u-d*p*g;break;case"XZY":this._x=d*h*u-c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-i)*p}else if(n>a&&n>u){let p=2*Math.sqrt(1+n-a-u);this._w=(h-l)/p,this._x=.25*p,this._y=(i+o)/p,this._z=(r+c)/p}else if(a>u){let p=2*Math.sqrt(1+a-n-u);this._w=(r-c)/p,this._x=(i+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-n-a);this._w=(o-i)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Wt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+i*c-r*l,this._y=i*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+i*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-e;return this._w=p*o+e*this._w,this._x=p*n+e*this._x,this._y=p*i+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class s{constructor(t=0,e=0,n=0){s.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Tp.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Tp.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),h=2*(a*e-r*i),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=i+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Wt(this.x,t.x,e.x),this.y=Wt(this.y,t.y,e.y),this.z=Wt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Wt(this.x,t,e),this.y=Wt(this.y,t,e),this.z=Wt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Wt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ku.copy(this).projectOnVector(t),this.sub(ku)}reflect(t){return this.sub(ku.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Wt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ku=new F,Tp=new Ye,Zt=class s{constructor(t,e,n,i,r,o,a,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c)}set(t,e,n,i,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],p=n[5],g=n[8],x=i[0],f=i[3],m=i[6],_=i[1],y=i[4],v=i[7],M=i[2],w=i[5],S=i[8];return r[0]=o*x+a*_+l*M,r[3]=o*f+a*y+l*w,r[6]=o*m+a*v+l*S,r[1]=c*x+h*_+u*M,r[4]=c*f+h*y+u*w,r[7]=c*m+h*v+u*S,r[2]=d*x+p*_+g*M,r[5]=d*f+p*y+g*w,r[8]=d*m+p*v+g*S,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+i*r*c-i*o*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,p=c*r-o*l,g=e*u+n*d+i*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(i*c-h*n)*x,t[2]=(a*n-i*o)*x,t[3]=d*x,t[4]=(h*e-i*l)*x,t[5]=(i*r-a*e)*x,t[6]=p*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(zu.makeScale(t,e)),this}rotate(t){return this.premultiply(zu.makeRotation(-t)),this}translate(t,e){return this.premultiply(zu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},zu=new Zt;function Cd(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}var _y={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};function yr(s,t){return new _y[s](t)}function Tr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Rd(){let s=Tr("canvas");return s.style.display="block",s}var Ap={};function Ar(s){s in Ap||(Ap[s]=!0,console.warn(s))}function x0(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Ep=new Zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Cp=new Zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function My(){let s={enabled:!0,workingColorSpace:ki,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===fe&&(i.r=yi(i.r),i.g=yi(i.g),i.b=yi(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===fe&&(i.r=vr(i.r),i.g=vr(i.g),i.b=vr(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===oi?Sr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return Ar("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return Ar("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[ki]:{primaries:t,whitePoint:n,transfer:Sr,toXYZ:Ep,fromXYZ:Cp,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ue},outputColorSpaceConfig:{drawingBufferColorSpace:Ue}},[Ue]:{primaries:t,whitePoint:n,transfer:fe,toXYZ:Ep,fromXYZ:Cp,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ue}}}),s}var ie=My();function yi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function vr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var js,Ho=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{js===void 0&&(js=Tr("canvas")),js.width=t.width,js.height=t.height;let i=js.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=js}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Tr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=yi(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(yi(e[n]/255)*255):e[n]=yi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},by=0,kn=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:by++}),this.uuid=vn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Vu(i[o].image)):r.push(Vu(i[o]))}else r=Vu(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function Vu(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Ho.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Sy=0,Gu=new F,Le=class s extends Mn{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=on,i=on,r=_e,o=tn,a=Qe,l=Dn,c=s.DEFAULT_ANISOTROPY,h=oi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Sy++}),this.uuid=vn(),this.name="",this.source=new kn(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new mt(0,0),this.repeat=new mt(1,1),this.center=new mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Gu).x}get height(){return this.source.getSize(Gu).y}get depth(){return this.source.getSize(Gu).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==al)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case _n:t.x=t.x-Math.floor(t.x);break;case on:t.x=t.x<0?0:1;break;case _r:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case _n:t.y=t.y-Math.floor(t.y);break;case on:t.y=t.y<0?0:1;break;case _r:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Le.DEFAULT_IMAGE=null;Le.DEFAULT_MAPPING=al;Le.DEFAULT_ANISOTROPY=1;var re=class s{constructor(t=0,e=0,n=0,i=1){s.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],g=l[9],x=l[2],f=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-f)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+f)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,v=(p+1)/2,M=(m+1)/2,w=(h+d)/4,S=(u+x)/4,A=(g+f)/4;return y>v&&y>M?y<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(y),i=w/n,r=S/n):v>M?v<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(v),n=w/i,r=A/i):M<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(M),n=S/r,i=A/r),this.set(n,i,r,e),this}let _=Math.sqrt((f-g)*(f-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(f-g)/_,this.y=(u-x)/_,this.z=(d-h)/_,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Wt(this.x,t.x,e.x),this.y=Wt(this.y,t.y,e.y),this.z=Wt(this.z,t.z,e.z),this.w=Wt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Wt(this.x,t,e),this.y=Wt(this.y,t,e),this.z=Wt(this.z,t,e),this.w=Wt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Wt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Er=class extends Mn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_e,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new re(0,0,t,e),this.scissorTest=!1,this.viewport=new re(0,0,t,e);let i={width:t,height:e,depth:n.depth},r=new Le(i);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:_e,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new kn(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},bn=class extends Er{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},vs=class extends Le{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=We,this.minFilter=We,this.wrapR=on,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},$c=class extends bn{constructor(t=1,e=1,n=1,i={}){super(t,e,i),this.isWebGLArrayRenderTarget=!0,this.depth=n,this.texture=new vs(null,t,e,n),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}},_s=class extends Le{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=We,this.minFilter=We,this.wrapR=on,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Jc=class extends bn{constructor(t=1,e=1,n=1,i={}){super(t,e,i),this.isWebGL3DRenderTarget=!0,this.depth=n,this.texture=new _s(null,t,e,n),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}},Be=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Un.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Un.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Un.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Un):Un.fromBufferAttribute(r,o),Un.applyMatrix4(t.matrixWorld),this.expandByPoint(Un);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),rc.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),rc.copy(n.boundingBox)),rc.applyMatrix4(t.matrixWorld),this.union(rc)}let i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Un),Un.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(bo),oc.subVectors(this.max,bo),Qs.subVectors(t.a,bo),tr.subVectors(t.b,bo),er.subVectors(t.c,bo),Ei.subVectors(tr,Qs),Ci.subVectors(er,tr),ns.subVectors(Qs,er);let e=[0,-Ei.z,Ei.y,0,-Ci.z,Ci.y,0,-ns.z,ns.y,Ei.z,0,-Ei.x,Ci.z,0,-Ci.x,ns.z,0,-ns.x,-Ei.y,Ei.x,0,-Ci.y,Ci.x,0,-ns.y,ns.x,0];return!Hu(e,Qs,tr,er,oc)||(e=[1,0,0,0,1,0,0,0,1],!Hu(e,Qs,tr,er,oc))?!1:(ac.crossVectors(Ei,Ci),e=[ac.x,ac.y,ac.z],Hu(e,Qs,tr,er,oc))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Un).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Un).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ui),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ui=[new F,new F,new F,new F,new F,new F,new F,new F],Un=new F,rc=new Be,Qs=new F,tr=new F,er=new F,Ei=new F,Ci=new F,ns=new F,bo=new F,oc=new F,ac=new F,is=new F;function Hu(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){is.fromArray(s,r);let a=i.x*Math.abs(is.x)+i.y*Math.abs(is.y)+i.z*Math.abs(is.z),l=t.dot(is),c=e.dot(is),h=n.dot(is);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var wy=new Be,So=new F,Wu=new F,Fe=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):wy.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;So.subVectors(t,this.center);let e=So.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(So,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Wu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(So.copy(t.center).add(Wu)),this.expandByPoint(So.copy(t.center).sub(Wu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},fi=new F,Xu=new F,lc=new F,Ri=new F,qu=new F,cc=new F,Yu=new F,_i=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,fi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=fi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(fi.copy(this.origin).addScaledVector(this.direction,e),fi.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Xu.copy(t).add(e).multiplyScalar(.5),lc.copy(e).sub(t).normalize(),Ri.copy(this.origin).sub(Xu);let r=t.distanceTo(e)*.5,o=-this.direction.dot(lc),a=Ri.dot(this.direction),l=-Ri.dot(lc),c=Ri.lengthSq(),h=Math.abs(1-o*o),u,d,p,g;if(h>0)if(u=o*l-a,d=o*a-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let x=1/h;u*=x,d*=x,p=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Xu).addScaledVector(lc,d),p}intersectSphere(t,e){fi.subVectors(t.center,this.origin);let n=fi.dot(this.direction),i=fi.dot(fi)-n*n,r=t.radius*t.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,fi)!==null}intersectTriangle(t,e,n,i,r){qu.subVectors(e,t),cc.subVectors(n,t),Yu.crossVectors(qu,cc);let o=this.direction.dot(Yu),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ri.subVectors(this.origin,t);let l=a*this.direction.dot(cc.crossVectors(Ri,cc));if(l<0)return null;let c=a*this.direction.dot(qu.cross(Ri));if(c<0||l+c>o)return null;let h=-a*Ri.dot(Yu);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Gt=class s{constructor(t,e,n,i,r,o,a,l,c,h,u,d,p,g,x,f){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c,h,u,d,p,g,x,f)}set(t,e,n,i,r,o,a,l,c,h,u,d,p,g,x,f){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=i,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=p,m[7]=g,m[11]=x,m[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/nr.setFromMatrixColumn(t,0).length(),r=1/nr.setFromMatrixColumn(t,1).length(),o=1/nr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,p=o*u,g=a*h,x=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=p+g*c,e[5]=d-x*c,e[9]=-a*l,e[2]=x-d*c,e[6]=g+p*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,p=l*u,g=c*h,x=c*u;e[0]=d+x*a,e[4]=g*a-p,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=p*a-g,e[6]=x+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,p=l*u,g=c*h,x=c*u;e[0]=d-x*a,e[4]=-o*u,e[8]=g+p*a,e[1]=p+g*a,e[5]=o*h,e[9]=x-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,p=o*u,g=a*h,x=a*u;e[0]=l*h,e[4]=g*c-p,e[8]=d*c+x,e[1]=l*u,e[5]=x*c+d,e[9]=p*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,p=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=x-d*u,e[8]=g*u+p,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=p*u+g,e[10]=d-x*u}else if(t.order==="XZY"){let d=o*l,p=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+x,e[5]=o*h,e[9]=p*u-g,e[2]=g*u-p,e[6]=a*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ty,t,Ay)}lookAt(t,e,n){let i=this.elements;return xn.subVectors(t,e),xn.lengthSq()===0&&(xn.z=1),xn.normalize(),Ii.crossVectors(n,xn),Ii.lengthSq()===0&&(Math.abs(n.z)===1?xn.x+=1e-4:xn.z+=1e-4,xn.normalize(),Ii.crossVectors(n,xn)),Ii.normalize(),hc.crossVectors(xn,Ii),i[0]=Ii.x,i[4]=hc.x,i[8]=xn.x,i[1]=Ii.y,i[5]=hc.y,i[9]=xn.y,i[2]=Ii.z,i[6]=hc.z,i[10]=xn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],p=n[13],g=n[2],x=n[6],f=n[10],m=n[14],_=n[3],y=n[7],v=n[11],M=n[15],w=i[0],S=i[4],A=i[8],b=i[12],T=i[1],P=i[5],U=i[9],V=i[13],W=i[2],z=i[6],R=i[10],k=i[14],D=i[3],Z=i[7],st=i[11],j=i[15];return r[0]=o*w+a*T+l*W+c*D,r[4]=o*S+a*P+l*z+c*Z,r[8]=o*A+a*U+l*R+c*st,r[12]=o*b+a*V+l*k+c*j,r[1]=h*w+u*T+d*W+p*D,r[5]=h*S+u*P+d*z+p*Z,r[9]=h*A+u*U+d*R+p*st,r[13]=h*b+u*V+d*k+p*j,r[2]=g*w+x*T+f*W+m*D,r[6]=g*S+x*P+f*z+m*Z,r[10]=g*A+x*U+f*R+m*st,r[14]=g*b+x*V+f*k+m*j,r[3]=_*w+y*T+v*W+M*D,r[7]=_*S+y*P+v*z+M*Z,r[11]=_*A+y*U+v*R+M*st,r[15]=_*b+y*V+v*k+M*j,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],p=t[14],g=t[3],x=t[7],f=t[11],m=t[15];return g*(+r*l*u-i*c*u-r*a*d+n*c*d+i*a*p-n*l*p)+x*(+e*l*p-e*c*d+r*o*d-i*o*p+i*c*h-r*l*h)+f*(+e*c*u-e*a*p-r*o*u+n*o*p+r*a*h-n*c*h)+m*(-i*a*h-e*l*u+e*a*d+i*o*u-n*o*d+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],p=t[11],g=t[12],x=t[13],f=t[14],m=t[15],_=u*f*c-x*d*c+x*l*p-a*f*p-u*l*m+a*d*m,y=g*d*c-h*f*c-g*l*p+o*f*p+h*l*m-o*d*m,v=h*x*c-g*u*c+g*a*p-o*x*p-h*a*m+o*u*m,M=g*u*l-h*x*l-g*a*d+o*x*d+h*a*f-o*u*f,w=e*_+n*y+i*v+r*M;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/w;return t[0]=_*S,t[1]=(x*d*r-u*f*r-x*i*p+n*f*p+u*i*m-n*d*m)*S,t[2]=(a*f*r-x*l*r+x*i*c-n*f*c-a*i*m+n*l*m)*S,t[3]=(u*l*r-a*d*r-u*i*c+n*d*c+a*i*p-n*l*p)*S,t[4]=y*S,t[5]=(h*f*r-g*d*r+g*i*p-e*f*p-h*i*m+e*d*m)*S,t[6]=(g*l*r-o*f*r-g*i*c+e*f*c+o*i*m-e*l*m)*S,t[7]=(o*d*r-h*l*r+h*i*c-e*d*c-o*i*p+e*l*p)*S,t[8]=v*S,t[9]=(g*u*r-h*x*r-g*n*p+e*x*p+h*n*m-e*u*m)*S,t[10]=(o*x*r-g*a*r+g*n*c-e*x*c-o*n*m+e*a*m)*S,t[11]=(h*a*r-o*u*r-h*n*c+e*u*c+o*n*p-e*a*p)*S,t[12]=M*S,t[13]=(h*x*i-g*u*i+g*n*d-e*x*d-h*n*f+e*u*f)*S,t[14]=(g*a*i-o*x*i-g*n*l+e*x*l+o*n*f-e*a*f)*S,t[15]=(o*u*i-h*a*i+h*n*l-e*u*l-o*n*d+e*a*d)*S,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,p=r*h,g=r*u,x=o*h,f=o*u,m=a*u,_=l*c,y=l*h,v=l*u,M=n.x,w=n.y,S=n.z;return i[0]=(1-(x+m))*M,i[1]=(p+v)*M,i[2]=(g-y)*M,i[3]=0,i[4]=(p-v)*w,i[5]=(1-(d+m))*w,i[6]=(f+_)*w,i[7]=0,i[8]=(g+y)*S,i[9]=(f-_)*S,i[10]=(1-(d+x))*S,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,r=nr.set(i[0],i[1],i[2]).length(),o=nr.set(i[4],i[5],i[6]).length(),a=nr.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],Fn.copy(this);let c=1/r,h=1/o,u=1/a;return Fn.elements[0]*=c,Fn.elements[1]*=c,Fn.elements[2]*=c,Fn.elements[4]*=h,Fn.elements[5]*=h,Fn.elements[6]*=h,Fn.elements[8]*=u,Fn.elements[9]*=u,Fn.elements[10]*=u,e.setFromRotationMatrix(Fn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,i,r,o,a=fn,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-i),d=(e+t)/(e-t),p=(n+i)/(n-i),g,x;if(l)g=r/(o-r),x=o*r/(o-r);else if(a===fn)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===xs)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=fn,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-i),d=-(e+t)/(e-t),p=-(n+i)/(n-i),g,x;if(l)g=1/(o-r),x=o/(o-r);else if(a===fn)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===xs)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},nr=new F,Fn=new Gt,Ty=new F(0,0,0),Ay=new F(1,1,1),Ii=new F,hc=new F,xn=new F,Rp=new Gt,Ip=new Ye,dn=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],p=i[10];switch(e){case"XYZ":this._y=Math.asin(Wt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Wt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Wt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Wt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Wt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Wt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Rp.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Rp,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ip.setFromEuler(this),this.setFromQuaternion(Ip,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};dn.DEFAULT_ORDER="XYZ";var Ms=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Ey=0,Pp=new F,ir=new Ye,di=new Gt,uc=new F,wo=new F,Cy=new F,Ry=new Ye,Lp=new F(1,0,0),Dp=new F(0,1,0),Up=new F(0,0,1),Fp={type:"added"},Iy={type:"removed"},sr={type:"childadded",child:null},Zu={type:"childremoved",child:null},ae=class s extends Mn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ey++}),this.uuid=vn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new F,e=new dn,n=new Ye,i=new F(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Gt},normalMatrix:{value:new Zt}}),this.matrix=new Gt,this.matrixWorld=new Gt,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ms,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ir.setFromAxisAngle(t,e),this.quaternion.multiply(ir),this}rotateOnWorldAxis(t,e){return ir.setFromAxisAngle(t,e),this.quaternion.premultiply(ir),this}rotateX(t){return this.rotateOnAxis(Lp,t)}rotateY(t){return this.rotateOnAxis(Dp,t)}rotateZ(t){return this.rotateOnAxis(Up,t)}translateOnAxis(t,e){return Pp.copy(t).applyQuaternion(this.quaternion),this.position.add(Pp.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Lp,t)}translateY(t){return this.translateOnAxis(Dp,t)}translateZ(t){return this.translateOnAxis(Up,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(di.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?uc.copy(t):uc.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),wo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?di.lookAt(wo,uc,this.up):di.lookAt(uc,wo,this.up),this.quaternion.setFromRotationMatrix(di),i&&(di.extractRotation(i.matrixWorld),ir.setFromRotationMatrix(di),this.quaternion.premultiply(ir.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Fp),sr.child=t,this.dispatchEvent(sr),sr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Iy),Zu.child=t,this.dispatchEvent(Zu),Zu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),di.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),di.multiply(t.parent.matrixWorld)),t.applyMatrix4(di),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Fp),sr.child=t,this.dispatchEvent(sr),sr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wo,t,Cy),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wo,Ry,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),p=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};ae.DEFAULT_UP=new F(0,1,0);ae.DEFAULT_MATRIX_AUTO_UPDATE=!0;ae.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Nn=new F,pi=new F,$u=new F,mi=new F,rr=new F,or=new F,Np=new F,Ju=new F,Ku=new F,ju=new F,Qu=new re,tf=new re,ef=new re,On=class s{constructor(t=new F,e=new F,n=new F){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Nn.subVectors(t,e),i.cross(Nn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Nn.subVectors(i,e),pi.subVectors(n,e),$u.subVectors(t,e);let o=Nn.dot(Nn),a=Nn.dot(pi),l=Nn.dot($u),c=pi.dot(pi),h=pi.dot($u),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(c*l-a*h)*d,g=(o*h-a*l)*d;return r.set(1-p-g,g,p)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,mi)===null?!1:mi.x>=0&&mi.y>=0&&mi.x+mi.y<=1}static getInterpolation(t,e,n,i,r,o,a,l){return this.getBarycoord(t,e,n,i,mi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,mi.x),l.addScaledVector(o,mi.y),l.addScaledVector(a,mi.z),l)}static getInterpolatedAttribute(t,e,n,i,r,o){return Qu.setScalar(0),tf.setScalar(0),ef.setScalar(0),Qu.fromBufferAttribute(t,e),tf.fromBufferAttribute(t,n),ef.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(Qu,r.x),o.addScaledVector(tf,r.y),o.addScaledVector(ef,r.z),o}static isFrontFacing(t,e,n,i){return Nn.subVectors(n,e),pi.subVectors(t,e),Nn.cross(pi).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Nn.subVectors(this.c,this.b),pi.subVectors(this.a,this.b),Nn.cross(pi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,o,a;rr.subVectors(i,n),or.subVectors(r,n),Ju.subVectors(t,n);let l=rr.dot(Ju),c=or.dot(Ju);if(l<=0&&c<=0)return e.copy(n);Ku.subVectors(t,i);let h=rr.dot(Ku),u=or.dot(Ku);if(h>=0&&u<=h)return e.copy(i);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(rr,o);ju.subVectors(t,r);let p=rr.dot(ju),g=or.dot(ju);if(g>=0&&p<=g)return e.copy(r);let x=p*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(or,a);let f=h*g-p*u;if(f<=0&&u-h>=0&&p-g>=0)return Np.subVectors(r,i),a=(u-h)/(u-h+(p-g)),e.copy(i).addScaledVector(Np,a);let m=1/(f+x+d);return o=x*m,a=d*m,e.copy(n).addScaledVector(rr,o).addScaledVector(or,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},y0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pi={h:0,s:0,l:0},fc={h:0,s:0,l:0};function nf(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var _t=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ue){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ie.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=ie.workingColorSpace){return this.r=t,this.g=e,this.b=n,ie.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=ie.workingColorSpace){if(t=Ed(t,1),e=Wt(e,0,1),n=Wt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=nf(o,r,t+1/3),this.g=nf(o,r,t),this.b=nf(o,r,t-1/3)}return ie.colorSpaceToWorking(this,i),this}setStyle(t,e=Ue){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ue){let n=y0[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=yi(t.r),this.g=yi(t.g),this.b=yi(t.b),this}copyLinearToSRGB(t){return this.r=vr(t.r),this.g=vr(t.g),this.b=vr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ue){return ie.workingToColorSpace(Ke.copy(this),t),Math.round(Wt(Ke.r*255,0,255))*65536+Math.round(Wt(Ke.g*255,0,255))*256+Math.round(Wt(Ke.b*255,0,255))}getHexString(t=Ue){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ie.workingColorSpace){ie.workingToColorSpace(Ke.copy(this),e);let n=Ke.r,i=Ke.g,r=Ke.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ie.workingColorSpace){return ie.workingToColorSpace(Ke.copy(this),e),t.r=Ke.r,t.g=Ke.g,t.b=Ke.b,t}getStyle(t=Ue){ie.workingToColorSpace(Ke.copy(this),t);let e=Ke.r,n=Ke.g,i=Ke.b;return t!==Ue?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Pi),this.setHSL(Pi.h+t,Pi.s+e,Pi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Pi),t.getHSL(fc);let n=Bo(Pi.h,fc.h,e),i=Bo(Pi.s,fc.s,e),r=Bo(Pi.l,fc.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ke=new _t;_t.NAMES=y0;var Py=0,Oe=class extends Mn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Py++}),this.uuid=vn(),this.name="",this.type="Material",this.blending=Bi,this.side=Qn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=zo,this.blendDst=Vo,this.blendEquation=vi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new _t(0,0,0),this.blendAlpha=0,this.depthFunc=Oi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Zc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ui,this.stencilZFail=Ui,this.stencilZPass=Ui,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Bi&&(n.blending=this.blending),this.side!==Qn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==zo&&(n.blendSrc=this.blendSrc),this.blendDst!==Vo&&(n.blendDst=this.blendDst),this.blendEquation!==vi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Oi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Zc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ui&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ui&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ui&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Sn=class extends Oe{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new _t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.combine=Qr,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},xi=Ly();function Ly(){let s=new ArrayBuffer(4),t=new Float32Array(s),e=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,i[l]=24,i[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,i[l]=-c-1,i[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,i[l]=13,i[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,i[l]=24,i[l|256]=24):(n[l]=31744,n[l|256]=64512,i[l]=13,i[l|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:o,offsetTable:a}}function un(s){Math.abs(s)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),s=Wt(s,-65504,65504),xi.floatView[0]=s;let t=xi.uint32View[0],e=t>>23&511;return xi.baseTable[e]+((t&8388607)>>xi.shiftTable[e])}function Uo(s){let t=s>>10;return xi.uint32View[0]=xi.mantissaTable[xi.offsetTable[t]+(s&1023)]+xi.exponentTable[t],xi.floatView[0]}var Kc=class{static toHalfFloat(t){return un(t)}static fromHalfFloat(t){return Uo(t)}},De=new F,dc=new mt,Dy=0,se=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Dy++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=wr,this.updateRanges=[],this.gpuType=an,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)dc.fromBufferAttribute(this,e),dc.applyMatrix3(t),this.setXY(e,dc.x,dc.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyMatrix3(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyMatrix4(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyNormalMatrix(t),this.setXYZ(e,De.x,De.y,De.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.transformDirection(t),this.setXYZ(e,De.x,De.y,De.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=rn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Jt(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=rn(e,this.array)),e}setX(t,e){return this.normalized&&(e=Jt(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=rn(e,this.array)),e}setY(t,e){return this.normalized&&(e=Jt(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=rn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Jt(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=rn(e,this.array)),e}setW(t,e){return this.normalized&&(e=Jt(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Jt(e,this.array),n=Jt(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Jt(e,this.array),n=Jt(n,this.array),i=Jt(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=Jt(e,this.array),n=Jt(n,this.array),i=Jt(i,this.array),r=Jt(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==wr&&(t.usage=this.usage),t}},jc=class extends se{constructor(t,e,n){super(new Int8Array(t),e,n)}},Qc=class extends se{constructor(t,e,n){super(new Uint8Array(t),e,n)}},th=class extends se{constructor(t,e,n){super(new Uint8ClampedArray(t),e,n)}},eh=class extends se{constructor(t,e,n){super(new Int16Array(t),e,n)}},Cr=class extends se{constructor(t,e,n){super(new Uint16Array(t),e,n)}},nh=class extends se{constructor(t,e,n){super(new Int32Array(t),e,n)}},Rr=class extends se{constructor(t,e,n){super(new Uint32Array(t),e,n)}},ih=class extends se{constructor(t,e,n){super(new Uint16Array(t),e,n),this.isFloat16BufferAttribute=!0}getX(t){let e=Uo(this.array[t*this.itemSize]);return this.normalized&&(e=rn(e,this.array)),e}setX(t,e){return this.normalized&&(e=Jt(e,this.array)),this.array[t*this.itemSize]=un(e),this}getY(t){let e=Uo(this.array[t*this.itemSize+1]);return this.normalized&&(e=rn(e,this.array)),e}setY(t,e){return this.normalized&&(e=Jt(e,this.array)),this.array[t*this.itemSize+1]=un(e),this}getZ(t){let e=Uo(this.array[t*this.itemSize+2]);return this.normalized&&(e=rn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Jt(e,this.array)),this.array[t*this.itemSize+2]=un(e),this}getW(t){let e=Uo(this.array[t*this.itemSize+3]);return this.normalized&&(e=rn(e,this.array)),e}setW(t,e){return this.normalized&&(e=Jt(e,this.array)),this.array[t*this.itemSize+3]=un(e),this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Jt(e,this.array),n=Jt(n,this.array)),this.array[t+0]=un(e),this.array[t+1]=un(n),this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Jt(e,this.array),n=Jt(n,this.array),i=Jt(i,this.array)),this.array[t+0]=un(e),this.array[t+1]=un(n),this.array[t+2]=un(i),this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=Jt(e,this.array),n=Jt(n,this.array),i=Jt(i,this.array),r=Jt(r,this.array)),this.array[t+0]=un(e),this.array[t+1]=un(n),this.array[t+2]=un(i),this.array[t+3]=un(r),this}},Ct=class extends se{constructor(t,e,n){super(new Float32Array(t),e,n)}},Uy=0,Cn=new Gt,sf=new ae,ar=new F,yn=new Be,To=new Be,Ge=new F,qt=class s extends Mn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Uy++}),this.uuid=vn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Cd(t)?Rr:Cr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Zt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Cn.makeRotationFromQuaternion(t),this.applyMatrix4(Cn),this}rotateX(t){return Cn.makeRotationX(t),this.applyMatrix4(Cn),this}rotateY(t){return Cn.makeRotationY(t),this.applyMatrix4(Cn),this}rotateZ(t){return Cn.makeRotationZ(t),this.applyMatrix4(Cn),this}translate(t,e,n){return Cn.makeTranslation(t,e,n),this.applyMatrix4(Cn),this}scale(t,e,n){return Cn.makeScale(t,e,n),this.applyMatrix4(Cn),this}lookAt(t){return sf.lookAt(t),sf.updateMatrix(),this.applyMatrix4(sf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ar).negate(),this.translate(ar.x,ar.y,ar.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ct(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Be);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];yn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ge.addVectors(this.boundingBox.min,yn.min),this.boundingBox.expandByPoint(Ge),Ge.addVectors(this.boundingBox.max,yn.max),this.boundingBox.expandByPoint(Ge)):(this.boundingBox.expandByPoint(yn.min),this.boundingBox.expandByPoint(yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fe);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let n=this.boundingSphere.center;if(yn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];To.setFromBufferAttribute(a),this.morphTargetsRelative?(Ge.addVectors(yn.min,To.min),yn.expandByPoint(Ge),Ge.addVectors(yn.max,To.max),yn.expandByPoint(Ge)):(yn.expandByPoint(To.min),yn.expandByPoint(To.max))}yn.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)Ge.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Ge));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ge.fromBufferAttribute(a,c),l&&(ar.fromBufferAttribute(t,c),Ge.add(ar)),i=Math.max(i,n.distanceToSquared(Ge))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new se(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let A=0;A<n.count;A++)a[A]=new F,l[A]=new F;let c=new F,h=new F,u=new F,d=new mt,p=new mt,g=new mt,x=new F,f=new F;function m(A,b,T){c.fromBufferAttribute(n,A),h.fromBufferAttribute(n,b),u.fromBufferAttribute(n,T),d.fromBufferAttribute(r,A),p.fromBufferAttribute(r,b),g.fromBufferAttribute(r,T),h.sub(c),u.sub(c),p.sub(d),g.sub(d);let P=1/(p.x*g.y-g.x*p.y);isFinite(P)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(P),f.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(P),a[A].add(x),a[b].add(x),a[T].add(x),l[A].add(f),l[b].add(f),l[T].add(f))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let A=0,b=_.length;A<b;++A){let T=_[A],P=T.start,U=T.count;for(let V=P,W=P+U;V<W;V+=3)m(t.getX(V+0),t.getX(V+1),t.getX(V+2))}let y=new F,v=new F,M=new F,w=new F;function S(A){M.fromBufferAttribute(i,A),w.copy(M);let b=a[A];y.copy(b),y.sub(M.multiplyScalar(M.dot(b))).normalize(),v.crossVectors(w,b);let P=v.dot(l[A])<0?-1:1;o.setXYZW(A,y.x,y.y,y.z,P)}for(let A=0,b=_.length;A<b;++A){let T=_[A],P=T.start,U=T.count;for(let V=P,W=P+U;V<W;V+=3)S(t.getX(V+0)),S(t.getX(V+1)),S(t.getX(V+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new se(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let i=new F,r=new F,o=new F,a=new F,l=new F,c=new F,h=new F,u=new F;if(t)for(let d=0,p=t.count;d<p;d+=3){let g=t.getX(d+0),x=t.getX(d+1),f=t.getX(d+2);i.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,f),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,f),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(f,c.x,c.y,c.z)}else for(let d=0,p=e.count;d<p;d+=3)i.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ge.fromBufferAttribute(t,e),Ge.normalize(),t.setXYZ(e,Ge.x,Ge.y,Ge.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),p=0,g=0;for(let x=0,f=l.length;x<f;x++){a.isInterleavedBufferAttribute?p=l[x]*a.data.stride+a.offset:p=l[x]*h;for(let m=0;m<h;m++)d[g++]=c[p++]}return new se(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],p=t(d,n);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Bp=new Gt,ss=new _i,pc=new Fe,Op=new F,mc=new F,gc=new F,xc=new F,rf=new F,yc=new F,kp=new F,vc=new F,de=class extends ae{constructor(t=new qt,e=new Sn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(r&&a){yc.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(rf.fromBufferAttribute(u,t),o?yc.addScaledVector(rf,h):yc.addScaledVector(rf.sub(e),h))}e.add(yc)}return e}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),pc.copy(n.boundingSphere),pc.applyMatrix4(r),ss.copy(t.ray).recast(t.near),!(pc.containsPoint(ss.origin)===!1&&(ss.intersectSphere(pc,Op)===null||ss.origin.distanceToSquared(Op)>(t.far-t.near)**2))&&(Bp.copy(r).invert(),ss.copy(t.ray).applyMatrix4(Bp),!(n.boundingBox!==null&&ss.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ss)))}_computeIntersections(t,e,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let f=d[g],m=o[f.materialIndex],_=Math.max(f.start,p.start),y=Math.min(a.count,Math.min(f.start+f.count,p.start+p.count));for(let v=_,M=y;v<M;v+=3){let w=a.getX(v),S=a.getX(v+1),A=a.getX(v+2);i=_c(this,m,t,n,c,h,u,w,S,A),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=f.materialIndex,e.push(i))}}else{let g=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let f=g,m=x;f<m;f+=3){let _=a.getX(f),y=a.getX(f+1),v=a.getX(f+2);i=_c(this,o,t,n,c,h,u,_,y,v),i&&(i.faceIndex=Math.floor(f/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let f=d[g],m=o[f.materialIndex],_=Math.max(f.start,p.start),y=Math.min(l.count,Math.min(f.start+f.count,p.start+p.count));for(let v=_,M=y;v<M;v+=3){let w=v,S=v+1,A=v+2;i=_c(this,m,t,n,c,h,u,w,S,A),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=f.materialIndex,e.push(i))}}else{let g=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let f=g,m=x;f<m;f+=3){let _=f,y=f+1,v=f+2;i=_c(this,o,t,n,c,h,u,_,y,v),i&&(i.faceIndex=Math.floor(f/3),e.push(i))}}}};function Fy(s,t,e,n,i,r,o,a){let l;if(t.side===Te?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,t.side===Qn,a),l===null)return null;vc.copy(a),vc.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(vc);return c<e.near||c>e.far?null:{distance:c,point:vc.clone(),object:s}}function _c(s,t,e,n,i,r,o,a,l,c){s.getVertexPosition(a,mc),s.getVertexPosition(l,gc),s.getVertexPosition(c,xc);let h=Fy(s,t,e,n,mc,gc,xc,kp);if(h){let u=new F;On.getBarycoord(kp,mc,gc,xc,u),i&&(h.uv=On.getInterpolatedAttribute(i,a,l,c,u,new mt)),r&&(h.uv1=On.getInterpolatedAttribute(r,a,l,c,u,new mt)),o&&(h.normal=On.getInterpolatedAttribute(o,a,l,c,u,new F),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new F,materialIndex:0};On.getNormal(mc,gc,xc,d.normal),h.face=d,h.barycoord=u}return h}var zi=class s extends qt{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,p=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,i,o,2),g("x","z","y",1,-1,t,n,-e,i,o,3),g("x","y","z",1,-1,t,e,n,i,r,4),g("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Ct(c,3)),this.setAttribute("normal",new Ct(h,3)),this.setAttribute("uv",new Ct(u,2));function g(x,f,m,_,y,v,M,w,S,A,b){let T=v/S,P=M/A,U=v/2,V=M/2,W=w/2,z=S+1,R=A+1,k=0,D=0,Z=new F;for(let st=0;st<R;st++){let j=st*P-V;for(let ot=0;ot<z;ot++){let pt=ot*T-U;Z[x]=pt*_,Z[f]=j*y,Z[m]=W,c.push(Z.x,Z.y,Z.z),Z[x]=0,Z[f]=0,Z[m]=w>0?1:-1,h.push(Z.x,Z.y,Z.z),u.push(ot/S),u.push(1-st/A),k+=1}}for(let st=0;st<A;st++)for(let j=0;j<S;j++){let ot=d+j+z*st,pt=d+j+z*(st+1),X=d+(j+1)+z*(st+1),K=d+(j+1)+z*st;l.push(ot,pt,K),l.push(pt,X,K),D+=6}a.addGroup(p,D,b),p+=D,d+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Os(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function en(s){let t={};for(let e=0;e<s.length;e++){let n=Os(s[e]);for(let i in n)t[i]=n[i]}return t}function Ny(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Id(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ie.workingColorSpace}var Pd={clone:Os,merge:en},By=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Oy=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ke=class extends Oe{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=By,this.fragmentShader=Oy,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Os(t.uniforms),this.uniformsGroups=Ny(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},bs=class extends ae{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Gt,this.projectionMatrix=new Gt,this.projectionMatrixInverse=new Gt,this.coordinateSystem=fn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Li=new F,zp=new mt,Vp=new mt,Ie=class extends bs{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ys*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ms*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ys*2*Math.atan(Math.tan(ms*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Li.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Li.x,Li.y).multiplyScalar(-t/Li.z),Li.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Li.x,Li.y).multiplyScalar(-t/Li.z)}getViewSize(t,e){return this.getViewBounds(t,zp,Vp),e.subVectors(Vp,zp)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ms*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},lr=-90,cr=1,Wo=class extends ae{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Ie(lr,cr,t,e);i.layers=this.layers,this.add(i);let r=new Ie(lr,cr,t,e);r.layers=this.layers,this.add(r);let o=new Ie(lr,cr,t,e);o.layers=this.layers,this.add(o);let a=new Ie(lr,cr,t,e);a.layers=this.layers,this.add(a);let l=new Ie(lr,cr,t,e);l.layers=this.layers,this.add(l);let c=new Ie(lr,cr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===fn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===xs)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,d,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Vi=class extends Le{constructor(t=[],e=si,n,i,r,o,a,l,c,h){super(t,e,n,i,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Xo=class extends bn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Vi(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new zi(5,5,5),r=new ke({name:"CubemapFromEquirect",uniforms:Os(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Te,blending:ni});r.uniforms.tEquirect.value=e;let o=new de(i,r),a=e.minFilter;return e.minFilter===tn&&(e.minFilter=_e),new Wo(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}},Rn=class extends ae{constructor(){super(),this.isGroup=!0,this.type="Group"}},ky={type:"move"},Ss=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Rn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Rn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Rn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let f=e.getJointPose(x,n),m=this._getHandJoint(c,x);f!==null&&(m.matrix.fromArray(f.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=f.radius),m.visible=f!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&d>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ky)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Rn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},qo=class s{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new _t(t),this.density=e}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},Yo=class s{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new _t(t),this.near=e,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ws=class extends ae{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new dn,this.environmentIntensity=1,this.environmentRotation=new dn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ts=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=wr,this.updateRanges=[],this.version=0,this.uuid=vn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=vn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=vn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},sn=new F,Gi=class s{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.applyMatrix4(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.applyNormalMatrix(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.transformDirection(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=rn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Jt(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Jt(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Jt(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Jt(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Jt(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=rn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=rn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=rn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=rn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Jt(e,this.array),n=Jt(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Jt(e,this.array),n=Jt(n,this.array),i=Jt(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Jt(e,this.array),n=Jt(n,this.array),i=Jt(i,this.array),r=Jt(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new se(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Ir=class extends Oe{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new _t(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},hr,Ao=new F,ur=new F,fr=new F,dr=new mt,Eo=new mt,v0=new Gt,Mc=new F,Co=new F,bc=new F,Gp=new mt,of=new mt,Hp=new mt,Zo=class extends ae{constructor(t=new Ir){if(super(),this.isSprite=!0,this.type="Sprite",hr===void 0){hr=new qt;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ts(e,5);hr.setIndex([0,1,2,0,2,3]),hr.setAttribute("position",new Gi(n,3,0,!1)),hr.setAttribute("uv",new Gi(n,2,3,!1))}this.geometry=hr,this.material=t,this.center=new mt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ur.setFromMatrixScale(this.matrixWorld),v0.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),fr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ur.multiplyScalar(-fr.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let o=this.center;Sc(Mc.set(-.5,-.5,0),fr,o,ur,i,r),Sc(Co.set(.5,-.5,0),fr,o,ur,i,r),Sc(bc.set(.5,.5,0),fr,o,ur,i,r),Gp.set(0,0),of.set(1,0),Hp.set(1,1);let a=t.ray.intersectTriangle(Mc,Co,bc,!1,Ao);if(a===null&&(Sc(Co.set(-.5,.5,0),fr,o,ur,i,r),of.set(0,1),a=t.ray.intersectTriangle(Mc,bc,Co,!1,Ao),a===null))return;let l=t.ray.origin.distanceTo(Ao);l<t.near||l>t.far||e.push({distance:l,point:Ao.clone(),uv:On.getInterpolation(Ao,Mc,Co,bc,Gp,of,Hp,new mt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Sc(s,t,e,n,i,r){dr.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(Eo.x=r*dr.x-i*dr.y,Eo.y=i*dr.x+r*dr.y):Eo.copy(dr),s.copy(t),s.x+=Eo.x,s.y+=Eo.y,s.applyMatrix4(v0)}var wc=new F,Wp=new F,$o=class extends ae{constructor(){super(),this.isLOD=!0,this._currentLevel=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]}}),this.autoUpdate=!0}copy(t){super.copy(t,!1);let e=t.levels;for(let n=0,i=e.length;n<i;n++){let r=e[n];this.addLevel(r.object.clone(),r.distance,r.hysteresis)}return this.autoUpdate=t.autoUpdate,this}addLevel(t,e=0,n=0){e=Math.abs(e);let i=this.levels,r;for(r=0;r<i.length&&!(e<i[r].distance);r++);return i.splice(r,0,{distance:e,hysteresis:n,object:t}),this.add(t),this}removeLevel(t){let e=this.levels;for(let n=0;n<e.length;n++)if(e[n].distance===t){let i=e.splice(n,1);return this.remove(i[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getObjectForDistance(t){let e=this.levels;if(e.length>0){let n,i;for(n=1,i=e.length;n<i;n++){let r=e[n].distance;if(e[n].object.visible&&(r-=r*e[n].hysteresis),t<r)break}return e[n-1].object}return null}raycast(t,e){if(this.levels.length>0){wc.setFromMatrixPosition(this.matrixWorld);let i=t.ray.origin.distanceTo(wc);this.getObjectForDistance(i).raycast(t,e)}}update(t){let e=this.levels;if(e.length>1){wc.setFromMatrixPosition(t.matrixWorld),Wp.setFromMatrixPosition(this.matrixWorld);let n=wc.distanceTo(Wp)/t.zoom;e[0].object.visible=!0;let i,r;for(i=1,r=e.length;i<r;i++){let o=e[i].distance;if(e[i].object.visible&&(o-=o*e[i].hysteresis),n>=o)e[i-1].object.visible=!1,e[i].object.visible=!0;else break}for(this._currentLevel=i-1;i<r;i++)e[i].object.visible=!1}}toJSON(t){let e=super.toJSON(t);this.autoUpdate===!1&&(e.object.autoUpdate=!1),e.object.levels=[];let n=this.levels;for(let i=0,r=n.length;i<r;i++){let o=n[i];e.object.levels.push({object:o.object.uuid,distance:o.distance,hysteresis:o.hysteresis})}return e}},Xp=new F,qp=new re,Yp=new re,zy=new F,Zp=new Gt,Tc=new F,af=new Fe,$p=new Gt,lf=new _i,Jo=class extends de{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Yc,this.bindMatrix=new Gt,this.bindMatrixInverse=new Gt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Be),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Tc),this.boundingBox.expandByPoint(Tc)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Fe),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Tc),this.boundingSphere.expandByPoint(Tc)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),af.copy(this.boundingSphere),af.applyMatrix4(i),t.ray.intersectsSphere(af)!==!1&&($p.copy(i).invert(),lf.copy(t.ray).applyMatrix4($p),!(this.boundingBox!==null&&lf.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,lf)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new re,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Yc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===dd?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,i=this.geometry;qp.fromBufferAttribute(i.attributes.skinIndex,t),Yp.fromBufferAttribute(i.attributes.skinWeight,t),Xp.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let o=Yp.getComponent(r);if(o!==0){let a=qp.getComponent(r);Zp.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(zy.copy(Xp).applyMatrix4(Zp),o)}}return e.applyMatrix4(this.bindMatrixInverse)}},Pr=class extends ae{constructor(){super(),this.isBone=!0,this.type="Bone"}},He=class extends Le{constructor(t=null,e=1,n=1,i,r,o,a,l,c=We,h=We,u,d){super(null,o,a,l,c,h,i,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Jp=new Gt,Vy=new Gt,Ko=class s{constructor(t=[],e=[]){this.uuid=vn(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Gt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Gt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:Vy;Jp.multiplyMatrices(a,e[r]),Jp.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new He(e,t,t,Qe,an);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){let r=t.bones[n],o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Pr),this.bones.push(o),this.boneInverses.push(new Gt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let i=0,r=e.length;i<r;i++){let o=e[i];t.bones.push(o.uuid);let a=n[i];t.boneInverses.push(a.toArray())}return t}},wn=class extends se{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},pr=new Gt,Kp=new Gt,Ac=[],jp=new Be,Gy=new Gt,Ro=new de,Io=new Fe,jo=class extends de{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new wn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Gy)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Be),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,pr),jp.copy(t.boundingBox).applyMatrix4(pr),this.boundingBox.union(jp)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Fe),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,pr),Io.copy(t.boundingSphere).applyMatrix4(pr),this.boundingSphere.union(Io)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Ro.geometry=this.geometry,Ro.material=this.material,Ro.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Io.copy(this.boundingSphere),Io.applyMatrix4(n),t.ray.intersectsSphere(Io)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,pr),Kp.multiplyMatrices(n,pr),Ro.matrixWorld=Kp,Ro.raycast(t,Ac);for(let o=0,a=Ac.length;o<a;o++){let l=Ac[o];l.instanceId=r,l.object=this,e.push(l)}Ac.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new wn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new He(new Float32Array(i*this.count),i,this.count,ul,an));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},cf=new F,Hy=new F,Wy=new Zt,Bn=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=cf.subVectors(n,e).cross(Hy.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(cf),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Wy.getNormalMatrix(t),i=this.coplanarPoint(cf).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},rs=new Fe,Xy=new mt(.5,.5),Ec=new F,Mi=class{constructor(t=new Bn,e=new Bn,n=new Bn,i=new Bn,r=new Bn,o=new Bn){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=fn,n=!1){let i=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],p=r[7],g=r[8],x=r[9],f=r[10],m=r[11],_=r[12],y=r[13],v=r[14],M=r[15];if(i[0].setComponents(c-o,p-h,m-g,M-_).normalize(),i[1].setComponents(c+o,p+h,m+g,M+_).normalize(),i[2].setComponents(c+a,p+u,m+x,M+y).normalize(),i[3].setComponents(c-a,p-u,m-x,M-y).normalize(),n)i[4].setComponents(l,d,f,v).normalize(),i[5].setComponents(c-l,p-d,m-f,M-v).normalize();else if(i[4].setComponents(c-l,p-d,m-f,M-v).normalize(),e===fn)i[5].setComponents(c+l,p+d,m+f,M+v).normalize();else if(e===xs)i[5].setComponents(l,d,f,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),rs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),rs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(rs)}intersectsSprite(t){rs.center.set(0,0,0);let e=Xy.distanceTo(t.center);return rs.radius=.7071067811865476+e,rs.applyMatrix4(t.matrixWorld),this.intersectsSphere(rs)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Ec.x=i.normal.x>0?t.max.x:t.min.x,Ec.y=i.normal.y>0?t.max.y:t.min.y,Ec.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Ec)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Jn=new Gt,Kn=new Mi,Qo=class s{constructor(){this.coordinateSystem=fn}intersectsObject(t,e){if(!e.isArrayCamera||e.cameras.length===0)return!1;for(let n=0;n<e.cameras.length;n++){let i=e.cameras[n];if(Jn.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Kn.setFromProjectionMatrix(Jn,i.coordinateSystem,i.reversedDepth),Kn.intersectsObject(t))return!0}return!1}intersectsSprite(t,e){if(!e||!e.cameras||e.cameras.length===0)return!1;for(let n=0;n<e.cameras.length;n++){let i=e.cameras[n];if(Jn.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Kn.setFromProjectionMatrix(Jn,i.coordinateSystem,i.reversedDepth),Kn.intersectsSprite(t))return!0}return!1}intersectsSphere(t,e){if(!e||!e.cameras||e.cameras.length===0)return!1;for(let n=0;n<e.cameras.length;n++){let i=e.cameras[n];if(Jn.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Kn.setFromProjectionMatrix(Jn,i.coordinateSystem,i.reversedDepth),Kn.intersectsSphere(t))return!0}return!1}intersectsBox(t,e){if(!e||!e.cameras||e.cameras.length===0)return!1;for(let n=0;n<e.cameras.length;n++){let i=e.cameras[n];if(Jn.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Kn.setFromProjectionMatrix(Jn,i.coordinateSystem,i.reversedDepth),Kn.intersectsBox(t))return!0}return!1}containsPoint(t,e){if(!e||!e.cameras||e.cameras.length===0)return!1;for(let n=0;n<e.cameras.length;n++){let i=e.cameras[n];if(Jn.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Kn.setFromProjectionMatrix(Jn,i.coordinateSystem,i.reversedDepth),Kn.containsPoint(t))return!0}return!1}clone(){return new s}};function hf(s,t){return s-t}function qy(s,t){return s.z-t.z}function Yy(s,t){return t.z-s.z}var wf=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(t,e,n,i){let r=this.pool,o=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});let a=r[this.index];o.push(a),this.index++,a.start=t,a.count=e,a.z=n,a.index=i}reset(){this.list.length=0,this.index=0}},hn=new Gt,Zy=new _t(1,1,1),Qp=new Mi,$y=new Qo,Cc=new Be,os=new Fe,Po=new F,tm=new F,Jy=new F,uf=new wf,je=new de,Rc=[];function Ky(s,t,e=0){let n=t.itemSize;if(s.isInterleavedBufferAttribute||s.array.constructor!==t.array.constructor){let i=s.count;for(let r=0;r<i;r++)for(let o=0;o<n;o++)t.setComponent(r+e,o,s.getComponent(r,o))}else t.array.set(s.array,e*n);t.needsUpdate=!0}function as(s,t){if(s.constructor!==t.constructor){let e=Math.min(s.length,t.length);for(let n=0;n<e;n++)t[n]=s[n]}else{let e=Math.min(s.length,t.length);t.set(new s.constructor(s.buffer,0,e))}}var ta=class extends de{constructor(t,e,n=e*2,i){super(new qt,i),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=t,this._maxVertexCount=e,this._maxIndexCount=n,this._multiDrawCounts=new Int32Array(t),this._multiDrawStarts=new Int32Array(t),this._multiDrawCount=0,this._multiDrawInstances=null,this._matricesTexture=null,this._indirectTexture=null,this._colorsTexture=null,this._initMatricesTexture(),this._initIndirectTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_initMatricesTexture(){let t=Math.sqrt(this._maxInstanceCount*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4),n=new He(e,t,t,Qe,an);this._matricesTexture=n}_initIndirectTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);let e=new Uint32Array(t*t),n=new He(e,t,t,io,ri);this._indirectTexture=n}_initColorsTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);let e=new Float32Array(t*t*4).fill(1),n=new He(e,t,t,Qe,an);n.colorSpace=ie.workingColorSpace,this._colorsTexture=n}_initializeGeometry(t){let e=this.geometry,n=this._maxVertexCount,i=this._maxIndexCount;if(this._geometryInitialized===!1){for(let r in t.attributes){let o=t.getAttribute(r),{array:a,itemSize:l,normalized:c}=o,h=new a.constructor(n*l),u=new se(h,l,c);e.setAttribute(r,u)}if(t.getIndex()!==null){let r=n>65535?new Uint32Array(i):new Uint16Array(i);e.setIndex(new se(r,1))}this._geometryInitialized=!0}}_validateGeometry(t){let e=this.geometry;if(!!t.getIndex()!=!!e.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(let n in e.attributes){if(!t.hasAttribute(n))throw new Error(`THREE.BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);let i=t.getAttribute(n),r=e.getAttribute(n);if(i.itemSize!==r.itemSize||i.normalized!==r.normalized)throw new Error("THREE.BatchedMesh: All attributes must have a consistent itemSize and normalized value.")}}validateInstanceId(t){let e=this._instanceInfo;if(t<0||t>=e.length||e[t].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${t}. Instance is either out of range or has been deleted.`)}validateGeometryId(t){let e=this._geometryInfo;if(t<0||t>=e.length||e[t].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${t}. Geometry is either out of range or has been deleted.`)}setCustomSort(t){return this.customSort=t,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Be);let t=this.boundingBox,e=this._instanceInfo;t.makeEmpty();for(let n=0,i=e.length;n<i;n++){if(e[n].active===!1)continue;let r=e[n].geometryIndex;this.getMatrixAt(n,hn),this.getBoundingBoxAt(r,Cc).applyMatrix4(hn),t.union(Cc)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fe);let t=this.boundingSphere,e=this._instanceInfo;t.makeEmpty();for(let n=0,i=e.length;n<i;n++){if(e[n].active===!1)continue;let r=e[n].geometryIndex;this.getMatrixAt(n,hn),this.getBoundingSphereAt(r,os).applyMatrix4(hn),t.union(os)}}addInstance(t){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");let n={visible:!0,active:!0,geometryIndex:t},i=null;this._availableInstanceIds.length>0?(this._availableInstanceIds.sort(hf),i=this._availableInstanceIds.shift(),this._instanceInfo[i]=n):(i=this._instanceInfo.length,this._instanceInfo.push(n));let r=this._matricesTexture;hn.identity().toArray(r.image.data,i*16),r.needsUpdate=!0;let o=this._colorsTexture;return o&&(Zy.toArray(o.image.data,i*4),o.needsUpdate=!0),this._visibilityChanged=!0,i}addGeometry(t,e=-1,n=-1){this._initializeGeometry(t),this._validateGeometry(t);let i={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},r=this._geometryInfo;i.vertexStart=this._nextVertexStart,i.reservedVertexCount=e===-1?t.getAttribute("position").count:e;let o=t.getIndex();if(o!==null&&(i.indexStart=this._nextIndexStart,i.reservedIndexCount=n===-1?o.count:n),i.indexStart!==-1&&i.indexStart+i.reservedIndexCount>this._maxIndexCount||i.vertexStart+i.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let l;return this._availableGeometryIds.length>0?(this._availableGeometryIds.sort(hf),l=this._availableGeometryIds.shift(),r[l]=i):(l=this._geometryCount,this._geometryCount++,r.push(i)),this.setGeometryAt(l,t),this._nextIndexStart=i.indexStart+i.reservedIndexCount,this._nextVertexStart=i.vertexStart+i.reservedVertexCount,l}setGeometryAt(t,e){if(t>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(e);let n=this.geometry,i=n.getIndex()!==null,r=n.getIndex(),o=e.getIndex(),a=this._geometryInfo[t];if(i&&o.count>a.reservedIndexCount||e.attributes.position.count>a.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");let l=a.vertexStart,c=a.reservedVertexCount;a.vertexCount=e.getAttribute("position").count;for(let h in n.attributes){let u=e.getAttribute(h),d=n.getAttribute(h);Ky(u,d,l);let p=u.itemSize;for(let g=u.count,x=c;g<x;g++){let f=l+g;for(let m=0;m<p;m++)d.setComponent(f,m,0)}d.needsUpdate=!0,d.addUpdateRange(l*p,c*p)}if(i){let h=a.indexStart,u=a.reservedIndexCount;a.indexCount=e.getIndex().count;for(let d=0;d<o.count;d++)r.setX(h+d,l+o.getX(d));for(let d=o.count,p=u;d<p;d++)r.setX(h+d,l);r.needsUpdate=!0,r.addUpdateRange(h,a.reservedIndexCount)}return a.start=i?a.indexStart:a.vertexStart,a.count=i?a.indexCount:a.vertexCount,a.boundingBox=null,e.boundingBox!==null&&(a.boundingBox=e.boundingBox.clone()),a.boundingSphere=null,e.boundingSphere!==null&&(a.boundingSphere=e.boundingSphere.clone()),this._visibilityChanged=!0,t}deleteGeometry(t){let e=this._geometryInfo;if(t>=e.length||e[t].active===!1)return this;let n=this._instanceInfo;for(let i=0,r=n.length;i<r;i++)n[i].active&&n[i].geometryIndex===t&&this.deleteInstance(i);return e[t].active=!1,this._availableGeometryIds.push(t),this._visibilityChanged=!0,this}deleteInstance(t){return this.validateInstanceId(t),this._instanceInfo[t].active=!1,this._availableInstanceIds.push(t),this._visibilityChanged=!0,this}optimize(){let t=0,e=0,n=this._geometryInfo,i=n.map((o,a)=>a).sort((o,a)=>n[o].vertexStart-n[a].vertexStart),r=this.geometry;for(let o=0,a=n.length;o<a;o++){let l=i[o],c=n[l];if(c.active!==!1){if(r.index!==null){if(c.indexStart!==e){let{indexStart:h,vertexStart:u,reservedIndexCount:d}=c,p=r.index,g=p.array,x=t-u;for(let f=h;f<h+d;f++)g[f]=g[f]+x;p.array.copyWithin(e,h,h+d),p.addUpdateRange(e,d),c.indexStart=e}e+=c.reservedIndexCount}if(c.vertexStart!==t){let{vertexStart:h,reservedVertexCount:u}=c,d=r.attributes;for(let p in d){let g=d[p],{array:x,itemSize:f}=g;x.copyWithin(t*f,h*f,(h+u)*f),g.addUpdateRange(t*f,u*f)}c.vertexStart=t}t+=c.reservedVertexCount,c.start=r.index?c.indexStart:c.vertexStart,this._nextIndexStart=r.index?c.indexStart+c.reservedIndexCount:0,this._nextVertexStart=c.vertexStart+c.reservedVertexCount}}return this}getBoundingBoxAt(t,e){if(t>=this._geometryCount)return null;let n=this.geometry,i=this._geometryInfo[t];if(i.boundingBox===null){let r=new Be,o=n.index,a=n.attributes.position;for(let l=i.start,c=i.start+i.count;l<c;l++){let h=l;o&&(h=o.getX(h)),r.expandByPoint(Po.fromBufferAttribute(a,h))}i.boundingBox=r}return e.copy(i.boundingBox),e}getBoundingSphereAt(t,e){if(t>=this._geometryCount)return null;let n=this.geometry,i=this._geometryInfo[t];if(i.boundingSphere===null){let r=new Fe;this.getBoundingBoxAt(t,Cc),Cc.getCenter(r.center);let o=n.index,a=n.attributes.position,l=0;for(let c=i.start,h=i.start+i.count;c<h;c++){let u=c;o&&(u=o.getX(u)),Po.fromBufferAttribute(a,u),l=Math.max(l,r.center.distanceToSquared(Po))}r.radius=Math.sqrt(l),i.boundingSphere=r}return e.copy(i.boundingSphere),e}setMatrixAt(t,e){this.validateInstanceId(t);let n=this._matricesTexture,i=this._matricesTexture.image.data;return e.toArray(i,t*16),n.needsUpdate=!0,this}getMatrixAt(t,e){return this.validateInstanceId(t),e.fromArray(this._matricesTexture.image.data,t*16)}setColorAt(t,e){return this.validateInstanceId(t),this._colorsTexture===null&&this._initColorsTexture(),e.toArray(this._colorsTexture.image.data,t*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(t,e){return this.validateInstanceId(t),e.fromArray(this._colorsTexture.image.data,t*4)}setVisibleAt(t,e){return this.validateInstanceId(t),this._instanceInfo[t].visible===e?this:(this._instanceInfo[t].visible=e,this._visibilityChanged=!0,this)}getVisibleAt(t){return this.validateInstanceId(t),this._instanceInfo[t].visible}setGeometryIdAt(t,e){return this.validateInstanceId(t),this.validateGeometryId(e),this._instanceInfo[t].geometryIndex=e,this}getGeometryIdAt(t){return this.validateInstanceId(t),this._instanceInfo[t].geometryIndex}getGeometryRangeAt(t,e={}){this.validateGeometryId(t);let n=this._geometryInfo[t];return e.vertexStart=n.vertexStart,e.vertexCount=n.vertexCount,e.reservedVertexCount=n.reservedVertexCount,e.indexStart=n.indexStart,e.indexCount=n.indexCount,e.reservedIndexCount=n.reservedIndexCount,e.start=n.start,e.count=n.count,e}setInstanceCount(t){let e=this._availableInstanceIds,n=this._instanceInfo;for(e.sort(hf);e[e.length-1]===n.length-1;)n.pop(),e.pop();if(t<n.length)throw new Error(`BatchedMesh: Instance ids outside the range ${t} are being used. Cannot shrink instance count.`);let i=new Int32Array(t),r=new Int32Array(t);as(this._multiDrawCounts,i),as(this._multiDrawStarts,r),this._multiDrawCounts=i,this._multiDrawStarts=r,this._maxInstanceCount=t;let o=this._indirectTexture,a=this._matricesTexture,l=this._colorsTexture;o.dispose(),this._initIndirectTexture(),as(o.image.data,this._indirectTexture.image.data),a.dispose(),this._initMatricesTexture(),as(a.image.data,this._matricesTexture.image.data),l&&(l.dispose(),this._initColorsTexture(),as(l.image.data,this._colorsTexture.image.data))}setGeometrySize(t,e){let n=[...this._geometryInfo].filter(a=>a.active);if(Math.max(...n.map(a=>a.vertexStart+a.reservedVertexCount))>t)throw new Error(`BatchedMesh: Geometry vertex values are being used outside the range ${e}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...n.map(l=>l.indexStart+l.reservedIndexCount))>e)throw new Error(`BatchedMesh: Geometry index values are being used outside the range ${e}. Cannot shrink further.`);let r=this.geometry;r.dispose(),this._maxVertexCount=t,this._maxIndexCount=e,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new qt,this._initializeGeometry(r));let o=this.geometry;r.index&&as(r.index.array,o.index.array);for(let a in r.attributes)as(r.attributes[a].array,o.attributes[a].array)}raycast(t,e){let n=this._instanceInfo,i=this._geometryInfo,r=this.matrixWorld,o=this.geometry;je.material=this.material,je.geometry.index=o.index,je.geometry.attributes=o.attributes,je.geometry.boundingBox===null&&(je.geometry.boundingBox=new Be),je.geometry.boundingSphere===null&&(je.geometry.boundingSphere=new Fe);for(let a=0,l=n.length;a<l;a++){if(!n[a].visible||!n[a].active)continue;let c=n[a].geometryIndex,h=i[c];je.geometry.setDrawRange(h.start,h.count),this.getMatrixAt(a,je.matrixWorld).premultiply(r),this.getBoundingBoxAt(c,je.geometry.boundingBox),this.getBoundingSphereAt(c,je.geometry.boundingSphere),je.raycast(t,Rc);for(let u=0,d=Rc.length;u<d;u++){let p=Rc[u];p.object=this,p.batchId=a,e.push(p)}Rc.length=0}je.material=null,je.geometry.index=null,je.geometry.attributes={},je.geometry.setDrawRange(0,1/0)}copy(t){return super.copy(t),this.geometry=t.geometry.clone(),this.perObjectFrustumCulled=t.perObjectFrustumCulled,this.sortObjects=t.sortObjects,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this._geometryInfo=t._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox!==null?e.boundingBox.clone():null,boundingSphere:e.boundingSphere!==null?e.boundingSphere.clone():null})),this._instanceInfo=t._instanceInfo.map(e=>({...e})),this._availableInstanceIds=t._availableInstanceIds.slice(),this._availableGeometryIds=t._availableGeometryIds.slice(),this._nextIndexStart=t._nextIndexStart,this._nextVertexStart=t._nextVertexStart,this._geometryCount=t._geometryCount,this._maxInstanceCount=t._maxInstanceCount,this._maxVertexCount=t._maxVertexCount,this._maxIndexCount=t._maxIndexCount,this._geometryInitialized=t._geometryInitialized,this._multiDrawCounts=t._multiDrawCounts.slice(),this._multiDrawStarts=t._multiDrawStarts.slice(),this._indirectTexture=t._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=t._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),this._colorsTexture!==null&&(this._colorsTexture=t._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()),this}dispose(){this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null)}onBeforeRender(t,e,n,i,r){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let o=i.getIndex(),a=o===null?1:o.array.BYTES_PER_ELEMENT,l=this._instanceInfo,c=this._multiDrawStarts,h=this._multiDrawCounts,u=this._geometryInfo,d=this.perObjectFrustumCulled,p=this._indirectTexture,g=p.image.data,x=n.isArrayCamera?$y:Qp;d&&!n.isArrayCamera&&(hn.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse).multiply(this.matrixWorld),Qp.setFromProjectionMatrix(hn,n.coordinateSystem,n.reversedDepth));let f=0;if(this.sortObjects){hn.copy(this.matrixWorld).invert(),Po.setFromMatrixPosition(n.matrixWorld).applyMatrix4(hn),tm.set(0,0,-1).transformDirection(n.matrixWorld).transformDirection(hn);for(let y=0,v=l.length;y<v;y++)if(l[y].visible&&l[y].active){let M=l[y].geometryIndex;this.getMatrixAt(y,hn),this.getBoundingSphereAt(M,os).applyMatrix4(hn);let w=!1;if(d&&(w=!x.intersectsSphere(os,n)),!w){let S=u[M],A=Jy.subVectors(os.center,Po).dot(tm);uf.push(S.start,S.count,A,y)}}let m=uf.list,_=this.customSort;_===null?m.sort(r.transparent?Yy:qy):_.call(this,m,n);for(let y=0,v=m.length;y<v;y++){let M=m[y];c[f]=M.start*a,h[f]=M.count,g[f]=M.index,f++}uf.reset()}else for(let m=0,_=l.length;m<_;m++)if(l[m].visible&&l[m].active){let y=l[m].geometryIndex,v=!1;if(d&&(this.getMatrixAt(m,hn),this.getBoundingSphereAt(y,os).applyMatrix4(hn),v=!x.intersectsSphere(os,n)),!v){let M=u[y];c[f]=M.start*a,h[f]=M.count,g[f]=m,f++}}p.needsUpdate=!0,this._multiDrawCount=f,this._visibilityChanged=!1}onBeforeShadow(t,e,n,i,r,o){this.onBeforeRender(t,null,i,r,o)}},Xe=class extends Oe{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new _t(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},sh=new F,rh=new F,em=new Gt,Lo=new _i,Ic=new Fe,ff=new F,nm=new F,Vn=class extends ae{constructor(t=new qt,e=new Xe){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)sh.fromBufferAttribute(e,i-1),rh.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=sh.distanceTo(rh);t.setAttribute("lineDistance",new Ct(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ic.copy(n.boundingSphere),Ic.applyMatrix4(i),Ic.radius+=r,t.ray.intersectsSphere(Ic)===!1)return;em.copy(i).invert(),Lo.copy(t.ray).applyMatrix4(em);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let p=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=p,f=g-1;x<f;x+=c){let m=h.getX(x),_=h.getX(x+1),y=Pc(this,t,Lo,l,m,_,x);y&&e.push(y)}if(this.isLineLoop){let x=h.getX(g-1),f=h.getX(p),m=Pc(this,t,Lo,l,x,f,g-1);m&&e.push(m)}}else{let p=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let x=p,f=g-1;x<f;x+=c){let m=Pc(this,t,Lo,l,x,x+1,x);m&&e.push(m)}if(this.isLineLoop){let x=Pc(this,t,Lo,l,g-1,p,g-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Pc(s,t,e,n,i,r,o){let a=s.geometry.attributes.position;if(sh.fromBufferAttribute(a,i),rh.fromBufferAttribute(a,r),e.distanceSqToSegment(sh,rh,ff,nm)>n)return;ff.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(ff);if(!(c<t.near||c>t.far))return{distance:c,point:nm.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}var im=new F,sm=new F,Tn=class extends Vn{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)im.fromBufferAttribute(e,i),sm.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+im.distanceTo(sm);t.setAttribute("lineDistance",new Ct(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},ea=class extends Vn{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},Lr=class extends Oe{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new _t(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},rm=new Gt,Tf=new _i,Lc=new Fe,Dc=new F,na=class extends ae{constructor(t=new qt,e=new Lr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Lc.copy(n.boundingSphere),Lc.applyMatrix4(i),Lc.radius+=r,t.ray.intersectsSphere(Lc)===!1)return;rm.copy(i).invert(),Tf.copy(t.ray).applyMatrix4(rm);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let g=d,x=p;g<x;g++){let f=c.getX(g);Dc.fromBufferAttribute(u,f),om(Dc,f,l,i,t,e,this)}}else{let d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let g=d,x=p;g<x;g++)Dc.fromBufferAttribute(u,g),om(Dc,g,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function om(s,t,e,n,i,r,o){let a=Tf.distanceSqToPoint(s);if(a<e){let l=new F;Tf.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var ia=class extends Le{constructor(t,e,n,i,r=_e,o=_e,a,l,c){super(t,e,n,i,r,o,a,l,c),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;let h=this;function u(){h.needsUpdate=!0,h._requestVideoFrameCallbackId=t.requestVideoFrameCallback(u)}"requestVideoFrameCallback"in t&&(this._requestVideoFrameCallbackId=t.requestVideoFrameCallback(u))}clone(){return new this.constructor(this.image).copy(this)}update(){let t=this.image;"requestVideoFrameCallback"in t===!1&&t.readyState>=t.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),super.dispose()}},oh=class extends ia{constructor(t,e,n,i,r,o,a,l){super({},t,e,n,i,r,o,a,l),this.isVideoFrameTexture=!0}update(){}clone(){return new this.constructor().copy(this)}setFrame(t){this.image=t,this.needsUpdate=!0}},ah=class extends Le{constructor(t,e){super({width:t,height:e}),this.isFramebufferTexture=!0,this.magFilter=We,this.minFilter=We,this.generateMipmaps=!1,this.needsUpdate=!0}},As=class extends Le{constructor(t,e,n,i,r,o,a,l,c,h,u,d){super(null,o,a,l,c,h,i,r,u,d),this.isCompressedTexture=!0,this.image={width:e,height:n},this.mipmaps=t,this.flipY=!1,this.generateMipmaps=!1}},lh=class extends As{constructor(t,e,n,i,r,o){super(t,e,n,r,o),this.isCompressedArrayTexture=!0,this.image.depth=i,this.wrapR=on,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},ch=class extends As{constructor(t,e,n){super(void 0,t[0].width,t[0].height,e,n,si),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=t}},Dr=class extends Le{constructor(t,e,n,i,r,o,a,l,c){super(t,e,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ur=class extends Le{constructor(t,e,n=ri,i,r,o,a=We,l=We,c,h=gs,u=1){if(h!==gs&&h!==Bs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,i,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new kn(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Fr=class extends Le{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},sa=class s extends qt{constructor(t=1,e=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:i,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=e/2,u=Math.PI/2*t,d=e,p=2*u+d,g=n*2+r,x=i+1,f=new F,m=new F;for(let _=0;_<=g;_++){let y=0,v=0,M=0,w=0;if(_<=n){let b=_/n,T=b*Math.PI/2;v=-h-t*Math.cos(T),M=t*Math.sin(T),w=-t*Math.cos(T),y=b*u}else if(_<=n+r){let b=(_-n)/r;v=-h+b*e,M=t,w=0,y=u+b*d}else{let b=(_-n-r)/n,T=b*Math.PI/2;v=h+t*Math.sin(T),M=t*Math.cos(T),w=t*Math.sin(T),y=u+d+b*u}let S=Math.max(0,Math.min(1,y/p)),A=0;_===0?A=.5/i:_===g&&(A=-.5/i);for(let b=0;b<=i;b++){let T=b/i,P=T*Math.PI*2,U=Math.sin(P),V=Math.cos(P);m.x=-M*V,m.y=v,m.z=M*U,a.push(m.x,m.y,m.z),f.set(-M*V,w,M*U),f.normalize(),l.push(f.x,f.y,f.z),c.push(T+A,S)}if(_>0){let b=(_-1)*x;for(let T=0;T<i;T++){let P=b+T,U=b+T+1,V=_*x+T,W=_*x+T+1;o.push(P,U,V),o.push(U,W,V)}}}this.setIndex(o),this.setAttribute("position",new Ct(a,3)),this.setAttribute("normal",new Ct(l,3)),this.setAttribute("uv",new Ct(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},ra=class s extends qt{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new F,h=new mt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let p=n+u/e*i;c.x=t*Math.cos(p),c.y=t*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Ct(o,3)),this.setAttribute("normal",new Ct(a,3)),this.setAttribute("uv",new Ct(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Nr=class s extends qt{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],d=[],p=[],g=0,x=[],f=n/2,m=0;_(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Ct(u,3)),this.setAttribute("normal",new Ct(d,3)),this.setAttribute("uv",new Ct(p,2));function _(){let v=new F,M=new F,w=0,S=(e-t)/n;for(let A=0;A<=r;A++){let b=[],T=A/r,P=T*(e-t)+t;for(let U=0;U<=i;U++){let V=U/i,W=V*l+a,z=Math.sin(W),R=Math.cos(W);M.x=P*z,M.y=-T*n+f,M.z=P*R,u.push(M.x,M.y,M.z),v.set(z,S,R).normalize(),d.push(v.x,v.y,v.z),p.push(V,1-T),b.push(g++)}x.push(b)}for(let A=0;A<i;A++)for(let b=0;b<r;b++){let T=x[b][A],P=x[b+1][A],U=x[b+1][A+1],V=x[b][A+1];(t>0||b!==0)&&(h.push(T,P,V),w+=3),(e>0||b!==r-1)&&(h.push(P,U,V),w+=3)}c.addGroup(m,w,0),m+=w}function y(v){let M=g,w=new mt,S=new F,A=0,b=v===!0?t:e,T=v===!0?1:-1;for(let U=1;U<=i;U++)u.push(0,f*T,0),d.push(0,T,0),p.push(.5,.5),g++;let P=g;for(let U=0;U<=i;U++){let W=U/i*l+a,z=Math.cos(W),R=Math.sin(W);S.x=b*R,S.y=f*T,S.z=b*z,u.push(S.x,S.y,S.z),d.push(0,T,0),w.x=z*.5+.5,w.y=R*.5*T+.5,p.push(w.x,w.y),g++}for(let U=0;U<i;U++){let V=M+U,W=P+U;v===!0?h.push(W,W+1,V):h.push(W+1,W,V),A+=3}c.addGroup(m,A,v===!0?1:2),m+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Br=class s extends Nr{constructor(t=1,e=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},bi=class s extends qt{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],o=[];a(i),c(n),h(),this.setAttribute("position",new Ct(r,3)),this.setAttribute("normal",new Ct(r.slice(),3)),this.setAttribute("uv",new Ct(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let y=new F,v=new F,M=new F;for(let w=0;w<e.length;w+=3)p(e[w+0],y),p(e[w+1],v),p(e[w+2],M),l(y,v,M,_)}function l(_,y,v,M){let w=M+1,S=[];for(let A=0;A<=w;A++){S[A]=[];let b=_.clone().lerp(v,A/w),T=y.clone().lerp(v,A/w),P=w-A;for(let U=0;U<=P;U++)U===0&&A===w?S[A][U]=b:S[A][U]=b.clone().lerp(T,U/P)}for(let A=0;A<w;A++)for(let b=0;b<2*(w-A)-1;b++){let T=Math.floor(b/2);b%2===0?(d(S[A][T+1]),d(S[A+1][T]),d(S[A][T])):(d(S[A][T+1]),d(S[A+1][T+1]),d(S[A+1][T]))}}function c(_){let y=new F;for(let v=0;v<r.length;v+=3)y.x=r[v+0],y.y=r[v+1],y.z=r[v+2],y.normalize().multiplyScalar(_),r[v+0]=y.x,r[v+1]=y.y,r[v+2]=y.z}function h(){let _=new F;for(let y=0;y<r.length;y+=3){_.x=r[y+0],_.y=r[y+1],_.z=r[y+2];let v=f(_)/2/Math.PI+.5,M=m(_)/Math.PI+.5;o.push(v,1-M)}g(),u()}function u(){for(let _=0;_<o.length;_+=6){let y=o[_+0],v=o[_+2],M=o[_+4],w=Math.max(y,v,M),S=Math.min(y,v,M);w>.9&&S<.1&&(y<.2&&(o[_+0]+=1),v<.2&&(o[_+2]+=1),M<.2&&(o[_+4]+=1))}}function d(_){r.push(_.x,_.y,_.z)}function p(_,y){let v=_*3;y.x=t[v+0],y.y=t[v+1],y.z=t[v+2]}function g(){let _=new F,y=new F,v=new F,M=new F,w=new mt,S=new mt,A=new mt;for(let b=0,T=0;b<r.length;b+=9,T+=6){_.set(r[b+0],r[b+1],r[b+2]),y.set(r[b+3],r[b+4],r[b+5]),v.set(r[b+6],r[b+7],r[b+8]),w.set(o[T+0],o[T+1]),S.set(o[T+2],o[T+3]),A.set(o[T+4],o[T+5]),M.copy(_).add(y).add(v).divideScalar(3);let P=f(M);x(w,T+0,_,P),x(S,T+2,y,P),x(A,T+4,v,P)}}function x(_,y,v,M){M<0&&_.x===1&&(o[y]=_.x-1),v.x===0&&v.z===0&&(o[y]=M/2/Math.PI+.5)}function f(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.details)}},oa=class s extends bi{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Uc=new F,Fc=new F,df=new F,Nc=new On,aa=class extends qt{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let i=Math.pow(10,4),r=Math.cos(ms*e),o=t.getIndex(),a=t.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d={},p=[];for(let g=0;g<l;g+=3){o?(c[0]=o.getX(g),c[1]=o.getX(g+1),c[2]=o.getX(g+2)):(c[0]=g,c[1]=g+1,c[2]=g+2);let{a:x,b:f,c:m}=Nc;if(x.fromBufferAttribute(a,c[0]),f.fromBufferAttribute(a,c[1]),m.fromBufferAttribute(a,c[2]),Nc.getNormal(df),u[0]=`${Math.round(x.x*i)},${Math.round(x.y*i)},${Math.round(x.z*i)}`,u[1]=`${Math.round(f.x*i)},${Math.round(f.y*i)},${Math.round(f.z*i)}`,u[2]=`${Math.round(m.x*i)},${Math.round(m.y*i)},${Math.round(m.z*i)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let _=0;_<3;_++){let y=(_+1)%3,v=u[_],M=u[y],w=Nc[h[_]],S=Nc[h[y]],A=`${v}_${M}`,b=`${M}_${v}`;b in d&&d[b]?(df.dot(d[b].normal)<=r&&(p.push(w.x,w.y,w.z),p.push(S.x,S.y,S.z)),d[b]=null):A in d||(d[A]={index0:c[_],index1:c[y],normal:df.clone()})}}for(let g in d)if(d[g]){let{index0:x,index1:f}=d[g];Uc.fromBufferAttribute(a,x),Fc.fromBufferAttribute(a,f),p.push(Uc.x,Uc.y,Uc.z),p.push(Fc.x,Fc.y,Fc.z)}this.setAttribute("position",new Ct(p,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},pn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);let h=n[i],d=n[i+1]-h,p=(o-h)/d;return(i+p)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),l=e||(o.isVector2?new mt:new F);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new F,i=[],r=[],o=[],a=new F,l=new Gt;for(let p=0;p<=t;p++){let g=p/t;i[p]=this.getTangentAt(g,new F)}r[0]=new F,o[0]=new F;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(i[p-1],i[p]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Wt(i[p-1].dot(i[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,g))}o[p].crossVectors(i[p],r[p])}if(e===!0){let p=Math.acos(Wt(r[0].dot(r[t]),-1,1));p/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(i[g],p*g)),o[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Es=class extends pn{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new mt){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*u+this.aX,c=d*u+p*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},la=class extends Es{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Ld(){let s=0,t=0,e=0,n=0;function i(r,o,a,l){s=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,p=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,p*=h,i(o,a,d,p)},calc:function(r){let o=r*r,a=o*r;return s+t*r+e*o+n*a}}}var Bc=new F,pf=new Ld,mf=new Ld,gf=new Ld,ca=class extends pn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new F){let n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%r]:(Bc.subVectors(i[0],i[1]).add(i[0]),c=Bc);let u=i[a%r],d=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(Bc.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Bc),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),p),x=Math.pow(u.distanceToSquared(d),p),f=Math.pow(d.distanceToSquared(h),p);x<1e-4&&(x=1),g<1e-4&&(g=x),f<1e-4&&(f=x),pf.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,x,f),mf.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,x,f),gf.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,x,f)}else this.curveType==="catmullrom"&&(pf.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),mf.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),gf.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(pf.calc(l),mf.calc(l),gf.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new F().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function am(s,t,e,n,i){let r=(n-t)*.5,o=(i-e)*.5,a=s*s,l=s*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*s+e}function jy(s,t){let e=1-s;return e*e*t}function Qy(s,t){return 2*(1-s)*s*t}function tv(s,t){return s*s*t}function Oo(s,t,e,n){return jy(s,t)+Qy(s,e)+tv(s,n)}function ev(s,t){let e=1-s;return e*e*e*t}function nv(s,t){let e=1-s;return 3*e*e*s*t}function iv(s,t){return 3*(1-s)*s*s*t}function sv(s,t){return s*s*s*t}function ko(s,t,e,n,i){return ev(s,t)+nv(s,e)+iv(s,n)+sv(s,i)}var Or=class extends pn{constructor(t=new mt,e=new mt,n=new mt,i=new mt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new mt){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ko(t,i.x,r.x,o.x,a.x),ko(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ha=class extends pn{constructor(t=new F,e=new F,n=new F,i=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new F){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ko(t,i.x,r.x,o.x,a.x),ko(t,i.y,r.y,o.y,a.y),ko(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},kr=class extends pn{constructor(t=new mt,e=new mt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new mt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new mt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ua=class extends pn{constructor(t=new F,e=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new F){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new F){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},zr=class extends pn{constructor(t=new mt,e=new mt,n=new mt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new mt){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Oo(t,i.x,r.x,o.x),Oo(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Vr=class extends pn{constructor(t=new F,e=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new F){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Oo(t,i.x,r.x,o.x),Oo(t,i.y,r.y,o.y),Oo(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Gr=class extends pn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new mt){let n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(am(a,l.x,c.x,h.x,u.x),am(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new mt().fromArray(i))}return this}},hh=Object.freeze({__proto__:null,ArcCurve:la,CatmullRomCurve3:ca,CubicBezierCurve:Or,CubicBezierCurve3:ha,EllipseCurve:Es,LineCurve:kr,LineCurve3:ua,QuadraticBezierCurve:zr,QuadraticBezierCurve3:Vr,SplineCurve:Gr}),fa=class extends pn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new hh[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new hh[i.type]().fromJSON(i))}return this}},Cs=class extends fa{constructor(t){super(),this.type="Path",this.currentPoint=new mt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new kr(this.currentPoint.clone(),new mt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new zr(this.currentPoint.clone(),new mt(t,e),new mt(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,o){let a=new Or(this.currentPoint.clone(),new mt(t,e),new mt(n,i),new mt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Gr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,r,o),this}absarc(t,e,n,i,r,o){return this.absellipse(t,e,n,n,i,r,o),this}ellipse(t,e,n,i,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,r,o,a,l),this}absellipse(t,e,n,i,r,o,a,l){let c=new Es(t,e,n,i,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},jn=class extends Cs{constructor(t){super(t),this.uuid=vn(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new Cs().fromJSON(i))}return this}};function rv(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=_0(s,0,i,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=hv(s,t,r,e)),s.length>80*e){a=1/0,l=1/0;let h=-1/0,u=-1/0;for(let d=e;d<i;d+=e){let p=s[d],g=s[d+1];p<a&&(a=p),g<l&&(l=g),p>h&&(h=p),g>u&&(u=g)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return da(r,o,e,a,l,c,0),o}function _0(s,t,e,n,i){let r;if(i===Mv(s,t,e,n)>0)for(let o=t;o<e;o+=n)r=lm(o/n|0,s[o],s[o+1],r);else for(let o=e-n;o>=t;o-=n)r=lm(o/n|0,s[o],s[o+1],r);return r&&Hr(r,r.next)&&(ma(r),r=r.next),r}function Rs(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(Hr(e,e.next)||we(e.prev,e,e.next)===0)){if(ma(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function da(s,t,e,n,i,r,o){if(!s)return;!o&&r&&mv(s,n,i,r);let a=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?av(s,n,i,r):ov(s)){t.push(l.i,s.i,c.i),ma(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=lv(Rs(s),t),da(s,t,e,n,i,r,2)):o===2&&cv(s,t,e,n,i,r):da(Rs(s),t,e,n,i,r,1);break}}}function ov(s){let t=s.prev,e=s,n=s.next;if(we(t,e,n)>=0)return!1;let i=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(i,r,o),u=Math.min(a,l,c),d=Math.max(i,r,o),p=Math.max(a,l,c),g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=p&&Fo(i,a,r,l,o,c,g.x,g.y)&&we(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function av(s,t,e,n){let i=s.prev,r=s,o=s.next;if(we(i,r,o)>=0)return!1;let a=i.x,l=r.x,c=o.x,h=i.y,u=r.y,d=o.y,p=Math.min(a,l,c),g=Math.min(h,u,d),x=Math.max(a,l,c),f=Math.max(h,u,d),m=Af(p,g,t,e,n),_=Af(x,f,t,e,n),y=s.prevZ,v=s.nextZ;for(;y&&y.z>=m&&v&&v.z<=_;){if(y.x>=p&&y.x<=x&&y.y>=g&&y.y<=f&&y!==i&&y!==o&&Fo(a,h,l,u,c,d,y.x,y.y)&&we(y.prev,y,y.next)>=0||(y=y.prevZ,v.x>=p&&v.x<=x&&v.y>=g&&v.y<=f&&v!==i&&v!==o&&Fo(a,h,l,u,c,d,v.x,v.y)&&we(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;y&&y.z>=m;){if(y.x>=p&&y.x<=x&&y.y>=g&&y.y<=f&&y!==i&&y!==o&&Fo(a,h,l,u,c,d,y.x,y.y)&&we(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;v&&v.z<=_;){if(v.x>=p&&v.x<=x&&v.y>=g&&v.y<=f&&v!==i&&v!==o&&Fo(a,h,l,u,c,d,v.x,v.y)&&we(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function lv(s,t){let e=s;do{let n=e.prev,i=e.next.next;!Hr(n,i)&&b0(n,e,e.next,i)&&pa(n,i)&&pa(i,n)&&(t.push(n.i,e.i,i.i),ma(e),ma(e.next),e=s=i),e=e.next}while(e!==s);return Rs(e)}function cv(s,t,e,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&yv(o,a)){let l=S0(o,a);o=Rs(o,o.next),l=Rs(l,l.next),da(o,t,e,n,i,r,0),da(l,t,e,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function hv(s,t,e,n){let i=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:s.length,c=_0(s,a,l,n,!1);c===c.next&&(c.steiner=!0),i.push(xv(c))}i.sort(uv);for(let r=0;r<i.length;r++)e=fv(i[r],e);return e}function uv(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function fv(s,t){let e=dv(s,t);if(!e)return t;let n=S0(e,s);return Rs(n,n.next),Rs(e,e.next)}function dv(s,t){let e=t,n=s.x,i=s.y,r=-1/0,o;if(Hr(s,e))return e;do{if(Hr(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let u=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&M0(i<c?n:r,i,l,c,i<c?r:n,i,e.x,e.y)){let u=Math.abs(i-e.y)/(n-e.x);pa(e,s)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&pv(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function pv(s,t){return we(s.prev,s,t.prev)<0&&we(t.next,s,s.next)<0}function mv(s,t,e,n){let i=s;do i.z===0&&(i.z=Af(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,gv(i)}function gv(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,e*=2}while(t>1);return s}function Af(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function xv(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function M0(s,t,e,n,i,r,o,a){return(i-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(i-o)*(n-a)}function Fo(s,t,e,n,i,r,o,a){return!(s===o&&t===a)&&M0(s,t,e,n,i,r,o,a)}function yv(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!vv(s,t)&&(pa(s,t)&&pa(t,s)&&_v(s,t)&&(we(s.prev,s,t.prev)||we(s,t.prev,t))||Hr(s,t)&&we(s.prev,s,s.next)>0&&we(t.prev,t,t.next)>0)}function we(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Hr(s,t){return s.x===t.x&&s.y===t.y}function b0(s,t,e,n){let i=kc(we(s,t,e)),r=kc(we(s,t,n)),o=kc(we(e,n,s)),a=kc(we(e,n,t));return!!(i!==r&&o!==a||i===0&&Oc(s,e,t)||r===0&&Oc(s,n,t)||o===0&&Oc(e,s,n)||a===0&&Oc(e,t,n))}function Oc(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function kc(s){return s>0?1:s<0?-1:0}function vv(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&b0(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function pa(s,t){return we(s.prev,s,s.next)<0?we(s,t,s.next)>=0&&we(s,s.prev,t)>=0:we(s,t,s.prev)<0||we(s,s.next,t)<0}function _v(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function S0(s,t){let e=Ef(s.i,s.x,s.y),n=Ef(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function lm(s,t,e,n){let i=Ef(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function ma(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Ef(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Mv(s,t,e,n){let i=0;for(let r=t,o=e-n;r<e;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var Cf=class{static triangulate(t,e,n=2){return rv(t,e,n)}},In=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];cm(t),hm(n,t);let o=t.length;e.forEach(cm);for(let l=0;l<e.length;l++)i.push(o),o+=e[l].length,hm(n,e[l]);let a=Cf.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function cm(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function hm(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var ga=class s extends qt{constructor(t=new jn([new mt(.5,.5),new mt(-.5,.5),new mt(-.5,-.5),new mt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Ct(i,3)),this.setAttribute("uv",new Ct(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:p-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,f=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:bv,y,v=!1,M,w,S,A;m&&(y=m.getSpacedPoints(h),v=!0,d=!1,M=m.computeFrenetFrames(h,!1),w=new F,S=new F,A=new F),d||(f=0,p=0,g=0,x=0);let b=a.extractPoints(c),T=b.shape,P=b.holes;if(!In.isClockWise(T)){T=T.reverse();for(let tt=0,H=P.length;tt<H;tt++){let Y=P[tt];In.isClockWise(Y)&&(P[tt]=Y.reverse())}}function V(tt){let Y=10000000000000001e-36,G=tt[0];for(let rt=1;rt<=tt.length;rt++){let ct=rt%tt.length,dt=tt[ct],gt=dt.x-G.x,vt=dt.y-G.y,L=gt*gt+vt*vt,E=Math.max(Math.abs(dt.x),Math.abs(dt.y),Math.abs(G.x),Math.abs(G.y)),J=Y*E*E;if(L<=J){tt.splice(ct,1),rt--;continue}G=dt}}V(T),P.forEach(V);let W=P.length,z=T;for(let tt=0;tt<W;tt++){let H=P[tt];T=T.concat(H)}function R(tt,H,Y){return H||console.error("THREE.ExtrudeGeometry: vec does not exist"),tt.clone().addScaledVector(H,Y)}let k=T.length;function D(tt,H,Y){let G,rt,ct,dt=tt.x-H.x,gt=tt.y-H.y,vt=Y.x-tt.x,L=Y.y-tt.y,E=dt*dt+gt*gt,J=dt*L-gt*vt;if(Math.abs(J)>Number.EPSILON){let ht=Math.sqrt(E),yt=Math.sqrt(vt*vt+L*L),ft=H.x-gt/ht,Lt=H.y+dt/ht,wt=Y.x-L/yt,Nt=Y.y+vt/yt,Bt=((wt-ft)*L-(Nt-Lt)*vt)/(dt*L-gt*vt);G=ft+dt*Bt-tt.x,rt=Lt+gt*Bt-tt.y;let Mt=G*G+rt*rt;if(Mt<=2)return new mt(G,rt);ct=Math.sqrt(Mt/2)}else{let ht=!1;dt>Number.EPSILON?vt>Number.EPSILON&&(ht=!0):dt<-Number.EPSILON?vt<-Number.EPSILON&&(ht=!0):Math.sign(gt)===Math.sign(L)&&(ht=!0),ht?(G=-gt,rt=dt,ct=Math.sqrt(E)):(G=dt,rt=gt,ct=Math.sqrt(E/2))}return new mt(G/ct,rt/ct)}let Z=[];for(let tt=0,H=z.length,Y=H-1,G=tt+1;tt<H;tt++,Y++,G++)Y===H&&(Y=0),G===H&&(G=0),Z[tt]=D(z[tt],z[Y],z[G]);let st=[],j,ot=Z.concat();for(let tt=0,H=W;tt<H;tt++){let Y=P[tt];j=[];for(let G=0,rt=Y.length,ct=rt-1,dt=G+1;G<rt;G++,ct++,dt++)ct===rt&&(ct=0),dt===rt&&(dt=0),j[G]=D(Y[G],Y[ct],Y[dt]);st.push(j),ot=ot.concat(j)}let pt;if(f===0)pt=In.triangulateShape(z,P);else{let tt=[],H=[];for(let Y=0;Y<f;Y++){let G=Y/f,rt=p*Math.cos(G*Math.PI/2),ct=g*Math.sin(G*Math.PI/2)+x;for(let dt=0,gt=z.length;dt<gt;dt++){let vt=R(z[dt],Z[dt],ct);O(vt.x,vt.y,-rt),G===0&&tt.push(vt)}for(let dt=0,gt=W;dt<gt;dt++){let vt=P[dt];j=st[dt];let L=[];for(let E=0,J=vt.length;E<J;E++){let ht=R(vt[E],j[E],ct);O(ht.x,ht.y,-rt),G===0&&L.push(ht)}G===0&&H.push(L)}}pt=In.triangulateShape(tt,H)}let X=pt.length,K=g+x;for(let tt=0;tt<k;tt++){let H=d?R(T[tt],ot[tt],K):T[tt];v?(S.copy(M.normals[0]).multiplyScalar(H.x),w.copy(M.binormals[0]).multiplyScalar(H.y),A.copy(y[0]).add(S).add(w),O(A.x,A.y,A.z)):O(H.x,H.y,0)}for(let tt=1;tt<=h;tt++)for(let H=0;H<k;H++){let Y=d?R(T[H],ot[H],K):T[H];v?(S.copy(M.normals[tt]).multiplyScalar(Y.x),w.copy(M.binormals[tt]).multiplyScalar(Y.y),A.copy(y[tt]).add(S).add(w),O(A.x,A.y,A.z)):O(Y.x,Y.y,u/h*tt)}for(let tt=f-1;tt>=0;tt--){let H=tt/f,Y=p*Math.cos(H*Math.PI/2),G=g*Math.sin(H*Math.PI/2)+x;for(let rt=0,ct=z.length;rt<ct;rt++){let dt=R(z[rt],Z[rt],G);O(dt.x,dt.y,u+Y)}for(let rt=0,ct=P.length;rt<ct;rt++){let dt=P[rt];j=st[rt];for(let gt=0,vt=dt.length;gt<vt;gt++){let L=R(dt[gt],j[gt],G);v?O(L.x,L.y+y[h-1].y,y[h-1].x+Y):O(L.x,L.y,u+Y)}}}N(),B();function N(){let tt=i.length/3;if(d){let H=0,Y=k*H;for(let G=0;G<X;G++){let rt=pt[G];Q(rt[2]+Y,rt[1]+Y,rt[0]+Y)}H=h+f*2,Y=k*H;for(let G=0;G<X;G++){let rt=pt[G];Q(rt[0]+Y,rt[1]+Y,rt[2]+Y)}}else{for(let H=0;H<X;H++){let Y=pt[H];Q(Y[2],Y[1],Y[0])}for(let H=0;H<X;H++){let Y=pt[H];Q(Y[0]+k*h,Y[1]+k*h,Y[2]+k*h)}}n.addGroup(tt,i.length/3-tt,0)}function B(){let tt=i.length/3,H=0;q(z,H),H+=z.length;for(let Y=0,G=P.length;Y<G;Y++){let rt=P[Y];q(rt,H),H+=rt.length}n.addGroup(tt,i.length/3-tt,1)}function q(tt,H){let Y=tt.length;for(;--Y>=0;){let G=Y,rt=Y-1;rt<0&&(rt=tt.length-1);for(let ct=0,dt=h+f*2;ct<dt;ct++){let gt=k*ct,vt=k*(ct+1),L=H+G+gt,E=H+rt+gt,J=H+rt+vt,ht=H+G+vt;nt(L,E,J,ht)}}}function O(tt,H,Y){l.push(tt),l.push(H),l.push(Y)}function Q(tt,H,Y){ut(tt),ut(H),ut(Y);let G=i.length/3,rt=_.generateTopUV(n,i,G-3,G-2,G-1);I(rt[0]),I(rt[1]),I(rt[2])}function nt(tt,H,Y,G){ut(tt),ut(H),ut(G),ut(H),ut(Y),ut(G);let rt=i.length/3,ct=_.generateSideWallUV(n,i,rt-6,rt-3,rt-2,rt-1);I(ct[0]),I(ct[1]),I(ct[3]),I(ct[1]),I(ct[2]),I(ct[3])}function ut(tt){i.push(l[tt*3+0]),i.push(l[tt*3+1]),i.push(l[tt*3+2])}function I(tt){r.push(tt.x),r.push(tt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Sv(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new hh[i.type]().fromJSON(i)),new s(n,t.options)}},bv={generateTopUV:function(s,t,e,n,i){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new mt(r,o),new mt(a,l),new mt(c,h)]},generateSideWallUV:function(s,t,e,n,i,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[i*3],p=t[i*3+1],g=t[i*3+2],x=t[r*3],f=t[r*3+1],m=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new mt(o,1-l),new mt(c,1-u),new mt(d,1-g),new mt(x,1-m)]:[new mt(a,1-l),new mt(h,1-u),new mt(p,1-g),new mt(f,1-m)]}};function Sv(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var xa=class s extends bi{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},ya=class s extends qt{constructor(t=[new mt(0,-.5),new mt(.5,0),new mt(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=Wt(i,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,u=new F,d=new mt,p=new F,g=new F,x=new F,f=0,m=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:f=t[_+1].x-t[_].x,m=t[_+1].y-t[_].y,p.x=m*1,p.y=-f,p.z=m*0,x.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:f=t[_+1].x-t[_].x,m=t[_+1].y-t[_].y,p.x=m*1,p.y=-f,p.z=m*0,g.copy(p),p.x+=x.x,p.y+=x.y,p.z+=x.z,p.normalize(),l.push(p.x,p.y,p.z),x.copy(g)}for(let _=0;_<=e;_++){let y=n+_*h*i,v=Math.sin(y),M=Math.cos(y);for(let w=0;w<=t.length-1;w++){u.x=t[w].x*v,u.y=t[w].y,u.z=t[w].x*M,o.push(u.x,u.y,u.z),d.x=_/e,d.y=w/(t.length-1),a.push(d.x,d.y);let S=l[3*w+0]*v,A=l[3*w+1],b=l[3*w+0]*M;c.push(S,A,b)}}for(let _=0;_<e;_++)for(let y=0;y<t.length-1;y++){let v=y+_*t.length,M=v,w=v+t.length,S=v+t.length+1,A=v+1;r.push(M,w,A),r.push(S,A,w)}this.setIndex(r),this.setAttribute("position",new Ct(o,3)),this.setAttribute("uv",new Ct(a,2)),this.setAttribute("normal",new Ct(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}},Wr=class s extends bi{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Is=class s extends qt{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=t/a,d=e/l,p=[],g=[],x=[],f=[];for(let m=0;m<h;m++){let _=m*d-o;for(let y=0;y<c;y++){let v=y*u-r;g.push(v,-_,0),x.push(0,0,1),f.push(y/a),f.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<a;_++){let y=_+c*m,v=_+c*(m+1),M=_+1+c*(m+1),w=_+1+c*m;p.push(y,v,w),p.push(v,M,w)}this.setIndex(p),this.setAttribute("position",new Ct(g,3)),this.setAttribute("normal",new Ct(x,3)),this.setAttribute("uv",new Ct(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},va=class s extends qt{constructor(t=.5,e=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);let a=[],l=[],c=[],h=[],u=t,d=(e-t)/i,p=new F,g=new mt;for(let x=0;x<=i;x++){for(let f=0;f<=n;f++){let m=r+f/n*o;p.x=u*Math.cos(m),p.y=u*Math.sin(m),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/e+1)/2,g.y=(p.y/e+1)/2,h.push(g.x,g.y)}u+=d}for(let x=0;x<i;x++){let f=x*(n+1);for(let m=0;m<n;m++){let _=m+f,y=_,v=_+n+1,M=_+n+2,w=_+1;a.push(y,v,w),a.push(v,M,w)}}this.setIndex(a),this.setAttribute("position",new Ct(l,3)),this.setAttribute("normal",new Ct(c,3)),this.setAttribute("uv",new Ct(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},_a=class s extends qt{constructor(t=new jn([new mt(0,.5),new mt(-.5,-.5),new mt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],i=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Ct(i,3)),this.setAttribute("normal",new Ct(r,3)),this.setAttribute("uv",new Ct(o,2));function c(h){let u=i.length/3,d=h.extractPoints(e),p=d.shape,g=d.holes;In.isClockWise(p)===!1&&(p=p.reverse());for(let f=0,m=g.length;f<m;f++){let _=g[f];In.isClockWise(_)===!0&&(g[f]=_.reverse())}let x=In.triangulateShape(p,g);for(let f=0,m=g.length;f<m;f++){let _=g[f];p=p.concat(_)}for(let f=0,m=p.length;f<m;f++){let _=p[f];i.push(_.x,_.y,0),r.push(0,0,1),o.push(_.x,_.y)}for(let f=0,m=x.length;f<m;f++){let _=x[f],y=_[0]+u,v=_[1]+u,M=_[2]+u;n.push(y,v,M),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return wv(e,t)}static fromJSON(t,e){let n=[];for(let i=0,r=t.shapes.length;i<r;i++){let o=e[t.shapes[i]];n.push(o)}return new s(n,t.curveSegments)}};function wv(s,t){if(t.shapes=[],Array.isArray(s))for(let e=0,n=s.length;e<n;e++){let i=s[e];t.shapes.push(i.uuid)}else t.shapes.push(s.uuid);return t}var Hi=class s extends qt{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new F,d=new F,p=[],g=[],x=[],f=[];for(let m=0;m<=n;m++){let _=[],y=m/n,v=0;m===0&&o===0?v=.5/e:m===n&&l===Math.PI&&(v=-.5/e);for(let M=0;M<=e;M++){let w=M/e;u.x=-t*Math.cos(i+w*r)*Math.sin(o+y*a),u.y=t*Math.cos(o+y*a),u.z=t*Math.sin(i+w*r)*Math.sin(o+y*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),f.push(w+v,1-y),_.push(c++)}h.push(_)}for(let m=0;m<n;m++)for(let _=0;_<e;_++){let y=h[m][_+1],v=h[m][_],M=h[m+1][_],w=h[m+1][_+1];(m!==0||o>0)&&p.push(y,v,w),(m!==n-1||l<Math.PI)&&p.push(v,M,w)}this.setIndex(p),this.setAttribute("position",new Ct(g,3)),this.setAttribute("normal",new Ct(x,3)),this.setAttribute("uv",new Ct(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Ma=class s extends bi{constructor(t=1,e=0){let n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],i=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,i,t,e),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},ba=class s extends qt{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let o=[],a=[],l=[],c=[],h=new F,u=new F,d=new F;for(let p=0;p<=n;p++)for(let g=0;g<=i;g++){let x=g/i*r,f=p/n*Math.PI*2;u.x=(t+e*Math.cos(f))*Math.cos(x),u.y=(t+e*Math.cos(f))*Math.sin(x),u.z=e*Math.sin(f),a.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/i),c.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=i;g++){let x=(i+1)*p+g-1,f=(i+1)*(p-1)+g-1,m=(i+1)*(p-1)+g,_=(i+1)*p+g;o.push(x,f,_),o.push(f,m,_)}this.setIndex(o),this.setAttribute("position",new Ct(a,3)),this.setAttribute("normal",new Ct(l,3)),this.setAttribute("uv",new Ct(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}},Sa=class s extends qt{constructor(t=1,e=.4,n=64,i=8,r=2,o=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:t,tube:e,tubularSegments:n,radialSegments:i,p:r,q:o},n=Math.floor(n),i=Math.floor(i);let a=[],l=[],c=[],h=[],u=new F,d=new F,p=new F,g=new F,x=new F,f=new F,m=new F;for(let y=0;y<=n;++y){let v=y/n*r*Math.PI*2;_(v,r,o,t,p),_(v+.01,r,o,t,g),f.subVectors(g,p),m.addVectors(g,p),x.crossVectors(f,m),m.crossVectors(x,f),x.normalize(),m.normalize();for(let M=0;M<=i;++M){let w=M/i*Math.PI*2,S=-e*Math.cos(w),A=e*Math.sin(w);u.x=p.x+(S*m.x+A*x.x),u.y=p.y+(S*m.y+A*x.y),u.z=p.z+(S*m.z+A*x.z),l.push(u.x,u.y,u.z),d.subVectors(u,p).normalize(),c.push(d.x,d.y,d.z),h.push(y/n),h.push(M/i)}}for(let y=1;y<=n;y++)for(let v=1;v<=i;v++){let M=(i+1)*(y-1)+(v-1),w=(i+1)*y+(v-1),S=(i+1)*y+v,A=(i+1)*(y-1)+v;a.push(M,w,A),a.push(w,S,A)}this.setIndex(a),this.setAttribute("position",new Ct(l,3)),this.setAttribute("normal",new Ct(c,3)),this.setAttribute("uv",new Ct(h,2));function _(y,v,M,w,S){let A=Math.cos(y),b=Math.sin(y),T=M/v*y,P=Math.cos(T);S.x=w*(2+P)*.5*A,S.y=w*(2+P)*b*.5,S.z=w*Math.sin(T)*.5}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.tubularSegments,t.radialSegments,t.p,t.q)}},wa=class s extends qt{constructor(t=new Vr(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new F,l=new F,c=new mt,h=new F,u=[],d=[],p=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new Ct(u,3)),this.setAttribute("normal",new Ct(d,3)),this.setAttribute("uv",new Ct(p,2));function x(){for(let y=0;y<e;y++)f(y);f(r===!1?e:0),_(),m()}function f(y){h=t.getPointAt(y/e,h);let v=o.normals[y],M=o.binormals[y];for(let w=0;w<=i;w++){let S=w/i*Math.PI*2,A=Math.sin(S),b=-Math.cos(S);l.x=b*v.x+A*M.x,l.y=b*v.y+A*M.y,l.z=b*v.z+A*M.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function m(){for(let y=1;y<=e;y++)for(let v=1;v<=i;v++){let M=(i+1)*(y-1)+(v-1),w=(i+1)*y+(v-1),S=(i+1)*y+v,A=(i+1)*(y-1)+v;g.push(M,w,A),g.push(w,S,A)}}function _(){for(let y=0;y<=e;y++)for(let v=0;v<=i;v++)c.x=y/e,c.y=v/i,p.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new s(new hh[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},Ta=class extends qt{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){let e=[],n=new Set,i=new F,r=new F;if(t.index!==null){let o=t.attributes.position,a=t.index,l=t.groups;l.length===0&&(l=[{start:0,count:a.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],d=u.start,p=u.count;for(let g=d,x=d+p;g<x;g+=3)for(let f=0;f<3;f++){let m=a.getX(g+f),_=a.getX(g+(f+1)%3);i.fromBufferAttribute(o,m),r.fromBufferAttribute(o,_),um(i,r,n)===!0&&(e.push(i.x,i.y,i.z),e.push(r.x,r.y,r.z))}}}else{let o=t.attributes.position;for(let a=0,l=o.count/3;a<l;a++)for(let c=0;c<3;c++){let h=3*a+c,u=3*a+(c+1)%3;i.fromBufferAttribute(o,h),r.fromBufferAttribute(o,u),um(i,r,n)===!0&&(e.push(i.x,i.y,i.z),e.push(r.x,r.y,r.z))}}this.setAttribute("position",new Ct(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};function um(s,t,e){let n=`${s.x},${s.y},${s.z}-${t.x},${t.y},${t.z}`,i=`${t.x},${t.y},${t.z}-${s.x},${s.y},${s.z}`;return e.has(n)===!0||e.has(i)===!0?!1:(e.add(n),e.add(i),!0)}var fm=Object.freeze({__proto__:null,BoxGeometry:zi,CapsuleGeometry:sa,CircleGeometry:ra,ConeGeometry:Br,CylinderGeometry:Nr,DodecahedronGeometry:oa,EdgesGeometry:aa,ExtrudeGeometry:ga,IcosahedronGeometry:xa,LatheGeometry:ya,OctahedronGeometry:Wr,PlaneGeometry:Is,PolyhedronGeometry:bi,RingGeometry:va,ShapeGeometry:_a,SphereGeometry:Hi,TetrahedronGeometry:Ma,TorusGeometry:ba,TorusKnotGeometry:Sa,TubeGeometry:wa,WireframeGeometry:Ta}),Aa=class extends Oe{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new _t(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}},Ea=class extends ke{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Xr=class extends Oe{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new _t(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wi,this.normalScale=new mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ca=class extends Xr{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new mt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Wt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new _t(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new _t(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new _t(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}},Ra=class extends Oe{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new _t(16777215),this.specular=new _t(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wi,this.normalScale=new mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.combine=Qr,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ia=class extends Oe{constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new _t(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wi,this.normalScale=new mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Pa=class extends Oe{constructor(t){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wi,this.normalScale=new mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this}},Pn=class extends Oe{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new _t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wi,this.normalScale=new mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.combine=Qr,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},qr=class extends Oe{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=xd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Yr=class extends Oe{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},La=class extends Oe{constructor(t){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new _t(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wi,this.normalScale=new mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={MATCAP:""},this.color.copy(t.color),this.matcap=t.matcap,this.map=t.map,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.flatShading=t.flatShading,this.fog=t.fog,this}},Da=class extends Xe{constructor(t){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(t)}copy(t){return super.copy(t),this.scale=t.scale,this.dashSize=t.dashSize,this.gapSize=t.gapSize,this}};function ps(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function w0(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function T0(s){function t(i,r){return s[i]-s[r]}let e=s.length,n=new Array(e);for(let i=0;i!==e;++i)n[i]=i;return n.sort(t),n}function Rf(s,t,e){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=e[r]*t;for(let l=0;l!==t;++l)i[o++]=s[a+l]}return i}function Dd(s,t,e,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(t.push(r.time),e.push(...o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(t.push(r.time),o.toArray(e,e.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(t.push(r.time),e.push(o)),r=s[i++];while(r!==void 0)}function Tv(s,t,e,n,i=30){let r=s.clone();r.name=t;let o=[];for(let l=0;l<r.tracks.length;++l){let c=r.tracks[l],h=c.getValueSize(),u=[],d=[];for(let p=0;p<c.times.length;++p){let g=c.times[p]*i;if(!(g<e||g>=n)){u.push(c.times[p]);for(let x=0;x<h;++x)d.push(c.values[p*h+x])}}u.length!==0&&(c.times=ps(u,c.times.constructor),c.values=ps(d,c.values.constructor),o.push(c))}r.tracks=o;let a=1/0;for(let l=0;l<r.tracks.length;++l)a>r.tracks[l].times[0]&&(a=r.tracks[l].times[0]);for(let l=0;l<r.tracks.length;++l)r.tracks[l].shift(-1*a);return r.resetDuration(),r}function Av(s,t=0,e=s,n=30){n<=0&&(n=30);let i=e.tracks.length,r=t/n;for(let o=0;o<i;++o){let a=e.tracks[o],l=a.ValueTypeName;if(l==="bool"||l==="string")continue;let c=s.tracks.find(function(m){return m.name===a.name&&m.ValueTypeName===l});if(c===void 0)continue;let h=0,u=a.getValueSize();a.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(h=u/3);let d=0,p=c.getValueSize();c.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(d=p/3);let g=a.times.length-1,x;if(r<=a.times[0]){let m=h,_=u-h;x=a.values.slice(m,_)}else if(r>=a.times[g]){let m=g*u+h,_=m+u-h;x=a.values.slice(m,_)}else{let m=a.createInterpolant(),_=h,y=u-h;m.evaluate(r),x=m.resultBuffer.slice(_,y)}l==="quaternion"&&new Ye().fromArray(x).normalize().conjugate().toArray(x);let f=c.times.length;for(let m=0;m<f;++m){let _=m*p+d;if(l==="quaternion")Ye.multiplyQuaternionsFlat(c.values,_,x,0,c.values,_);else{let y=p-d*2;for(let v=0;v<y;++v)c.values[_+v]-=x[v]}}}return s.blendMode=du,s}var uh=class{static convertArray(t,e){return ps(t,e)}static isTypedArray(t){return w0(t)}static getKeyframeOrder(t){return T0(t)}static sortedArray(t,e,n){return Rf(t,e,n)}static flattenJSON(t,e,n,i){Dd(t,e,n,i)}static subclip(t,e,n,i,r=30){return Tv(t,e,n,i,r)}static makeClipAdditive(t,e=0,n=t,i=30){return Av(t,e,n,i)}},Wi=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];t:{e:{let o;n:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=e[++n],t<i)break e}o=e.length;break n}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break e}o=n,n=0;break n}break t}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let o=0;o!==i;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ua=class extends Wi{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Fi,endingEnd:Fi}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,o=t+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ni:r=t,a=2*e-n;break;case br:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ni:o=t,l=2*n-e;break;case br:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(n-e)/(i-e),x=g*g,f=x*g,m=-d*f+2*d*x-d*g,_=(1+d)*f+(-1.5-2*d)*x+(-.5+d)*g+1,y=(-1-p)*f+(1.5+p)*x+.5*g,v=p*f-p*x;for(let M=0;M!==a;++M)r[M]=m*o[h+M]+_*o[c+M]+y*o[l+M]+v*o[u+M];return r}},Zr=class extends Wi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(i-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},Fa=class extends Wi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},ln=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ps(e,this.TimeBufferType),this.values=ps(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ps(t.times,Array),values:ps(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Fa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Zr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ua(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Mr:e=this.InterpolantFactoryMethodDiscrete;break;case Go:e=this.InterpolantFactoryMethodLinear;break;case No:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Mr;case this.InterpolantFactoryMethodLinear:return Go;case this.InterpolantFactoryMethodSmooth:return No}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&w0(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===No,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(i)l=!0;else{let u=a*n,d=u-n,p=u+n;for(let g=0;g!==n;++g){let x=e[u+g];if(x!==e[d+g]||x!==e[p+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,d=o*n;for(let p=0;p!==n;++p)e[d+p]=e[u+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};ln.prototype.ValueTypeName="";ln.prototype.TimeBufferType=Float32Array;ln.prototype.ValueBufferType=Float32Array;ln.prototype.DefaultInterpolation=Go;var ti=class extends ln{constructor(t,e,n){super(t,e,n)}};ti.prototype.ValueTypeName="bool";ti.prototype.ValueBufferType=Array;ti.prototype.DefaultInterpolation=Mr;ti.prototype.InterpolantFactoryMethodLinear=void 0;ti.prototype.InterpolantFactoryMethodSmooth=void 0;var $r=class extends ln{constructor(t,e,n,i){super(t,e,n,i)}};$r.prototype.ValueTypeName="color";var Xi=class extends ln{constructor(t,e,n,i){super(t,e,n,i)}};Xi.prototype.ValueTypeName="number";var Na=class extends Wi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e),c=t*a;for(let h=c+a;c!==h;c+=4)Ye.slerpFlat(r,0,o,c-a,o,c,l);return r}},qi=class extends ln{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new Na(this.times,this.values,this.getValueSize(),t)}};qi.prototype.ValueTypeName="quaternion";qi.prototype.InterpolantFactoryMethodSmooth=void 0;var ei=class extends ln{constructor(t,e,n){super(t,e,n)}};ei.prototype.ValueTypeName="string";ei.prototype.ValueBufferType=Array;ei.prototype.DefaultInterpolation=Mr;ei.prototype.InterpolantFactoryMethodLinear=void 0;ei.prototype.InterpolantFactoryMethodSmooth=void 0;var Yi=class extends ln{constructor(t,e,n,i){super(t,e,n,i)}};Yi.prototype.ValueTypeName="vector";var Zi=class{constructor(t="",e=-1,n=[],i=Gl){this.name=t,this.tracks=n,this.duration=e,this.blendMode=i,this.uuid=vn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(t){let e=[],n=t.tracks,i=1/(t.fps||1);for(let o=0,a=n.length;o!==a;++o)e.push(Cv(n[o]).scale(i));let r=new this(t.name,t.duration,e,t.blendMode);return r.uuid=t.uuid,r.userData=JSON.parse(t.userData||"{}"),r}static toJSON(t){let e=[],n=t.tracks,i={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode,userData:JSON.stringify(t.userData)};for(let r=0,o=n.length;r!==o;++r)e.push(ln.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(t,e,n,i){let r=e.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let h=T0(l);l=Rf(l,1,h),c=Rf(c,1,h),!i&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new Xi(".morphTargetInfluences["+e[a].name+"]",l,c).scale(1/n))}return new this(t,-1,o)}static findByName(t,e){let n=t;if(!Array.isArray(t)){let i=t;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===e)return n[i];return null}static CreateClipsFromMorphTargetSequences(t,e,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=t.length;a<l;a++){let c=t[a],h=c.name.match(r);if(h&&h.length>1){let u=h[1],d=i[u];d||(i[u]=d=[]),d.push(c)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],e,n));return o}static parseAnimation(t,e){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,d,p,g,x){if(p.length!==0){let f=[],m=[];Dd(p,f,m,g),f.length!==0&&x.push(new u(d,f,m))}},i=[],r=t.name||"default",o=t.fps||30,a=t.blendMode,l=t.length||-1,c=t.hierarchy||[];for(let u=0;u<c.length;u++){let d=c[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let p={},g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let x=0;x<d[g].morphTargets.length;x++)p[d[g].morphTargets[x]]=-1;for(let x in p){let f=[],m=[];for(let _=0;_!==d[g].morphTargets.length;++_){let y=d[g];f.push(y.time),m.push(y.morphTarget===x?1:0)}i.push(new Xi(".morphTargetInfluence["+x+"]",f,m))}l=p.length*o}else{let p=".bones["+e[u].name+"]";n(Yi,p+".position",d,"pos",i),n(qi,p+".quaternion",d,"rot",i),n(Yi,p+".scale",d,"scl",i)}}return i.length===0?null:new this(r,l,i,a)}resetDuration(){let t=this.tracks,e=0;for(let n=0,i=t.length;n!==i;++n){let r=this.tracks[n];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){let t=[];for(let n=0;n<this.tracks.length;n++)t.push(this.tracks[n].clone());let e=new this.constructor(this.name,this.duration,t,this.blendMode);return e.userData=JSON.parse(JSON.stringify(this.userData)),e}toJSON(){return this.constructor.toJSON(this)}};function Ev(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Xi;case"vector":case"vector2":case"vector3":case"vector4":return Yi;case"color":return $r;case"quaternion":return qi;case"bool":case"boolean":return ti;case"string":return ei}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Cv(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=Ev(s.type);if(s.times===void 0){let e=[],n=[];Dd(s.keys,e,n,"value"),s.times=e,s.values=n}return t.parse!==void 0?t.parse(s):new t(s.name,s.times,s.values,s.interpolation)}var zn={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(this.files[s]=t)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},Jr=class{constructor(t,e,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],g=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Ud=new Jr,Ze=class{constructor(t){this.manager=t!==void 0?t:Ud,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Ze.DEFAULT_MATERIAL_NAME="__DEFAULT";var gi={},If=class extends Error{constructor(t,e){super(t),this.response=e}},Ln=class extends Ze{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=zn.get(`file:${t}`);if(r!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0),r;if(gi[t]!==void 0){gi[t].push({onLoad:e,onProgress:n,onError:i});return}gi[t]=[],gi[t].push({onLoad:e,onProgress:n,onError:i});let o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=gi[t],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),p=d?parseInt(d):0,g=p!==0,x=0,f=new ReadableStream({start(m){_();function _(){u.read().then(({done:y,value:v})=>{if(y)m.close();else{x+=v.byteLength;let M=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:p});for(let w=0,S=h.length;w<S;w++){let A=h[w];A.onProgress&&A.onProgress(M)}m.enqueue(v),_()}},y=>{m.error(y)})}}});return new Response(f)}else throw new If(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,p=new TextDecoder(d);return c.arrayBuffer().then(g=>p.decode(g))}}}).then(c=>{zn.add(`file:${t}`,c);let h=gi[t];delete gi[t];for(let u=0,d=h.length;u<d;u++){let p=h[u];p.onLoad&&p.onLoad(c)}}).catch(c=>{let h=gi[t];if(h===void 0)throw this.manager.itemError(t),c;delete gi[t];for(let u=0,d=h.length;u<d;u++){let p=h[u];p.onError&&p.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},fh=class extends Ze{constructor(t){super(t)}load(t,e,n,i){let r=this,o=new Ln(this.manager);o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(t,function(a){try{e(r.parse(JSON.parse(a)))}catch(l){i?i(l):console.error(l),r.manager.itemError(t)}},n,i)}parse(t){let e=[];for(let n=0;n<t.length;n++){let i=Zi.parse(t[n]);e.push(i)}return e}},dh=class extends Ze{constructor(t){super(t)}load(t,e,n,i){let r=this,o=[],a=new As,l=new Ln(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(r.withCredentials);let c=0;function h(u){l.load(t[u],function(d){let p=r.parse(d,!0);o[u]={width:p.width,height:p.height,format:p.format,mipmaps:p.mipmaps},c+=1,c===6&&(p.mipmapCount===1&&(a.minFilter=_e),a.image=o,a.format=p.format,a.needsUpdate=!0,e&&e(a))},n,i)}if(Array.isArray(t))for(let u=0,d=t.length;u<d;++u)h(u);else l.load(t,function(u){let d=r.parse(u,!0);if(d.isCubemap){let p=d.mipmaps.length/d.mipmapCount;for(let g=0;g<p;g++){o[g]={mipmaps:[]};for(let x=0;x<d.mipmapCount;x++)o[g].mipmaps.push(d.mipmaps[g*d.mipmapCount+x]),o[g].format=d.format,o[g].width=d.width,o[g].height=d.height}a.image=o}else a.image.width=d.width,a.image.height=d.height,a.mipmaps=d.mipmaps;d.mipmapCount===1&&(a.minFilter=_e),a.format=d.format,a.needsUpdate=!0,e&&e(a)},n,i);return a}},mr=new WeakMap,$i=class extends Ze{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=zn.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let u=mr.get(o);u===void 0&&(u=[],mr.set(o,u)),u.push({onLoad:e,onError:i})}return o}let a=Tr("img");function l(){h(),e&&e(this);let u=mr.get(this)||[];for(let d=0;d<u.length;d++){let p=u[d];p.onLoad&&p.onLoad(this)}mr.delete(this),r.manager.itemEnd(t)}function c(u){h(),i&&i(u),zn.remove(`image:${t}`);let d=mr.get(this)||[];for(let p=0;p<d.length;p++){let g=d[p];g.onError&&g.onError(u)}mr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),zn.add(`image:${t}`,a),r.manager.itemStart(t),a.src=t,a}},ph=class extends Ze{constructor(t){super(t)}load(t,e,n,i){let r=new Vi;r.colorSpace=Ue;let o=new $i(this.manager);o.setCrossOrigin(this.crossOrigin),o.setPath(this.path);let a=0;function l(c){o.load(t[c],function(h){r.images[c]=h,a++,a===6&&(r.needsUpdate=!0,e&&e(r))},void 0,i)}for(let c=0;c<t.length;++c)l(c);return r}},mh=class extends Ze{constructor(t){super(t)}load(t,e,n,i){let r=this,o=new He,a=new Ln(this.manager);return a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(r.withCredentials),a.load(t,function(l){let c;try{c=r.parse(l)}catch(h){if(i!==void 0)i(h);else{console.error(h);return}}c.image!==void 0?o.image=c.image:c.data!==void 0&&(o.image.width=c.width,o.image.height=c.height,o.image.data=c.data),o.wrapS=c.wrapS!==void 0?c.wrapS:on,o.wrapT=c.wrapT!==void 0?c.wrapT:on,o.magFilter=c.magFilter!==void 0?c.magFilter:_e,o.minFilter=c.minFilter!==void 0?c.minFilter:_e,o.anisotropy=c.anisotropy!==void 0?c.anisotropy:1,c.colorSpace!==void 0&&(o.colorSpace=c.colorSpace),c.flipY!==void 0&&(o.flipY=c.flipY),c.format!==void 0&&(o.format=c.format),c.type!==void 0&&(o.type=c.type),c.mipmaps!==void 0&&(o.mipmaps=c.mipmaps,o.minFilter=tn),c.mipmapCount===1&&(o.minFilter=_e),c.generateMipmaps!==void 0&&(o.generateMipmaps=c.generateMipmaps),o.needsUpdate=!0,e&&e(o,c)},n,i),o}},gh=class extends Ze{constructor(t){super(t)}load(t,e,n,i){let r=new Le,o=new $i(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,i),r}},Gn=class extends ae{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new _t(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Ba=class extends Gn{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ae.DEFAULT_UP),this.updateMatrix(),this.groundColor=new _t(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},xf=new Gt,dm=new F,pm=new F,Oa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new mt(512,512),this.mapType=Dn,this.map=null,this.mapPass=null,this.matrix=new Gt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Mi,this._frameExtents=new mt(1,1),this._viewportCount=1,this._viewports=[new re(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;dm.setFromMatrixPosition(t.matrixWorld),e.position.copy(dm),pm.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(pm),e.updateMatrixWorld(),xf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(xf,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(xf)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Pf=class extends Oa{constructor(){super(new Ie(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=ys*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||i!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=i,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},ka=class extends Gn{constructor(t,e,n=0,i=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ae.DEFAULT_UP),this.updateMatrix(),this.target=new ae,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Pf}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},mm=new Gt,Do=new F,yf=new F,Lf=class extends Oa{constructor(){super(new Ie(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new mt(4,2),this._viewportCount=6,this._viewports=[new re(2,1,1,1),new re(0,1,1,1),new re(3,1,1,1),new re(1,1,1,1),new re(3,0,1,1),new re(1,0,1,1)],this._cubeDirections=[new F(1,0,0),new F(-1,0,0),new F(0,0,1),new F(0,0,-1),new F(0,1,0),new F(0,-1,0)],this._cubeUps=[new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,0,1),new F(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Do.setFromMatrixPosition(t.matrixWorld),n.position.copy(Do),yf.copy(n.position),yf.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(yf),n.updateMatrixWorld(),i.makeTranslation(-Do.x,-Do.y,-Do.z),mm.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(mm,n.coordinateSystem,n.reversedDepth)}},za=class extends Gn{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Lf}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Ps=class extends bs{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Df=class extends Oa{constructor(){super(new Ps(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Va=class extends Gn{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ae.DEFAULT_UP),this.updateMatrix(),this.target=new ae,this.shadow=new Df}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},Ga=class extends Gn{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}},Ha=class extends Gn{constructor(t,e,n=10,i=10){super(t,e),this.isRectAreaLight=!0,this.type="RectAreaLight",this.width=n,this.height=i}get power(){return this.intensity*this.width*this.height*Math.PI}set power(t){this.intensity=t/(this.width*this.height*Math.PI)}copy(t){return super.copy(t),this.width=t.width,this.height=t.height,this}toJSON(t){let e=super.toJSON(t);return e.object.width=this.width,e.object.height=this.height,e}},Wa=class{constructor(){this.isSphericalHarmonics3=!0,this.coefficients=[];for(let t=0;t<9;t++)this.coefficients.push(new F)}set(t){for(let e=0;e<9;e++)this.coefficients[e].copy(t[e]);return this}zero(){for(let t=0;t<9;t++)this.coefficients[t].set(0,0,0);return this}getAt(t,e){let n=t.x,i=t.y,r=t.z,o=this.coefficients;return e.copy(o[0]).multiplyScalar(.282095),e.addScaledVector(o[1],.488603*i),e.addScaledVector(o[2],.488603*r),e.addScaledVector(o[3],.488603*n),e.addScaledVector(o[4],1.092548*(n*i)),e.addScaledVector(o[5],1.092548*(i*r)),e.addScaledVector(o[6],.315392*(3*r*r-1)),e.addScaledVector(o[7],1.092548*(n*r)),e.addScaledVector(o[8],.546274*(n*n-i*i)),e}getIrradianceAt(t,e){let n=t.x,i=t.y,r=t.z,o=this.coefficients;return e.copy(o[0]).multiplyScalar(.886227),e.addScaledVector(o[1],2*.511664*i),e.addScaledVector(o[2],2*.511664*r),e.addScaledVector(o[3],2*.511664*n),e.addScaledVector(o[4],2*.429043*n*i),e.addScaledVector(o[5],2*.429043*i*r),e.addScaledVector(o[6],.743125*r*r-.247708),e.addScaledVector(o[7],2*.429043*n*r),e.addScaledVector(o[8],.429043*(n*n-i*i)),e}add(t){for(let e=0;e<9;e++)this.coefficients[e].add(t.coefficients[e]);return this}addScaledSH(t,e){for(let n=0;n<9;n++)this.coefficients[n].addScaledVector(t.coefficients[n],e);return this}scale(t){for(let e=0;e<9;e++)this.coefficients[e].multiplyScalar(t);return this}lerp(t,e){for(let n=0;n<9;n++)this.coefficients[n].lerp(t.coefficients[n],e);return this}equals(t){for(let e=0;e<9;e++)if(!this.coefficients[e].equals(t.coefficients[e]))return!1;return!0}copy(t){return this.set(t.coefficients)}clone(){return new this.constructor().copy(this)}fromArray(t,e=0){let n=this.coefficients;for(let i=0;i<9;i++)n[i].fromArray(t,e+i*3);return this}toArray(t=[],e=0){let n=this.coefficients;for(let i=0;i<9;i++)n[i].toArray(t,e+i*3);return t}static getBasisAt(t,e){let n=t.x,i=t.y,r=t.z;e[0]=.282095,e[1]=.488603*i,e[2]=.488603*r,e[3]=.488603*n,e[4]=1.092548*n*i,e[5]=1.092548*i*r,e[6]=.315392*(3*r*r-1),e[7]=1.092548*n*r,e[8]=.546274*(n*n-i*i)}},Xa=class extends Gn{constructor(t=new Wa,e=1){super(void 0,e),this.isLightProbe=!0,this.sh=t}copy(t){return super.copy(t),this.sh.copy(t.sh),this}fromJSON(t){return this.intensity=t.intensity,this.sh.fromArray(t.sh),this}toJSON(t){let e=super.toJSON(t);return e.object.sh=this.sh.toArray(),e}},qa=class s extends Ze{constructor(t){super(t),this.textures={}}load(t,e,n,i){let r=this,o=new Ln(r.manager);o.setPath(r.path),o.setRequestHeader(r.requestHeader),o.setWithCredentials(r.withCredentials),o.load(t,function(a){try{e(r.parse(JSON.parse(a)))}catch(l){i?i(l):console.error(l),r.manager.itemError(t)}},n,i)}parse(t){let e=this.textures;function n(r){return e[r]===void 0&&console.warn("THREE.MaterialLoader: Undefined texture",r),e[r]}let i=this.createMaterialFromType(t.type);if(t.uuid!==void 0&&(i.uuid=t.uuid),t.name!==void 0&&(i.name=t.name),t.color!==void 0&&i.color!==void 0&&i.color.setHex(t.color),t.roughness!==void 0&&(i.roughness=t.roughness),t.metalness!==void 0&&(i.metalness=t.metalness),t.sheen!==void 0&&(i.sheen=t.sheen),t.sheenColor!==void 0&&(i.sheenColor=new _t().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(i.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&i.emissive!==void 0&&i.emissive.setHex(t.emissive),t.specular!==void 0&&i.specular!==void 0&&i.specular.setHex(t.specular),t.specularIntensity!==void 0&&(i.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&i.specularColor!==void 0&&i.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(i.shininess=t.shininess),t.clearcoat!==void 0&&(i.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(i.dispersion=t.dispersion),t.iridescence!==void 0&&(i.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(i.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(i.transmission=t.transmission),t.thickness!==void 0&&(i.thickness=t.thickness),t.attenuationDistance!==void 0&&(i.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&i.attenuationColor!==void 0&&i.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(i.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(i.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(i.fog=t.fog),t.flatShading!==void 0&&(i.flatShading=t.flatShading),t.blending!==void 0&&(i.blending=t.blending),t.combine!==void 0&&(i.combine=t.combine),t.side!==void 0&&(i.side=t.side),t.shadowSide!==void 0&&(i.shadowSide=t.shadowSide),t.opacity!==void 0&&(i.opacity=t.opacity),t.transparent!==void 0&&(i.transparent=t.transparent),t.alphaTest!==void 0&&(i.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(i.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(i.depthFunc=t.depthFunc),t.depthTest!==void 0&&(i.depthTest=t.depthTest),t.depthWrite!==void 0&&(i.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(i.colorWrite=t.colorWrite),t.blendSrc!==void 0&&(i.blendSrc=t.blendSrc),t.blendDst!==void 0&&(i.blendDst=t.blendDst),t.blendEquation!==void 0&&(i.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(i.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(i.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(i.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&i.blendColor!==void 0&&i.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(i.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(i.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(i.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(i.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(i.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(i.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(i.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(i.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(i.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(i.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(i.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(i.rotation=t.rotation),t.linewidth!==void 0&&(i.linewidth=t.linewidth),t.dashSize!==void 0&&(i.dashSize=t.dashSize),t.gapSize!==void 0&&(i.gapSize=t.gapSize),t.scale!==void 0&&(i.scale=t.scale),t.polygonOffset!==void 0&&(i.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(i.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(i.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(i.dithering=t.dithering),t.alphaToCoverage!==void 0&&(i.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(i.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(i.forceSinglePass=t.forceSinglePass),t.visible!==void 0&&(i.visible=t.visible),t.toneMapped!==void 0&&(i.toneMapped=t.toneMapped),t.userData!==void 0&&(i.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?i.vertexColors=t.vertexColors>0:i.vertexColors=t.vertexColors),t.uniforms!==void 0)for(let r in t.uniforms){let o=t.uniforms[r];switch(i.uniforms[r]={},o.type){case"t":i.uniforms[r].value=n(o.value);break;case"c":i.uniforms[r].value=new _t().setHex(o.value);break;case"v2":i.uniforms[r].value=new mt().fromArray(o.value);break;case"v3":i.uniforms[r].value=new F().fromArray(o.value);break;case"v4":i.uniforms[r].value=new re().fromArray(o.value);break;case"m3":i.uniforms[r].value=new Zt().fromArray(o.value);break;case"m4":i.uniforms[r].value=new Gt().fromArray(o.value);break;default:i.uniforms[r].value=o.value}}if(t.defines!==void 0&&(i.defines=t.defines),t.vertexShader!==void 0&&(i.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(i.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(i.glslVersion=t.glslVersion),t.extensions!==void 0)for(let r in t.extensions)i.extensions[r]=t.extensions[r];if(t.lights!==void 0&&(i.lights=t.lights),t.clipping!==void 0&&(i.clipping=t.clipping),t.size!==void 0&&(i.size=t.size),t.sizeAttenuation!==void 0&&(i.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(i.map=n(t.map)),t.matcap!==void 0&&(i.matcap=n(t.matcap)),t.alphaMap!==void 0&&(i.alphaMap=n(t.alphaMap)),t.bumpMap!==void 0&&(i.bumpMap=n(t.bumpMap)),t.bumpScale!==void 0&&(i.bumpScale=t.bumpScale),t.normalMap!==void 0&&(i.normalMap=n(t.normalMap)),t.normalMapType!==void 0&&(i.normalMapType=t.normalMapType),t.normalScale!==void 0){let r=t.normalScale;Array.isArray(r)===!1&&(r=[r,r]),i.normalScale=new mt().fromArray(r)}return t.displacementMap!==void 0&&(i.displacementMap=n(t.displacementMap)),t.displacementScale!==void 0&&(i.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(i.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(i.roughnessMap=n(t.roughnessMap)),t.metalnessMap!==void 0&&(i.metalnessMap=n(t.metalnessMap)),t.emissiveMap!==void 0&&(i.emissiveMap=n(t.emissiveMap)),t.emissiveIntensity!==void 0&&(i.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(i.specularMap=n(t.specularMap)),t.specularIntensityMap!==void 0&&(i.specularIntensityMap=n(t.specularIntensityMap)),t.specularColorMap!==void 0&&(i.specularColorMap=n(t.specularColorMap)),t.envMap!==void 0&&(i.envMap=n(t.envMap)),t.envMapRotation!==void 0&&i.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(i.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(i.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(i.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(i.lightMap=n(t.lightMap)),t.lightMapIntensity!==void 0&&(i.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(i.aoMap=n(t.aoMap)),t.aoMapIntensity!==void 0&&(i.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(i.gradientMap=n(t.gradientMap)),t.clearcoatMap!==void 0&&(i.clearcoatMap=n(t.clearcoatMap)),t.clearcoatRoughnessMap!==void 0&&(i.clearcoatRoughnessMap=n(t.clearcoatRoughnessMap)),t.clearcoatNormalMap!==void 0&&(i.clearcoatNormalMap=n(t.clearcoatNormalMap)),t.clearcoatNormalScale!==void 0&&(i.clearcoatNormalScale=new mt().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(i.iridescenceMap=n(t.iridescenceMap)),t.iridescenceThicknessMap!==void 0&&(i.iridescenceThicknessMap=n(t.iridescenceThicknessMap)),t.transmissionMap!==void 0&&(i.transmissionMap=n(t.transmissionMap)),t.thicknessMap!==void 0&&(i.thicknessMap=n(t.thicknessMap)),t.anisotropyMap!==void 0&&(i.anisotropyMap=n(t.anisotropyMap)),t.sheenColorMap!==void 0&&(i.sheenColorMap=n(t.sheenColorMap)),t.sheenRoughnessMap!==void 0&&(i.sheenRoughnessMap=n(t.sheenRoughnessMap)),i}setTextures(t){return this.textures=t,this}createMaterialFromType(t){return s.createMaterialFromType(t)}static createMaterialFromType(t){let e={ShadowMaterial:Aa,SpriteMaterial:Ir,RawShaderMaterial:Ea,ShaderMaterial:ke,PointsMaterial:Lr,MeshPhysicalMaterial:Ca,MeshStandardMaterial:Xr,MeshPhongMaterial:Ra,MeshToonMaterial:Ia,MeshNormalMaterial:Pa,MeshLambertMaterial:Pn,MeshDepthMaterial:qr,MeshDistanceMaterial:Yr,MeshBasicMaterial:Sn,MeshMatcapMaterial:La,LineDashedMaterial:Da,LineBasicMaterial:Xe,Material:Oe};return new e[t]}},Kr=class{static extractUrlBase(t){let e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}},Ya=class extends qt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}},Za=class extends Ze{constructor(t){super(t)}load(t,e,n,i){let r=this,o=new Ln(r.manager);o.setPath(r.path),o.setRequestHeader(r.requestHeader),o.setWithCredentials(r.withCredentials),o.load(t,function(a){try{e(r.parse(JSON.parse(a)))}catch(l){i?i(l):console.error(l),r.manager.itemError(t)}},n,i)}parse(t){let e={},n={};function i(p,g){if(e[g]!==void 0)return e[g];let f=p.interleavedBuffers[g],m=r(p,f.buffer),_=yr(f.type,m),y=new Ts(_,f.stride);return y.uuid=f.uuid,e[g]=y,y}function r(p,g){if(n[g]!==void 0)return n[g];let f=p.arrayBuffers[g],m=new Uint32Array(f).buffer;return n[g]=m,m}let o=t.isInstancedBufferGeometry?new Ya:new qt,a=t.data.index;if(a!==void 0){let p=yr(a.type,a.array);o.setIndex(new se(p,1))}let l=t.data.attributes;for(let p in l){let g=l[p],x;if(g.isInterleavedBufferAttribute){let f=i(t.data,g.data);x=new Gi(f,g.itemSize,g.offset,g.normalized)}else{let f=yr(g.type,g.array),m=g.isInstancedBufferAttribute?wn:se;x=new m(f,g.itemSize,g.normalized)}g.name!==void 0&&(x.name=g.name),g.usage!==void 0&&x.setUsage(g.usage),o.setAttribute(p,x)}let c=t.data.morphAttributes;if(c)for(let p in c){let g=c[p],x=[];for(let f=0,m=g.length;f<m;f++){let _=g[f],y;if(_.isInterleavedBufferAttribute){let v=i(t.data,_.data);y=new Gi(v,_.itemSize,_.offset,_.normalized)}else{let v=yr(_.type,_.array);y=new se(v,_.itemSize,_.normalized)}_.name!==void 0&&(y.name=_.name),x.push(y)}o.morphAttributes[p]=x}t.data.morphTargetsRelative&&(o.morphTargetsRelative=!0);let u=t.data.groups||t.data.drawcalls||t.data.offsets;if(u!==void 0)for(let p=0,g=u.length;p!==g;++p){let x=u[p];o.addGroup(x.start,x.count,x.materialIndex)}let d=t.data.boundingSphere;return d!==void 0&&(o.boundingSphere=new Fe().fromJSON(d)),t.name&&(o.name=t.name),t.userData&&(o.userData=t.userData),o}},xh=class extends Ze{constructor(t){super(t)}load(t,e,n,i){let r=this,o=this.path===""?Kr.extractUrlBase(t):this.path;this.resourcePath=this.resourcePath||o;let a=new Ln(this.manager);a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(t,function(l){let c=null;try{c=JSON.parse(l)}catch(u){i!==void 0&&i(u),console.error("THREE:ObjectLoader: Can't parse "+t+".",u.message);return}let h=c.metadata;if(h===void 0||h.type===void 0||h.type.toLowerCase()==="geometry"){i!==void 0&&i(new Error("THREE.ObjectLoader: Can't load "+t)),console.error("THREE.ObjectLoader: Can't load "+t);return}r.parse(c,e)},n,i)}async loadAsync(t,e){let n=this,i=this.path===""?Kr.extractUrlBase(t):this.path;this.resourcePath=this.resourcePath||i;let r=new Ln(this.manager);r.setPath(this.path),r.setRequestHeader(this.requestHeader),r.setWithCredentials(this.withCredentials);let o=await r.loadAsync(t,e),a=JSON.parse(o),l=a.metadata;if(l===void 0||l.type===void 0||l.type.toLowerCase()==="geometry")throw new Error("THREE.ObjectLoader: Can't load "+t);return await n.parseAsync(a)}parse(t,e){let n=this.parseAnimations(t.animations),i=this.parseShapes(t.shapes),r=this.parseGeometries(t.geometries,i),o=this.parseImages(t.images,function(){e!==void 0&&e(c)}),a=this.parseTextures(t.textures,o),l=this.parseMaterials(t.materials,a),c=this.parseObject(t.object,r,l,a,n),h=this.parseSkeletons(t.skeletons,c);if(this.bindSkeletons(c,h),this.bindLightTargets(c),e!==void 0){let u=!1;for(let d in o)if(o[d].data instanceof HTMLImageElement){u=!0;break}u===!1&&e(c)}return c}async parseAsync(t){let e=this.parseAnimations(t.animations),n=this.parseShapes(t.shapes),i=this.parseGeometries(t.geometries,n),r=await this.parseImagesAsync(t.images),o=this.parseTextures(t.textures,r),a=this.parseMaterials(t.materials,o),l=this.parseObject(t.object,i,a,o,e),c=this.parseSkeletons(t.skeletons,l);return this.bindSkeletons(l,c),this.bindLightTargets(l),l}parseShapes(t){let e={};if(t!==void 0)for(let n=0,i=t.length;n<i;n++){let r=new jn().fromJSON(t[n]);e[r.uuid]=r}return e}parseSkeletons(t,e){let n={},i={};if(e.traverse(function(r){r.isBone&&(i[r.uuid]=r)}),t!==void 0)for(let r=0,o=t.length;r<o;r++){let a=new Ko().fromJSON(t[r],i);n[a.uuid]=a}return n}parseGeometries(t,e){let n={};if(t!==void 0){let i=new Za;for(let r=0,o=t.length;r<o;r++){let a,l=t[r];switch(l.type){case"BufferGeometry":case"InstancedBufferGeometry":a=i.parse(l);break;default:l.type in fm?a=fm[l.type].fromJSON(l,e):console.warn(`THREE.ObjectLoader: Unsupported geometry type "${l.type}"`)}a.uuid=l.uuid,l.name!==void 0&&(a.name=l.name),l.userData!==void 0&&(a.userData=l.userData),n[l.uuid]=a}}return n}parseMaterials(t,e){let n={},i={};if(t!==void 0){let r=new qa;r.setTextures(e);for(let o=0,a=t.length;o<a;o++){let l=t[o];n[l.uuid]===void 0&&(n[l.uuid]=r.parse(l)),i[l.uuid]=n[l.uuid]}}return i}parseAnimations(t){let e={};if(t!==void 0)for(let n=0;n<t.length;n++){let i=t[n],r=Zi.parse(i);e[r.uuid]=r}return e}parseImages(t,e){let n=this,i={},r;function o(l){return n.manager.itemStart(l),r.load(l,function(){n.manager.itemEnd(l)},void 0,function(){n.manager.itemError(l),n.manager.itemEnd(l)})}function a(l){if(typeof l=="string"){let c=l,h=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(c)?c:n.resourcePath+c;return o(h)}else return l.data?{data:yr(l.type,l.data),width:l.width,height:l.height}:null}if(t!==void 0&&t.length>0){let l=new Jr(e);r=new $i(l),r.setCrossOrigin(this.crossOrigin);for(let c=0,h=t.length;c<h;c++){let u=t[c],d=u.url;if(Array.isArray(d)){let p=[];for(let g=0,x=d.length;g<x;g++){let f=d[g],m=a(f);m!==null&&(m instanceof HTMLImageElement?p.push(m):p.push(new He(m.data,m.width,m.height)))}i[u.uuid]=new kn(p)}else{let p=a(u.url);i[u.uuid]=new kn(p)}}}return i}async parseImagesAsync(t){let e=this,n={},i;async function r(o){if(typeof o=="string"){let a=o,l=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(a)?a:e.resourcePath+a;return await i.loadAsync(l)}else return o.data?{data:yr(o.type,o.data),width:o.width,height:o.height}:null}if(t!==void 0&&t.length>0){i=new $i(this.manager),i.setCrossOrigin(this.crossOrigin);for(let o=0,a=t.length;o<a;o++){let l=t[o],c=l.url;if(Array.isArray(c)){let h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u],g=await r(p);g!==null&&(g instanceof HTMLImageElement?h.push(g):h.push(new He(g.data,g.width,g.height)))}n[l.uuid]=new kn(h)}else{let h=await r(l.url);n[l.uuid]=new kn(h)}}}return n}parseTextures(t,e){function n(r,o){return typeof r=="number"?r:(console.warn("THREE.ObjectLoader.parseTexture: Constant should be in numeric form.",r),o[r])}let i={};if(t!==void 0)for(let r=0,o=t.length;r<o;r++){let a=t[r];a.image===void 0&&console.warn('THREE.ObjectLoader: No "image" specified for',a.uuid),e[a.image]===void 0&&console.warn("THREE.ObjectLoader: Undefined image",a.image);let l=e[a.image],c=l.data,h;Array.isArray(c)?(h=new Vi,c.length===6&&(h.needsUpdate=!0)):(c&&c.data?h=new He:h=new Le,c&&(h.needsUpdate=!0)),h.source=l,h.uuid=a.uuid,a.name!==void 0&&(h.name=a.name),a.mapping!==void 0&&(h.mapping=n(a.mapping,Rv)),a.channel!==void 0&&(h.channel=a.channel),a.offset!==void 0&&h.offset.fromArray(a.offset),a.repeat!==void 0&&h.repeat.fromArray(a.repeat),a.center!==void 0&&h.center.fromArray(a.center),a.rotation!==void 0&&(h.rotation=a.rotation),a.wrap!==void 0&&(h.wrapS=n(a.wrap[0],gm),h.wrapT=n(a.wrap[1],gm)),a.format!==void 0&&(h.format=a.format),a.internalFormat!==void 0&&(h.internalFormat=a.internalFormat),a.type!==void 0&&(h.type=a.type),a.colorSpace!==void 0&&(h.colorSpace=a.colorSpace),a.minFilter!==void 0&&(h.minFilter=n(a.minFilter,xm)),a.magFilter!==void 0&&(h.magFilter=n(a.magFilter,xm)),a.anisotropy!==void 0&&(h.anisotropy=a.anisotropy),a.flipY!==void 0&&(h.flipY=a.flipY),a.generateMipmaps!==void 0&&(h.generateMipmaps=a.generateMipmaps),a.premultiplyAlpha!==void 0&&(h.premultiplyAlpha=a.premultiplyAlpha),a.unpackAlignment!==void 0&&(h.unpackAlignment=a.unpackAlignment),a.compareFunction!==void 0&&(h.compareFunction=a.compareFunction),a.userData!==void 0&&(h.userData=a.userData),i[a.uuid]=h}return i}parseObject(t,e,n,i,r){let o;function a(d){return e[d]===void 0&&console.warn("THREE.ObjectLoader: Undefined geometry",d),e[d]}function l(d){if(d!==void 0){if(Array.isArray(d)){let p=[];for(let g=0,x=d.length;g<x;g++){let f=d[g];n[f]===void 0&&console.warn("THREE.ObjectLoader: Undefined material",f),p.push(n[f])}return p}return n[d]===void 0&&console.warn("THREE.ObjectLoader: Undefined material",d),n[d]}}function c(d){return i[d]===void 0&&console.warn("THREE.ObjectLoader: Undefined texture",d),i[d]}let h,u;switch(t.type){case"Scene":o=new ws,t.background!==void 0&&(Number.isInteger(t.background)?o.background=new _t(t.background):o.background=c(t.background)),t.environment!==void 0&&(o.environment=c(t.environment)),t.fog!==void 0&&(t.fog.type==="Fog"?o.fog=new Yo(t.fog.color,t.fog.near,t.fog.far):t.fog.type==="FogExp2"&&(o.fog=new qo(t.fog.color,t.fog.density)),t.fog.name!==""&&(o.fog.name=t.fog.name)),t.backgroundBlurriness!==void 0&&(o.backgroundBlurriness=t.backgroundBlurriness),t.backgroundIntensity!==void 0&&(o.backgroundIntensity=t.backgroundIntensity),t.backgroundRotation!==void 0&&o.backgroundRotation.fromArray(t.backgroundRotation),t.environmentIntensity!==void 0&&(o.environmentIntensity=t.environmentIntensity),t.environmentRotation!==void 0&&o.environmentRotation.fromArray(t.environmentRotation);break;case"PerspectiveCamera":o=new Ie(t.fov,t.aspect,t.near,t.far),t.focus!==void 0&&(o.focus=t.focus),t.zoom!==void 0&&(o.zoom=t.zoom),t.filmGauge!==void 0&&(o.filmGauge=t.filmGauge),t.filmOffset!==void 0&&(o.filmOffset=t.filmOffset),t.view!==void 0&&(o.view=Object.assign({},t.view));break;case"OrthographicCamera":o=new Ps(t.left,t.right,t.top,t.bottom,t.near,t.far),t.zoom!==void 0&&(o.zoom=t.zoom),t.view!==void 0&&(o.view=Object.assign({},t.view));break;case"AmbientLight":o=new Ga(t.color,t.intensity);break;case"DirectionalLight":o=new Va(t.color,t.intensity),o.target=t.target||"";break;case"PointLight":o=new za(t.color,t.intensity,t.distance,t.decay);break;case"RectAreaLight":o=new Ha(t.color,t.intensity,t.width,t.height);break;case"SpotLight":o=new ka(t.color,t.intensity,t.distance,t.angle,t.penumbra,t.decay),o.target=t.target||"";break;case"HemisphereLight":o=new Ba(t.color,t.groundColor,t.intensity);break;case"LightProbe":o=new Xa().fromJSON(t);break;case"SkinnedMesh":h=a(t.geometry),u=l(t.material),o=new Jo(h,u),t.bindMode!==void 0&&(o.bindMode=t.bindMode),t.bindMatrix!==void 0&&o.bindMatrix.fromArray(t.bindMatrix),t.skeleton!==void 0&&(o.skeleton=t.skeleton);break;case"Mesh":h=a(t.geometry),u=l(t.material),o=new de(h,u);break;case"InstancedMesh":h=a(t.geometry),u=l(t.material);let d=t.count,p=t.instanceMatrix,g=t.instanceColor;o=new jo(h,u,d),o.instanceMatrix=new wn(new Float32Array(p.array),16),g!==void 0&&(o.instanceColor=new wn(new Float32Array(g.array),g.itemSize));break;case"BatchedMesh":h=a(t.geometry),u=l(t.material),o=new ta(t.maxInstanceCount,t.maxVertexCount,t.maxIndexCount,u),o.geometry=h,o.perObjectFrustumCulled=t.perObjectFrustumCulled,o.sortObjects=t.sortObjects,o._drawRanges=t.drawRanges,o._reservedRanges=t.reservedRanges,o._geometryInfo=t.geometryInfo.map(x=>{let f=null,m=null;return x.boundingBox!==void 0&&(f=new Be().fromJSON(x.boundingBox)),x.boundingSphere!==void 0&&(m=new Fe().fromJSON(x.boundingSphere)),{...x,boundingBox:f,boundingSphere:m}}),o._instanceInfo=t.instanceInfo,o._availableInstanceIds=t._availableInstanceIds,o._availableGeometryIds=t._availableGeometryIds,o._nextIndexStart=t.nextIndexStart,o._nextVertexStart=t.nextVertexStart,o._geometryCount=t.geometryCount,o._maxInstanceCount=t.maxInstanceCount,o._maxVertexCount=t.maxVertexCount,o._maxIndexCount=t.maxIndexCount,o._geometryInitialized=t.geometryInitialized,o._matricesTexture=c(t.matricesTexture.uuid),o._indirectTexture=c(t.indirectTexture.uuid),t.colorsTexture!==void 0&&(o._colorsTexture=c(t.colorsTexture.uuid)),t.boundingSphere!==void 0&&(o.boundingSphere=new Fe().fromJSON(t.boundingSphere)),t.boundingBox!==void 0&&(o.boundingBox=new Be().fromJSON(t.boundingBox));break;case"LOD":o=new $o;break;case"Line":o=new Vn(a(t.geometry),l(t.material));break;case"LineLoop":o=new ea(a(t.geometry),l(t.material));break;case"LineSegments":o=new Tn(a(t.geometry),l(t.material));break;case"PointCloud":case"Points":o=new na(a(t.geometry),l(t.material));break;case"Sprite":o=new Zo(l(t.material));break;case"Group":o=new Rn;break;case"Bone":o=new Pr;break;default:o=new ae}if(o.uuid=t.uuid,t.name!==void 0&&(o.name=t.name),t.matrix!==void 0?(o.matrix.fromArray(t.matrix),t.matrixAutoUpdate!==void 0&&(o.matrixAutoUpdate=t.matrixAutoUpdate),o.matrixAutoUpdate&&o.matrix.decompose(o.position,o.quaternion,o.scale)):(t.position!==void 0&&o.position.fromArray(t.position),t.rotation!==void 0&&o.rotation.fromArray(t.rotation),t.quaternion!==void 0&&o.quaternion.fromArray(t.quaternion),t.scale!==void 0&&o.scale.fromArray(t.scale)),t.up!==void 0&&o.up.fromArray(t.up),t.castShadow!==void 0&&(o.castShadow=t.castShadow),t.receiveShadow!==void 0&&(o.receiveShadow=t.receiveShadow),t.shadow&&(t.shadow.intensity!==void 0&&(o.shadow.intensity=t.shadow.intensity),t.shadow.bias!==void 0&&(o.shadow.bias=t.shadow.bias),t.shadow.normalBias!==void 0&&(o.shadow.normalBias=t.shadow.normalBias),t.shadow.radius!==void 0&&(o.shadow.radius=t.shadow.radius),t.shadow.mapSize!==void 0&&o.shadow.mapSize.fromArray(t.shadow.mapSize),t.shadow.camera!==void 0&&(o.shadow.camera=this.parseObject(t.shadow.camera))),t.visible!==void 0&&(o.visible=t.visible),t.frustumCulled!==void 0&&(o.frustumCulled=t.frustumCulled),t.renderOrder!==void 0&&(o.renderOrder=t.renderOrder),t.userData!==void 0&&(o.userData=t.userData),t.layers!==void 0&&(o.layers.mask=t.layers),t.children!==void 0){let d=t.children;for(let p=0;p<d.length;p++)o.add(this.parseObject(d[p],e,n,i,r))}if(t.animations!==void 0){let d=t.animations;for(let p=0;p<d.length;p++){let g=d[p];o.animations.push(r[g])}}if(t.type==="LOD"){t.autoUpdate!==void 0&&(o.autoUpdate=t.autoUpdate);let d=t.levels;for(let p=0;p<d.length;p++){let g=d[p],x=o.getObjectByProperty("uuid",g.object);x!==void 0&&o.addLevel(x,g.distance,g.hysteresis)}}return o}bindSkeletons(t,e){Object.keys(e).length!==0&&t.traverse(function(n){if(n.isSkinnedMesh===!0&&n.skeleton!==void 0){let i=e[n.skeleton];i===void 0?console.warn("THREE.ObjectLoader: No skeleton found with UUID:",n.skeleton):n.bind(i,n.bindMatrix)}})}bindLightTargets(t){t.traverse(function(e){if(e.isDirectionalLight||e.isSpotLight){let n=e.target,i=t.getObjectByProperty("uuid",n);i!==void 0?e.target=i:e.target=new ae}})}},Rv={UVMapping:al,CubeReflectionMapping:si,CubeRefractionMapping:Si,EquirectangularReflectionMapping:to,EquirectangularRefractionMapping:eo,CubeUVReflectionMapping:Ls},gm={RepeatWrapping:_n,ClampToEdgeWrapping:on,MirroredRepeatWrapping:_r},xm={NearestFilter:We,NearestMipmapNearestFilter:ru,NearestMipmapLinearFilter:Ds,LinearFilter:_e,LinearMipmapNearestFilter:no,LinearMipmapLinearFilter:tn},vf=new WeakMap,yh=class extends Ze{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(t){return this.options=t,this}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=zn.get(`image-bitmap:${t}`);if(o!==void 0){if(r.manager.itemStart(t),o.then){o.then(c=>{if(vf.has(o)===!0)i&&i(vf.get(o)),r.manager.itemError(t),r.manager.itemEnd(t);else return e&&e(c),r.manager.itemEnd(t),c});return}return setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(t,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return zn.add(`image-bitmap:${t}`,c),e&&e(c),r.manager.itemEnd(t),c}).catch(function(c){i&&i(c),vf.set(l,c),zn.remove(`image-bitmap:${t}`),r.manager.itemError(t),r.manager.itemEnd(t)});zn.add(`image-bitmap:${t}`,l),r.manager.itemStart(t)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},zc,jr=class{static getContext(){return zc===void 0&&(zc=new(window.AudioContext||window.webkitAudioContext)),zc}static setContext(t){zc=t}},vh=class extends Ze{constructor(t){super(t)}load(t,e,n,i){let r=this,o=new Ln(this.manager);o.setResponseType("arraybuffer"),o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(t,function(l){try{let c=l.slice(0);jr.getContext().decodeAudioData(c,function(u){e(u)}).catch(a)}catch(c){a(c)}},n,i);function a(l){i?i(l):console.error(l),r.manager.itemError(t)}}},ym=new Gt,vm=new Gt,ls=new Gt,_h=class{constructor(){this.type="StereoCamera",this.aspect=1,this.eyeSep=.064,this.cameraL=new Ie,this.cameraL.layers.enable(1),this.cameraL.matrixAutoUpdate=!1,this.cameraR=new Ie,this.cameraR.layers.enable(2),this.cameraR.matrixAutoUpdate=!1,this._cache={focus:null,fov:null,aspect:null,near:null,far:null,zoom:null,eyeSep:null}}update(t){let e=this._cache;if(e.focus!==t.focus||e.fov!==t.fov||e.aspect!==t.aspect*this.aspect||e.near!==t.near||e.far!==t.far||e.zoom!==t.zoom||e.eyeSep!==this.eyeSep){e.focus=t.focus,e.fov=t.fov,e.aspect=t.aspect*this.aspect,e.near=t.near,e.far=t.far,e.zoom=t.zoom,e.eyeSep=this.eyeSep,ls.copy(t.projectionMatrix);let i=e.eyeSep/2,r=i*e.near/e.focus,o=e.near*Math.tan(ms*e.fov*.5)/e.zoom,a,l;vm.elements[12]=-i,ym.elements[12]=i,a=-o*e.aspect+r,l=o*e.aspect+r,ls.elements[0]=2*e.near/(l-a),ls.elements[8]=(l+a)/(l-a),this.cameraL.projectionMatrix.copy(ls),a=-o*e.aspect-r,l=o*e.aspect-r,ls.elements[0]=2*e.near/(l-a),ls.elements[8]=(l+a)/(l-a),this.cameraR.projectionMatrix.copy(ls)}this.cameraL.matrixWorld.copy(t.matrixWorld).multiply(vm),this.cameraR.matrixWorld.copy(t.matrixWorld).multiply(ym)}},$a=class extends Ie{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}},Ja=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}},cs=new F,_f=new Ye,Iv=new F,hs=new F,us=new F,Mh=class extends ae{constructor(){super(),this.type="AudioListener",this.context=jr.getContext(),this.gain=this.context.createGain(),this.gain.connect(this.context.destination),this.filter=null,this.timeDelta=0,this._clock=new Ja}getInput(){return this.gain}removeFilter(){return this.filter!==null&&(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination),this.gain.connect(this.context.destination),this.filter=null),this}getFilter(){return this.filter}setFilter(t){return this.filter!==null?(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination)):this.gain.disconnect(this.context.destination),this.filter=t,this.gain.connect(this.filter),this.filter.connect(this.context.destination),this}getMasterVolume(){return this.gain.gain.value}setMasterVolume(t){return this.gain.gain.setTargetAtTime(t,this.context.currentTime,.01),this}updateMatrixWorld(t){super.updateMatrixWorld(t);let e=this.context.listener;if(this.timeDelta=this._clock.getDelta(),this.matrixWorld.decompose(cs,_f,Iv),hs.set(0,0,-1).applyQuaternion(_f),us.set(0,1,0).applyQuaternion(_f),e.positionX){let n=this.context.currentTime+this.timeDelta;e.positionX.linearRampToValueAtTime(cs.x,n),e.positionY.linearRampToValueAtTime(cs.y,n),e.positionZ.linearRampToValueAtTime(cs.z,n),e.forwardX.linearRampToValueAtTime(hs.x,n),e.forwardY.linearRampToValueAtTime(hs.y,n),e.forwardZ.linearRampToValueAtTime(hs.z,n),e.upX.linearRampToValueAtTime(us.x,n),e.upY.linearRampToValueAtTime(us.y,n),e.upZ.linearRampToValueAtTime(us.z,n)}else e.setPosition(cs.x,cs.y,cs.z),e.setOrientation(hs.x,hs.y,hs.z,us.x,us.y,us.z)}},Ka=class extends ae{constructor(t){super(),this.type="Audio",this.listener=t,this.context=t.context,this.gain=this.context.createGain(),this.gain.connect(t.getInput()),this.autoplay=!1,this.buffer=null,this.detune=0,this.loop=!1,this.loopStart=0,this.loopEnd=0,this.offset=0,this.duration=void 0,this.playbackRate=1,this.isPlaying=!1,this.hasPlaybackControl=!0,this.source=null,this.sourceType="empty",this._startedAt=0,this._progress=0,this._connected=!1,this.filters=[]}getOutput(){return this.gain}setNodeSource(t){return this.hasPlaybackControl=!1,this.sourceType="audioNode",this.source=t,this.connect(),this}setMediaElementSource(t){return this.hasPlaybackControl=!1,this.sourceType="mediaNode",this.source=this.context.createMediaElementSource(t),this.connect(),this}setMediaStreamSource(t){return this.hasPlaybackControl=!1,this.sourceType="mediaStreamNode",this.source=this.context.createMediaStreamSource(t),this.connect(),this}setBuffer(t){return this.buffer=t,this.sourceType="buffer",this.autoplay&&this.play(),this}play(t=0){if(this.isPlaying===!0){console.warn("THREE.Audio: Audio is already playing.");return}if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}this._startedAt=this.context.currentTime+t;let e=this.context.createBufferSource();return e.buffer=this.buffer,e.loop=this.loop,e.loopStart=this.loopStart,e.loopEnd=this.loopEnd,e.onended=this.onEnded.bind(this),e.start(this._startedAt,this._progress+this.offset,this.duration),this.isPlaying=!0,this.source=e,this.setDetune(this.detune),this.setPlaybackRate(this.playbackRate),this.connect()}pause(){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.isPlaying===!0&&(this._progress+=Math.max(this.context.currentTime-this._startedAt,0)*this.playbackRate,this.loop===!0&&(this._progress=this._progress%(this.duration||this.buffer.duration)),this.source.stop(),this.source.onended=null,this.isPlaying=!1),this}stop(t=0){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this._progress=0,this.source!==null&&(this.source.stop(this.context.currentTime+t),this.source.onended=null),this.isPlaying=!1,this}connect(){if(this.filters.length>0){this.source.connect(this.filters[0]);for(let t=1,e=this.filters.length;t<e;t++)this.filters[t-1].connect(this.filters[t]);this.filters[this.filters.length-1].connect(this.getOutput())}else this.source.connect(this.getOutput());return this._connected=!0,this}disconnect(){if(this._connected!==!1){if(this.filters.length>0){this.source.disconnect(this.filters[0]);for(let t=1,e=this.filters.length;t<e;t++)this.filters[t-1].disconnect(this.filters[t]);this.filters[this.filters.length-1].disconnect(this.getOutput())}else this.source.disconnect(this.getOutput());return this._connected=!1,this}}getFilters(){return this.filters}setFilters(t){return t||(t=[]),this._connected===!0?(this.disconnect(),this.filters=t.slice(),this.connect()):this.filters=t.slice(),this}setDetune(t){return this.detune=t,this.isPlaying===!0&&this.source.detune!==void 0&&this.source.detune.setTargetAtTime(this.detune,this.context.currentTime,.01),this}getDetune(){return this.detune}getFilter(){return this.getFilters()[0]}setFilter(t){return this.setFilters(t?[t]:[])}setPlaybackRate(t){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.playbackRate=t,this.isPlaying===!0&&this.source.playbackRate.setTargetAtTime(this.playbackRate,this.context.currentTime,.01),this}getPlaybackRate(){return this.playbackRate}onEnded(){this.isPlaying=!1,this._progress=0}getLoop(){return this.hasPlaybackControl===!1?(console.warn("THREE.Audio: this Audio has no playback control."),!1):this.loop}setLoop(t){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.loop=t,this.isPlaying===!0&&(this.source.loop=this.loop),this}setLoopStart(t){return this.loopStart=t,this}setLoopEnd(t){return this.loopEnd=t,this}getVolume(){return this.gain.gain.value}setVolume(t){return this.gain.gain.setTargetAtTime(t,this.context.currentTime,.01),this}copy(t,e){return super.copy(t,e),t.sourceType!=="buffer"?(console.warn("THREE.Audio: Audio source type cannot be copied."),this):(this.autoplay=t.autoplay,this.buffer=t.buffer,this.detune=t.detune,this.loop=t.loop,this.loopStart=t.loopStart,this.loopEnd=t.loopEnd,this.offset=t.offset,this.duration=t.duration,this.playbackRate=t.playbackRate,this.hasPlaybackControl=t.hasPlaybackControl,this.sourceType=t.sourceType,this.filters=t.filters.slice(),this)}clone(t){return new this.constructor(this.listener).copy(this,t)}},fs=new F,_m=new Ye,Pv=new F,ds=new F,bh=class extends Ka{constructor(t){super(t),this.panner=this.context.createPanner(),this.panner.panningModel="HRTF",this.panner.connect(this.gain)}connect(){return super.connect(),this.panner.connect(this.gain),this}disconnect(){return super.disconnect(),this.panner.disconnect(this.gain),this}getOutput(){return this.panner}getRefDistance(){return this.panner.refDistance}setRefDistance(t){return this.panner.refDistance=t,this}getRolloffFactor(){return this.panner.rolloffFactor}setRolloffFactor(t){return this.panner.rolloffFactor=t,this}getDistanceModel(){return this.panner.distanceModel}setDistanceModel(t){return this.panner.distanceModel=t,this}getMaxDistance(){return this.panner.maxDistance}setMaxDistance(t){return this.panner.maxDistance=t,this}setDirectionalCone(t,e,n){return this.panner.coneInnerAngle=t,this.panner.coneOuterAngle=e,this.panner.coneOuterGain=n,this}updateMatrixWorld(t){if(super.updateMatrixWorld(t),this.hasPlaybackControl===!0&&this.isPlaying===!1)return;this.matrixWorld.decompose(fs,_m,Pv),ds.set(0,0,1).applyQuaternion(_m);let e=this.panner;if(e.positionX){let n=this.context.currentTime+this.listener.timeDelta;e.positionX.linearRampToValueAtTime(fs.x,n),e.positionY.linearRampToValueAtTime(fs.y,n),e.positionZ.linearRampToValueAtTime(fs.z,n),e.orientationX.linearRampToValueAtTime(ds.x,n),e.orientationY.linearRampToValueAtTime(ds.y,n),e.orientationZ.linearRampToValueAtTime(ds.z,n)}else e.setPosition(fs.x,fs.y,fs.z),e.setOrientation(ds.x,ds.y,ds.z)}},Sh=class{constructor(t,e=2048){this.analyser=t.context.createAnalyser(),this.analyser.fftSize=e,this.data=new Uint8Array(this.analyser.frequencyBinCount),t.getOutput().connect(this.analyser)}getFrequencyData(){return this.analyser.getByteFrequencyData(this.data),this.data}getAverageFrequency(){let t=0,e=this.getFrequencyData();for(let n=0;n<e.length;n++)t+=e[n];return t/e.length}},ja=class{constructor(t,e,n){this.binding=t,this.valueSize=n;let i,r,o;switch(e){case"quaternion":i=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(t,e){let n=this.buffer,i=this.valueSize,r=t*i+i,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==i;++a)n[r+a]=n[a];o=e}else{o+=e;let a=e/o;this._mixBufferRegion(n,r,0,a,i)}this.cumulativeWeight=o}accumulateAdditive(t){let e=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(e,i,0,t,n),this.cumulativeWeightAdditive+=t}apply(t){let e=this.valueSize,n=this.buffer,i=t*e+e,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=e*this._origIndex;this._mixBufferRegion(n,i,l,1-r,e)}o>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*e,1,e);for(let l=e,c=e+e;l!==c;++l)if(n[l]!==n[l+e]){a.setValue(n,i);break}}saveOriginalState(){let t=this.binding,e=this.buffer,n=this.valueSize,i=n*this._origIndex;t.getValue(e,i);for(let r=n,o=i;r!==o;++r)e[r]=e[i+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let t=this.valueSize*3;this.binding.setValue(this.buffer,t)}_setAdditiveIdentityNumeric(){let t=this._addIndex*this.valueSize,e=t+this.valueSize;for(let n=t;n<e;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let t=this._origIndex*this.valueSize,e=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[e+n]=this.buffer[t+n]}_select(t,e,n,i,r){if(i>=.5)for(let o=0;o!==r;++o)t[e+o]=t[n+o]}_slerp(t,e,n,i){Ye.slerpFlat(t,e,t,e,t,n,i)}_slerpAdditive(t,e,n,i,r){let o=this._workIndex*r;Ye.multiplyQuaternionsFlat(t,o,t,e,t,n),Ye.slerpFlat(t,e,t,e,t,o,i)}_lerp(t,e,n,i,r){let o=1-i;for(let a=0;a!==r;++a){let l=e+a;t[l]=t[l]*o+t[n+a]*i}}_lerpAdditive(t,e,n,i,r){for(let o=0;o!==r;++o){let a=e+o;t[a]=t[a]+t[n+o]*i}}},Fd="\\[\\]\\.:\\/",Lv=new RegExp("["+Fd+"]","g"),Nd="[^"+Fd+"]",Dv="[^"+Fd.replace("\\.","")+"]",Uv=/((?:WC+[\/:])*)/.source.replace("WC",Nd),Fv=/(WCOD+)?/.source.replace("WCOD",Dv),Nv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Nd),Bv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Nd),Ov=new RegExp("^"+Uv+Fv+Nv+Bv+"$"),kv=["material","materials","bones","map"],Uf=class{constructor(t,e,n){let i=n||ue.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ue=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Lv,"")}static parseTrackName(t){let e=Ov.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);kv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[i];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ue.Composite=Uf;ue.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ue.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ue.prototype.GetterByBindingType=[ue.prototype._getValue_direct,ue.prototype._getValue_array,ue.prototype._getValue_arrayElement,ue.prototype._getValue_toArray];ue.prototype.SetterByBindingTypeAndVersioning=[[ue.prototype._setValue_direct,ue.prototype._setValue_direct_setNeedsUpdate,ue.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ue.prototype._setValue_array,ue.prototype._setValue_array_setNeedsUpdate,ue.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ue.prototype._setValue_arrayElement,ue.prototype._setValue_arrayElement_setNeedsUpdate,ue.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ue.prototype._setValue_fromArray,ue.prototype._setValue_fromArray_setNeedsUpdate,ue.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var wh=class{constructor(){this.isAnimationObjectGroup=!0,this.uuid=vn(),this._objects=Array.prototype.slice.call(arguments),this.nCachedObjects_=0;let t={};this._indicesByUUID=t;for(let n=0,i=arguments.length;n!==i;++n)t[arguments[n].uuid]=n;this._paths=[],this._parsedPaths=[],this._bindings=[],this._bindingsIndicesByPath={};let e=this;this.stats={objects:{get total(){return e._objects.length},get inUse(){return this.total-e.nCachedObjects_}},get bindingsPerObject(){return e._bindings.length}}}add(){let t=this._objects,e=this._indicesByUUID,n=this._paths,i=this._parsedPaths,r=this._bindings,o=r.length,a,l=t.length,c=this.nCachedObjects_;for(let h=0,u=arguments.length;h!==u;++h){let d=arguments[h],p=d.uuid,g=e[p];if(g===void 0){g=l++,e[p]=g,t.push(d);for(let x=0,f=o;x!==f;++x)r[x].push(new ue(d,n[x],i[x]))}else if(g<c){a=t[g];let x=--c,f=t[x];e[f.uuid]=g,t[g]=f,e[p]=x,t[x]=d;for(let m=0,_=o;m!==_;++m){let y=r[m],v=y[x],M=y[g];y[g]=v,M===void 0&&(M=new ue(d,n[m],i[m])),y[x]=M}}else t[g]!==a&&console.error("THREE.AnimationObjectGroup: Different objects with the same UUID detected. Clean the caches or recreate your infrastructure when reloading scenes.")}this.nCachedObjects_=c}remove(){let t=this._objects,e=this._indicesByUUID,n=this._bindings,i=n.length,r=this.nCachedObjects_;for(let o=0,a=arguments.length;o!==a;++o){let l=arguments[o],c=l.uuid,h=e[c];if(h!==void 0&&h>=r){let u=r++,d=t[u];e[d.uuid]=h,t[h]=d,e[c]=u,t[u]=l;for(let p=0,g=i;p!==g;++p){let x=n[p],f=x[u],m=x[h];x[h]=f,x[u]=m}}}this.nCachedObjects_=r}uncache(){let t=this._objects,e=this._indicesByUUID,n=this._bindings,i=n.length,r=this.nCachedObjects_,o=t.length;for(let a=0,l=arguments.length;a!==l;++a){let c=arguments[a],h=c.uuid,u=e[h];if(u!==void 0)if(delete e[h],u<r){let d=--r,p=t[d],g=--o,x=t[g];e[p.uuid]=u,t[u]=p,e[x.uuid]=d,t[d]=x,t.pop();for(let f=0,m=i;f!==m;++f){let _=n[f],y=_[d],v=_[g];_[u]=y,_[d]=v,_.pop()}}else{let d=--o,p=t[d];d>0&&(e[p.uuid]=u),t[u]=p,t.pop();for(let g=0,x=i;g!==x;++g){let f=n[g];f[u]=f[d],f.pop()}}}this.nCachedObjects_=r}subscribe_(t,e){let n=this._bindingsIndicesByPath,i=n[t],r=this._bindings;if(i!==void 0)return r[i];let o=this._paths,a=this._parsedPaths,l=this._objects,c=l.length,h=this.nCachedObjects_,u=new Array(c);i=r.length,n[t]=i,o.push(t),a.push(e),r.push(u);for(let d=h,p=l.length;d!==p;++d){let g=l[d];u[d]=new ue(g,t,e)}return u}unsubscribe_(t){let e=this._bindingsIndicesByPath,n=e[t];if(n!==void 0){let i=this._paths,r=this._parsedPaths,o=this._bindings,a=o.length-1,l=o[a],c=t[a];e[c]=n,o[n]=l,o.pop(),r[n]=r[a],r.pop(),i[n]=i[a],i.pop()}}},Qa=class{constructor(t,e,n=null,i=e.blendMode){this._mixer=t,this._clip=e,this._localRoot=n,this.blendMode=i;let r=e.tracks,o=r.length,a=new Array(o),l={endingStart:Fi,endingEnd:Fi};for(let c=0;c!==o;++c){let h=r[c].createInterpolant(null);a[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=md,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(t){return this._startTime=t,this}setLoop(t,e){return this.loop=t,this.repetitions=e,this}setEffectiveWeight(t){return this.weight=t,this._effectiveWeight=this.enabled?t:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(t){return this._scheduleFading(t,0,1)}fadeOut(t){return this._scheduleFading(t,1,0)}crossFadeFrom(t,e,n=!1){if(t.fadeOut(e),this.fadeIn(e),n===!0){let i=this._clip.duration,r=t._clip.duration,o=r/i,a=i/r;t.warp(1,o,e),this.warp(a,1,e)}return this}crossFadeTo(t,e,n=!1){return t.crossFadeFrom(this,e,n)}stopFading(){let t=this._weightInterpolant;return t!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}setEffectiveTimeScale(t){return this.timeScale=t,this._effectiveTimeScale=this.paused?0:t,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(t){return this.timeScale=this._clip.duration/t,this.stopWarping()}syncWith(t){return this.time=t.time,this.timeScale=t.timeScale,this.stopWarping()}halt(t){return this.warp(this._effectiveTimeScale,0,t)}warp(t,e,n){let i=this._mixer,r=i.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=i._lendControlInterpolant(),this._timeScaleInterpolant=a);let l=a.parameterPositions,c=a.sampleValues;return l[0]=r,l[1]=r+n,c[0]=t/o,c[1]=e/o,this}stopWarping(){let t=this._timeScaleInterpolant;return t!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(t,e,n,i){if(!this.enabled){this._updateWeight(t);return}let r=this._startTime;if(r!==null){let l=(t-r)*n;l<0||n===0?e=0:(this._startTime=null,e=n*l)}e*=this._updateTimeScale(t);let o=this._updateTime(e),a=this._updateWeight(t);if(a>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case du:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(o),c[h].accumulateAdditive(a);break;case Gl:default:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(o),c[h].accumulate(i,a)}}}_updateWeight(t){let e=0;if(this.enabled){e=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(t)[0];e*=i,t>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=e,e}_updateTimeScale(t){let e=0;if(!this.paused){e=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let i=n.evaluate(t)[0];e*=i,t>n.parameterPositions[1]&&(this.stopWarping(),e===0?this.paused=!0:this.timeScale=e)}}return this._effectiveTimeScale=e,e}_updateTime(t){let e=this._clip.duration,n=this.loop,i=this.time+t,r=this._loopCount,o=n===gd;if(t===0)return r===-1?i:o&&(r&1)===1?e-i:i;if(n===pd){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));t:{if(i>=e)i=e;else if(i<0)i=0;else{this.time=i;break t}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:t<0?-1:1})}}else{if(r===-1&&(t>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),i>=e||i<0){let a=Math.floor(i/e);i-=e*a,r+=Math.abs(a);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=t>0?e:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:t>0?1:-1});else{if(l===1){let c=t<0;this._setEndings(c,!c,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=i;if(o&&(r&1)===1)return e-i}return i}_setEndings(t,e,n){let i=this._interpolantSettings;n?(i.endingStart=Ni,i.endingEnd=Ni):(t?i.endingStart=this.zeroSlopeAtStart?Ni:Fi:i.endingStart=br,e?i.endingEnd=this.zeroSlopeAtEnd?Ni:Fi:i.endingEnd=br)}_scheduleFading(t,e,n){let i=this._mixer,r=i.time,o=this._weightInterpolant;o===null&&(o=i._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,l=o.sampleValues;return a[0]=r,l[0]=e,a[1]=r+t,l[1]=n,this}},zv=new Float32Array(1),Th=class extends Mn{constructor(t){super(),this._root=t,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(t,e){let n=t._localRoot||this._root,i=t._clip.tracks,r=i.length,o=t._propertyBindings,a=t._interpolants,l=n.uuid,c=this._bindingsByRootAndName,h=c[l];h===void 0&&(h={},c[l]=h);for(let u=0;u!==r;++u){let d=i[u],p=d.name,g=h[p];if(g!==void 0)++g.referenceCount,o[u]=g;else{if(g=o[u],g!==void 0){g._cacheIndex===null&&(++g.referenceCount,this._addInactiveBinding(g,l,p));continue}let x=e&&e._propertyBindings[u].binding.parsedPath;g=new ja(ue.create(n,p,x),d.ValueTypeName,d.getValueSize()),++g.referenceCount,this._addInactiveBinding(g,l,p),o[u]=g}a[u].resultBuffer=g.buffer}}_activateAction(t){if(!this._isActiveAction(t)){if(t._cacheIndex===null){let n=(t._localRoot||this._root).uuid,i=t._clip.uuid,r=this._actionsByClip[i];this._bindAction(t,r&&r.knownActions[0]),this._addInactiveAction(t,i,n)}let e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){let r=e[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(t)}}_deactivateAction(t){if(this._isActiveAction(t)){let e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){let r=e[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(t)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let t=this;this.stats={actions:{get total(){return t._actions.length},get inUse(){return t._nActiveActions}},bindings:{get total(){return t._bindings.length},get inUse(){return t._nActiveBindings}},controlInterpolants:{get total(){return t._controlInterpolants.length},get inUse(){return t._nActiveControlInterpolants}}}}_isActiveAction(t){let e=t._cacheIndex;return e!==null&&e<this._nActiveActions}_addInactiveAction(t,e,n){let i=this._actions,r=this._actionsByClip,o=r[e];if(o===void 0)o={knownActions:[t],actionByRoot:{}},t._byClipCacheIndex=0,r[e]=o;else{let a=o.knownActions;t._byClipCacheIndex=a.length,a.push(t)}t._cacheIndex=i.length,i.push(t),o.actionByRoot[n]=t}_removeInactiveAction(t){let e=this._actions,n=e[e.length-1],i=t._cacheIndex;n._cacheIndex=i,e[i]=n,e.pop(),t._cacheIndex=null;let r=t._clip.uuid,o=this._actionsByClip,a=o[r],l=a.knownActions,c=l[l.length-1],h=t._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),t._byClipCacheIndex=null;let u=a.actionByRoot,d=(t._localRoot||this._root).uuid;delete u[d],l.length===0&&delete o[r],this._removeInactiveBindingsForAction(t)}_removeInactiveBindingsForAction(t){let e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){let r=e[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(t){let e=this._actions,n=t._cacheIndex,i=this._nActiveActions++,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_takeBackAction(t){let e=this._actions,n=t._cacheIndex,i=--this._nActiveActions,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_addInactiveBinding(t,e,n){let i=this._bindingsByRootAndName,r=this._bindings,o=i[e];o===void 0&&(o={},i[e]=o),o[n]=t,t._cacheIndex=r.length,r.push(t)}_removeInactiveBinding(t){let e=this._bindings,n=t.binding,i=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o[i],l=e[e.length-1],c=t._cacheIndex;l._cacheIndex=c,e[c]=l,e.pop(),delete a[r],Object.keys(a).length===0&&delete o[i]}_lendBinding(t){let e=this._bindings,n=t._cacheIndex,i=this._nActiveBindings++,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_takeBackBinding(t){let e=this._bindings,n=t._cacheIndex,i=--this._nActiveBindings,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_lendControlInterpolant(){let t=this._controlInterpolants,e=this._nActiveControlInterpolants++,n=t[e];return n===void 0&&(n=new Zr(new Float32Array(2),new Float32Array(2),1,zv),n.__cacheIndex=e,t[e]=n),n}_takeBackControlInterpolant(t){let e=this._controlInterpolants,n=t.__cacheIndex,i=--this._nActiveControlInterpolants,r=e[i];t.__cacheIndex=i,e[i]=t,r.__cacheIndex=n,e[n]=r}clipAction(t,e,n){let i=e||this._root,r=i.uuid,o=typeof t=="string"?Zi.findByName(i,t):t,a=o!==null?o.uuid:t,l=this._actionsByClip[a],c=null;if(n===void 0&&(o!==null?n=o.blendMode:n=Gl),l!==void 0){let u=l.actionByRoot[r];if(u!==void 0&&u.blendMode===n)return u;c=l.knownActions[0],o===null&&(o=c._clip)}if(o===null)return null;let h=new Qa(this,o,e,n);return this._bindAction(h,c),this._addInactiveAction(h,a,r),h}existingAction(t,e){let n=e||this._root,i=n.uuid,r=typeof t=="string"?Zi.findByName(n,t):t,o=r?r.uuid:t,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[i]||null}stopAllAction(){let t=this._actions,e=this._nActiveActions;for(let n=e-1;n>=0;--n)t[n].stop();return this}update(t){t*=this.timeScale;let e=this._actions,n=this._nActiveActions,i=this.time+=t,r=Math.sign(t),o=this._accuIndex^=1;for(let c=0;c!==n;++c)e[c]._update(i,t,r,o);let a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(o);return this}setTime(t){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0;return this.update(t)}getRoot(){return this._root}uncacheClip(t){let e=this._actions,n=t.uuid,i=this._actionsByClip,r=i[n];if(r!==void 0){let o=r.knownActions;for(let a=0,l=o.length;a!==l;++a){let c=o[a];this._deactivateAction(c);let h=c._cacheIndex,u=e[e.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,e[h]=u,e.pop(),this._removeInactiveBindingsForAction(c)}delete i[n]}}uncacheRoot(t){let e=t.uuid,n=this._actionsByClip;for(let o in n){let a=n[o].actionByRoot,l=a[e];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}let i=this._bindingsByRootAndName,r=i[e];if(r!==void 0)for(let o in r){let a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(t,e){let n=this.existingAction(t,e);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}},Ah=class extends Er{constructor(t=1,e=1,n=1,i={}){super(t,e,i),this.isRenderTarget3D=!0,this.depth=n,this.texture=new _s(null,t,e,n),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}},Eh=class s{constructor(t){this.value=t}clone(){return new s(this.value.clone===void 0?this.value:this.value.clone())}},Vv=0,Ch=class extends Mn{constructor(){super(),this.isUniformsGroup=!0,Object.defineProperty(this,"id",{value:Vv++}),this.name="",this.usage=wr,this.uniforms=[]}add(t){return this.uniforms.push(t),this}remove(t){let e=this.uniforms.indexOf(t);return e!==-1&&this.uniforms.splice(e,1),this}setName(t){return this.name=t,this}setUsage(t){return this.usage=t,this}dispose(){this.dispatchEvent({type:"dispose"})}copy(t){this.name=t.name,this.usage=t.usage;let e=t.uniforms;this.uniforms.length=0;for(let n=0,i=e.length;n<i;n++){let r=Array.isArray(e[n])?e[n]:[e[n]];for(let o=0;o<r.length;o++)this.uniforms.push(r[o].clone())}return this}clone(){return new this.constructor().copy(this)}},Rh=class extends Ts{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}},Ih=class{constructor(t,e,n,i,r,o=!1){this.isGLBufferAttribute=!0,this.name="",this.buffer=t,this.type=e,this.itemSize=n,this.elementSize=i,this.count=r,this.normalized=o,this.version=0}set needsUpdate(t){t===!0&&this.version++}setBuffer(t){return this.buffer=t,this}setType(t,e){return this.type=t,this.elementSize=e,this}setItemSize(t){return this.itemSize=t,this}setCount(t){return this.count=t,this}},Mm=new Gt,Ph=class{constructor(t,e,n=0,i=1/0){this.ray=new _i(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new Ms,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Mm.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Mm),this}intersectObject(t,e=!0,n=[]){return Ff(t,this,n,e),n.sort(bm),n}intersectObjects(t,e=!0,n=[]){for(let i=0,r=t.length;i<r;i++)Ff(t[i],this,n,e);return n.sort(bm),n}};function bm(s,t){return s.distance-t.distance}function Ff(s,t,e,n){let i=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let o=0,a=r.length;o<a;o++)Ff(r[o],t,e,!0)}}var Lh=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=Gv.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Gv(){this._document.hidden===!1&&this.reset()}var Dh=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Wt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Wt(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},Uh=class{constructor(t=1,e=0,n=0){this.radius=t,this.theta=e,this.y=n}set(t,e,n){return this.radius=t,this.theta=e,this.y=n,this}copy(t){return this.radius=t.radius,this.theta=t.theta,this.y=t.y,this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+n*n),this.theta=Math.atan2(t,n),this.y=e,this}clone(){return new this.constructor().copy(this)}},Fh=class s{constructor(t,e,n,i){s.prototype.isMatrix2=!0,this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}},Sm=new mt,Nh=class{constructor(t=new mt(1/0,1/0),e=new mt(-1/0,-1/0)){this.isBox2=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Sm.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(t){return this.isEmpty()?t.set(0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Sm).distanceTo(t)}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},wm=new F,Vc=new F,gr=new F,xr=new F,Mf=new F,Hv=new F,Wv=new F,Bh=class{constructor(t=new F,e=new F){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){wm.subVectors(t,this.start),Vc.subVectors(this.end,this.start);let n=Vc.dot(Vc),r=Vc.dot(wm)/n;return e&&(r=Wt(r,0,1)),r}closestPointToPoint(t,e,n){let i=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(i).add(this.start)}distanceSqToLine3(t,e=Hv,n=Wv){let i=10000000000000001e-32,r,o,a=this.start,l=t.start,c=this.end,h=t.end;gr.subVectors(c,a),xr.subVectors(h,l),Mf.subVectors(a,l);let u=gr.dot(gr),d=xr.dot(xr),p=xr.dot(Mf);if(u<=i&&d<=i)return e.copy(a),n.copy(l),e.sub(n),e.dot(e);if(u<=i)r=0,o=p/d,o=Wt(o,0,1);else{let g=gr.dot(Mf);if(d<=i)o=0,r=Wt(-g/u,0,1);else{let x=gr.dot(xr),f=u*d-x*x;f!==0?r=Wt((x*p-g*d)/f,0,1):r=0,o=(x*r+p)/d,o<0?(o=0,r=Wt(-g/u,0,1)):o>1&&(o=1,r=Wt((x-g)/u,0,1))}}return e.copy(a).add(gr.multiplyScalar(r)),n.copy(l).add(xr.multiplyScalar(o)),e.sub(n),e.dot(e)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}},Tm=new F,Oh=class extends ae{constructor(t,e){super(),this.light=t,this.matrixAutoUpdate=!1,this.color=e,this.type="SpotLightHelper";let n=new qt,i=[0,0,0,0,0,1,0,0,0,1,0,1,0,0,0,-1,0,1,0,0,0,0,1,1,0,0,0,0,-1,1];for(let o=0,a=1,l=32;o<l;o++,a++){let c=o/l*Math.PI*2,h=a/l*Math.PI*2;i.push(Math.cos(c),Math.sin(c),1,Math.cos(h),Math.sin(h),1)}n.setAttribute("position",new Ct(i,3));let r=new Xe({fog:!1,toneMapped:!1});this.cone=new Tn(n,r),this.add(this.cone),this.update()}dispose(){this.cone.geometry.dispose(),this.cone.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),this.parent?(this.parent.updateWorldMatrix(!0),this.matrix.copy(this.parent.matrixWorld).invert().multiply(this.light.matrixWorld)):this.matrix.copy(this.light.matrixWorld),this.matrixWorld.copy(this.light.matrixWorld);let t=this.light.distance?this.light.distance:1e3,e=t*Math.tan(this.light.angle);this.cone.scale.set(e,e,t),Tm.setFromMatrixPosition(this.light.target.matrixWorld),this.cone.lookAt(Tm),this.color!==void 0?this.cone.material.color.set(this.color):this.cone.material.color.copy(this.light.color)}},Di=new F,Gc=new Gt,bf=new Gt,kh=class extends Tn{constructor(t){let e=A0(t),n=new qt,i=[],r=[];for(let c=0;c<e.length;c++){let h=e[c];h.parent&&h.parent.isBone&&(i.push(0,0,0),i.push(0,0,0),r.push(0,0,0),r.push(0,0,0))}n.setAttribute("position",new Ct(i,3)),n.setAttribute("color",new Ct(r,3));let o=new Xe({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0});super(n,o),this.isSkeletonHelper=!0,this.type="SkeletonHelper",this.root=t,this.bones=e,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1;let a=new _t(255),l=new _t(65280);this.setColors(a,l)}updateMatrixWorld(t){let e=this.bones,n=this.geometry,i=n.getAttribute("position");bf.copy(this.root.matrixWorld).invert();for(let r=0,o=0;r<e.length;r++){let a=e[r];a.parent&&a.parent.isBone&&(Gc.multiplyMatrices(bf,a.matrixWorld),Di.setFromMatrixPosition(Gc),i.setXYZ(o,Di.x,Di.y,Di.z),Gc.multiplyMatrices(bf,a.parent.matrixWorld),Di.setFromMatrixPosition(Gc),i.setXYZ(o+1,Di.x,Di.y,Di.z),o+=2)}n.getAttribute("position").needsUpdate=!0,super.updateMatrixWorld(t)}setColors(t,e){let i=this.geometry.getAttribute("color");for(let r=0;r<i.count;r+=2)i.setXYZ(r,t.r,t.g,t.b),i.setXYZ(r+1,e.r,e.g,e.b);return i.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}};function A0(s){let t=[];s.isBone===!0&&t.push(s);for(let e=0;e<s.children.length;e++)t.push(...A0(s.children[e]));return t}var zh=class extends de{constructor(t,e,n){let i=new Hi(e,4,2),r=new Sn({wireframe:!0,fog:!1,toneMapped:!1});super(i,r),this.light=t,this.color=n,this.type="PointLightHelper",this.matrix=this.light.matrixWorld,this.matrixAutoUpdate=!1,this.update()}dispose(){this.geometry.dispose(),this.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.color!==void 0?this.material.color.set(this.color):this.material.color.copy(this.light.color)}},Xv=new F,Am=new _t,Em=new _t,Vh=class extends ae{constructor(t,e,n){super(),this.light=t,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="HemisphereLightHelper";let i=new Wr(e);i.rotateY(Math.PI*.5),this.material=new Sn({wireframe:!0,fog:!1,toneMapped:!1}),this.color===void 0&&(this.material.vertexColors=!0);let r=i.getAttribute("position"),o=new Float32Array(r.count*3);i.setAttribute("color",new se(o,3)),this.add(new de(i,this.material)),this.update()}dispose(){this.children[0].geometry.dispose(),this.children[0].material.dispose()}update(){let t=this.children[0];if(this.color!==void 0)this.material.color.set(this.color);else{let e=t.geometry.getAttribute("color");Am.copy(this.light.color),Em.copy(this.light.groundColor);for(let n=0,i=e.count;n<i;n++){let r=n<i/2?Am:Em;e.setXYZ(n,r.r,r.g,r.b)}e.needsUpdate=!0}this.light.updateWorldMatrix(!0,!1),t.lookAt(Xv.setFromMatrixPosition(this.light.matrixWorld).negate())}},Gh=class extends Tn{constructor(t=10,e=10,n=4473924,i=8947848){n=new _t(n),i=new _t(i);let r=e/2,o=t/e,a=t/2,l=[],c=[];for(let d=0,p=0,g=-a;d<=e;d++,g+=o){l.push(-a,0,g,a,0,g),l.push(g,0,-a,g,0,a);let x=d===r?n:i;x.toArray(c,p),p+=3,x.toArray(c,p),p+=3,x.toArray(c,p),p+=3,x.toArray(c,p),p+=3}let h=new qt;h.setAttribute("position",new Ct(l,3)),h.setAttribute("color",new Ct(c,3));let u=new Xe({vertexColors:!0,toneMapped:!1});super(h,u),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}},Hh=class extends Tn{constructor(t=10,e=16,n=8,i=64,r=4473924,o=8947848){r=new _t(r),o=new _t(o);let a=[],l=[];if(e>1)for(let u=0;u<e;u++){let d=u/e*(Math.PI*2),p=Math.sin(d)*t,g=Math.cos(d)*t;a.push(0,0,0),a.push(p,0,g);let x=u&1?r:o;l.push(x.r,x.g,x.b),l.push(x.r,x.g,x.b)}for(let u=0;u<n;u++){let d=u&1?r:o,p=t-t/n*u;for(let g=0;g<i;g++){let x=g/i*(Math.PI*2),f=Math.sin(x)*p,m=Math.cos(x)*p;a.push(f,0,m),l.push(d.r,d.g,d.b),x=(g+1)/i*(Math.PI*2),f=Math.sin(x)*p,m=Math.cos(x)*p,a.push(f,0,m),l.push(d.r,d.g,d.b)}}let c=new qt;c.setAttribute("position",new Ct(a,3)),c.setAttribute("color",new Ct(l,3));let h=new Xe({vertexColors:!0,toneMapped:!1});super(c,h),this.type="PolarGridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}},Cm=new F,Hc=new F,Rm=new F,Wh=class extends ae{constructor(t,e,n){super(),this.light=t,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="DirectionalLightHelper",e===void 0&&(e=1);let i=new qt;i.setAttribute("position",new Ct([-e,e,0,e,e,0,e,-e,0,-e,-e,0,-e,e,0],3));let r=new Xe({fog:!1,toneMapped:!1});this.lightPlane=new Vn(i,r),this.add(this.lightPlane),i=new qt,i.setAttribute("position",new Ct([0,0,0,0,0,1],3)),this.targetLine=new Vn(i,r),this.add(this.targetLine),this.update()}dispose(){this.lightPlane.geometry.dispose(),this.lightPlane.material.dispose(),this.targetLine.geometry.dispose(),this.targetLine.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),Cm.setFromMatrixPosition(this.light.matrixWorld),Hc.setFromMatrixPosition(this.light.target.matrixWorld),Rm.subVectors(Hc,Cm),this.lightPlane.lookAt(Hc),this.color!==void 0?(this.lightPlane.material.color.set(this.color),this.targetLine.material.color.set(this.color)):(this.lightPlane.material.color.copy(this.light.color),this.targetLine.material.color.copy(this.light.color)),this.targetLine.lookAt(Hc),this.targetLine.scale.z=Rm.length()}},Wc=new F,Re=new bs,Xh=class extends Tn{constructor(t){let e=new qt,n=new Xe({color:16777215,vertexColors:!0,toneMapped:!1}),i=[],r=[],o={};a("n1","n2"),a("n2","n4"),a("n4","n3"),a("n3","n1"),a("f1","f2"),a("f2","f4"),a("f4","f3"),a("f3","f1"),a("n1","f1"),a("n2","f2"),a("n3","f3"),a("n4","f4"),a("p","n1"),a("p","n2"),a("p","n3"),a("p","n4"),a("u1","u2"),a("u2","u3"),a("u3","u1"),a("c","t"),a("p","c"),a("cn1","cn2"),a("cn3","cn4"),a("cf1","cf2"),a("cf3","cf4");function a(g,x){l(g),l(x)}function l(g){i.push(0,0,0),r.push(0,0,0),o[g]===void 0&&(o[g]=[]),o[g].push(i.length/3-1)}e.setAttribute("position",new Ct(i,3)),e.setAttribute("color",new Ct(r,3)),super(e,n),this.type="CameraHelper",this.camera=t,this.camera.updateProjectionMatrix&&this.camera.updateProjectionMatrix(),this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.pointMap=o,this.update();let c=new _t(16755200),h=new _t(16711680),u=new _t(43775),d=new _t(16777215),p=new _t(3355443);this.setColors(c,h,u,d,p)}setColors(t,e,n,i,r){let a=this.geometry.getAttribute("color");return a.setXYZ(0,t.r,t.g,t.b),a.setXYZ(1,t.r,t.g,t.b),a.setXYZ(2,t.r,t.g,t.b),a.setXYZ(3,t.r,t.g,t.b),a.setXYZ(4,t.r,t.g,t.b),a.setXYZ(5,t.r,t.g,t.b),a.setXYZ(6,t.r,t.g,t.b),a.setXYZ(7,t.r,t.g,t.b),a.setXYZ(8,t.r,t.g,t.b),a.setXYZ(9,t.r,t.g,t.b),a.setXYZ(10,t.r,t.g,t.b),a.setXYZ(11,t.r,t.g,t.b),a.setXYZ(12,t.r,t.g,t.b),a.setXYZ(13,t.r,t.g,t.b),a.setXYZ(14,t.r,t.g,t.b),a.setXYZ(15,t.r,t.g,t.b),a.setXYZ(16,t.r,t.g,t.b),a.setXYZ(17,t.r,t.g,t.b),a.setXYZ(18,t.r,t.g,t.b),a.setXYZ(19,t.r,t.g,t.b),a.setXYZ(20,t.r,t.g,t.b),a.setXYZ(21,t.r,t.g,t.b),a.setXYZ(22,t.r,t.g,t.b),a.setXYZ(23,t.r,t.g,t.b),a.setXYZ(24,e.r,e.g,e.b),a.setXYZ(25,e.r,e.g,e.b),a.setXYZ(26,e.r,e.g,e.b),a.setXYZ(27,e.r,e.g,e.b),a.setXYZ(28,e.r,e.g,e.b),a.setXYZ(29,e.r,e.g,e.b),a.setXYZ(30,e.r,e.g,e.b),a.setXYZ(31,e.r,e.g,e.b),a.setXYZ(32,n.r,n.g,n.b),a.setXYZ(33,n.r,n.g,n.b),a.setXYZ(34,n.r,n.g,n.b),a.setXYZ(35,n.r,n.g,n.b),a.setXYZ(36,n.r,n.g,n.b),a.setXYZ(37,n.r,n.g,n.b),a.setXYZ(38,i.r,i.g,i.b),a.setXYZ(39,i.r,i.g,i.b),a.setXYZ(40,r.r,r.g,r.b),a.setXYZ(41,r.r,r.g,r.b),a.setXYZ(42,r.r,r.g,r.b),a.setXYZ(43,r.r,r.g,r.b),a.setXYZ(44,r.r,r.g,r.b),a.setXYZ(45,r.r,r.g,r.b),a.setXYZ(46,r.r,r.g,r.b),a.setXYZ(47,r.r,r.g,r.b),a.setXYZ(48,r.r,r.g,r.b),a.setXYZ(49,r.r,r.g,r.b),a.needsUpdate=!0,this}update(){let t=this.geometry,e=this.pointMap,n=1,i=1,r,o;if(Re.projectionMatrixInverse.copy(this.camera.projectionMatrixInverse),this.camera.reversedDepth===!0)r=1,o=0;else if(this.camera.coordinateSystem===fn)r=-1,o=1;else if(this.camera.coordinateSystem===xs)r=0,o=1;else throw new Error("THREE.CameraHelper.update(): Invalid coordinate system: "+this.camera.coordinateSystem);Pe("c",e,t,Re,0,0,r),Pe("t",e,t,Re,0,0,o),Pe("n1",e,t,Re,-n,-i,r),Pe("n2",e,t,Re,n,-i,r),Pe("n3",e,t,Re,-n,i,r),Pe("n4",e,t,Re,n,i,r),Pe("f1",e,t,Re,-n,-i,o),Pe("f2",e,t,Re,n,-i,o),Pe("f3",e,t,Re,-n,i,o),Pe("f4",e,t,Re,n,i,o),Pe("u1",e,t,Re,n*.7,i*1.1,r),Pe("u2",e,t,Re,-n*.7,i*1.1,r),Pe("u3",e,t,Re,0,i*2,r),Pe("cf1",e,t,Re,-n,0,o),Pe("cf2",e,t,Re,n,0,o),Pe("cf3",e,t,Re,0,-i,o),Pe("cf4",e,t,Re,0,i,o),Pe("cn1",e,t,Re,-n,0,r),Pe("cn2",e,t,Re,n,0,r),Pe("cn3",e,t,Re,0,-i,r),Pe("cn4",e,t,Re,0,i,r),t.getAttribute("position").needsUpdate=!0}dispose(){this.geometry.dispose(),this.material.dispose()}};function Pe(s,t,e,n,i,r,o){Wc.set(i,r,o).unproject(n);let a=t[s];if(a!==void 0){let l=e.getAttribute("position");for(let c=0,h=a.length;c<h;c++)l.setXYZ(a[c],Wc.x,Wc.y,Wc.z)}}var Xc=new Be,qh=class extends Tn{constructor(t,e=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=new Float32Array(24),r=new qt;r.setIndex(new se(n,1)),r.setAttribute("position",new se(i,3)),super(r,new Xe({color:e,toneMapped:!1})),this.object=t,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(){if(this.object!==void 0&&Xc.setFromObject(this.object),Xc.isEmpty())return;let t=Xc.min,e=Xc.max,n=this.geometry.attributes.position,i=n.array;i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=t.x,i[4]=e.y,i[5]=e.z,i[6]=t.x,i[7]=t.y,i[8]=e.z,i[9]=e.x,i[10]=t.y,i[11]=e.z,i[12]=e.x,i[13]=e.y,i[14]=t.z,i[15]=t.x,i[16]=e.y,i[17]=t.z,i[18]=t.x,i[19]=t.y,i[20]=t.z,i[21]=e.x,i[22]=t.y,i[23]=t.z,n.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(t){return this.object=t,this.update(),this}copy(t,e){return super.copy(t,e),this.object=t.object,this}dispose(){this.geometry.dispose(),this.material.dispose()}},Yh=class extends Tn{constructor(t,e=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],r=new qt;r.setIndex(new se(n,1)),r.setAttribute("position",new Ct(i,3)),super(r,new Xe({color:e,toneMapped:!1})),this.box=t,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(t){let e=this.box;e.isEmpty()||(e.getCenter(this.position),e.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(t))}dispose(){this.geometry.dispose(),this.material.dispose()}},Zh=class extends Vn{constructor(t,e=1,n=16776960){let i=n,r=[1,-1,0,-1,1,0,-1,-1,0,1,1,0,-1,1,0,-1,-1,0,1,-1,0,1,1,0],o=new qt;o.setAttribute("position",new Ct(r,3)),o.computeBoundingSphere(),super(o,new Xe({color:i,toneMapped:!1})),this.type="PlaneHelper",this.plane=t,this.size=e;let a=[1,1,0,-1,1,0,-1,-1,0,1,1,0,-1,-1,0,1,-1,0],l=new qt;l.setAttribute("position",new Ct(a,3)),l.computeBoundingSphere(),this.add(new de(l,new Sn({color:i,opacity:.2,transparent:!0,depthWrite:!1,toneMapped:!1})))}updateMatrixWorld(t){this.position.set(0,0,0),this.scale.set(.5*this.size,.5*this.size,1),this.lookAt(this.plane.normal),this.translateZ(-this.plane.constant),super.updateMatrixWorld(t)}dispose(){this.geometry.dispose(),this.material.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}},Im=new F,qc,Sf,$h=class extends ae{constructor(t=new F(0,0,1),e=new F(0,0,0),n=1,i=16776960,r=n*.2,o=r*.2){super(),this.type="ArrowHelper",qc===void 0&&(qc=new qt,qc.setAttribute("position",new Ct([0,0,0,0,1,0],3)),Sf=new Br(.5,1,5,1),Sf.translate(0,-.5,0)),this.position.copy(e),this.line=new Vn(qc,new Xe({color:i,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new de(Sf,new Sn({color:i,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(t),this.setLength(n,r,o)}setDirection(t){if(t.y>.99999)this.quaternion.set(0,0,0,1);else if(t.y<-.99999)this.quaternion.set(1,0,0,0);else{Im.set(t.z,0,-t.x).normalize();let e=Math.acos(t.y);this.quaternion.setFromAxisAngle(Im,e)}}setLength(t,e=t*.2,n=e*.2){this.line.scale.set(1,Math.max(1e-4,t-e),1),this.line.updateMatrix(),this.cone.scale.set(n,e,n),this.cone.position.y=t,this.cone.updateMatrix()}setColor(t){this.line.material.color.set(t),this.cone.material.color.set(t)}copy(t){return super.copy(t,!1),this.line.copy(t.line),this.cone.copy(t.cone),this}dispose(){this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}},Jh=class extends Tn{constructor(t=1){let e=[0,0,0,t,0,0,0,0,0,0,t,0,0,0,0,0,0,t],n=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],i=new qt;i.setAttribute("position",new Ct(e,3)),i.setAttribute("color",new Ct(n,3));let r=new Xe({vertexColors:!0,toneMapped:!1});super(i,r),this.type="AxesHelper"}setColors(t,e,n){let i=new _t,r=this.geometry.attributes.color.array;return i.set(t),i.toArray(r,0),i.toArray(r,3),i.set(e),i.toArray(r,6),i.toArray(r,9),i.set(n),i.toArray(r,12),i.toArray(r,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}},Kh=class{constructor(){this.type="ShapePath",this.color=new _t,this.subPaths=[],this.currentPath=null}moveTo(t,e){return this.currentPath=new Cs,this.subPaths.push(this.currentPath),this.currentPath.moveTo(t,e),this}lineTo(t,e){return this.currentPath.lineTo(t,e),this}quadraticCurveTo(t,e,n,i){return this.currentPath.quadraticCurveTo(t,e,n,i),this}bezierCurveTo(t,e,n,i,r,o){return this.currentPath.bezierCurveTo(t,e,n,i,r,o),this}splineThru(t){return this.currentPath.splineThru(t),this}toShapes(t){function e(m){let _=[];for(let y=0,v=m.length;y<v;y++){let M=m[y],w=new jn;w.curves=M.curves,_.push(w)}return _}function n(m,_){let y=_.length,v=!1;for(let M=y-1,w=0;w<y;M=w++){let S=_[M],A=_[w],b=A.x-S.x,T=A.y-S.y;if(Math.abs(T)>Number.EPSILON){if(T<0&&(S=_[w],b=-b,A=_[M],T=-T),m.y<S.y||m.y>A.y)continue;if(m.y===S.y){if(m.x===S.x)return!0}else{let P=T*(m.x-S.x)-b*(m.y-S.y);if(P===0)return!0;if(P<0)continue;v=!v}}else{if(m.y!==S.y)continue;if(A.x<=m.x&&m.x<=S.x||S.x<=m.x&&m.x<=A.x)return!0}}return v}let i=In.isClockWise,r=this.subPaths;if(r.length===0)return[];let o,a,l,c=[];if(r.length===1)return a=r[0],l=new jn,l.curves=a.curves,c.push(l),c;let h=!i(r[0].getPoints());h=t?!h:h;let u=[],d=[],p=[],g=0,x;d[g]=void 0,p[g]=[];for(let m=0,_=r.length;m<_;m++)a=r[m],x=a.getPoints(),o=i(x),o=t?!o:o,o?(!h&&d[g]&&g++,d[g]={s:new jn,p:x},d[g].s.curves=a.curves,h&&g++,p[g]=[]):p[g].push({h:a,p:x[0]});if(!d[0])return e(r);if(d.length>1){let m=!1,_=0;for(let y=0,v=d.length;y<v;y++)u[y]=[];for(let y=0,v=d.length;y<v;y++){let M=p[y];for(let w=0;w<M.length;w++){let S=M[w],A=!0;for(let b=0;b<d.length;b++)n(S.p,d[b].p)&&(y!==b&&_++,A?(A=!1,u[b].push(S)):m=!0);A&&u[y].push(S)}}_>0&&m===!1&&(p=u)}let f;for(let m=0,_=d.length;m<_;m++){l=d[m].s,c.push(l),f=p[m];for(let y=0,v=f.length;y<v;y++)l.holes.push(f[y].h)}return c}},jh=class extends Mn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){if(t===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function qv(s,t){let e=s.image&&s.image.width?s.image.width/s.image.height:1;return e>t?(s.repeat.x=1,s.repeat.y=e/t,s.offset.x=0,s.offset.y=(1-s.repeat.y)/2):(s.repeat.x=t/e,s.repeat.y=1,s.offset.x=(1-s.repeat.x)/2,s.offset.y=0),s}function Yv(s,t){let e=s.image&&s.image.width?s.image.width/s.image.height:1;return e>t?(s.repeat.x=t/e,s.repeat.y=1,s.offset.x=(1-s.repeat.x)/2,s.offset.y=0):(s.repeat.x=1,s.repeat.y=e/t,s.offset.x=0,s.offset.y=(1-s.repeat.y)/2),s}function Zv(s){return s.repeat.x=1,s.repeat.y=1,s.offset.x=0,s.offset.y=0,s}function gu(s,t,e,n){let i=$v(n);switch(e){case hu:return s*t;case ul:return s*t/i.components*i.byteLength;case io:return s*t/i.components*i.byteLength;case fu:return s*t*2/i.components*i.byteLength;case fl:return s*t*2/i.components*i.byteLength;case uu:return s*t*3/i.components*i.byteLength;case Qe:return s*t*4/i.components*i.byteLength;case dl:return s*t*4/i.components*i.byteLength;case so:case ro:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case oo:case ao:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ml:case xl:return Math.max(s,16)*Math.max(t,8)/4;case pl:case gl:return Math.max(s,8)*Math.max(t,8)/2;case yl:case vl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case _l:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ml:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case bl:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Sl:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case wl:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Tl:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Al:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case El:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Cl:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Rl:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Il:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Pl:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Ll:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Dl:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Ul:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Fl:case Nl:case Bl:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Ol:case kl:return Math.ceil(s/4)*Math.ceil(t/4)*8;case zl:case Vl:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function $v(s){switch(s){case Dn:case ou:return{byteLength:1,components:1};case Us:case au:case Fs:return{byteLength:2,components:1};case cl:case hl:return{byteLength:2,components:4};case ri:case ll:case an:return{byteLength:4,components:1};case lu:case cu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}var Qh=class{static contain(t,e){return qv(t,e)}static cover(t,e){return Yv(t,e)}static fill(t){return Zv(t)}static getByteLength(t,e,n,i){return gu(t,e,n,i)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function J0(){let s=null,t=!1,e=null,n=null;function i(r,o){e(r,o),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Jv(s){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=s.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=s.HALF_FLOAT:p=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=s.SHORT;else if(c instanceof Uint32Array)p=s.UNSIGNED_INT;else if(c instanceof Int32Array)p=s.INT;else if(c instanceof Int8Array)p=s.BYTE;else if(c instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(s.bindBuffer(c,a),u.length===0)s.bufferSubData(c,0,h);else{u.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<u.length;p++){let g=u[d],x=u[p];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,u[d]=x)}u.length=d+1;for(let p=0,g=u.length;p<g;p++){let x=u[p];s.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(s.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}var Kv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,jv=`#ifdef USE_ALPHAHASH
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
#endif`,Qv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,t_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,e_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,n_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,i_=`#ifdef USE_AOMAP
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
#endif`,s_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,r_=`#ifdef USE_BATCHING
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
#endif`,o_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,a_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,l_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,c_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,h_=`#ifdef USE_IRIDESCENCE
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
#endif`,u_=`#ifdef USE_BUMPMAP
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
#endif`,f_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,d_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,p_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,m_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,g_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,x_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,y_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,v_=`#if defined( USE_COLOR_ALPHA )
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
#endif`,__=`#define PI 3.141592653589793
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
} // validated`,M_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,b_=`vec3 transformedNormal = objectNormal;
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
#endif`,S_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,w_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,T_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,A_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,E_="gl_FragColor = linearToOutputTexel( gl_FragColor );",C_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,R_=`#ifdef USE_ENVMAP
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
#endif`,I_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,P_=`#ifdef USE_ENVMAP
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
#endif`,L_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,D_=`#ifdef USE_ENVMAP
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
#endif`,U_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,F_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,N_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,B_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,O_=`#ifdef USE_GRADIENTMAP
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
}`,k_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,z_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,V_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,G_=`uniform bool receiveShadow;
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
#endif`,H_=`#ifdef USE_ENVMAP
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
#endif`,W_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,X_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,q_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Y_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Z_=`PhysicalMaterial material;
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
#endif`,$_=`struct PhysicalMaterial {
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
}`,J_=`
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
#endif`,K_=`#if defined( RE_IndirectDiffuse )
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
#endif`,j_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Q_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,t1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,e1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,n1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,i1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,s1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,r1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,o1=`#if defined( USE_POINTS_UV )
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
#endif`,a1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,l1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,c1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,h1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,u1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,f1=`#ifdef USE_MORPHTARGETS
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
#endif`,d1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,p1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,m1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,g1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,x1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,y1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,v1=`#ifdef USE_NORMALMAP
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
#endif`,_1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,M1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,b1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,S1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,w1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,T1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,A1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,E1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,C1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,R1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,I1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,P1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,L1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,D1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,U1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,F1=`float getShadowMask() {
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
}`,N1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,B1=`#ifdef USE_SKINNING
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
#endif`,O1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,k1=`#ifdef USE_SKINNING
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
#endif`,z1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,V1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,G1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,H1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,W1=`#ifdef USE_TRANSMISSION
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
#endif`,X1=`#ifdef USE_TRANSMISSION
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
#endif`,q1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Y1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Z1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,J1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,K1=`uniform sampler2D t2D;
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
}`,j1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Q1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,tM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,eM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nM=`#include <common>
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
}`,iM=`#if DEPTH_PACKING == 3200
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
}`,sM=`#define DISTANCE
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
}`,rM=`#define DISTANCE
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
}`,oM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,aM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lM=`uniform float scale;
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
}`,cM=`uniform vec3 diffuse;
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
}`,hM=`#include <common>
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
}`,uM=`uniform vec3 diffuse;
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
}`,fM=`#define LAMBERT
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
}`,dM=`#define LAMBERT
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
}`,pM=`#define MATCAP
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
}`,mM=`#define MATCAP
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
}`,gM=`#define NORMAL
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
}`,xM=`#define NORMAL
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
}`,yM=`#define PHONG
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
}`,vM=`#define PHONG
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
}`,_M=`#define STANDARD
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
}`,MM=`#define STANDARD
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
}`,bM=`#define TOON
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
}`,SM=`#define TOON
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
}`,wM=`uniform float size;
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
}`,TM=`uniform vec3 diffuse;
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
}`,AM=`#include <common>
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
}`,EM=`uniform vec3 color;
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
}`,CM=`uniform float rotation;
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
}`,RM=`uniform vec3 diffuse;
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
}`,jt={alphahash_fragment:Kv,alphahash_pars_fragment:jv,alphamap_fragment:Qv,alphamap_pars_fragment:t_,alphatest_fragment:e_,alphatest_pars_fragment:n_,aomap_fragment:i_,aomap_pars_fragment:s_,batching_pars_vertex:r_,batching_vertex:o_,begin_vertex:a_,beginnormal_vertex:l_,bsdfs:c_,iridescence_fragment:h_,bumpmap_pars_fragment:u_,clipping_planes_fragment:f_,clipping_planes_pars_fragment:d_,clipping_planes_pars_vertex:p_,clipping_planes_vertex:m_,color_fragment:g_,color_pars_fragment:x_,color_pars_vertex:y_,color_vertex:v_,common:__,cube_uv_reflection_fragment:M_,defaultnormal_vertex:b_,displacementmap_pars_vertex:S_,displacementmap_vertex:w_,emissivemap_fragment:T_,emissivemap_pars_fragment:A_,colorspace_fragment:E_,colorspace_pars_fragment:C_,envmap_fragment:R_,envmap_common_pars_fragment:I_,envmap_pars_fragment:P_,envmap_pars_vertex:L_,envmap_physical_pars_fragment:H_,envmap_vertex:D_,fog_vertex:U_,fog_pars_vertex:F_,fog_fragment:N_,fog_pars_fragment:B_,gradientmap_pars_fragment:O_,lightmap_pars_fragment:k_,lights_lambert_fragment:z_,lights_lambert_pars_fragment:V_,lights_pars_begin:G_,lights_toon_fragment:W_,lights_toon_pars_fragment:X_,lights_phong_fragment:q_,lights_phong_pars_fragment:Y_,lights_physical_fragment:Z_,lights_physical_pars_fragment:$_,lights_fragment_begin:J_,lights_fragment_maps:K_,lights_fragment_end:j_,logdepthbuf_fragment:Q_,logdepthbuf_pars_fragment:t1,logdepthbuf_pars_vertex:e1,logdepthbuf_vertex:n1,map_fragment:i1,map_pars_fragment:s1,map_particle_fragment:r1,map_particle_pars_fragment:o1,metalnessmap_fragment:a1,metalnessmap_pars_fragment:l1,morphinstance_vertex:c1,morphcolor_vertex:h1,morphnormal_vertex:u1,morphtarget_pars_vertex:f1,morphtarget_vertex:d1,normal_fragment_begin:p1,normal_fragment_maps:m1,normal_pars_fragment:g1,normal_pars_vertex:x1,normal_vertex:y1,normalmap_pars_fragment:v1,clearcoat_normal_fragment_begin:_1,clearcoat_normal_fragment_maps:M1,clearcoat_pars_fragment:b1,iridescence_pars_fragment:S1,opaque_fragment:w1,packing:T1,premultiplied_alpha_fragment:A1,project_vertex:E1,dithering_fragment:C1,dithering_pars_fragment:R1,roughnessmap_fragment:I1,roughnessmap_pars_fragment:P1,shadowmap_pars_fragment:L1,shadowmap_pars_vertex:D1,shadowmap_vertex:U1,shadowmask_pars_fragment:F1,skinbase_vertex:N1,skinning_pars_vertex:B1,skinning_vertex:O1,skinnormal_vertex:k1,specularmap_fragment:z1,specularmap_pars_fragment:V1,tonemapping_fragment:G1,tonemapping_pars_fragment:H1,transmission_fragment:W1,transmission_pars_fragment:X1,uv_pars_fragment:q1,uv_pars_vertex:Y1,uv_vertex:Z1,worldpos_vertex:$1,background_vert:J1,background_frag:K1,backgroundCube_vert:j1,backgroundCube_frag:Q1,cube_vert:tM,cube_frag:eM,depth_vert:nM,depth_frag:iM,distanceRGBA_vert:sM,distanceRGBA_frag:rM,equirect_vert:oM,equirect_frag:aM,linedashed_vert:lM,linedashed_frag:cM,meshbasic_vert:hM,meshbasic_frag:uM,meshlambert_vert:fM,meshlambert_frag:dM,meshmatcap_vert:pM,meshmatcap_frag:mM,meshnormal_vert:gM,meshnormal_frag:xM,meshphong_vert:yM,meshphong_frag:vM,meshphysical_vert:_M,meshphysical_frag:MM,meshtoon_vert:bM,meshtoon_frag:SM,points_vert:wM,points_frag:TM,shadow_vert:AM,shadow_frag:EM,sprite_vert:CM,sprite_frag:RM},Et={common:{diffuse:{value:new _t(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new _t(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new _t(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new _t(16777215)},opacity:{value:1},center:{value:new mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},Wn={basic:{uniforms:en([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.fog]),vertexShader:jt.meshbasic_vert,fragmentShader:jt.meshbasic_frag},lambert:{uniforms:en([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new _t(0)}}]),vertexShader:jt.meshlambert_vert,fragmentShader:jt.meshlambert_frag},phong:{uniforms:en([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new _t(0)},specular:{value:new _t(1118481)},shininess:{value:30}}]),vertexShader:jt.meshphong_vert,fragmentShader:jt.meshphong_frag},standard:{uniforms:en([Et.common,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.roughnessmap,Et.metalnessmap,Et.fog,Et.lights,{emissive:{value:new _t(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag},toon:{uniforms:en([Et.common,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.gradientmap,Et.fog,Et.lights,{emissive:{value:new _t(0)}}]),vertexShader:jt.meshtoon_vert,fragmentShader:jt.meshtoon_frag},matcap:{uniforms:en([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,{matcap:{value:null}}]),vertexShader:jt.meshmatcap_vert,fragmentShader:jt.meshmatcap_frag},points:{uniforms:en([Et.points,Et.fog]),vertexShader:jt.points_vert,fragmentShader:jt.points_frag},dashed:{uniforms:en([Et.common,Et.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:jt.linedashed_vert,fragmentShader:jt.linedashed_frag},depth:{uniforms:en([Et.common,Et.displacementmap]),vertexShader:jt.depth_vert,fragmentShader:jt.depth_frag},normal:{uniforms:en([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,{opacity:{value:1}}]),vertexShader:jt.meshnormal_vert,fragmentShader:jt.meshnormal_frag},sprite:{uniforms:en([Et.sprite,Et.fog]),vertexShader:jt.sprite_vert,fragmentShader:jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:jt.background_vert,fragmentShader:jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:jt.backgroundCube_vert,fragmentShader:jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:jt.cube_vert,fragmentShader:jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:jt.equirect_vert,fragmentShader:jt.equirect_frag},distanceRGBA:{uniforms:en([Et.common,Et.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:jt.distanceRGBA_vert,fragmentShader:jt.distanceRGBA_frag},shadow:{uniforms:en([Et.lights,Et.fog,{color:{value:new _t(0)},opacity:{value:1}}]),vertexShader:jt.shadow_vert,fragmentShader:jt.shadow_frag}};Wn.physical={uniforms:en([Wn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new _t(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new _t(0)},specularColor:{value:new _t(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag};var xu={r:0,b:0,g:0},ks=new dn,IM=new Gt;function PM(s,t,e,n,i,r,o){let a=new _t(0),l=r===!0?0:1,c,h,u=null,d=0,p=null;function g(y){let v=y.isScene===!0?y.background:null;return v&&v.isTexture&&(v=(y.backgroundBlurriness>0?e:t).get(v)),v}function x(y){let v=!1,M=g(y);M===null?m(a,l):M&&M.isColor&&(m(M,1),v=!0);let w=s.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function f(y,v){let M=g(v);M&&(M.isCubeTexture||M.mapping===Ls)?(h===void 0&&(h=new de(new zi(1,1,1),new ke({name:"BackgroundCubeMaterial",uniforms:Os(Wn.backgroundCube.uniforms),vertexShader:Wn.backgroundCube.vertexShader,fragmentShader:Wn.backgroundCube.fragmentShader,side:Te,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,S,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),ks.copy(v.backgroundRotation),ks.x*=-1,ks.y*=-1,ks.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(ks.y*=-1,ks.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(IM.makeRotationFromEuler(ks)),h.material.toneMapped=ie.getTransfer(M.colorSpace)!==fe,(u!==M||d!==M.version||p!==s.toneMapping)&&(h.material.needsUpdate=!0,u=M,d=M.version,p=s.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new de(new Is(2,2),new ke({name:"BackgroundMaterial",uniforms:Os(Wn.background.uniforms),vertexShader:Wn.background.vertexShader,fragmentShader:Wn.background.fragmentShader,side:Qn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=ie.getTransfer(M.colorSpace)!==fe,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||d!==M.version||p!==s.toneMapping)&&(c.material.needsUpdate=!0,u=M,d=M.version,p=s.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function m(y,v){y.getRGB(xu,Id(s)),n.buffers.color.setClear(xu.r,xu.g,xu.b,v,o)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,v=1){a.set(y),l=v,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,m(a,l)},render:x,addToRenderList:f,dispose:_}}function LM(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,o=!1;function a(T,P,U,V,W){let z=!1,R=u(V,U,P);r!==R&&(r=R,c(r.object)),z=p(T,V,U,W),z&&g(T,V,U,W),W!==null&&t.update(W,s.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,v(T,P,U,V),W!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function l(){return s.createVertexArray()}function c(T){return s.bindVertexArray(T)}function h(T){return s.deleteVertexArray(T)}function u(T,P,U){let V=U.wireframe===!0,W=n[T.id];W===void 0&&(W={},n[T.id]=W);let z=W[P.id];z===void 0&&(z={},W[P.id]=z);let R=z[V];return R===void 0&&(R=d(l()),z[V]=R),R}function d(T){let P=[],U=[],V=[];for(let W=0;W<e;W++)P[W]=0,U[W]=0,V[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:U,attributeDivisors:V,object:T,attributes:{},index:null}}function p(T,P,U,V){let W=r.attributes,z=P.attributes,R=0,k=U.getAttributes();for(let D in k)if(k[D].location>=0){let st=W[D],j=z[D];if(j===void 0&&(D==="instanceMatrix"&&T.instanceMatrix&&(j=T.instanceMatrix),D==="instanceColor"&&T.instanceColor&&(j=T.instanceColor)),st===void 0||st.attribute!==j||j&&st.data!==j.data)return!0;R++}return r.attributesNum!==R||r.index!==V}function g(T,P,U,V){let W={},z=P.attributes,R=0,k=U.getAttributes();for(let D in k)if(k[D].location>=0){let st=z[D];st===void 0&&(D==="instanceMatrix"&&T.instanceMatrix&&(st=T.instanceMatrix),D==="instanceColor"&&T.instanceColor&&(st=T.instanceColor));let j={};j.attribute=st,st&&st.data&&(j.data=st.data),W[D]=j,R++}r.attributes=W,r.attributesNum=R,r.index=V}function x(){let T=r.newAttributes;for(let P=0,U=T.length;P<U;P++)T[P]=0}function f(T){m(T,0)}function m(T,P){let U=r.newAttributes,V=r.enabledAttributes,W=r.attributeDivisors;U[T]=1,V[T]===0&&(s.enableVertexAttribArray(T),V[T]=1),W[T]!==P&&(s.vertexAttribDivisor(T,P),W[T]=P)}function _(){let T=r.newAttributes,P=r.enabledAttributes;for(let U=0,V=P.length;U<V;U++)P[U]!==T[U]&&(s.disableVertexAttribArray(U),P[U]=0)}function y(T,P,U,V,W,z,R){R===!0?s.vertexAttribIPointer(T,P,U,W,z):s.vertexAttribPointer(T,P,U,V,W,z)}function v(T,P,U,V){x();let W=V.attributes,z=U.getAttributes(),R=P.defaultAttributeValues;for(let k in z){let D=z[k];if(D.location>=0){let Z=W[k];if(Z===void 0&&(k==="instanceMatrix"&&T.instanceMatrix&&(Z=T.instanceMatrix),k==="instanceColor"&&T.instanceColor&&(Z=T.instanceColor)),Z!==void 0){let st=Z.normalized,j=Z.itemSize,ot=t.get(Z);if(ot===void 0)continue;let pt=ot.buffer,X=ot.type,K=ot.bytesPerElement,N=X===s.INT||X===s.UNSIGNED_INT||Z.gpuType===ll;if(Z.isInterleavedBufferAttribute){let B=Z.data,q=B.stride,O=Z.offset;if(B.isInstancedInterleavedBuffer){for(let Q=0;Q<D.locationSize;Q++)m(D.location+Q,B.meshPerAttribute);T.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let Q=0;Q<D.locationSize;Q++)f(D.location+Q);s.bindBuffer(s.ARRAY_BUFFER,pt);for(let Q=0;Q<D.locationSize;Q++)y(D.location+Q,j/D.locationSize,X,st,q*K,(O+j/D.locationSize*Q)*K,N)}else{if(Z.isInstancedBufferAttribute){for(let B=0;B<D.locationSize;B++)m(D.location+B,Z.meshPerAttribute);T.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let B=0;B<D.locationSize;B++)f(D.location+B);s.bindBuffer(s.ARRAY_BUFFER,pt);for(let B=0;B<D.locationSize;B++)y(D.location+B,j/D.locationSize,X,st,j*K,j/D.locationSize*B*K,N)}}else if(R!==void 0){let st=R[k];if(st!==void 0)switch(st.length){case 2:s.vertexAttrib2fv(D.location,st);break;case 3:s.vertexAttrib3fv(D.location,st);break;case 4:s.vertexAttrib4fv(D.location,st);break;default:s.vertexAttrib1fv(D.location,st)}}}}_()}function M(){A();for(let T in n){let P=n[T];for(let U in P){let V=P[U];for(let W in V)h(V[W].object),delete V[W];delete P[U]}delete n[T]}}function w(T){if(n[T.id]===void 0)return;let P=n[T.id];for(let U in P){let V=P[U];for(let W in V)h(V[W].object),delete V[W];delete P[U]}delete n[T.id]}function S(T){for(let P in n){let U=n[P];if(U[T.id]===void 0)continue;let V=U[T.id];for(let W in V)h(V[W].object),delete V[W];delete U[T.id]}}function A(){b(),o=!0,r!==i&&(r=i,c(r.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:A,resetDefaultState:b,dispose:M,releaseStatesOfGeometry:w,releaseStatesOfProgram:S,initAttributes:x,enableAttribute:f,disableUnusedAttributes:_}}function DM(s,t,e){let n;function i(c){n=c}function r(c,h){s.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(s.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];e.update(p,n,1)}function l(c,h,u,d){if(u===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)o(c[g],h[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*d[x];e.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function UM(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let S=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(S){return!(S!==Qe&&n.convert(S)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(S){let A=S===Fs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(S!==Dn&&n.convert(S)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==an&&!A)}function l(S){if(S==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),f=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),_=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),y=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),M=g>0,w=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:f,maxAttributes:m,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:M,maxSamples:w}}function FM(s){let t=this,e=null,n=0,i=!1,r=!1,o=new Bn,a=new Zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||n!==0||i;return i=d,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,p){let g=u.clippingPlanes,x=u.clipIntersection,f=u.clipShadows,m=s.get(u);if(!i||g===null||g.length===0||r&&!f)r?h(null):c();else{let _=r?0:n,y=_*4,v=m.clippingState||null;l.value=v,v=h(g,d,y,p);for(let M=0;M!==y;++M)v[M]=e[M];m.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,p,g){let x=u!==null?u.length:0,f=null;if(x!==0){if(f=l.value,g!==!0||f===null){let m=p+x*4,_=d.matrixWorldInverse;a.getNormalMatrix(_),(f===null||f.length<m)&&(f=new Float32Array(m));for(let y=0,v=p;y!==x;++y,v+=4)o.copy(u[y]).applyMatrix4(_,a),o.normal.toArray(f,v),f[v+3]=o.constant}l.value=f,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,f}}function NM(s){let t=new WeakMap;function e(o,a){return a===to?o.mapping=si:a===eo&&(o.mapping=Si),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===to||a===eo)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Xo(l.height);return c.fromEquirectangularTexture(s,o),t.set(o,c),o.addEventListener("dispose",i),e(c.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var ho=4,E0=[.125,.215,.35,.446,.526,.582],Gs=20,Bd=new Ps,C0=new _t,Od=null,kd=0,zd=0,Vd=!1,Vs=(1+Math.sqrt(5))/2,co=1/Vs,R0=[new F(-Vs,co,0),new F(Vs,co,0),new F(-co,0,Vs),new F(co,0,Vs),new F(0,Vs,-co),new F(0,Vs,co),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],BM=new F,Wl=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100,r={}){let{size:o=256,position:a=BM}=r;Od=this._renderer.getRenderTarget(),kd=this._renderer.getActiveCubeFace(),zd=this._renderer.getActiveMipmapLevel(),Vd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,i,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=L0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=P0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Od,kd,zd),this._renderer.xr.enabled=Vd,t.scissorTest=!1,yu(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===si||t.mapping===Si?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Od=this._renderer.getRenderTarget(),kd=this._renderer.getActiveCubeFace(),zd=this._renderer.getActiveMipmapLevel(),Vd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:_e,minFilter:_e,generateMipmaps:!1,type:Fs,format:Qe,colorSpace:ki,depthBuffer:!1},i=I0(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=I0(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=OM(r)),this._blurMaterial=kM(r,t,e)}return i}_compileMaterial(t){let e=new de(this._lodPlanes[0],t);this._renderer.compile(e,Bd)}_sceneToCubeUV(t,e,n,i,r){let l=new Ie(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,p=u.toneMapping;u.getClearColor(C0),u.toneMapping=ii,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null));let x=new Sn({name:"PMREM.Background",side:Te,depthWrite:!1,depthTest:!1}),f=new de(new zi,x),m=!1,_=t.background;_?_.isColor&&(x.color.copy(_),t.background=null,m=!0):(x.color.copy(C0),m=!0);for(let y=0;y<6;y++){let v=y%3;v===0?(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[y],r.y,r.z)):v===1?(l.up.set(0,0,c[y]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[y],r.z)):(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[y]));let M=this._cubeSize;yu(i,v*M,y>2?M:0,M,M),u.setRenderTarget(i),m&&u.render(f,l),u.render(t,l)}f.geometry.dispose(),f.material.dispose(),u.toneMapping=p,u.autoClear=d,t.background=_}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===si||t.mapping===Si;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=L0()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=P0());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new de(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;yu(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Bd)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=R0[(i-r-1)%R0.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",r),this._halfBlur(o,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new de(this._lodPlanes[i],c),d=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Gs-1),x=r/g,f=isFinite(r)?1+Math.floor(h*x):Gs;f>Gs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${f} samples when the maximum is set to ${Gs}`);let m=[],_=0;for(let S=0;S<Gs;++S){let A=S/x,b=Math.exp(-A*A/2);m.push(b),S===0?_+=b:S<f&&(_+=2*b)}for(let S=0;S<m.length;S++)m[S]=m[S]/_;d.envMap.value=t.texture,d.samples.value=f,d.weights.value=m,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:y}=this;d.dTheta.value=g,d.mipInt.value=y-n;let v=this._sizeLods[i],M=3*v*(i>y-ho?i-y+ho:0),w=4*(this._cubeSize-v);yu(e,M,w,3*v,2*v),l.setRenderTarget(e),l.render(u,Bd)}};function OM(s){let t=[],e=[],n=[],i=s,r=s-ho+1+E0.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);e.push(a);let l=1/a;o>s-ho?l=E0[o-s+ho-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,x=3,f=2,m=1,_=new Float32Array(x*g*p),y=new Float32Array(f*g*p),v=new Float32Array(m*g*p);for(let w=0;w<p;w++){let S=w%3*2/3-1,A=w>2?0:-1,b=[S,A,0,S+2/3,A,0,S+2/3,A+1,0,S,A,0,S+2/3,A+1,0,S,A+1,0];_.set(b,x*g*w),y.set(d,f*g*w);let T=[w,w,w,w,w,w];v.set(T,m*g*w)}let M=new qt;M.setAttribute("position",new se(_,x)),M.setAttribute("uv",new se(y,f)),M.setAttribute("faceIndex",new se(v,m)),t.push(M),i>ho&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function I0(s,t,e){let n=new bn(s,t,e);return n.texture.mapping=Ls,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function yu(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function kM(s,t,e){let n=new Float32Array(Gs),i=new F(0,1,0);return new ke({name:"SphericalGaussianBlur",defines:{n:Gs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Kd(),fragmentShader:`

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
		`,blending:ni,depthTest:!1,depthWrite:!1})}function P0(){return new ke({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Kd(),fragmentShader:`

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
		`,blending:ni,depthTest:!1,depthWrite:!1})}function L0(){return new ke({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Kd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ni,depthTest:!1,depthWrite:!1})}function Kd(){return`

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
	`}function zM(s){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===to||l===eo,h=l===si||l===Si;if(c||h){let u=t.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new Wl(s)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let p=a.image;return c&&p&&p.height>0||h&&p&&i(p)?(e===null&&(e=new Wl(s)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function i(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function VM(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&Ar("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function GM(s,t,e,n){let i={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete i[d.id];let p=r.get(d);p&&(t.remove(p),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let p in d)t.update(d[p],s.ARRAY_BUFFER)}function c(u){let d=[],p=u.index,g=u.attributes.position,x=0;if(p!==null){let _=p.array;x=p.version;for(let y=0,v=_.length;y<v;y+=3){let M=_[y+0],w=_[y+1],S=_[y+2];d.push(M,w,w,S,S,M)}}else if(g!==void 0){let _=g.array;x=g.version;for(let y=0,v=_.length/3-1;y<v;y+=3){let M=y+0,w=y+1,S=y+2;d.push(M,w,w,S,S,M)}}else return;let f=new(Cd(d)?Rr:Cr)(d,1);f.version=x;let m=r.get(u);m&&t.remove(m),r.set(u,f)}function h(u){let d=r.get(u);if(d){let p=u.index;p!==null&&d.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function HM(s,t,e){let n;function i(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,p){s.drawElements(n,p,r,d*o),e.update(p,n,1)}function c(d,p,g){g!==0&&(s.drawElementsInstanced(n,p,r,d*o,g),e.update(p,n,g))}function h(d,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,d,0,g);let f=0;for(let m=0;m<g;m++)f+=p[m];e.update(f,n,1)}function u(d,p,g,x){if(g===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<d.length;m++)c(d[m]/o,p[m],x[m]);else{f.multiDrawElementsInstancedWEBGL(n,p,0,r,d,0,x,0,g);let m=0;for(let _=0;_<g;_++)m+=p[_]*x[_];e.update(m,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function WM(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function XM(s,t,e){let n=new WeakMap,i=new re;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let b=function(){S.dispose(),n.delete(a),a.removeEventListener("dispose",b)};d!==void 0&&d.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,f=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],y=0;p===!0&&(y=1),g===!0&&(y=2),x===!0&&(y=3);let v=a.attributes.position.count*y,M=1;v>t.maxTextureSize&&(M=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let w=new Float32Array(v*M*4*u),S=new vs(w,v,M,u);S.type=an,S.needsUpdate=!0;let A=y*4;for(let T=0;T<u;T++){let P=f[T],U=m[T],V=_[T],W=v*M*4*T;for(let z=0;z<P.count;z++){let R=z*A;p===!0&&(i.fromBufferAttribute(P,z),w[W+R+0]=i.x,w[W+R+1]=i.y,w[W+R+2]=i.z,w[W+R+3]=0),g===!0&&(i.fromBufferAttribute(U,z),w[W+R+4]=i.x,w[W+R+5]=i.y,w[W+R+6]=i.z,w[W+R+7]=0),x===!0&&(i.fromBufferAttribute(V,z),w[W+R+8]=i.x,w[W+R+9]=i.y,w[W+R+10]=i.z,w[W+R+11]=V.itemSize===4?i.w:1)}}d={count:u,texture:S,size:new mt(v,M)},n.set(a,d),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];let g=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(s,"morphTargetBaseInfluence",g),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function qM(s,t,e,n){let i=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(i.get(u)!==c&&(t.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return u}function o(){i=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var K0=new Le,D0=new Ur(1,1),j0=new vs,Q0=new _s,tg=new Vi,U0=[],F0=[],N0=new Float32Array(16),B0=new Float32Array(9),O0=new Float32Array(4);function fo(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=U0[i];if(r===void 0&&(r=new Float32Array(i),U0[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function ze(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Ve(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function _u(s,t){let e=F0[t];e===void 0&&(e=new Int32Array(t),F0[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function YM(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function ZM(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;s.uniform2fv(this.addr,t),Ve(e,t)}}function $M(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ze(e,t))return;s.uniform3fv(this.addr,t),Ve(e,t)}}function JM(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;s.uniform4fv(this.addr,t),Ve(e,t)}}function KM(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(ze(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Ve(e,t)}else{if(ze(e,n))return;O0.set(n),s.uniformMatrix2fv(this.addr,!1,O0),Ve(e,n)}}function jM(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(ze(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Ve(e,t)}else{if(ze(e,n))return;B0.set(n),s.uniformMatrix3fv(this.addr,!1,B0),Ve(e,n)}}function QM(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(ze(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Ve(e,t)}else{if(ze(e,n))return;N0.set(n),s.uniformMatrix4fv(this.addr,!1,N0),Ve(e,n)}}function tb(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function eb(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;s.uniform2iv(this.addr,t),Ve(e,t)}}function nb(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;s.uniform3iv(this.addr,t),Ve(e,t)}}function ib(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;s.uniform4iv(this.addr,t),Ve(e,t)}}function sb(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function rb(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;s.uniform2uiv(this.addr,t),Ve(e,t)}}function ob(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;s.uniform3uiv(this.addr,t),Ve(e,t)}}function ab(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;s.uniform4uiv(this.addr,t),Ve(e,t)}}function lb(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(D0.compareFunction=pu,r=D0):r=K0,e.setTexture2D(t||r,i)}function cb(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Q0,i)}function hb(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||tg,i)}function ub(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||j0,i)}function fb(s){switch(s){case 5126:return YM;case 35664:return ZM;case 35665:return $M;case 35666:return JM;case 35674:return KM;case 35675:return jM;case 35676:return QM;case 5124:case 35670:return tb;case 35667:case 35671:return eb;case 35668:case 35672:return nb;case 35669:case 35673:return ib;case 5125:return sb;case 36294:return rb;case 36295:return ob;case 36296:return ab;case 35678:case 36198:case 36298:case 36306:case 35682:return lb;case 35679:case 36299:case 36307:return cb;case 35680:case 36300:case 36308:case 36293:return hb;case 36289:case 36303:case 36311:case 36292:return ub}}function db(s,t){s.uniform1fv(this.addr,t)}function pb(s,t){let e=fo(t,this.size,2);s.uniform2fv(this.addr,e)}function mb(s,t){let e=fo(t,this.size,3);s.uniform3fv(this.addr,e)}function gb(s,t){let e=fo(t,this.size,4);s.uniform4fv(this.addr,e)}function xb(s,t){let e=fo(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function yb(s,t){let e=fo(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function vb(s,t){let e=fo(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function _b(s,t){s.uniform1iv(this.addr,t)}function Mb(s,t){s.uniform2iv(this.addr,t)}function bb(s,t){s.uniform3iv(this.addr,t)}function Sb(s,t){s.uniform4iv(this.addr,t)}function wb(s,t){s.uniform1uiv(this.addr,t)}function Tb(s,t){s.uniform2uiv(this.addr,t)}function Ab(s,t){s.uniform3uiv(this.addr,t)}function Eb(s,t){s.uniform4uiv(this.addr,t)}function Cb(s,t,e){let n=this.cache,i=t.length,r=_u(e,i);ze(n,r)||(s.uniform1iv(this.addr,r),Ve(n,r));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||K0,r[o])}function Rb(s,t,e){let n=this.cache,i=t.length,r=_u(e,i);ze(n,r)||(s.uniform1iv(this.addr,r),Ve(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||Q0,r[o])}function Ib(s,t,e){let n=this.cache,i=t.length,r=_u(e,i);ze(n,r)||(s.uniform1iv(this.addr,r),Ve(n,r));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||tg,r[o])}function Pb(s,t,e){let n=this.cache,i=t.length,r=_u(e,i);ze(n,r)||(s.uniform1iv(this.addr,r),Ve(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||j0,r[o])}function Lb(s){switch(s){case 5126:return db;case 35664:return pb;case 35665:return mb;case 35666:return gb;case 35674:return xb;case 35675:return yb;case 35676:return vb;case 5124:case 35670:return _b;case 35667:case 35671:return Mb;case 35668:case 35672:return bb;case 35669:case 35673:return Sb;case 5125:return wb;case 36294:return Tb;case 36295:return Ab;case 36296:return Eb;case 35678:case 36198:case 36298:case 36306:case 35682:return Cb;case 35679:case 36299:case 36307:return Rb;case 35680:case 36300:case 36308:case 36293:return Ib;case 36289:case 36303:case 36311:case 36292:return Pb}}var Hd=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=fb(e.type)}},Wd=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Lb(e.type)}},Xd=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(t,e[a.id],n)}}},Gd=/(\w+)(\])?(\[|\.)?/g;function k0(s,t){s.seq.push(t),s.map[t.id]=t}function Db(s,t,e){let n=s.name,i=n.length;for(Gd.lastIndex=0;;){let r=Gd.exec(n),o=Gd.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){k0(e,c===void 0?new Hd(a,s,t):new Wd(a,s,t));break}else{let u=e.map[a];u===void 0&&(u=new Xd(a),k0(e,u)),e=u}}}var uo=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=t.getActiveUniform(e,i),o=t.getUniformLocation(e,r.name);Db(r,o,this)}}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function z0(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var Ub=37297,Fb=0;function Nb(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var V0=new Zt;function Bb(s){ie._getMatrix(V0,ie.workingColorSpace,s);let t=`mat3( ${V0.elements.map(e=>e.toFixed(4))} )`;switch(ie.getTransfer(s)){case Sr:return[t,"LinearTransferOETF"];case fe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function G0(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Nb(s.getShaderSource(t),a)}else return r}function Ob(s,t){let e=Bb(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function kb(s,t){let e;switch(t){case od:e="Linear";break;case ad:e="Reinhard";break;case ld:e="Cineon";break;case cd:e="ACESFilmic";break;case ud:e="AgX";break;case fd:e="Neutral";break;case hd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var vu=new F;function zb(){ie.getLuminanceCoefficients(vu);let s=vu.x.toFixed(4),t=vu.y.toFixed(4),e=vu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Vb(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Hl).join(`
`)}function Gb(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Hb(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function Hl(s){return s!==""}function H0(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function W0(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Wb=/^[ \t]*#include +<([\w\d./]+)>/gm;function qd(s){return s.replace(Wb,qb)}var Xb=new Map;function qb(s,t){let e=jt[t];if(e===void 0){let n=Xb.get(t);if(n!==void 0)e=jt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return qd(e)}var Yb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function X0(s){return s.replace(Yb,Zb)}function Zb(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function q0(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function $b(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===eu?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===kf?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Hn&&(t="SHADOWMAP_TYPE_VSM"),t}function Jb(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case si:case Si:t="ENVMAP_TYPE_CUBE";break;case Ls:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Kb(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Si:t="ENVMAP_MODE_REFRACTION";break}return t}function jb(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Qr:t="ENVMAP_BLENDING_MULTIPLY";break;case sd:t="ENVMAP_BLENDING_MIX";break;case rd:t="ENVMAP_BLENDING_ADD";break}return t}function Qb(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function tS(s,t,e,n){let i=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=$b(e),c=Jb(e),h=Kb(e),u=jb(e),d=Qb(e),p=Vb(e),g=Gb(r),x=i.createProgram(),f,m,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Hl).join(`
`),f.length>0&&(f+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Hl).join(`
`),m.length>0&&(m+=`
`)):(f=[q0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Hl).join(`
`),m=[q0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ii?"#define TONE_MAPPING":"",e.toneMapping!==ii?jt.tonemapping_pars_fragment:"",e.toneMapping!==ii?kb("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",jt.colorspace_pars_fragment,Ob("linearToOutputTexel",e.outputColorSpace),zb(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Hl).join(`
`)),o=qd(o),o=H0(o,e),o=W0(o,e),a=qd(a),a=H0(a,e),a=W0(a,e),o=X0(o),a=X0(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,f=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,m=["#define varying in",e.glslVersion===mu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===mu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=_+f+o,v=_+m+a,M=z0(i,i.VERTEX_SHADER,y),w=z0(i,i.FRAGMENT_SHADER,v);i.attachShader(x,M),i.attachShader(x,w),e.index0AttributeName!==void 0?i.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function S(P){if(s.debug.checkShaderErrors){let U=i.getProgramInfoLog(x)||"",V=i.getShaderInfoLog(M)||"",W=i.getShaderInfoLog(w)||"",z=U.trim(),R=V.trim(),k=W.trim(),D=!0,Z=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(D=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,x,M,w);else{let st=G0(i,M,"vertex"),j=G0(i,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+z+`
`+st+`
`+j)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(R===""||k==="")&&(Z=!1);Z&&(P.diagnostics={runnable:D,programLog:z,vertexShader:{log:R,prefix:f},fragmentShader:{log:k,prefix:m}})}i.deleteShader(M),i.deleteShader(w),A=new uo(i,x),b=Hb(i,x)}let A;this.getUniforms=function(){return A===void 0&&S(this),A};let b;this.getAttributes=function(){return b===void 0&&S(this),b};let T=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(x,Ub)),T},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Fb++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=M,this.fragmentShader=w,this}var eS=0,Yd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Zd(t),e.set(t,n)),n}},Zd=class{constructor(t){this.id=eS++,this.code=t,this.usedTimes=0}};function nS(s,t,e,n,i,r,o){let a=new Ms,l=new Yd,c=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures,p=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return c.add(b),b===0?"uv":`uv${b}`}function f(b,T,P,U,V){let W=U.fog,z=V.geometry,R=b.isMeshStandardMaterial?U.environment:null,k=(b.isMeshStandardMaterial?e:t).get(b.envMap||R),D=k&&k.mapping===Ls?k.image.height:null,Z=g[b.type];b.precision!==null&&(p=i.getMaxPrecision(b.precision),p!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",p,"instead."));let st=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,j=st!==void 0?st.length:0,ot=0;z.morphAttributes.position!==void 0&&(ot=1),z.morphAttributes.normal!==void 0&&(ot=2),z.morphAttributes.color!==void 0&&(ot=3);let pt,X,K,N;if(Z){let he=Wn[Z];pt=he.vertexShader,X=he.fragmentShader}else pt=b.vertexShader,X=b.fragmentShader,l.update(b),K=l.getVertexShaderID(b),N=l.getFragmentShaderID(b);let B=s.getRenderTarget(),q=s.state.buffers.depth.getReversed(),O=V.isInstancedMesh===!0,Q=V.isBatchedMesh===!0,nt=!!b.map,ut=!!b.matcap,I=!!k,tt=!!b.aoMap,H=!!b.lightMap,Y=!!b.bumpMap,G=!!b.normalMap,rt=!!b.displacementMap,ct=!!b.emissiveMap,dt=!!b.metalnessMap,gt=!!b.roughnessMap,vt=b.anisotropy>0,L=b.clearcoat>0,E=b.dispersion>0,J=b.iridescence>0,ht=b.sheen>0,yt=b.transmission>0,ft=vt&&!!b.anisotropyMap,Lt=L&&!!b.clearcoatMap,wt=L&&!!b.clearcoatNormalMap,Nt=L&&!!b.clearcoatRoughnessMap,Bt=J&&!!b.iridescenceMap,Mt=J&&!!b.iridescenceThicknessMap,Pt=ht&&!!b.sheenColorMap,Xt=ht&&!!b.sheenRoughnessMap,kt=!!b.specularMap,Rt=!!b.specularColorMap,Kt=!!b.specularIntensityMap,$=yt&&!!b.transmissionMap,Tt=yt&&!!b.thicknessMap,At=!!b.gradientMap,Ut=!!b.alphaMap,bt=b.alphaTest>0,xt=!!b.alphaHash,Ot=!!b.extensions,$t=ii;b.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&($t=s.toneMapping);let xe={shaderID:Z,shaderType:b.type,shaderName:b.name,vertexShader:pt,fragmentShader:X,defines:b.defines,customVertexShaderID:K,customFragmentShaderID:N,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:p,batching:Q,batchingColor:Q&&V._colorsTexture!==null,instancing:O,instancingColor:O&&V.instanceColor!==null,instancingMorph:O&&V.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:B===null?s.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:ki,alphaToCoverage:!!b.alphaToCoverage,map:nt,matcap:ut,envMap:I,envMapMode:I&&k.mapping,envMapCubeUVHeight:D,aoMap:tt,lightMap:H,bumpMap:Y,normalMap:G,displacementMap:d&&rt,emissiveMap:ct,normalMapObjectSpace:G&&b.normalMapType===vd,normalMapTangentSpace:G&&b.normalMapType===wi,metalnessMap:dt,roughnessMap:gt,anisotropy:vt,anisotropyMap:ft,clearcoat:L,clearcoatMap:Lt,clearcoatNormalMap:wt,clearcoatRoughnessMap:Nt,dispersion:E,iridescence:J,iridescenceMap:Bt,iridescenceThicknessMap:Mt,sheen:ht,sheenColorMap:Pt,sheenRoughnessMap:Xt,specularMap:kt,specularColorMap:Rt,specularIntensityMap:Kt,transmission:yt,transmissionMap:$,thicknessMap:Tt,gradientMap:At,opaque:b.transparent===!1&&b.blending===Bi&&b.alphaToCoverage===!1,alphaMap:Ut,alphaTest:bt,alphaHash:xt,combine:b.combine,mapUv:nt&&x(b.map.channel),aoMapUv:tt&&x(b.aoMap.channel),lightMapUv:H&&x(b.lightMap.channel),bumpMapUv:Y&&x(b.bumpMap.channel),normalMapUv:G&&x(b.normalMap.channel),displacementMapUv:rt&&x(b.displacementMap.channel),emissiveMapUv:ct&&x(b.emissiveMap.channel),metalnessMapUv:dt&&x(b.metalnessMap.channel),roughnessMapUv:gt&&x(b.roughnessMap.channel),anisotropyMapUv:ft&&x(b.anisotropyMap.channel),clearcoatMapUv:Lt&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:wt&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Nt&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Bt&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:Mt&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:Pt&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:Xt&&x(b.sheenRoughnessMap.channel),specularMapUv:kt&&x(b.specularMap.channel),specularColorMapUv:Rt&&x(b.specularColorMap.channel),specularIntensityMapUv:Kt&&x(b.specularIntensityMap.channel),transmissionMapUv:$&&x(b.transmissionMap.channel),thicknessMapUv:Tt&&x(b.thicknessMap.channel),alphaMapUv:Ut&&x(b.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(G||vt),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!z.attributes.uv&&(nt||Ut),fog:!!W,useFog:b.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:q,skinning:V.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:ot,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:s.shadowMap.enabled&&P.length>0,shadowMapType:s.shadowMap.type,toneMapping:$t,decodeVideoTexture:nt&&b.map.isVideoTexture===!0&&ie.getTransfer(b.map.colorSpace)===fe,decodeVideoTextureEmissive:ct&&b.emissiveMap.isVideoTexture===!0&&ie.getTransfer(b.emissiveMap.colorSpace)===fe,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===qe,flipSided:b.side===Te,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Ot&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ot&&b.extensions.multiDraw===!0||Q)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return xe.vertexUv1s=c.has(1),xe.vertexUv2s=c.has(2),xe.vertexUv3s=c.has(3),c.clear(),xe}function m(b){let T=[];if(b.shaderID?T.push(b.shaderID):(T.push(b.customVertexShaderID),T.push(b.customFragmentShaderID)),b.defines!==void 0)for(let P in b.defines)T.push(P),T.push(b.defines[P]);return b.isRawShaderMaterial===!1&&(_(T,b),y(T,b),T.push(s.outputColorSpace)),T.push(b.customProgramCacheKey),T.join()}function _(b,T){b.push(T.precision),b.push(T.outputColorSpace),b.push(T.envMapMode),b.push(T.envMapCubeUVHeight),b.push(T.mapUv),b.push(T.alphaMapUv),b.push(T.lightMapUv),b.push(T.aoMapUv),b.push(T.bumpMapUv),b.push(T.normalMapUv),b.push(T.displacementMapUv),b.push(T.emissiveMapUv),b.push(T.metalnessMapUv),b.push(T.roughnessMapUv),b.push(T.anisotropyMapUv),b.push(T.clearcoatMapUv),b.push(T.clearcoatNormalMapUv),b.push(T.clearcoatRoughnessMapUv),b.push(T.iridescenceMapUv),b.push(T.iridescenceThicknessMapUv),b.push(T.sheenColorMapUv),b.push(T.sheenRoughnessMapUv),b.push(T.specularMapUv),b.push(T.specularColorMapUv),b.push(T.specularIntensityMapUv),b.push(T.transmissionMapUv),b.push(T.thicknessMapUv),b.push(T.combine),b.push(T.fogExp2),b.push(T.sizeAttenuation),b.push(T.morphTargetsCount),b.push(T.morphAttributeCount),b.push(T.numDirLights),b.push(T.numPointLights),b.push(T.numSpotLights),b.push(T.numSpotLightMaps),b.push(T.numHemiLights),b.push(T.numRectAreaLights),b.push(T.numDirLightShadows),b.push(T.numPointLightShadows),b.push(T.numSpotLightShadows),b.push(T.numSpotLightShadowsWithMaps),b.push(T.numLightProbes),b.push(T.shadowMapType),b.push(T.toneMapping),b.push(T.numClippingPlanes),b.push(T.numClipIntersection),b.push(T.depthPacking)}function y(b,T){a.disableAll(),T.supportsVertexTextures&&a.enable(0),T.instancing&&a.enable(1),T.instancingColor&&a.enable(2),T.instancingMorph&&a.enable(3),T.matcap&&a.enable(4),T.envMap&&a.enable(5),T.normalMapObjectSpace&&a.enable(6),T.normalMapTangentSpace&&a.enable(7),T.clearcoat&&a.enable(8),T.iridescence&&a.enable(9),T.alphaTest&&a.enable(10),T.vertexColors&&a.enable(11),T.vertexAlphas&&a.enable(12),T.vertexUv1s&&a.enable(13),T.vertexUv2s&&a.enable(14),T.vertexUv3s&&a.enable(15),T.vertexTangents&&a.enable(16),T.anisotropy&&a.enable(17),T.alphaHash&&a.enable(18),T.batching&&a.enable(19),T.dispersion&&a.enable(20),T.batchingColor&&a.enable(21),T.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),b.push(a.mask)}function v(b){let T=g[b.type],P;if(T){let U=Wn[T];P=Pd.clone(U.uniforms)}else P=b.uniforms;return P}function M(b,T){let P;for(let U=0,V=h.length;U<V;U++){let W=h[U];if(W.cacheKey===T){P=W,++P.usedTimes;break}}return P===void 0&&(P=new tS(s,T,b,r),h.push(P)),P}function w(b){if(--b.usedTimes===0){let T=h.indexOf(b);h[T]=h[h.length-1],h.pop(),b.destroy()}}function S(b){l.remove(b)}function A(){l.dispose()}return{getParameters:f,getProgramCacheKey:m,getUniforms:v,acquireProgram:M,releaseProgram:w,releaseShaderCache:S,programs:h,dispose:A}}function iS(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function sS(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Y0(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Z0(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(u,d,p,g,x,f){let m=s[t];return m===void 0?(m={id:u.id,object:u,geometry:d,material:p,groupOrder:g,renderOrder:u.renderOrder,z:x,group:f},s[t]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=p,m.groupOrder=g,m.renderOrder=u.renderOrder,m.z=x,m.group=f),t++,m}function a(u,d,p,g,x,f){let m=o(u,d,p,g,x,f);p.transmission>0?n.push(m):p.transparent===!0?i.push(m):e.push(m)}function l(u,d,p,g,x,f){let m=o(u,d,p,g,x,f);p.transmission>0?n.unshift(m):p.transparent===!0?i.unshift(m):e.unshift(m)}function c(u,d){e.length>1&&e.sort(u||sS),n.length>1&&n.sort(d||Y0),i.length>1&&i.sort(d||Y0)}function h(){for(let u=t,d=s.length;u<d;u++){let p=s[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:a,unshift:l,finish:h,sort:c}}function rS(){let s=new WeakMap;function t(n,i){let r=s.get(n),o;return r===void 0?(o=new Z0,s.set(n,[o])):i>=r.length?(o=new Z0,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function oS(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new F,color:new _t};break;case"SpotLight":e={position:new F,direction:new F,color:new _t,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new _t,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new _t,groundColor:new _t};break;case"RectAreaLight":e={color:new _t,position:new F,halfWidth:new F,halfHeight:new F};break}return s[t.id]=e,e}}}function aS(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var lS=0;function cS(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function hS(s){let t=new oS,e=aS(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new F);let i=new F,r=new Gt,o=new Gt;function a(c){let h=0,u=0,d=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let p=0,g=0,x=0,f=0,m=0,_=0,y=0,v=0,M=0,w=0,S=0;c.sort(cS);for(let b=0,T=c.length;b<T;b++){let P=c[b],U=P.color,V=P.intensity,W=P.distance,z=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=U.r*V,u+=U.g*V,d+=U.b*V;else if(P.isLightProbe){for(let R=0;R<9;R++)n.probe[R].addScaledVector(P.sh.coefficients[R],V);S++}else if(P.isDirectionalLight){let R=t.get(P);if(R.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let k=P.shadow,D=e.get(P);D.shadowIntensity=k.intensity,D.shadowBias=k.bias,D.shadowNormalBias=k.normalBias,D.shadowRadius=k.radius,D.shadowMapSize=k.mapSize,n.directionalShadow[p]=D,n.directionalShadowMap[p]=z,n.directionalShadowMatrix[p]=P.shadow.matrix,_++}n.directional[p]=R,p++}else if(P.isSpotLight){let R=t.get(P);R.position.setFromMatrixPosition(P.matrixWorld),R.color.copy(U).multiplyScalar(V),R.distance=W,R.coneCos=Math.cos(P.angle),R.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),R.decay=P.decay,n.spot[x]=R;let k=P.shadow;if(P.map&&(n.spotLightMap[M]=P.map,M++,k.updateMatrices(P),P.castShadow&&w++),n.spotLightMatrix[x]=k.matrix,P.castShadow){let D=e.get(P);D.shadowIntensity=k.intensity,D.shadowBias=k.bias,D.shadowNormalBias=k.normalBias,D.shadowRadius=k.radius,D.shadowMapSize=k.mapSize,n.spotShadow[x]=D,n.spotShadowMap[x]=z,v++}x++}else if(P.isRectAreaLight){let R=t.get(P);R.color.copy(U).multiplyScalar(V),R.halfWidth.set(P.width*.5,0,0),R.halfHeight.set(0,P.height*.5,0),n.rectArea[f]=R,f++}else if(P.isPointLight){let R=t.get(P);if(R.color.copy(P.color).multiplyScalar(P.intensity),R.distance=P.distance,R.decay=P.decay,P.castShadow){let k=P.shadow,D=e.get(P);D.shadowIntensity=k.intensity,D.shadowBias=k.bias,D.shadowNormalBias=k.normalBias,D.shadowRadius=k.radius,D.shadowMapSize=k.mapSize,D.shadowCameraNear=k.camera.near,D.shadowCameraFar=k.camera.far,n.pointShadow[g]=D,n.pointShadowMap[g]=z,n.pointShadowMatrix[g]=P.shadow.matrix,y++}n.point[g]=R,g++}else if(P.isHemisphereLight){let R=t.get(P);R.skyColor.copy(P.color).multiplyScalar(V),R.groundColor.copy(P.groundColor).multiplyScalar(V),n.hemi[m]=R,m++}}f>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Et.LTC_FLOAT_1,n.rectAreaLTC2=Et.LTC_FLOAT_2):(n.rectAreaLTC1=Et.LTC_HALF_1,n.rectAreaLTC2=Et.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let A=n.hash;(A.directionalLength!==p||A.pointLength!==g||A.spotLength!==x||A.rectAreaLength!==f||A.hemiLength!==m||A.numDirectionalShadows!==_||A.numPointShadows!==y||A.numSpotShadows!==v||A.numSpotMaps!==M||A.numLightProbes!==S)&&(n.directional.length=p,n.spot.length=x,n.rectArea.length=f,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=v+M-w,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=S,A.directionalLength=p,A.pointLength=g,A.spotLength=x,A.rectAreaLength=f,A.hemiLength=m,A.numDirectionalShadows=_,A.numPointShadows=y,A.numSpotShadows=v,A.numSpotMaps=M,A.numLightProbes=S,n.version=lS++)}function l(c,h){let u=0,d=0,p=0,g=0,x=0,f=h.matrixWorldInverse;for(let m=0,_=c.length;m<_;m++){let y=c[m];if(y.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(f),u++}else if(y.isSpotLight){let v=n.spot[p];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(f),v.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(f),p++}else if(y.isRectAreaLight){let v=n.rectArea[g];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(f),o.identity(),r.copy(y.matrixWorld),r.premultiply(f),o.extractRotation(r),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){let v=n.point[d];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(f),d++}else if(y.isHemisphereLight){let v=n.hemi[x];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(f),x++}}}return{setup:a,setupView:l,state:n}}function $0(s){let t=new hS(s),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function uS(s){let t=new WeakMap;function e(i,r=0){let o=t.get(i),a;return o===void 0?(a=new $0(s),t.set(i,[a])):r>=o.length?(a=new $0(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var fS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,dS=`uniform sampler2D shadow_pass;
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
}`;function pS(s,t,e){let n=new Mi,i=new mt,r=new mt,o=new re,a=new qr({depthPacking:yd}),l=new Yr,c={},h=e.maxTextureSize,u={[Qn]:Te,[Te]:Qn,[qe]:qe},d=new ke({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new mt},radius:{value:4}},vertexShader:fS,fragmentShader:dS}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new qt;g.setAttribute("position",new se(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new de(g,d),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=eu;let m=this.type;this.render=function(w,S,A){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||w.length===0)return;let b=s.getRenderTarget(),T=s.getActiveCubeFace(),P=s.getActiveMipmapLevel(),U=s.state;U.setBlending(ni),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let V=m!==Hn&&this.type===Hn,W=m===Hn&&this.type!==Hn;for(let z=0,R=w.length;z<R;z++){let k=w[z],D=k.shadow;if(D===void 0){console.warn("THREE.WebGLShadowMap:",k,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;i.copy(D.mapSize);let Z=D.getFrameExtents();if(i.multiply(Z),r.copy(D.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/Z.x),i.x=r.x*Z.x,D.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/Z.y),i.y=r.y*Z.y,D.mapSize.y=r.y)),D.map===null||V===!0||W===!0){let j=this.type!==Hn?{minFilter:We,magFilter:We}:{};D.map!==null&&D.map.dispose(),D.map=new bn(i.x,i.y,j),D.map.texture.name=k.name+".shadowMap",D.camera.updateProjectionMatrix()}s.setRenderTarget(D.map),s.clear();let st=D.getViewportCount();for(let j=0;j<st;j++){let ot=D.getViewport(j);o.set(r.x*ot.x,r.y*ot.y,r.x*ot.z,r.y*ot.w),U.viewport(o),D.updateMatrices(k,j),n=D.getFrustum(),v(S,A,D.camera,k,this.type)}D.isPointLightShadow!==!0&&this.type===Hn&&_(D,A),D.needsUpdate=!1}m=this.type,f.needsUpdate=!1,s.setRenderTarget(b,T,P)};function _(w,S){let A=t.update(x);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new bn(i.x,i.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,s.setRenderTarget(w.mapPass),s.clear(),s.renderBufferDirect(S,null,A,d,x,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value=w.mapSize,p.uniforms.radius.value=w.radius,s.setRenderTarget(w.map),s.clear(),s.renderBufferDirect(S,null,A,p,x,null)}function y(w,S,A,b){let T=null,P=A.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(P!==void 0)T=P;else if(T=A.isPointLight===!0?l:a,s.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){let U=T.uuid,V=S.uuid,W=c[U];W===void 0&&(W={},c[U]=W);let z=W[V];z===void 0&&(z=T.clone(),W[V]=z,S.addEventListener("dispose",M)),T=z}if(T.visible=S.visible,T.wireframe=S.wireframe,b===Hn?T.side=S.shadowSide!==null?S.shadowSide:S.side:T.side=S.shadowSide!==null?S.shadowSide:u[S.side],T.alphaMap=S.alphaMap,T.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,T.map=S.map,T.clipShadows=S.clipShadows,T.clippingPlanes=S.clippingPlanes,T.clipIntersection=S.clipIntersection,T.displacementMap=S.displacementMap,T.displacementScale=S.displacementScale,T.displacementBias=S.displacementBias,T.wireframeLinewidth=S.wireframeLinewidth,T.linewidth=S.linewidth,A.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let U=s.properties.get(T);U.light=A}return T}function v(w,S,A,b,T){if(w.visible===!1)return;if(w.layers.test(S.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&T===Hn)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,w.matrixWorld);let V=t.update(w),W=w.material;if(Array.isArray(W)){let z=V.groups;for(let R=0,k=z.length;R<k;R++){let D=z[R],Z=W[D.materialIndex];if(Z&&Z.visible){let st=y(w,Z,b,T);w.onBeforeShadow(s,w,S,A,V,st,D),s.renderBufferDirect(A,null,V,st,w,D),w.onAfterShadow(s,w,S,A,V,st,D)}}}else if(W.visible){let z=y(w,W,b,T);w.onBeforeShadow(s,w,S,A,V,z,null),s.renderBufferDirect(A,null,V,z,w,null),w.onAfterShadow(s,w,S,A,V,z,null)}}let U=w.children;for(let V=0,W=U.length;V<W;V++)v(U[V],S,A,b,T)}function M(w){w.target.removeEventListener("dispose",M);for(let A in c){let b=c[A],T=w.target.uuid;T in b&&(b[T].dispose(),delete b[T])}}}var mS={[tl]:el,[nl]:rl,[il]:ol,[Oi]:sl,[el]:tl,[rl]:nl,[ol]:il,[sl]:Oi};function gS(s,t){function e(){let $=!1,Tt=new re,At=null,Ut=new re(0,0,0,0);return{setMask:function(bt){At!==bt&&!$&&(s.colorMask(bt,bt,bt,bt),At=bt)},setLocked:function(bt){$=bt},setClear:function(bt,xt,Ot,$t,xe){xe===!0&&(bt*=$t,xt*=$t,Ot*=$t),Tt.set(bt,xt,Ot,$t),Ut.equals(Tt)===!1&&(s.clearColor(bt,xt,Ot,$t),Ut.copy(Tt))},reset:function(){$=!1,At=null,Ut.set(-1,0,0,0)}}}function n(){let $=!1,Tt=!1,At=null,Ut=null,bt=null;return{setReversed:function(xt){if(Tt!==xt){let Ot=t.get("EXT_clip_control");xt?Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.ZERO_TO_ONE_EXT):Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.NEGATIVE_ONE_TO_ONE_EXT),Tt=xt;let $t=bt;bt=null,this.setClear($t)}},getReversed:function(){return Tt},setTest:function(xt){xt?B(s.DEPTH_TEST):q(s.DEPTH_TEST)},setMask:function(xt){At!==xt&&!$&&(s.depthMask(xt),At=xt)},setFunc:function(xt){if(Tt&&(xt=mS[xt]),Ut!==xt){switch(xt){case tl:s.depthFunc(s.NEVER);break;case el:s.depthFunc(s.ALWAYS);break;case nl:s.depthFunc(s.LESS);break;case Oi:s.depthFunc(s.LEQUAL);break;case il:s.depthFunc(s.EQUAL);break;case sl:s.depthFunc(s.GEQUAL);break;case rl:s.depthFunc(s.GREATER);break;case ol:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Ut=xt}},setLocked:function(xt){$=xt},setClear:function(xt){bt!==xt&&(Tt&&(xt=1-xt),s.clearDepth(xt),bt=xt)},reset:function(){$=!1,At=null,Ut=null,bt=null,Tt=!1}}}function i(){let $=!1,Tt=null,At=null,Ut=null,bt=null,xt=null,Ot=null,$t=null,xe=null;return{setTest:function(he){$||(he?B(s.STENCIL_TEST):q(s.STENCIL_TEST))},setMask:function(he){Tt!==he&&!$&&(s.stencilMask(he),Tt=he)},setFunc:function(he,hi,$n){(At!==he||Ut!==hi||bt!==$n)&&(s.stencilFunc(he,hi,$n),At=he,Ut=hi,bt=$n)},setOp:function(he,hi,$n){(xt!==he||Ot!==hi||$t!==$n)&&(s.stencilOp(he,hi,$n),xt=he,Ot=hi,$t=$n)},setLocked:function(he){$=he},setClear:function(he){xe!==he&&(s.clearStencil(he),xe=he)},reset:function(){$=!1,Tt=null,At=null,Ut=null,bt=null,xt=null,Ot=null,$t=null,xe=null}}}let r=new e,o=new n,a=new i,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,p=[],g=null,x=!1,f=null,m=null,_=null,y=null,v=null,M=null,w=null,S=new _t(0,0,0),A=0,b=!1,T=null,P=null,U=null,V=null,W=null,z=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),R=!1,k=0,D=s.getParameter(s.VERSION);D.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(D)[1]),R=k>=1):D.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),R=k>=2);let Z=null,st={},j=s.getParameter(s.SCISSOR_BOX),ot=s.getParameter(s.VIEWPORT),pt=new re().fromArray(j),X=new re().fromArray(ot);function K($,Tt,At,Ut){let bt=new Uint8Array(4),xt=s.createTexture();s.bindTexture($,xt),s.texParameteri($,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri($,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ot=0;Ot<At;Ot++)$===s.TEXTURE_3D||$===s.TEXTURE_2D_ARRAY?s.texImage3D(Tt,0,s.RGBA,1,1,Ut,0,s.RGBA,s.UNSIGNED_BYTE,bt):s.texImage2D(Tt+Ot,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,bt);return xt}let N={};N[s.TEXTURE_2D]=K(s.TEXTURE_2D,s.TEXTURE_2D,1),N[s.TEXTURE_CUBE_MAP]=K(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),N[s.TEXTURE_2D_ARRAY]=K(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),N[s.TEXTURE_3D]=K(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),B(s.DEPTH_TEST),o.setFunc(Oi),Y(!1),G(tu),B(s.CULL_FACE),tt(ni);function B($){h[$]!==!0&&(s.enable($),h[$]=!0)}function q($){h[$]!==!1&&(s.disable($),h[$]=!1)}function O($,Tt){return u[$]!==Tt?(s.bindFramebuffer($,Tt),u[$]=Tt,$===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=Tt),$===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=Tt),!0):!1}function Q($,Tt){let At=p,Ut=!1;if($){At=d.get(Tt),At===void 0&&(At=[],d.set(Tt,At));let bt=$.textures;if(At.length!==bt.length||At[0]!==s.COLOR_ATTACHMENT0){for(let xt=0,Ot=bt.length;xt<Ot;xt++)At[xt]=s.COLOR_ATTACHMENT0+xt;At.length=bt.length,Ut=!0}}else At[0]!==s.BACK&&(At[0]=s.BACK,Ut=!0);Ut&&s.drawBuffers(At)}function nt($){return g!==$?(s.useProgram($),g=$,!0):!1}let ut={[vi]:s.FUNC_ADD,[Vf]:s.FUNC_SUBTRACT,[Gf]:s.FUNC_REVERSE_SUBTRACT};ut[Hf]=s.MIN,ut[Wf]=s.MAX;let I={[Xf]:s.ZERO,[qf]:s.ONE,[Yf]:s.SRC_COLOR,[zo]:s.SRC_ALPHA,[Qf]:s.SRC_ALPHA_SATURATE,[Kf]:s.DST_COLOR,[$f]:s.DST_ALPHA,[Zf]:s.ONE_MINUS_SRC_COLOR,[Vo]:s.ONE_MINUS_SRC_ALPHA,[jf]:s.ONE_MINUS_DST_COLOR,[Jf]:s.ONE_MINUS_DST_ALPHA,[td]:s.CONSTANT_COLOR,[ed]:s.ONE_MINUS_CONSTANT_COLOR,[nd]:s.CONSTANT_ALPHA,[id]:s.ONE_MINUS_CONSTANT_ALPHA};function tt($,Tt,At,Ut,bt,xt,Ot,$t,xe,he){if($===ni){x===!0&&(q(s.BLEND),x=!1);return}if(x===!1&&(B(s.BLEND),x=!0),$!==zf){if($!==f||he!==b){if((m!==vi||v!==vi)&&(s.blendEquation(s.FUNC_ADD),m=vi,v=vi),he)switch($){case Bi:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case nu:s.blendFunc(s.ONE,s.ONE);break;case iu:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case su:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",$);break}else switch($){case Bi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case nu:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case iu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case su:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",$);break}_=null,y=null,M=null,w=null,S.set(0,0,0),A=0,f=$,b=he}return}bt=bt||Tt,xt=xt||At,Ot=Ot||Ut,(Tt!==m||bt!==v)&&(s.blendEquationSeparate(ut[Tt],ut[bt]),m=Tt,v=bt),(At!==_||Ut!==y||xt!==M||Ot!==w)&&(s.blendFuncSeparate(I[At],I[Ut],I[xt],I[Ot]),_=At,y=Ut,M=xt,w=Ot),($t.equals(S)===!1||xe!==A)&&(s.blendColor($t.r,$t.g,$t.b,xe),S.copy($t),A=xe),f=$,b=!1}function H($,Tt){$.side===qe?q(s.CULL_FACE):B(s.CULL_FACE);let At=$.side===Te;Tt&&(At=!At),Y(At),$.blending===Bi&&$.transparent===!1?tt(ni):tt($.blending,$.blendEquation,$.blendSrc,$.blendDst,$.blendEquationAlpha,$.blendSrcAlpha,$.blendDstAlpha,$.blendColor,$.blendAlpha,$.premultipliedAlpha),o.setFunc($.depthFunc),o.setTest($.depthTest),o.setMask($.depthWrite),r.setMask($.colorWrite);let Ut=$.stencilWrite;a.setTest(Ut),Ut&&(a.setMask($.stencilWriteMask),a.setFunc($.stencilFunc,$.stencilRef,$.stencilFuncMask),a.setOp($.stencilFail,$.stencilZFail,$.stencilZPass)),ct($.polygonOffset,$.polygonOffsetFactor,$.polygonOffsetUnits),$.alphaToCoverage===!0?B(s.SAMPLE_ALPHA_TO_COVERAGE):q(s.SAMPLE_ALPHA_TO_COVERAGE)}function Y($){T!==$&&($?s.frontFace(s.CW):s.frontFace(s.CCW),T=$)}function G($){$!==Bf?(B(s.CULL_FACE),$!==P&&($===tu?s.cullFace(s.BACK):$===Of?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):q(s.CULL_FACE),P=$}function rt($){$!==U&&(R&&s.lineWidth($),U=$)}function ct($,Tt,At){$?(B(s.POLYGON_OFFSET_FILL),(V!==Tt||W!==At)&&(s.polygonOffset(Tt,At),V=Tt,W=At)):q(s.POLYGON_OFFSET_FILL)}function dt($){$?B(s.SCISSOR_TEST):q(s.SCISSOR_TEST)}function gt($){$===void 0&&($=s.TEXTURE0+z-1),Z!==$&&(s.activeTexture($),Z=$)}function vt($,Tt,At){At===void 0&&(Z===null?At=s.TEXTURE0+z-1:At=Z);let Ut=st[At];Ut===void 0&&(Ut={type:void 0,texture:void 0},st[At]=Ut),(Ut.type!==$||Ut.texture!==Tt)&&(Z!==At&&(s.activeTexture(At),Z=At),s.bindTexture($,Tt||N[$]),Ut.type=$,Ut.texture=Tt)}function L(){let $=st[Z];$!==void 0&&$.type!==void 0&&(s.bindTexture($.type,null),$.type=void 0,$.texture=void 0)}function E(){try{s.compressedTexImage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function J(){try{s.compressedTexImage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function ht(){try{s.texSubImage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function yt(){try{s.texSubImage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function ft(){try{s.compressedTexSubImage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Lt(){try{s.compressedTexSubImage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function wt(){try{s.texStorage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Nt(){try{s.texStorage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Bt(){try{s.texImage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Mt(){try{s.texImage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Pt($){pt.equals($)===!1&&(s.scissor($.x,$.y,$.z,$.w),pt.copy($))}function Xt($){X.equals($)===!1&&(s.viewport($.x,$.y,$.z,$.w),X.copy($))}function kt($,Tt){let At=c.get(Tt);At===void 0&&(At=new WeakMap,c.set(Tt,At));let Ut=At.get($);Ut===void 0&&(Ut=s.getUniformBlockIndex(Tt,$.name),At.set($,Ut))}function Rt($,Tt){let Ut=c.get(Tt).get($);l.get(Tt)!==Ut&&(s.uniformBlockBinding(Tt,Ut,$.__bindingPointIndex),l.set(Tt,Ut))}function Kt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},Z=null,st={},u={},d=new WeakMap,p=[],g=null,x=!1,f=null,m=null,_=null,y=null,v=null,M=null,w=null,S=new _t(0,0,0),A=0,b=!1,T=null,P=null,U=null,V=null,W=null,pt.set(0,0,s.canvas.width,s.canvas.height),X.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:B,disable:q,bindFramebuffer:O,drawBuffers:Q,useProgram:nt,setBlending:tt,setMaterial:H,setFlipSided:Y,setCullFace:G,setLineWidth:rt,setPolygonOffset:ct,setScissorTest:dt,activeTexture:gt,bindTexture:vt,unbindTexture:L,compressedTexImage2D:E,compressedTexImage3D:J,texImage2D:Bt,texImage3D:Mt,updateUBOMapping:kt,uniformBlockBinding:Rt,texStorage2D:wt,texStorage3D:Nt,texSubImage2D:ht,texSubImage3D:yt,compressedTexSubImage2D:ft,compressedTexSubImage3D:Lt,scissor:Pt,viewport:Xt,reset:Kt}}function xS(s,t,e,n,i,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new mt,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,E){return p?new OffscreenCanvas(L,E):Tr("canvas")}function x(L,E,J){let ht=1,yt=vt(L);if((yt.width>J||yt.height>J)&&(ht=J/Math.max(yt.width,yt.height)),ht<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let ft=Math.floor(ht*yt.width),Lt=Math.floor(ht*yt.height);u===void 0&&(u=g(ft,Lt));let wt=E?g(ft,Lt):u;return wt.width=ft,wt.height=Lt,wt.getContext("2d").drawImage(L,0,0,ft,Lt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+yt.width+"x"+yt.height+") to ("+ft+"x"+Lt+")."),wt}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+yt.width+"x"+yt.height+")."),L;return L}function f(L){return L.generateMipmaps}function m(L){s.generateMipmap(L)}function _(L){return L.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?s.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function y(L,E,J,ht,yt=!1){if(L!==null){if(s[L]!==void 0)return s[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let ft=E;if(E===s.RED&&(J===s.FLOAT&&(ft=s.R32F),J===s.HALF_FLOAT&&(ft=s.R16F),J===s.UNSIGNED_BYTE&&(ft=s.R8)),E===s.RED_INTEGER&&(J===s.UNSIGNED_BYTE&&(ft=s.R8UI),J===s.UNSIGNED_SHORT&&(ft=s.R16UI),J===s.UNSIGNED_INT&&(ft=s.R32UI),J===s.BYTE&&(ft=s.R8I),J===s.SHORT&&(ft=s.R16I),J===s.INT&&(ft=s.R32I)),E===s.RG&&(J===s.FLOAT&&(ft=s.RG32F),J===s.HALF_FLOAT&&(ft=s.RG16F),J===s.UNSIGNED_BYTE&&(ft=s.RG8)),E===s.RG_INTEGER&&(J===s.UNSIGNED_BYTE&&(ft=s.RG8UI),J===s.UNSIGNED_SHORT&&(ft=s.RG16UI),J===s.UNSIGNED_INT&&(ft=s.RG32UI),J===s.BYTE&&(ft=s.RG8I),J===s.SHORT&&(ft=s.RG16I),J===s.INT&&(ft=s.RG32I)),E===s.RGB_INTEGER&&(J===s.UNSIGNED_BYTE&&(ft=s.RGB8UI),J===s.UNSIGNED_SHORT&&(ft=s.RGB16UI),J===s.UNSIGNED_INT&&(ft=s.RGB32UI),J===s.BYTE&&(ft=s.RGB8I),J===s.SHORT&&(ft=s.RGB16I),J===s.INT&&(ft=s.RGB32I)),E===s.RGBA_INTEGER&&(J===s.UNSIGNED_BYTE&&(ft=s.RGBA8UI),J===s.UNSIGNED_SHORT&&(ft=s.RGBA16UI),J===s.UNSIGNED_INT&&(ft=s.RGBA32UI),J===s.BYTE&&(ft=s.RGBA8I),J===s.SHORT&&(ft=s.RGBA16I),J===s.INT&&(ft=s.RGBA32I)),E===s.RGB&&(J===s.UNSIGNED_INT_5_9_9_9_REV&&(ft=s.RGB9_E5),J===s.UNSIGNED_INT_10F_11F_11F_REV&&(ft=s.R11F_G11F_B10F)),E===s.RGBA){let Lt=yt?Sr:ie.getTransfer(ht);J===s.FLOAT&&(ft=s.RGBA32F),J===s.HALF_FLOAT&&(ft=s.RGBA16F),J===s.UNSIGNED_BYTE&&(ft=Lt===fe?s.SRGB8_ALPHA8:s.RGBA8),J===s.UNSIGNED_SHORT_4_4_4_4&&(ft=s.RGBA4),J===s.UNSIGNED_SHORT_5_5_5_1&&(ft=s.RGB5_A1)}return(ft===s.R16F||ft===s.R32F||ft===s.RG16F||ft===s.RG32F||ft===s.RGBA16F||ft===s.RGBA32F)&&t.get("EXT_color_buffer_float"),ft}function v(L,E){let J;return L?E===null||E===ri||E===Ns?J=s.DEPTH24_STENCIL8:E===an?J=s.DEPTH32F_STENCIL8:E===Us&&(J=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===ri||E===Ns?J=s.DEPTH_COMPONENT24:E===an?J=s.DEPTH_COMPONENT32F:E===Us&&(J=s.DEPTH_COMPONENT16),J}function M(L,E){return f(L)===!0||L.isFramebufferTexture&&L.minFilter!==We&&L.minFilter!==_e?Math.log2(Math.max(E.width,E.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?E.mipmaps.length:1}function w(L){let E=L.target;E.removeEventListener("dispose",w),A(E),E.isVideoTexture&&h.delete(E)}function S(L){let E=L.target;E.removeEventListener("dispose",S),T(E)}function A(L){let E=n.get(L);if(E.__webglInit===void 0)return;let J=L.source,ht=d.get(J);if(ht){let yt=ht[E.__cacheKey];yt.usedTimes--,yt.usedTimes===0&&b(L),Object.keys(ht).length===0&&d.delete(J)}n.remove(L)}function b(L){let E=n.get(L);s.deleteTexture(E.__webglTexture);let J=L.source,ht=d.get(J);delete ht[E.__cacheKey],o.memory.textures--}function T(L){let E=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let ht=0;ht<6;ht++){if(Array.isArray(E.__webglFramebuffer[ht]))for(let yt=0;yt<E.__webglFramebuffer[ht].length;yt++)s.deleteFramebuffer(E.__webglFramebuffer[ht][yt]);else s.deleteFramebuffer(E.__webglFramebuffer[ht]);E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer[ht])}else{if(Array.isArray(E.__webglFramebuffer))for(let ht=0;ht<E.__webglFramebuffer.length;ht++)s.deleteFramebuffer(E.__webglFramebuffer[ht]);else s.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&s.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let ht=0;ht<E.__webglColorRenderbuffer.length;ht++)E.__webglColorRenderbuffer[ht]&&s.deleteRenderbuffer(E.__webglColorRenderbuffer[ht]);E.__webglDepthRenderbuffer&&s.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let J=L.textures;for(let ht=0,yt=J.length;ht<yt;ht++){let ft=n.get(J[ht]);ft.__webglTexture&&(s.deleteTexture(ft.__webglTexture),o.memory.textures--),n.remove(J[ht])}n.remove(L)}let P=0;function U(){P=0}function V(){let L=P;return L>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+i.maxTextures),P+=1,L}function W(L){let E=[];return E.push(L.wrapS),E.push(L.wrapT),E.push(L.wrapR||0),E.push(L.magFilter),E.push(L.minFilter),E.push(L.anisotropy),E.push(L.internalFormat),E.push(L.format),E.push(L.type),E.push(L.generateMipmaps),E.push(L.premultiplyAlpha),E.push(L.flipY),E.push(L.unpackAlignment),E.push(L.colorSpace),E.join()}function z(L,E){let J=n.get(L);if(L.isVideoTexture&&dt(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&J.__version!==L.version){let ht=L.image;if(ht===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ht.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{N(J,L,E);return}}else L.isExternalTexture&&(J.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,J.__webglTexture,s.TEXTURE0+E)}function R(L,E){let J=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&J.__version!==L.version){N(J,L,E);return}e.bindTexture(s.TEXTURE_2D_ARRAY,J.__webglTexture,s.TEXTURE0+E)}function k(L,E){let J=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&J.__version!==L.version){N(J,L,E);return}e.bindTexture(s.TEXTURE_3D,J.__webglTexture,s.TEXTURE0+E)}function D(L,E){let J=n.get(L);if(L.version>0&&J.__version!==L.version){B(J,L,E);return}e.bindTexture(s.TEXTURE_CUBE_MAP,J.__webglTexture,s.TEXTURE0+E)}let Z={[_n]:s.REPEAT,[on]:s.CLAMP_TO_EDGE,[_r]:s.MIRRORED_REPEAT},st={[We]:s.NEAREST,[ru]:s.NEAREST_MIPMAP_NEAREST,[Ds]:s.NEAREST_MIPMAP_LINEAR,[_e]:s.LINEAR,[no]:s.LINEAR_MIPMAP_NEAREST,[tn]:s.LINEAR_MIPMAP_LINEAR},j={[_d]:s.NEVER,[Ad]:s.ALWAYS,[Md]:s.LESS,[pu]:s.LEQUAL,[bd]:s.EQUAL,[Td]:s.GEQUAL,[Sd]:s.GREATER,[wd]:s.NOTEQUAL};function ot(L,E){if(E.type===an&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===_e||E.magFilter===no||E.magFilter===Ds||E.magFilter===tn||E.minFilter===_e||E.minFilter===no||E.minFilter===Ds||E.minFilter===tn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(L,s.TEXTURE_WRAP_S,Z[E.wrapS]),s.texParameteri(L,s.TEXTURE_WRAP_T,Z[E.wrapT]),(L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY)&&s.texParameteri(L,s.TEXTURE_WRAP_R,Z[E.wrapR]),s.texParameteri(L,s.TEXTURE_MAG_FILTER,st[E.magFilter]),s.texParameteri(L,s.TEXTURE_MIN_FILTER,st[E.minFilter]),E.compareFunction&&(s.texParameteri(L,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(L,s.TEXTURE_COMPARE_FUNC,j[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===We||E.minFilter!==Ds&&E.minFilter!==tn||E.type===an&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let J=t.get("EXT_texture_filter_anisotropic");s.texParameterf(L,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,i.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function pt(L,E){let J=!1;L.__webglInit===void 0&&(L.__webglInit=!0,E.addEventListener("dispose",w));let ht=E.source,yt=d.get(ht);yt===void 0&&(yt={},d.set(ht,yt));let ft=W(E);if(ft!==L.__cacheKey){yt[ft]===void 0&&(yt[ft]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,J=!0),yt[ft].usedTimes++;let Lt=yt[L.__cacheKey];Lt!==void 0&&(yt[L.__cacheKey].usedTimes--,Lt.usedTimes===0&&b(E)),L.__cacheKey=ft,L.__webglTexture=yt[ft].texture}return J}function X(L,E,J){return Math.floor(Math.floor(L/J)/E)}function K(L,E,J,ht){let ft=L.updateRanges;if(ft.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,E.width,E.height,J,ht,E.data);else{ft.sort((Mt,Pt)=>Mt.start-Pt.start);let Lt=0;for(let Mt=1;Mt<ft.length;Mt++){let Pt=ft[Lt],Xt=ft[Mt],kt=Pt.start+Pt.count,Rt=X(Xt.start,E.width,4),Kt=X(Pt.start,E.width,4);Xt.start<=kt+1&&Rt===Kt&&X(Xt.start+Xt.count-1,E.width,4)===Rt?Pt.count=Math.max(Pt.count,Xt.start+Xt.count-Pt.start):(++Lt,ft[Lt]=Xt)}ft.length=Lt+1;let wt=s.getParameter(s.UNPACK_ROW_LENGTH),Nt=s.getParameter(s.UNPACK_SKIP_PIXELS),Bt=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,E.width);for(let Mt=0,Pt=ft.length;Mt<Pt;Mt++){let Xt=ft[Mt],kt=Math.floor(Xt.start/4),Rt=Math.ceil(Xt.count/4),Kt=kt%E.width,$=Math.floor(kt/E.width),Tt=Rt,At=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,Kt),s.pixelStorei(s.UNPACK_SKIP_ROWS,$),e.texSubImage2D(s.TEXTURE_2D,0,Kt,$,Tt,At,J,ht,E.data)}L.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,wt),s.pixelStorei(s.UNPACK_SKIP_PIXELS,Nt),s.pixelStorei(s.UNPACK_SKIP_ROWS,Bt)}}function N(L,E,J){let ht=s.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ht=s.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ht=s.TEXTURE_3D);let yt=pt(L,E),ft=E.source;e.bindTexture(ht,L.__webglTexture,s.TEXTURE0+J);let Lt=n.get(ft);if(ft.version!==Lt.__version||yt===!0){e.activeTexture(s.TEXTURE0+J);let wt=ie.getPrimaries(ie.workingColorSpace),Nt=E.colorSpace===oi?null:ie.getPrimaries(E.colorSpace),Bt=E.colorSpace===oi||wt===Nt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Bt);let Mt=x(E.image,!1,i.maxTextureSize);Mt=gt(E,Mt);let Pt=r.convert(E.format,E.colorSpace),Xt=r.convert(E.type),kt=y(E.internalFormat,Pt,Xt,E.colorSpace,E.isVideoTexture);ot(ht,E);let Rt,Kt=E.mipmaps,$=E.isVideoTexture!==!0,Tt=Lt.__version===void 0||yt===!0,At=ft.dataReady,Ut=M(E,Mt);if(E.isDepthTexture)kt=v(E.format===Bs,E.type),Tt&&($?e.texStorage2D(s.TEXTURE_2D,1,kt,Mt.width,Mt.height):e.texImage2D(s.TEXTURE_2D,0,kt,Mt.width,Mt.height,0,Pt,Xt,null));else if(E.isDataTexture)if(Kt.length>0){$&&Tt&&e.texStorage2D(s.TEXTURE_2D,Ut,kt,Kt[0].width,Kt[0].height);for(let bt=0,xt=Kt.length;bt<xt;bt++)Rt=Kt[bt],$?At&&e.texSubImage2D(s.TEXTURE_2D,bt,0,0,Rt.width,Rt.height,Pt,Xt,Rt.data):e.texImage2D(s.TEXTURE_2D,bt,kt,Rt.width,Rt.height,0,Pt,Xt,Rt.data);E.generateMipmaps=!1}else $?(Tt&&e.texStorage2D(s.TEXTURE_2D,Ut,kt,Mt.width,Mt.height),At&&K(E,Mt,Pt,Xt)):e.texImage2D(s.TEXTURE_2D,0,kt,Mt.width,Mt.height,0,Pt,Xt,Mt.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){$&&Tt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Ut,kt,Kt[0].width,Kt[0].height,Mt.depth);for(let bt=0,xt=Kt.length;bt<xt;bt++)if(Rt=Kt[bt],E.format!==Qe)if(Pt!==null)if($){if(At)if(E.layerUpdates.size>0){let Ot=gu(Rt.width,Rt.height,E.format,E.type);for(let $t of E.layerUpdates){let xe=Rt.data.subarray($t*Ot/Rt.data.BYTES_PER_ELEMENT,($t+1)*Ot/Rt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,bt,0,0,$t,Rt.width,Rt.height,1,Pt,xe)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,bt,0,0,0,Rt.width,Rt.height,Mt.depth,Pt,Rt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,bt,kt,Rt.width,Rt.height,Mt.depth,0,Rt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else $?At&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,bt,0,0,0,Rt.width,Rt.height,Mt.depth,Pt,Xt,Rt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,bt,kt,Rt.width,Rt.height,Mt.depth,0,Pt,Xt,Rt.data)}else{$&&Tt&&e.texStorage2D(s.TEXTURE_2D,Ut,kt,Kt[0].width,Kt[0].height);for(let bt=0,xt=Kt.length;bt<xt;bt++)Rt=Kt[bt],E.format!==Qe?Pt!==null?$?At&&e.compressedTexSubImage2D(s.TEXTURE_2D,bt,0,0,Rt.width,Rt.height,Pt,Rt.data):e.compressedTexImage2D(s.TEXTURE_2D,bt,kt,Rt.width,Rt.height,0,Rt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):$?At&&e.texSubImage2D(s.TEXTURE_2D,bt,0,0,Rt.width,Rt.height,Pt,Xt,Rt.data):e.texImage2D(s.TEXTURE_2D,bt,kt,Rt.width,Rt.height,0,Pt,Xt,Rt.data)}else if(E.isDataArrayTexture)if($){if(Tt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Ut,kt,Mt.width,Mt.height,Mt.depth),At)if(E.layerUpdates.size>0){let bt=gu(Mt.width,Mt.height,E.format,E.type);for(let xt of E.layerUpdates){let Ot=Mt.data.subarray(xt*bt/Mt.data.BYTES_PER_ELEMENT,(xt+1)*bt/Mt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,xt,Mt.width,Mt.height,1,Pt,Xt,Ot)}E.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Mt.width,Mt.height,Mt.depth,Pt,Xt,Mt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,kt,Mt.width,Mt.height,Mt.depth,0,Pt,Xt,Mt.data);else if(E.isData3DTexture)$?(Tt&&e.texStorage3D(s.TEXTURE_3D,Ut,kt,Mt.width,Mt.height,Mt.depth),At&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Mt.width,Mt.height,Mt.depth,Pt,Xt,Mt.data)):e.texImage3D(s.TEXTURE_3D,0,kt,Mt.width,Mt.height,Mt.depth,0,Pt,Xt,Mt.data);else if(E.isFramebufferTexture){if(Tt)if($)e.texStorage2D(s.TEXTURE_2D,Ut,kt,Mt.width,Mt.height);else{let bt=Mt.width,xt=Mt.height;for(let Ot=0;Ot<Ut;Ot++)e.texImage2D(s.TEXTURE_2D,Ot,kt,bt,xt,0,Pt,Xt,null),bt>>=1,xt>>=1}}else if(Kt.length>0){if($&&Tt){let bt=vt(Kt[0]);e.texStorage2D(s.TEXTURE_2D,Ut,kt,bt.width,bt.height)}for(let bt=0,xt=Kt.length;bt<xt;bt++)Rt=Kt[bt],$?At&&e.texSubImage2D(s.TEXTURE_2D,bt,0,0,Pt,Xt,Rt):e.texImage2D(s.TEXTURE_2D,bt,kt,Pt,Xt,Rt);E.generateMipmaps=!1}else if($){if(Tt){let bt=vt(Mt);e.texStorage2D(s.TEXTURE_2D,Ut,kt,bt.width,bt.height)}At&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,Pt,Xt,Mt)}else e.texImage2D(s.TEXTURE_2D,0,kt,Pt,Xt,Mt);f(E)&&m(ht),Lt.__version=ft.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function B(L,E,J){if(E.image.length!==6)return;let ht=pt(L,E),yt=E.source;e.bindTexture(s.TEXTURE_CUBE_MAP,L.__webglTexture,s.TEXTURE0+J);let ft=n.get(yt);if(yt.version!==ft.__version||ht===!0){e.activeTexture(s.TEXTURE0+J);let Lt=ie.getPrimaries(ie.workingColorSpace),wt=E.colorSpace===oi?null:ie.getPrimaries(E.colorSpace),Nt=E.colorSpace===oi||Lt===wt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nt);let Bt=E.isCompressedTexture||E.image[0].isCompressedTexture,Mt=E.image[0]&&E.image[0].isDataTexture,Pt=[];for(let xt=0;xt<6;xt++)!Bt&&!Mt?Pt[xt]=x(E.image[xt],!0,i.maxCubemapSize):Pt[xt]=Mt?E.image[xt].image:E.image[xt],Pt[xt]=gt(E,Pt[xt]);let Xt=Pt[0],kt=r.convert(E.format,E.colorSpace),Rt=r.convert(E.type),Kt=y(E.internalFormat,kt,Rt,E.colorSpace),$=E.isVideoTexture!==!0,Tt=ft.__version===void 0||ht===!0,At=yt.dataReady,Ut=M(E,Xt);ot(s.TEXTURE_CUBE_MAP,E);let bt;if(Bt){$&&Tt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Ut,Kt,Xt.width,Xt.height);for(let xt=0;xt<6;xt++){bt=Pt[xt].mipmaps;for(let Ot=0;Ot<bt.length;Ot++){let $t=bt[Ot];E.format!==Qe?kt!==null?$?At&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Ot,0,0,$t.width,$t.height,kt,$t.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Ot,Kt,$t.width,$t.height,0,$t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$?At&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Ot,0,0,$t.width,$t.height,kt,Rt,$t.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Ot,Kt,$t.width,$t.height,0,kt,Rt,$t.data)}}}else{if(bt=E.mipmaps,$&&Tt){bt.length>0&&Ut++;let xt=vt(Pt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Ut,Kt,xt.width,xt.height)}for(let xt=0;xt<6;xt++)if(Mt){$?At&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,Pt[xt].width,Pt[xt].height,kt,Rt,Pt[xt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,Kt,Pt[xt].width,Pt[xt].height,0,kt,Rt,Pt[xt].data);for(let Ot=0;Ot<bt.length;Ot++){let xe=bt[Ot].image[xt].image;$?At&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Ot+1,0,0,xe.width,xe.height,kt,Rt,xe.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Ot+1,Kt,xe.width,xe.height,0,kt,Rt,xe.data)}}else{$?At&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,kt,Rt,Pt[xt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,Kt,kt,Rt,Pt[xt]);for(let Ot=0;Ot<bt.length;Ot++){let $t=bt[Ot];$?At&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Ot+1,0,0,kt,Rt,$t.image[xt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Ot+1,Kt,kt,Rt,$t.image[xt])}}}f(E)&&m(s.TEXTURE_CUBE_MAP),ft.__version=yt.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function q(L,E,J,ht,yt,ft){let Lt=r.convert(J.format,J.colorSpace),wt=r.convert(J.type),Nt=y(J.internalFormat,Lt,wt,J.colorSpace),Bt=n.get(E),Mt=n.get(J);if(Mt.__renderTarget=E,!Bt.__hasExternalTextures){let Pt=Math.max(1,E.width>>ft),Xt=Math.max(1,E.height>>ft);yt===s.TEXTURE_3D||yt===s.TEXTURE_2D_ARRAY?e.texImage3D(yt,ft,Nt,Pt,Xt,E.depth,0,Lt,wt,null):e.texImage2D(yt,ft,Nt,Pt,Xt,0,Lt,wt,null)}e.bindFramebuffer(s.FRAMEBUFFER,L),ct(E)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ht,yt,Mt.__webglTexture,0,rt(E)):(yt===s.TEXTURE_2D||yt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&yt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ht,yt,Mt.__webglTexture,ft),e.bindFramebuffer(s.FRAMEBUFFER,null)}function O(L,E,J){if(s.bindRenderbuffer(s.RENDERBUFFER,L),E.depthBuffer){let ht=E.depthTexture,yt=ht&&ht.isDepthTexture?ht.type:null,ft=v(E.stencilBuffer,yt),Lt=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,wt=rt(E);ct(E)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,wt,ft,E.width,E.height):J?s.renderbufferStorageMultisample(s.RENDERBUFFER,wt,ft,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,ft,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Lt,s.RENDERBUFFER,L)}else{let ht=E.textures;for(let yt=0;yt<ht.length;yt++){let ft=ht[yt],Lt=r.convert(ft.format,ft.colorSpace),wt=r.convert(ft.type),Nt=y(ft.internalFormat,Lt,wt,ft.colorSpace),Bt=rt(E);J&&ct(E)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Bt,Nt,E.width,E.height):ct(E)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Bt,Nt,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,Nt,E.width,E.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Q(L,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,L),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ht=n.get(E.depthTexture);ht.__renderTarget=E,(!ht.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),z(E.depthTexture,0);let yt=ht.__webglTexture,ft=rt(E);if(E.depthTexture.format===gs)ct(E)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,yt,0,ft):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,yt,0);else if(E.depthTexture.format===Bs)ct(E)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,yt,0,ft):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,yt,0);else throw new Error("Unknown depthTexture format")}function nt(L){let E=n.get(L),J=L.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==L.depthTexture){let ht=L.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),ht){let yt=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,ht.removeEventListener("dispose",yt)};ht.addEventListener("dispose",yt),E.__depthDisposeCallback=yt}E.__boundDepthTexture=ht}if(L.depthTexture&&!E.__autoAllocateDepthBuffer){if(J)throw new Error("target.depthTexture not supported in Cube render targets");let ht=L.texture.mipmaps;ht&&ht.length>0?Q(E.__webglFramebuffer[0],L):Q(E.__webglFramebuffer,L)}else if(J){E.__webglDepthbuffer=[];for(let ht=0;ht<6;ht++)if(e.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[ht]),E.__webglDepthbuffer[ht]===void 0)E.__webglDepthbuffer[ht]=s.createRenderbuffer(),O(E.__webglDepthbuffer[ht],L,!1);else{let yt=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ft=E.__webglDepthbuffer[ht];s.bindRenderbuffer(s.RENDERBUFFER,ft),s.framebufferRenderbuffer(s.FRAMEBUFFER,yt,s.RENDERBUFFER,ft)}}else{let ht=L.texture.mipmaps;if(ht&&ht.length>0?e.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=s.createRenderbuffer(),O(E.__webglDepthbuffer,L,!1);else{let yt=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ft=E.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ft),s.framebufferRenderbuffer(s.FRAMEBUFFER,yt,s.RENDERBUFFER,ft)}}e.bindFramebuffer(s.FRAMEBUFFER,null)}function ut(L,E,J){let ht=n.get(L);E!==void 0&&q(ht.__webglFramebuffer,L,L.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),J!==void 0&&nt(L)}function I(L){let E=L.texture,J=n.get(L),ht=n.get(E);L.addEventListener("dispose",S);let yt=L.textures,ft=L.isWebGLCubeRenderTarget===!0,Lt=yt.length>1;if(Lt||(ht.__webglTexture===void 0&&(ht.__webglTexture=s.createTexture()),ht.__version=E.version,o.memory.textures++),ft){J.__webglFramebuffer=[];for(let wt=0;wt<6;wt++)if(E.mipmaps&&E.mipmaps.length>0){J.__webglFramebuffer[wt]=[];for(let Nt=0;Nt<E.mipmaps.length;Nt++)J.__webglFramebuffer[wt][Nt]=s.createFramebuffer()}else J.__webglFramebuffer[wt]=s.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){J.__webglFramebuffer=[];for(let wt=0;wt<E.mipmaps.length;wt++)J.__webglFramebuffer[wt]=s.createFramebuffer()}else J.__webglFramebuffer=s.createFramebuffer();if(Lt)for(let wt=0,Nt=yt.length;wt<Nt;wt++){let Bt=n.get(yt[wt]);Bt.__webglTexture===void 0&&(Bt.__webglTexture=s.createTexture(),o.memory.textures++)}if(L.samples>0&&ct(L)===!1){J.__webglMultisampledFramebuffer=s.createFramebuffer(),J.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let wt=0;wt<yt.length;wt++){let Nt=yt[wt];J.__webglColorRenderbuffer[wt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,J.__webglColorRenderbuffer[wt]);let Bt=r.convert(Nt.format,Nt.colorSpace),Mt=r.convert(Nt.type),Pt=y(Nt.internalFormat,Bt,Mt,Nt.colorSpace,L.isXRRenderTarget===!0),Xt=rt(L);s.renderbufferStorageMultisample(s.RENDERBUFFER,Xt,Pt,L.width,L.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+wt,s.RENDERBUFFER,J.__webglColorRenderbuffer[wt])}s.bindRenderbuffer(s.RENDERBUFFER,null),L.depthBuffer&&(J.__webglDepthRenderbuffer=s.createRenderbuffer(),O(J.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ft){e.bindTexture(s.TEXTURE_CUBE_MAP,ht.__webglTexture),ot(s.TEXTURE_CUBE_MAP,E);for(let wt=0;wt<6;wt++)if(E.mipmaps&&E.mipmaps.length>0)for(let Nt=0;Nt<E.mipmaps.length;Nt++)q(J.__webglFramebuffer[wt][Nt],L,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Nt);else q(J.__webglFramebuffer[wt],L,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0);f(E)&&m(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Lt){for(let wt=0,Nt=yt.length;wt<Nt;wt++){let Bt=yt[wt],Mt=n.get(Bt),Pt=s.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Pt=L.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(Pt,Mt.__webglTexture),ot(Pt,Bt),q(J.__webglFramebuffer,L,Bt,s.COLOR_ATTACHMENT0+wt,Pt,0),f(Bt)&&m(Pt)}e.unbindTexture()}else{let wt=s.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(wt=L.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(wt,ht.__webglTexture),ot(wt,E),E.mipmaps&&E.mipmaps.length>0)for(let Nt=0;Nt<E.mipmaps.length;Nt++)q(J.__webglFramebuffer[Nt],L,E,s.COLOR_ATTACHMENT0,wt,Nt);else q(J.__webglFramebuffer,L,E,s.COLOR_ATTACHMENT0,wt,0);f(E)&&m(wt),e.unbindTexture()}L.depthBuffer&&nt(L)}function tt(L){let E=L.textures;for(let J=0,ht=E.length;J<ht;J++){let yt=E[J];if(f(yt)){let ft=_(L),Lt=n.get(yt).__webglTexture;e.bindTexture(ft,Lt),m(ft),e.unbindTexture()}}}let H=[],Y=[];function G(L){if(L.samples>0){if(ct(L)===!1){let E=L.textures,J=L.width,ht=L.height,yt=s.COLOR_BUFFER_BIT,ft=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Lt=n.get(L),wt=E.length>1;if(wt)for(let Bt=0;Bt<E.length;Bt++)e.bindFramebuffer(s.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Bt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Lt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Bt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer);let Nt=L.texture.mipmaps;Nt&&Nt.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let Bt=0;Bt<E.length;Bt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(yt|=s.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(yt|=s.STENCIL_BUFFER_BIT)),wt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Lt.__webglColorRenderbuffer[Bt]);let Mt=n.get(E[Bt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Mt,0)}s.blitFramebuffer(0,0,J,ht,0,0,J,ht,yt,s.NEAREST),l===!0&&(H.length=0,Y.length=0,H.push(s.COLOR_ATTACHMENT0+Bt),L.depthBuffer&&L.resolveDepthBuffer===!1&&(H.push(ft),Y.push(ft),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,Y)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,H))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),wt)for(let Bt=0;Bt<E.length;Bt++){e.bindFramebuffer(s.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Bt,s.RENDERBUFFER,Lt.__webglColorRenderbuffer[Bt]);let Mt=n.get(E[Bt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Lt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Bt,s.TEXTURE_2D,Mt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&l){let E=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[E])}}}function rt(L){return Math.min(i.maxSamples,L.samples)}function ct(L){let E=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function dt(L){let E=o.render.frame;h.get(L)!==E&&(h.set(L,E),L.update())}function gt(L,E){let J=L.colorSpace,ht=L.format,yt=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||J!==ki&&J!==oi&&(ie.getTransfer(J)===fe?(ht!==Qe||yt!==Dn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",J)),E}function vt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=V,this.resetTextureUnits=U,this.setTexture2D=z,this.setTexture2DArray=R,this.setTexture3D=k,this.setTextureCube=D,this.rebindTextures=ut,this.setupRenderTarget=I,this.updateRenderTargetMipmap=tt,this.updateMultisampleRenderTarget=G,this.setupDepthRenderbuffer=nt,this.setupFrameBufferTexture=q,this.useMultisampledRTT=ct}function eg(s,t){function e(n,i=oi){let r,o=ie.getTransfer(i);if(n===Dn)return s.UNSIGNED_BYTE;if(n===cl)return s.UNSIGNED_SHORT_4_4_4_4;if(n===hl)return s.UNSIGNED_SHORT_5_5_5_1;if(n===lu)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===cu)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===ou)return s.BYTE;if(n===au)return s.SHORT;if(n===Us)return s.UNSIGNED_SHORT;if(n===ll)return s.INT;if(n===ri)return s.UNSIGNED_INT;if(n===an)return s.FLOAT;if(n===Fs)return s.HALF_FLOAT;if(n===hu)return s.ALPHA;if(n===uu)return s.RGB;if(n===Qe)return s.RGBA;if(n===gs)return s.DEPTH_COMPONENT;if(n===Bs)return s.DEPTH_STENCIL;if(n===ul)return s.RED;if(n===io)return s.RED_INTEGER;if(n===fu)return s.RG;if(n===fl)return s.RG_INTEGER;if(n===dl)return s.RGBA_INTEGER;if(n===so||n===ro||n===oo||n===ao)if(o===fe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===so)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ao)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===so)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ro)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===oo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ao)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===pl||n===ml||n===gl||n===xl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===pl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ml)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===gl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===xl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===yl||n===vl||n===_l)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===yl||n===vl)return o===fe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===_l)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ml||n===bl||n===Sl||n===wl||n===Tl||n===Al||n===El||n===Cl||n===Rl||n===Il||n===Pl||n===Ll||n===Dl||n===Ul)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ml)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===bl)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Sl)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===wl)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Tl)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Al)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===El)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Cl)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Rl)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Il)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Pl)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ll)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Dl)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ul)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Fl||n===Nl||n===Bl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Fl)return o===fe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Nl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Bl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ol||n===kl||n===zl||n===Vl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ol)return r.COMPRESSED_RED_RGTC1_EXT;if(n===kl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===zl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Vl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ns?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var yS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,vS=`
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

}`,$d=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Fr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ke({vertexShader:yS,fragmentShader:vS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new de(new Is(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Jd=class extends Mn{constructor(t,e){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,g=null,x=typeof XRWebGLBinding<"u",f=new $d,m={},_=e.getContextAttributes(),y=null,v=null,M=[],w=[],S=new mt,A=null,b=new Ie;b.viewport=new re;let T=new Ie;T.viewport=new re;let P=[b,T],U=new $a,V=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(N){let B=M[N];return B===void 0&&(B=new Ss,M[N]=B),B.getTargetRaySpace()},this.getControllerGrip=function(N){let B=M[N];return B===void 0&&(B=new Ss,M[N]=B),B.getGripSpace()},this.getHand=function(N){let B=M[N];return B===void 0&&(B=new Ss,M[N]=B),B.getHandSpace()};function z(N){let B=w.indexOf(N.inputSource);if(B===-1)return;let q=M[B];q!==void 0&&(q.update(N.inputSource,N.frame,c||o),q.dispatchEvent({type:N.type,data:N.inputSource}))}function R(){i.removeEventListener("select",z),i.removeEventListener("selectstart",z),i.removeEventListener("selectend",z),i.removeEventListener("squeeze",z),i.removeEventListener("squeezestart",z),i.removeEventListener("squeezeend",z),i.removeEventListener("end",R),i.removeEventListener("inputsourceschange",k);for(let N=0;N<M.length;N++){let B=w[N];B!==null&&(w[N]=null,M[N].disconnect(B))}V=null,W=null,f.reset();for(let N in m)delete m[N];t.setRenderTarget(y),p=null,d=null,u=null,i=null,v=null,K.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(S.width,S.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(N){r=N,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(N){a=N,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(N){c=N},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(i,e)),u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(N){if(i=N,i!==null){if(y=t.getRenderTarget(),i.addEventListener("select",z),i.addEventListener("selectstart",z),i.addEventListener("selectend",z),i.addEventListener("squeeze",z),i.addEventListener("squeezestart",z),i.addEventListener("squeezeend",z),i.addEventListener("end",R),i.addEventListener("inputsourceschange",k),_.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(S),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let q=null,O=null,Q=null;_.depth&&(Q=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,q=_.stencil?Bs:gs,O=_.stencil?Ns:ri);let nt={colorFormat:e.RGBA8,depthFormat:Q,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(nt),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),v=new bn(d.textureWidth,d.textureHeight,{format:Qe,type:Dn,depthTexture:new Ur(d.textureWidth,d.textureHeight,O,void 0,void 0,void 0,void 0,void 0,void 0,q),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let q={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(i,e,q),i.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new bn(p.framebufferWidth,p.framebufferHeight,{format:Qe,type:Dn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),K.setContext(i),K.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function k(N){for(let B=0;B<N.removed.length;B++){let q=N.removed[B],O=w.indexOf(q);O>=0&&(w[O]=null,M[O].disconnect(q))}for(let B=0;B<N.added.length;B++){let q=N.added[B],O=w.indexOf(q);if(O===-1){for(let nt=0;nt<M.length;nt++)if(nt>=w.length){w.push(q),O=nt;break}else if(w[nt]===null){w[nt]=q,O=nt;break}if(O===-1)break}let Q=M[O];Q&&Q.connect(q)}}let D=new F,Z=new F;function st(N,B,q){D.setFromMatrixPosition(B.matrixWorld),Z.setFromMatrixPosition(q.matrixWorld);let O=D.distanceTo(Z),Q=B.projectionMatrix.elements,nt=q.projectionMatrix.elements,ut=Q[14]/(Q[10]-1),I=Q[14]/(Q[10]+1),tt=(Q[9]+1)/Q[5],H=(Q[9]-1)/Q[5],Y=(Q[8]-1)/Q[0],G=(nt[8]+1)/nt[0],rt=ut*Y,ct=ut*G,dt=O/(-Y+G),gt=dt*-Y;if(B.matrixWorld.decompose(N.position,N.quaternion,N.scale),N.translateX(gt),N.translateZ(dt),N.matrixWorld.compose(N.position,N.quaternion,N.scale),N.matrixWorldInverse.copy(N.matrixWorld).invert(),Q[10]===-1)N.projectionMatrix.copy(B.projectionMatrix),N.projectionMatrixInverse.copy(B.projectionMatrixInverse);else{let vt=ut+dt,L=I+dt,E=rt-gt,J=ct+(O-gt),ht=tt*I/L*vt,yt=H*I/L*vt;N.projectionMatrix.makePerspective(E,J,ht,yt,vt,L),N.projectionMatrixInverse.copy(N.projectionMatrix).invert()}}function j(N,B){B===null?N.matrixWorld.copy(N.matrix):N.matrixWorld.multiplyMatrices(B.matrixWorld,N.matrix),N.matrixWorldInverse.copy(N.matrixWorld).invert()}this.updateCamera=function(N){if(i===null)return;let B=N.near,q=N.far;f.texture!==null&&(f.depthNear>0&&(B=f.depthNear),f.depthFar>0&&(q=f.depthFar)),U.near=T.near=b.near=B,U.far=T.far=b.far=q,(V!==U.near||W!==U.far)&&(i.updateRenderState({depthNear:U.near,depthFar:U.far}),V=U.near,W=U.far),U.layers.mask=N.layers.mask|6,b.layers.mask=U.layers.mask&3,T.layers.mask=U.layers.mask&5;let O=N.parent,Q=U.cameras;j(U,O);for(let nt=0;nt<Q.length;nt++)j(Q[nt],O);Q.length===2?st(U,b,T):U.projectionMatrix.copy(b.projectionMatrix),ot(N,U,O)};function ot(N,B,q){q===null?N.matrix.copy(B.matrixWorld):(N.matrix.copy(q.matrixWorld),N.matrix.invert(),N.matrix.multiply(B.matrixWorld)),N.matrix.decompose(N.position,N.quaternion,N.scale),N.updateMatrixWorld(!0),N.projectionMatrix.copy(B.projectionMatrix),N.projectionMatrixInverse.copy(B.projectionMatrixInverse),N.isPerspectiveCamera&&(N.fov=ys*2*Math.atan(1/N.projectionMatrix.elements[5]),N.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(N){l=N,d!==null&&(d.fixedFoveation=N),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=N)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(U)},this.getCameraTexture=function(N){return m[N]};let pt=null;function X(N,B){if(h=B.getViewerPose(c||o),g=B,h!==null){let q=h.views;p!==null&&(t.setRenderTargetFramebuffer(v,p.framebuffer),t.setRenderTarget(v));let O=!1;q.length!==U.cameras.length&&(U.cameras.length=0,O=!0);for(let I=0;I<q.length;I++){let tt=q[I],H=null;if(p!==null)H=p.getViewport(tt);else{let G=u.getViewSubImage(d,tt);H=G.viewport,I===0&&(t.setRenderTargetTextures(v,G.colorTexture,G.depthStencilTexture),t.setRenderTarget(v))}let Y=P[I];Y===void 0&&(Y=new Ie,Y.layers.enable(I),Y.viewport=new re,P[I]=Y),Y.matrix.fromArray(tt.transform.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.projectionMatrix.fromArray(tt.projectionMatrix),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert(),Y.viewport.set(H.x,H.y,H.width,H.height),I===0&&(U.matrix.copy(Y.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),O===!0&&U.cameras.push(Y)}let Q=i.enabledFeatures;if(Q&&Q.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let I=u.getDepthInformation(q[0]);I&&I.isValid&&I.texture&&f.init(I,i.renderState)}if(Q&&Q.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let I=0;I<q.length;I++){let tt=q[I].camera;if(tt){let H=m[tt];H||(H=new Fr,m[tt]=H);let Y=u.getCameraImage(tt);H.sourceTexture=Y}}}}for(let q=0;q<M.length;q++){let O=w[q],Q=M[q];O!==null&&Q!==void 0&&Q.update(O,B,c||o)}pt&&pt(N,B),B.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:B}),g=null}let K=new J0;K.setAnimationLoop(X),this.setAnimationLoop=function(N){pt=N},this.dispose=function(){}}},zs=new dn,_S=new Gt;function MS(s,t){function e(f,m){f.matrixAutoUpdate===!0&&f.updateMatrix(),m.value.copy(f.matrix)}function n(f,m){m.color.getRGB(f.fogColor.value,Id(s)),m.isFog?(f.fogNear.value=m.near,f.fogFar.value=m.far):m.isFogExp2&&(f.fogDensity.value=m.density)}function i(f,m,_,y,v){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(f,m):m.isMeshToonMaterial?(r(f,m),u(f,m)):m.isMeshPhongMaterial?(r(f,m),h(f,m)):m.isMeshStandardMaterial?(r(f,m),d(f,m),m.isMeshPhysicalMaterial&&p(f,m,v)):m.isMeshMatcapMaterial?(r(f,m),g(f,m)):m.isMeshDepthMaterial?r(f,m):m.isMeshDistanceMaterial?(r(f,m),x(f,m)):m.isMeshNormalMaterial?r(f,m):m.isLineBasicMaterial?(o(f,m),m.isLineDashedMaterial&&a(f,m)):m.isPointsMaterial?l(f,m,_,y):m.isSpriteMaterial?c(f,m):m.isShadowMaterial?(f.color.value.copy(m.color),f.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(f,m){f.opacity.value=m.opacity,m.color&&f.diffuse.value.copy(m.color),m.emissive&&f.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(f.map.value=m.map,e(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,e(m.alphaMap,f.alphaMapTransform)),m.bumpMap&&(f.bumpMap.value=m.bumpMap,e(m.bumpMap,f.bumpMapTransform),f.bumpScale.value=m.bumpScale,m.side===Te&&(f.bumpScale.value*=-1)),m.normalMap&&(f.normalMap.value=m.normalMap,e(m.normalMap,f.normalMapTransform),f.normalScale.value.copy(m.normalScale),m.side===Te&&f.normalScale.value.negate()),m.displacementMap&&(f.displacementMap.value=m.displacementMap,e(m.displacementMap,f.displacementMapTransform),f.displacementScale.value=m.displacementScale,f.displacementBias.value=m.displacementBias),m.emissiveMap&&(f.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,f.emissiveMapTransform)),m.specularMap&&(f.specularMap.value=m.specularMap,e(m.specularMap,f.specularMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest);let _=t.get(m),y=_.envMap,v=_.envMapRotation;y&&(f.envMap.value=y,zs.copy(v),zs.x*=-1,zs.y*=-1,zs.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(zs.y*=-1,zs.z*=-1),f.envMapRotation.value.setFromMatrix4(_S.makeRotationFromEuler(zs)),f.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,f.reflectivity.value=m.reflectivity,f.ior.value=m.ior,f.refractionRatio.value=m.refractionRatio),m.lightMap&&(f.lightMap.value=m.lightMap,f.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,f.lightMapTransform)),m.aoMap&&(f.aoMap.value=m.aoMap,f.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,f.aoMapTransform))}function o(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,m.map&&(f.map.value=m.map,e(m.map,f.mapTransform))}function a(f,m){f.dashSize.value=m.dashSize,f.totalSize.value=m.dashSize+m.gapSize,f.scale.value=m.scale}function l(f,m,_,y){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.size.value=m.size*_,f.scale.value=y*.5,m.map&&(f.map.value=m.map,e(m.map,f.uvTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,e(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function c(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.rotation.value=m.rotation,m.map&&(f.map.value=m.map,e(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,e(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function h(f,m){f.specular.value.copy(m.specular),f.shininess.value=Math.max(m.shininess,1e-4)}function u(f,m){m.gradientMap&&(f.gradientMap.value=m.gradientMap)}function d(f,m){f.metalness.value=m.metalness,m.metalnessMap&&(f.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,f.metalnessMapTransform)),f.roughness.value=m.roughness,m.roughnessMap&&(f.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,f.roughnessMapTransform)),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)}function p(f,m,_){f.ior.value=m.ior,m.sheen>0&&(f.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),f.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(f.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,f.sheenColorMapTransform)),m.sheenRoughnessMap&&(f.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,f.sheenRoughnessMapTransform))),m.clearcoat>0&&(f.clearcoat.value=m.clearcoat,f.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(f.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,f.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(f.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Te&&f.clearcoatNormalScale.value.negate())),m.dispersion>0&&(f.dispersion.value=m.dispersion),m.iridescence>0&&(f.iridescence.value=m.iridescence,f.iridescenceIOR.value=m.iridescenceIOR,f.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(f.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,f.iridescenceMapTransform)),m.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),m.transmission>0&&(f.transmission.value=m.transmission,f.transmissionSamplerMap.value=_.texture,f.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(f.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,f.transmissionMapTransform)),f.thickness.value=m.thickness,m.thicknessMap&&(f.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=m.attenuationDistance,f.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(f.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(f.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=m.specularIntensity,f.specularColor.value.copy(m.specularColor),m.specularColorMap&&(f.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,f.specularColorMapTransform)),m.specularIntensityMap&&(f.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,f.specularIntensityMapTransform))}function g(f,m){m.matcap&&(f.matcap.value=m.matcap)}function x(f,m){let _=t.get(m).light;f.referencePosition.value.setFromMatrixPosition(_.matrixWorld),f.nearDistance.value=_.shadow.camera.near,f.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function bS(s,t,e,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,y){let v=y.program;n.uniformBlockBinding(_,v)}function c(_,y){let v=i[_.id];v===void 0&&(g(_),v=h(_),i[_.id]=v,_.addEventListener("dispose",f));let M=y.program;n.updateUBOMapping(_,M);let w=t.render.frame;r[_.id]!==w&&(d(_),r[_.id]=w)}function h(_){let y=u();_.__bindingPointIndex=y;let v=s.createBuffer(),M=_.__size,w=_.usage;return s.bindBuffer(s.UNIFORM_BUFFER,v),s.bufferData(s.UNIFORM_BUFFER,M,w),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,y,v),v}function u(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(_){let y=i[_.id],v=_.uniforms,M=_.__cache;s.bindBuffer(s.UNIFORM_BUFFER,y);for(let w=0,S=v.length;w<S;w++){let A=Array.isArray(v[w])?v[w]:[v[w]];for(let b=0,T=A.length;b<T;b++){let P=A[b];if(p(P,w,b,M)===!0){let U=P.__offset,V=Array.isArray(P.value)?P.value:[P.value],W=0;for(let z=0;z<V.length;z++){let R=V[z],k=x(R);typeof R=="number"||typeof R=="boolean"?(P.__data[0]=R,s.bufferSubData(s.UNIFORM_BUFFER,U+W,P.__data)):R.isMatrix3?(P.__data[0]=R.elements[0],P.__data[1]=R.elements[1],P.__data[2]=R.elements[2],P.__data[3]=0,P.__data[4]=R.elements[3],P.__data[5]=R.elements[4],P.__data[6]=R.elements[5],P.__data[7]=0,P.__data[8]=R.elements[6],P.__data[9]=R.elements[7],P.__data[10]=R.elements[8],P.__data[11]=0):(R.toArray(P.__data,W),W+=k.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,U,P.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function p(_,y,v,M){let w=_.value,S=y+"_"+v;if(M[S]===void 0)return typeof w=="number"||typeof w=="boolean"?M[S]=w:M[S]=w.clone(),!0;{let A=M[S];if(typeof w=="number"||typeof w=="boolean"){if(A!==w)return M[S]=w,!0}else if(A.equals(w)===!1)return A.copy(w),!0}return!1}function g(_){let y=_.uniforms,v=0,M=16;for(let S=0,A=y.length;S<A;S++){let b=Array.isArray(y[S])?y[S]:[y[S]];for(let T=0,P=b.length;T<P;T++){let U=b[T],V=Array.isArray(U.value)?U.value:[U.value];for(let W=0,z=V.length;W<z;W++){let R=V[W],k=x(R),D=v%M,Z=D%k.boundary,st=D+Z;v+=Z,st!==0&&M-st<k.storage&&(v+=M-st),U.__data=new Float32Array(k.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=v,v+=k.storage}}}let w=v%M;return w>0&&(v+=M-w),_.__size=v,_.__cache={},this}function x(_){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=48,y.storage=48):_.isMatrix4?(y.boundary=64,y.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),y}function f(_){let y=_.target;y.removeEventListener("dispose",f);let v=o.indexOf(y.__bindingPointIndex);o.splice(v,1),s.deleteBuffer(i[y.id]),delete i[y.id],delete r[y.id]}function m(){for(let _ in i)s.deleteBuffer(i[_]);o=[],i={},r={}}return{bind:l,update:c,dispose:m}}var Xl=class{constructor(t={}){let{canvas:e=Rd(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let g=new Uint32Array(4),x=new Int32Array(4),f=null,m=null,_=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ii,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,M=!1;this._outputColorSpace=Ue;let w=0,S=0,A=null,b=-1,T=null,P=new re,U=new re,V=null,W=new _t(0),z=0,R=e.width,k=e.height,D=1,Z=null,st=null,j=new re(0,0,R,k),ot=new re(0,0,R,k),pt=!1,X=new Mi,K=!1,N=!1,B=new Gt,q=new F,O=new re,Q={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},nt=!1;function ut(){return A===null?D:1}let I=n;function tt(C,et){return e.getContext(C,et)}try{let C={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",At,!1),e.addEventListener("webglcontextrestored",Ut,!1),e.addEventListener("webglcontextcreationerror",bt,!1),I===null){let et="webgl2";if(I=tt(et,C),I===null)throw tt(et)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let H,Y,G,rt,ct,dt,gt,vt,L,E,J,ht,yt,ft,Lt,wt,Nt,Bt,Mt,Pt,Xt,kt,Rt,Kt;function $(){H=new VM(I),H.init(),kt=new eg(I,H),Y=new UM(I,H,t,kt),G=new gS(I,H),Y.reversedDepthBuffer&&d&&G.buffers.depth.setReversed(!0),rt=new WM(I),ct=new iS,dt=new xS(I,H,G,ct,Y,kt,rt),gt=new NM(v),vt=new zM(v),L=new Jv(I),Rt=new LM(I,L),E=new GM(I,L,rt,Rt),J=new qM(I,E,L,rt),Mt=new XM(I,Y,dt),wt=new FM(ct),ht=new nS(v,gt,vt,H,Y,Rt,wt),yt=new MS(v,ct),ft=new rS,Lt=new uS(H),Bt=new PM(v,gt,vt,G,J,p,l),Nt=new pS(v,J,Y),Kt=new bS(I,rt,Y,G),Pt=new DM(I,H,rt),Xt=new HM(I,H,rt),rt.programs=ht.programs,v.capabilities=Y,v.extensions=H,v.properties=ct,v.renderLists=ft,v.shadowMap=Nt,v.state=G,v.info=rt}$();let Tt=new Jd(v,I);this.xr=Tt,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let C=H.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=H.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return D},this.setPixelRatio=function(C){C!==void 0&&(D=C,this.setSize(R,k,!1))},this.getSize=function(C){return C.set(R,k)},this.setSize=function(C,et,at=!0){if(Tt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}R=C,k=et,e.width=Math.floor(C*D),e.height=Math.floor(et*D),at===!0&&(e.style.width=C+"px",e.style.height=et+"px"),this.setViewport(0,0,C,et)},this.getDrawingBufferSize=function(C){return C.set(R*D,k*D).floor()},this.setDrawingBufferSize=function(C,et,at){R=C,k=et,D=at,e.width=Math.floor(C*at),e.height=Math.floor(et*at),this.setViewport(0,0,C,et)},this.getCurrentViewport=function(C){return C.copy(P)},this.getViewport=function(C){return C.copy(j)},this.setViewport=function(C,et,at,lt){C.isVector4?j.set(C.x,C.y,C.z,C.w):j.set(C,et,at,lt),G.viewport(P.copy(j).multiplyScalar(D).round())},this.getScissor=function(C){return C.copy(ot)},this.setScissor=function(C,et,at,lt){C.isVector4?ot.set(C.x,C.y,C.z,C.w):ot.set(C,et,at,lt),G.scissor(U.copy(ot).multiplyScalar(D).round())},this.getScissorTest=function(){return pt},this.setScissorTest=function(C){G.setScissorTest(pt=C)},this.setOpaqueSort=function(C){Z=C},this.setTransparentSort=function(C){st=C},this.getClearColor=function(C){return C.copy(Bt.getClearColor())},this.setClearColor=function(){Bt.setClearColor(...arguments)},this.getClearAlpha=function(){return Bt.getClearAlpha()},this.setClearAlpha=function(){Bt.setClearAlpha(...arguments)},this.clear=function(C=!0,et=!0,at=!0){let lt=0;if(C){let it=!1;if(A!==null){let St=A.texture.format;it=St===dl||St===fl||St===io}if(it){let St=A.texture.type,It=St===Dn||St===ri||St===Us||St===Ns||St===cl||St===hl,Ft=Bt.getClearColor(),Dt=Bt.getClearAlpha(),Ht=Ft.r,Yt=Ft.g,zt=Ft.b;It?(g[0]=Ht,g[1]=Yt,g[2]=zt,g[3]=Dt,I.clearBufferuiv(I.COLOR,0,g)):(x[0]=Ht,x[1]=Yt,x[2]=zt,x[3]=Dt,I.clearBufferiv(I.COLOR,0,x))}else lt|=I.COLOR_BUFFER_BIT}et&&(lt|=I.DEPTH_BUFFER_BIT),at&&(lt|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(lt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",At,!1),e.removeEventListener("webglcontextrestored",Ut,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),Bt.dispose(),ft.dispose(),Lt.dispose(),ct.dispose(),gt.dispose(),vt.dispose(),J.dispose(),Rt.dispose(),Kt.dispose(),ht.dispose(),Tt.dispose(),Tt.removeEventListener("sessionstart",$n),Tt.removeEventListener("sessionend",yp),ts.stop()};function At(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function Ut(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let C=rt.autoReset,et=Nt.enabled,at=Nt.autoUpdate,lt=Nt.needsUpdate,it=Nt.type;$(),rt.autoReset=C,Nt.enabled=et,Nt.autoUpdate=at,Nt.needsUpdate=lt,Nt.type=it}function bt(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function xt(C){let et=C.target;et.removeEventListener("dispose",xt),Ot(et)}function Ot(C){$t(C),ct.remove(C)}function $t(C){let et=ct.get(C).programs;et!==void 0&&(et.forEach(function(at){ht.releaseProgram(at)}),C.isShaderMaterial&&ht.releaseShaderCache(C))}this.renderBufferDirect=function(C,et,at,lt,it,St){et===null&&(et=Q);let It=it.isMesh&&it.matrixWorld.determinant()<0,Ft=Jx(C,et,at,lt,it);G.setMaterial(lt,It);let Dt=at.index,Ht=1;if(lt.wireframe===!0){if(Dt=E.getWireframeAttribute(at),Dt===void 0)return;Ht=2}let Yt=at.drawRange,zt=at.attributes.position,ee=Yt.start*Ht,pe=(Yt.start+Yt.count)*Ht;St!==null&&(ee=Math.max(ee,St.start*Ht),pe=Math.min(pe,(St.start+St.count)*Ht)),Dt!==null?(ee=Math.max(ee,0),pe=Math.min(pe,Dt.count)):zt!=null&&(ee=Math.max(ee,0),pe=Math.min(pe,zt.count));let Ce=pe-ee;if(Ce<0||Ce===1/0)return;Rt.setup(it,lt,Ft,at,Dt);let ve,me=Pt;if(Dt!==null&&(ve=L.get(Dt),me=Xt,me.setIndex(ve)),it.isMesh)lt.wireframe===!0?(G.setLineWidth(lt.wireframeLinewidth*ut()),me.setMode(I.LINES)):me.setMode(I.TRIANGLES);else if(it.isLine){let Vt=lt.linewidth;Vt===void 0&&(Vt=1),G.setLineWidth(Vt*ut()),it.isLineSegments?me.setMode(I.LINES):it.isLineLoop?me.setMode(I.LINE_LOOP):me.setMode(I.LINE_STRIP)}else it.isPoints?me.setMode(I.POINTS):it.isSprite&&me.setMode(I.TRIANGLES);if(it.isBatchedMesh)if(it._multiDrawInstances!==null)Ar("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),me.renderMultiDrawInstances(it._multiDrawStarts,it._multiDrawCounts,it._multiDrawCount,it._multiDrawInstances);else if(H.get("WEBGL_multi_draw"))me.renderMultiDraw(it._multiDrawStarts,it._multiDrawCounts,it._multiDrawCount);else{let Vt=it._multiDrawStarts,be=it._multiDrawCounts,oe=it._multiDrawCount,mn=Dt?L.get(Dt).bytesPerElement:1,Ks=ct.get(lt).currentProgram.getUniforms();for(let gn=0;gn<oe;gn++)Ks.setValue(I,"_gl_DrawID",gn),me.render(Vt[gn]/mn,be[gn])}else if(it.isInstancedMesh)me.renderInstances(ee,Ce,it.count);else if(at.isInstancedBufferGeometry){let Vt=at._maxInstanceCount!==void 0?at._maxInstanceCount:1/0,be=Math.min(at.instanceCount,Vt);me.renderInstances(ee,Ce,be)}else me.render(ee,Ce)};function xe(C,et,at){C.transparent===!0&&C.side===qe&&C.forceSinglePass===!1?(C.side=Te,C.needsUpdate=!0,sc(C,et,at),C.side=Qn,C.needsUpdate=!0,sc(C,et,at),C.side=qe):sc(C,et,at)}this.compile=function(C,et,at=null){at===null&&(at=C),m=Lt.get(at),m.init(et),y.push(m),at.traverseVisible(function(it){it.isLight&&it.layers.test(et.layers)&&(m.pushLight(it),it.castShadow&&m.pushShadow(it))}),C!==at&&C.traverseVisible(function(it){it.isLight&&it.layers.test(et.layers)&&(m.pushLight(it),it.castShadow&&m.pushShadow(it))}),m.setupLights();let lt=new Set;return C.traverse(function(it){if(!(it.isMesh||it.isPoints||it.isLine||it.isSprite))return;let St=it.material;if(St)if(Array.isArray(St))for(let It=0;It<St.length;It++){let Ft=St[It];xe(Ft,at,it),lt.add(Ft)}else xe(St,at,it),lt.add(St)}),m=y.pop(),lt},this.compileAsync=function(C,et,at=null){let lt=this.compile(C,et,at);return new Promise(it=>{function St(){if(lt.forEach(function(It){ct.get(It).currentProgram.isReady()&&lt.delete(It)}),lt.size===0){it(C);return}setTimeout(St,10)}H.get("KHR_parallel_shader_compile")!==null?St():setTimeout(St,10)})};let he=null;function hi(C){he&&he(C)}function $n(){ts.stop()}function yp(){ts.start()}let ts=new J0;ts.setAnimationLoop(hi),typeof self<"u"&&ts.setContext(self),this.setAnimationLoop=function(C){he=C,Tt.setAnimationLoop(C),C===null?ts.stop():ts.start()},Tt.addEventListener("sessionstart",$n),Tt.addEventListener("sessionend",yp),this.render=function(C,et){if(et!==void 0&&et.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),et.parent===null&&et.matrixWorldAutoUpdate===!0&&et.updateMatrixWorld(),Tt.enabled===!0&&Tt.isPresenting===!0&&(Tt.cameraAutoUpdate===!0&&Tt.updateCamera(et),et=Tt.getCamera()),C.isScene===!0&&C.onBeforeRender(v,C,et,A),m=Lt.get(C,y.length),m.init(et),y.push(m),B.multiplyMatrices(et.projectionMatrix,et.matrixWorldInverse),X.setFromProjectionMatrix(B,fn,et.reversedDepth),N=this.localClippingEnabled,K=wt.init(this.clippingPlanes,N),f=ft.get(C,_.length),f.init(),_.push(f),Tt.enabled===!0&&Tt.isPresenting===!0){let St=v.xr.getDepthSensingMesh();St!==null&&Bu(St,et,-1/0,v.sortObjects)}Bu(C,et,0,v.sortObjects),f.finish(),v.sortObjects===!0&&f.sort(Z,st),nt=Tt.enabled===!1||Tt.isPresenting===!1||Tt.hasDepthSensing()===!1,nt&&Bt.addToRenderList(f,C),this.info.render.frame++,K===!0&&wt.beginShadows();let at=m.state.shadowsArray;Nt.render(at,C,et),K===!0&&wt.endShadows(),this.info.autoReset===!0&&this.info.reset();let lt=f.opaque,it=f.transmissive;if(m.setupLights(),et.isArrayCamera){let St=et.cameras;if(it.length>0)for(let It=0,Ft=St.length;It<Ft;It++){let Dt=St[It];_p(lt,it,C,Dt)}nt&&Bt.render(C);for(let It=0,Ft=St.length;It<Ft;It++){let Dt=St[It];vp(f,C,Dt,Dt.viewport)}}else it.length>0&&_p(lt,it,C,et),nt&&Bt.render(C),vp(f,C,et);A!==null&&S===0&&(dt.updateMultisampleRenderTarget(A),dt.updateRenderTargetMipmap(A)),C.isScene===!0&&C.onAfterRender(v,C,et),Rt.resetDefaultState(),b=-1,T=null,y.pop(),y.length>0?(m=y[y.length-1],K===!0&&wt.setGlobalState(v.clippingPlanes,m.state.camera)):m=null,_.pop(),_.length>0?f=_[_.length-1]:f=null};function Bu(C,et,at,lt){if(C.visible===!1)return;if(C.layers.test(et.layers)){if(C.isGroup)at=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(et);else if(C.isLight)m.pushLight(C),C.castShadow&&m.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||X.intersectsSprite(C)){lt&&O.setFromMatrixPosition(C.matrixWorld).applyMatrix4(B);let It=J.update(C),Ft=C.material;Ft.visible&&f.push(C,It,Ft,at,O.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||X.intersectsObject(C))){let It=J.update(C),Ft=C.material;if(lt&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),O.copy(C.boundingSphere.center)):(It.boundingSphere===null&&It.computeBoundingSphere(),O.copy(It.boundingSphere.center)),O.applyMatrix4(C.matrixWorld).applyMatrix4(B)),Array.isArray(Ft)){let Dt=It.groups;for(let Ht=0,Yt=Dt.length;Ht<Yt;Ht++){let zt=Dt[Ht],ee=Ft[zt.materialIndex];ee&&ee.visible&&f.push(C,It,ee,at,O.z,zt)}}else Ft.visible&&f.push(C,It,Ft,at,O.z,null)}}let St=C.children;for(let It=0,Ft=St.length;It<Ft;It++)Bu(St[It],et,at,lt)}function vp(C,et,at,lt){let it=C.opaque,St=C.transmissive,It=C.transparent;m.setupLightsView(at),K===!0&&wt.setGlobalState(v.clippingPlanes,at),lt&&G.viewport(P.copy(lt)),it.length>0&&ic(it,et,at),St.length>0&&ic(St,et,at),It.length>0&&ic(It,et,at),G.buffers.depth.setTest(!0),G.buffers.depth.setMask(!0),G.buffers.color.setMask(!0),G.setPolygonOffset(!1)}function _p(C,et,at,lt){if((at.isScene===!0?at.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[lt.id]===void 0&&(m.state.transmissionRenderTarget[lt.id]=new bn(1,1,{generateMipmaps:!0,type:H.has("EXT_color_buffer_half_float")||H.has("EXT_color_buffer_float")?Fs:Dn,minFilter:tn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ie.workingColorSpace}));let St=m.state.transmissionRenderTarget[lt.id],It=lt.viewport||P;St.setSize(It.z*v.transmissionResolutionScale,It.w*v.transmissionResolutionScale);let Ft=v.getRenderTarget(),Dt=v.getActiveCubeFace(),Ht=v.getActiveMipmapLevel();v.setRenderTarget(St),v.getClearColor(W),z=v.getClearAlpha(),z<1&&v.setClearColor(16777215,.5),v.clear(),nt&&Bt.render(at);let Yt=v.toneMapping;v.toneMapping=ii;let zt=lt.viewport;if(lt.viewport!==void 0&&(lt.viewport=void 0),m.setupLightsView(lt),K===!0&&wt.setGlobalState(v.clippingPlanes,lt),ic(C,at,lt),dt.updateMultisampleRenderTarget(St),dt.updateRenderTargetMipmap(St),H.has("WEBGL_multisampled_render_to_texture")===!1){let ee=!1;for(let pe=0,Ce=et.length;pe<Ce;pe++){let ve=et[pe],me=ve.object,Vt=ve.geometry,be=ve.material,oe=ve.group;if(be.side===qe&&me.layers.test(lt.layers)){let mn=be.side;be.side=Te,be.needsUpdate=!0,Mp(me,at,lt,Vt,be,oe),be.side=mn,be.needsUpdate=!0,ee=!0}}ee===!0&&(dt.updateMultisampleRenderTarget(St),dt.updateRenderTargetMipmap(St))}v.setRenderTarget(Ft,Dt,Ht),v.setClearColor(W,z),zt!==void 0&&(lt.viewport=zt),v.toneMapping=Yt}function ic(C,et,at){let lt=et.isScene===!0?et.overrideMaterial:null;for(let it=0,St=C.length;it<St;it++){let It=C[it],Ft=It.object,Dt=It.geometry,Ht=It.group,Yt=It.material;Yt.allowOverride===!0&&lt!==null&&(Yt=lt),Ft.layers.test(at.layers)&&Mp(Ft,et,at,Dt,Yt,Ht)}}function Mp(C,et,at,lt,it,St){C.onBeforeRender(v,et,at,lt,it,St),C.modelViewMatrix.multiplyMatrices(at.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),it.onBeforeRender(v,et,at,lt,C,St),it.transparent===!0&&it.side===qe&&it.forceSinglePass===!1?(it.side=Te,it.needsUpdate=!0,v.renderBufferDirect(at,et,lt,it,C,St),it.side=Qn,it.needsUpdate=!0,v.renderBufferDirect(at,et,lt,it,C,St),it.side=qe):v.renderBufferDirect(at,et,lt,it,C,St),C.onAfterRender(v,et,at,lt,it,St)}function sc(C,et,at){et.isScene!==!0&&(et=Q);let lt=ct.get(C),it=m.state.lights,St=m.state.shadowsArray,It=it.state.version,Ft=ht.getParameters(C,it.state,St,et,at),Dt=ht.getProgramCacheKey(Ft),Ht=lt.programs;lt.environment=C.isMeshStandardMaterial?et.environment:null,lt.fog=et.fog,lt.envMap=(C.isMeshStandardMaterial?vt:gt).get(C.envMap||lt.environment),lt.envMapRotation=lt.environment!==null&&C.envMap===null?et.environmentRotation:C.envMapRotation,Ht===void 0&&(C.addEventListener("dispose",xt),Ht=new Map,lt.programs=Ht);let Yt=Ht.get(Dt);if(Yt!==void 0){if(lt.currentProgram===Yt&&lt.lightsStateVersion===It)return Sp(C,Ft),Yt}else Ft.uniforms=ht.getUniforms(C),C.onBeforeCompile(Ft,v),Yt=ht.acquireProgram(Ft,Dt),Ht.set(Dt,Yt),lt.uniforms=Ft.uniforms;let zt=lt.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(zt.clippingPlanes=wt.uniform),Sp(C,Ft),lt.needsLights=jx(C),lt.lightsStateVersion=It,lt.needsLights&&(zt.ambientLightColor.value=it.state.ambient,zt.lightProbe.value=it.state.probe,zt.directionalLights.value=it.state.directional,zt.directionalLightShadows.value=it.state.directionalShadow,zt.spotLights.value=it.state.spot,zt.spotLightShadows.value=it.state.spotShadow,zt.rectAreaLights.value=it.state.rectArea,zt.ltc_1.value=it.state.rectAreaLTC1,zt.ltc_2.value=it.state.rectAreaLTC2,zt.pointLights.value=it.state.point,zt.pointLightShadows.value=it.state.pointShadow,zt.hemisphereLights.value=it.state.hemi,zt.directionalShadowMap.value=it.state.directionalShadowMap,zt.directionalShadowMatrix.value=it.state.directionalShadowMatrix,zt.spotShadowMap.value=it.state.spotShadowMap,zt.spotLightMatrix.value=it.state.spotLightMatrix,zt.spotLightMap.value=it.state.spotLightMap,zt.pointShadowMap.value=it.state.pointShadowMap,zt.pointShadowMatrix.value=it.state.pointShadowMatrix),lt.currentProgram=Yt,lt.uniformsList=null,Yt}function bp(C){if(C.uniformsList===null){let et=C.currentProgram.getUniforms();C.uniformsList=uo.seqWithValue(et.seq,C.uniforms)}return C.uniformsList}function Sp(C,et){let at=ct.get(C);at.outputColorSpace=et.outputColorSpace,at.batching=et.batching,at.batchingColor=et.batchingColor,at.instancing=et.instancing,at.instancingColor=et.instancingColor,at.instancingMorph=et.instancingMorph,at.skinning=et.skinning,at.morphTargets=et.morphTargets,at.morphNormals=et.morphNormals,at.morphColors=et.morphColors,at.morphTargetsCount=et.morphTargetsCount,at.numClippingPlanes=et.numClippingPlanes,at.numIntersection=et.numClipIntersection,at.vertexAlphas=et.vertexAlphas,at.vertexTangents=et.vertexTangents,at.toneMapping=et.toneMapping}function Jx(C,et,at,lt,it){et.isScene!==!0&&(et=Q),dt.resetTextureUnits();let St=et.fog,It=lt.isMeshStandardMaterial?et.environment:null,Ft=A===null?v.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:ki,Dt=(lt.isMeshStandardMaterial?vt:gt).get(lt.envMap||It),Ht=lt.vertexColors===!0&&!!at.attributes.color&&at.attributes.color.itemSize===4,Yt=!!at.attributes.tangent&&(!!lt.normalMap||lt.anisotropy>0),zt=!!at.morphAttributes.position,ee=!!at.morphAttributes.normal,pe=!!at.morphAttributes.color,Ce=ii;lt.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Ce=v.toneMapping);let ve=at.morphAttributes.position||at.morphAttributes.normal||at.morphAttributes.color,me=ve!==void 0?ve.length:0,Vt=ct.get(lt),be=m.state.lights;if(K===!0&&(N===!0||C!==T)){let nn=C===T&&lt.id===b;wt.setState(lt,C,nn)}let oe=!1;lt.version===Vt.__version?(Vt.needsLights&&Vt.lightsStateVersion!==be.state.version||Vt.outputColorSpace!==Ft||it.isBatchedMesh&&Vt.batching===!1||!it.isBatchedMesh&&Vt.batching===!0||it.isBatchedMesh&&Vt.batchingColor===!0&&it.colorTexture===null||it.isBatchedMesh&&Vt.batchingColor===!1&&it.colorTexture!==null||it.isInstancedMesh&&Vt.instancing===!1||!it.isInstancedMesh&&Vt.instancing===!0||it.isSkinnedMesh&&Vt.skinning===!1||!it.isSkinnedMesh&&Vt.skinning===!0||it.isInstancedMesh&&Vt.instancingColor===!0&&it.instanceColor===null||it.isInstancedMesh&&Vt.instancingColor===!1&&it.instanceColor!==null||it.isInstancedMesh&&Vt.instancingMorph===!0&&it.morphTexture===null||it.isInstancedMesh&&Vt.instancingMorph===!1&&it.morphTexture!==null||Vt.envMap!==Dt||lt.fog===!0&&Vt.fog!==St||Vt.numClippingPlanes!==void 0&&(Vt.numClippingPlanes!==wt.numPlanes||Vt.numIntersection!==wt.numIntersection)||Vt.vertexAlphas!==Ht||Vt.vertexTangents!==Yt||Vt.morphTargets!==zt||Vt.morphNormals!==ee||Vt.morphColors!==pe||Vt.toneMapping!==Ce||Vt.morphTargetsCount!==me)&&(oe=!0):(oe=!0,Vt.__version=lt.version);let mn=Vt.currentProgram;oe===!0&&(mn=sc(lt,et,it));let Ks=!1,gn=!1,Mo=!1,Se=mn.getUniforms(),An=Vt.uniforms;if(G.useProgram(mn.program)&&(Ks=!0,gn=!0,Mo=!0),lt.id!==b&&(b=lt.id,gn=!0),Ks||T!==C){G.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Se.setValue(I,"projectionMatrix",C.projectionMatrix),Se.setValue(I,"viewMatrix",C.matrixWorldInverse);let cn=Se.map.cameraPosition;cn!==void 0&&cn.setValue(I,q.setFromMatrixPosition(C.matrixWorld)),Y.logarithmicDepthBuffer&&Se.setValue(I,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(lt.isMeshPhongMaterial||lt.isMeshToonMaterial||lt.isMeshLambertMaterial||lt.isMeshBasicMaterial||lt.isMeshStandardMaterial||lt.isShaderMaterial)&&Se.setValue(I,"isOrthographic",C.isOrthographicCamera===!0),T!==C&&(T=C,gn=!0,Mo=!0)}if(it.isSkinnedMesh){Se.setOptional(I,it,"bindMatrix"),Se.setOptional(I,it,"bindMatrixInverse");let nn=it.skeleton;nn&&(nn.boneTexture===null&&nn.computeBoneTexture(),Se.setValue(I,"boneTexture",nn.boneTexture,dt))}it.isBatchedMesh&&(Se.setOptional(I,it,"batchingTexture"),Se.setValue(I,"batchingTexture",it._matricesTexture,dt),Se.setOptional(I,it,"batchingIdTexture"),Se.setValue(I,"batchingIdTexture",it._indirectTexture,dt),Se.setOptional(I,it,"batchingColorTexture"),it._colorsTexture!==null&&Se.setValue(I,"batchingColorTexture",it._colorsTexture,dt));let En=at.morphAttributes;if((En.position!==void 0||En.normal!==void 0||En.color!==void 0)&&Mt.update(it,at,mn),(gn||Vt.receiveShadow!==it.receiveShadow)&&(Vt.receiveShadow=it.receiveShadow,Se.setValue(I,"receiveShadow",it.receiveShadow)),lt.isMeshGouraudMaterial&&lt.envMap!==null&&(An.envMap.value=Dt,An.flipEnvMap.value=Dt.isCubeTexture&&Dt.isRenderTargetTexture===!1?-1:1),lt.isMeshStandardMaterial&&lt.envMap===null&&et.environment!==null&&(An.envMapIntensity.value=et.environmentIntensity),gn&&(Se.setValue(I,"toneMappingExposure",v.toneMappingExposure),Vt.needsLights&&Kx(An,Mo),St&&lt.fog===!0&&yt.refreshFogUniforms(An,St),yt.refreshMaterialUniforms(An,lt,D,k,m.state.transmissionRenderTarget[C.id]),uo.upload(I,bp(Vt),An,dt)),lt.isShaderMaterial&&lt.uniformsNeedUpdate===!0&&(uo.upload(I,bp(Vt),An,dt),lt.uniformsNeedUpdate=!1),lt.isSpriteMaterial&&Se.setValue(I,"center",it.center),Se.setValue(I,"modelViewMatrix",it.modelViewMatrix),Se.setValue(I,"normalMatrix",it.normalMatrix),Se.setValue(I,"modelMatrix",it.matrixWorld),lt.isShaderMaterial||lt.isRawShaderMaterial){let nn=lt.uniformsGroups;for(let cn=0,Ou=nn.length;cn<Ou;cn++){let es=nn[cn];Kt.update(es,mn),Kt.bind(es,mn)}}return mn}function Kx(C,et){C.ambientLightColor.needsUpdate=et,C.lightProbe.needsUpdate=et,C.directionalLights.needsUpdate=et,C.directionalLightShadows.needsUpdate=et,C.pointLights.needsUpdate=et,C.pointLightShadows.needsUpdate=et,C.spotLights.needsUpdate=et,C.spotLightShadows.needsUpdate=et,C.rectAreaLights.needsUpdate=et,C.hemisphereLights.needsUpdate=et}function jx(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(C,et,at){let lt=ct.get(C);lt.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,lt.__autoAllocateDepthBuffer===!1&&(lt.__useRenderToTexture=!1),ct.get(C.texture).__webglTexture=et,ct.get(C.depthTexture).__webglTexture=lt.__autoAllocateDepthBuffer?void 0:at,lt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,et){let at=ct.get(C);at.__webglFramebuffer=et,at.__useDefaultFramebuffer=et===void 0};let Qx=I.createFramebuffer();this.setRenderTarget=function(C,et=0,at=0){A=C,w=et,S=at;let lt=!0,it=null,St=!1,It=!1;if(C){let Dt=ct.get(C);if(Dt.__useDefaultFramebuffer!==void 0)G.bindFramebuffer(I.FRAMEBUFFER,null),lt=!1;else if(Dt.__webglFramebuffer===void 0)dt.setupRenderTarget(C);else if(Dt.__hasExternalTextures)dt.rebindTextures(C,ct.get(C.texture).__webglTexture,ct.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let zt=C.depthTexture;if(Dt.__boundDepthTexture!==zt){if(zt!==null&&ct.has(zt)&&(C.width!==zt.image.width||C.height!==zt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");dt.setupDepthRenderbuffer(C)}}let Ht=C.texture;(Ht.isData3DTexture||Ht.isDataArrayTexture||Ht.isCompressedArrayTexture)&&(It=!0);let Yt=ct.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Yt[et])?it=Yt[et][at]:it=Yt[et],St=!0):C.samples>0&&dt.useMultisampledRTT(C)===!1?it=ct.get(C).__webglMultisampledFramebuffer:Array.isArray(Yt)?it=Yt[at]:it=Yt,P.copy(C.viewport),U.copy(C.scissor),V=C.scissorTest}else P.copy(j).multiplyScalar(D).floor(),U.copy(ot).multiplyScalar(D).floor(),V=pt;if(at!==0&&(it=Qx),G.bindFramebuffer(I.FRAMEBUFFER,it)&&lt&&G.drawBuffers(C,it),G.viewport(P),G.scissor(U),G.setScissorTest(V),St){let Dt=ct.get(C.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+et,Dt.__webglTexture,at)}else if(It){let Dt=et;for(let Ht=0;Ht<C.textures.length;Ht++){let Yt=ct.get(C.textures[Ht]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Ht,Yt.__webglTexture,at,Dt)}}else if(C!==null&&at!==0){let Dt=ct.get(C.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Dt.__webglTexture,at)}b=-1},this.readRenderTargetPixels=function(C,et,at,lt,it,St,It,Ft=0){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Dt=ct.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&It!==void 0&&(Dt=Dt[It]),Dt){G.bindFramebuffer(I.FRAMEBUFFER,Dt);try{let Ht=C.textures[Ft],Yt=Ht.format,zt=Ht.type;if(!Y.textureFormatReadable(Yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Y.textureTypeReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}et>=0&&et<=C.width-lt&&at>=0&&at<=C.height-it&&(C.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Ft),I.readPixels(et,at,lt,it,kt.convert(Yt),kt.convert(zt),St))}finally{let Ht=A!==null?ct.get(A).__webglFramebuffer:null;G.bindFramebuffer(I.FRAMEBUFFER,Ht)}}},this.readRenderTargetPixelsAsync=async function(C,et,at,lt,it,St,It,Ft=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Dt=ct.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&It!==void 0&&(Dt=Dt[It]),Dt)if(et>=0&&et<=C.width-lt&&at>=0&&at<=C.height-it){G.bindFramebuffer(I.FRAMEBUFFER,Dt);let Ht=C.textures[Ft],Yt=Ht.format,zt=Ht.type;if(!Y.textureFormatReadable(Yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Y.textureTypeReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ee=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,ee),I.bufferData(I.PIXEL_PACK_BUFFER,St.byteLength,I.STREAM_READ),C.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Ft),I.readPixels(et,at,lt,it,kt.convert(Yt),kt.convert(zt),0);let pe=A!==null?ct.get(A).__webglFramebuffer:null;G.bindFramebuffer(I.FRAMEBUFFER,pe);let Ce=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await x0(I,Ce,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,ee),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,St),I.deleteBuffer(ee),I.deleteSync(Ce),St}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,et=null,at=0){let lt=Math.pow(2,-at),it=Math.floor(C.image.width*lt),St=Math.floor(C.image.height*lt),It=et!==null?et.x:0,Ft=et!==null?et.y:0;dt.setTexture2D(C,0),I.copyTexSubImage2D(I.TEXTURE_2D,at,0,0,It,Ft,it,St),G.unbindTexture()};let ty=I.createFramebuffer(),ey=I.createFramebuffer();this.copyTextureToTexture=function(C,et,at=null,lt=null,it=0,St=null){St===null&&(it!==0?(Ar("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),St=it,it=0):St=0);let It,Ft,Dt,Ht,Yt,zt,ee,pe,Ce,ve=C.isCompressedTexture?C.mipmaps[St]:C.image;if(at!==null)It=at.max.x-at.min.x,Ft=at.max.y-at.min.y,Dt=at.isBox3?at.max.z-at.min.z:1,Ht=at.min.x,Yt=at.min.y,zt=at.isBox3?at.min.z:0;else{let En=Math.pow(2,-it);It=Math.floor(ve.width*En),Ft=Math.floor(ve.height*En),C.isDataArrayTexture?Dt=ve.depth:C.isData3DTexture?Dt=Math.floor(ve.depth*En):Dt=1,Ht=0,Yt=0,zt=0}lt!==null?(ee=lt.x,pe=lt.y,Ce=lt.z):(ee=0,pe=0,Ce=0);let me=kt.convert(et.format),Vt=kt.convert(et.type),be;et.isData3DTexture?(dt.setTexture3D(et,0),be=I.TEXTURE_3D):et.isDataArrayTexture||et.isCompressedArrayTexture?(dt.setTexture2DArray(et,0),be=I.TEXTURE_2D_ARRAY):(dt.setTexture2D(et,0),be=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,et.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,et.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,et.unpackAlignment);let oe=I.getParameter(I.UNPACK_ROW_LENGTH),mn=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Ks=I.getParameter(I.UNPACK_SKIP_PIXELS),gn=I.getParameter(I.UNPACK_SKIP_ROWS),Mo=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,ve.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ve.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Ht),I.pixelStorei(I.UNPACK_SKIP_ROWS,Yt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,zt);let Se=C.isDataArrayTexture||C.isData3DTexture,An=et.isDataArrayTexture||et.isData3DTexture;if(C.isDepthTexture){let En=ct.get(C),nn=ct.get(et),cn=ct.get(En.__renderTarget),Ou=ct.get(nn.__renderTarget);G.bindFramebuffer(I.READ_FRAMEBUFFER,cn.__webglFramebuffer),G.bindFramebuffer(I.DRAW_FRAMEBUFFER,Ou.__webglFramebuffer);for(let es=0;es<Dt;es++)Se&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ct.get(C).__webglTexture,it,zt+es),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ct.get(et).__webglTexture,St,Ce+es)),I.blitFramebuffer(Ht,Yt,It,Ft,ee,pe,It,Ft,I.DEPTH_BUFFER_BIT,I.NEAREST);G.bindFramebuffer(I.READ_FRAMEBUFFER,null),G.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(it!==0||C.isRenderTargetTexture||ct.has(C)){let En=ct.get(C),nn=ct.get(et);G.bindFramebuffer(I.READ_FRAMEBUFFER,ty),G.bindFramebuffer(I.DRAW_FRAMEBUFFER,ey);for(let cn=0;cn<Dt;cn++)Se?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,En.__webglTexture,it,zt+cn):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,En.__webglTexture,it),An?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,nn.__webglTexture,St,Ce+cn):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,nn.__webglTexture,St),it!==0?I.blitFramebuffer(Ht,Yt,It,Ft,ee,pe,It,Ft,I.COLOR_BUFFER_BIT,I.NEAREST):An?I.copyTexSubImage3D(be,St,ee,pe,Ce+cn,Ht,Yt,It,Ft):I.copyTexSubImage2D(be,St,ee,pe,Ht,Yt,It,Ft);G.bindFramebuffer(I.READ_FRAMEBUFFER,null),G.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else An?C.isDataTexture||C.isData3DTexture?I.texSubImage3D(be,St,ee,pe,Ce,It,Ft,Dt,me,Vt,ve.data):et.isCompressedArrayTexture?I.compressedTexSubImage3D(be,St,ee,pe,Ce,It,Ft,Dt,me,ve.data):I.texSubImage3D(be,St,ee,pe,Ce,It,Ft,Dt,me,Vt,ve):C.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,St,ee,pe,It,Ft,me,Vt,ve.data):C.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,St,ee,pe,ve.width,ve.height,me,ve.data):I.texSubImage2D(I.TEXTURE_2D,St,ee,pe,It,Ft,me,Vt,ve);I.pixelStorei(I.UNPACK_ROW_LENGTH,oe),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,mn),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Ks),I.pixelStorei(I.UNPACK_SKIP_ROWS,gn),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Mo),St===0&&et.generateMipmaps&&I.generateMipmap(be),G.unbindTexture()},this.initRenderTarget=function(C){ct.get(C).__webglFramebuffer===void 0&&dt.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?dt.setTextureCube(C,0):C.isData3DTexture?dt.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?dt.setTexture2DArray(C,0):dt.setTexture2D(C,0),G.unbindTexture()},this.resetState=function(){w=0,S=0,A=null,G.reset(),Rt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ie._getDrawingBufferColorSpace(t),e.unpackColorSpace=ie._getUnpackColorSpace()}};function ng(s){let t=s.grid,e=s.values.length,n=s.values[0].length,i=new Float32Array(e*n);s.values.forEach((c,h)=>c.forEach((u,d)=>i[h*n+d]=u/10));let r=(c,h)=>i[Math.min(e-1,Math.max(0,h))*n+Math.min(n-1,Math.max(0,c))];function o(c,h){let u=(c-t.west)/t.step,d=(t.north-h)/t.step,p=Math.floor(u),g=Math.floor(d),x=u-p,f=d-g,m=r(p,g),_=r(p+1,g),y=r(p,g+1),v=r(p+1,g+1);return m*(1-x)*(1-f)+_*x*(1-f)+y*(1-x)*f+v*x*f}function a(c,h){let u=(c-t.west)/t.step,d=(h-t.north)/t.step,p=Math.floor(u),g=Math.floor(d),x=u-p,f=d-g,m=-g,_=r(p,m),y=r(p+1,m),v=r(p,m-1),M=r(p+1,m-1);return x>=f?_+x*(y-_)+f*(M-y):_+f*(v-_)+x*(M-v)}let l={west:t.west,north:t.north,east:t.west+(n-1)*t.step,south:t.north-(e-1)*t.step};return{height:o,surface:a,step:t.step,west:t.west,north:t.north,bounds:l,min:s.min_ft,max:s.max_ft}}var Ji=(s,t)=>[Math.floor(s/1e3),Math.floor(t/1e3)],Ki=(s,t)=>s+"_"+t;function ql(s,t,e){let n=[],[i,r]=Ji(s-e,t-e),[o,a]=Ji(s+e,t+e);for(let l=i;l<=o;l++)for(let c=r;c<=a;c++){let h=Math.max(l*1e3-s,0,s-(l+1)*1e3),u=Math.max(c*1e3-t,0,t-(c+1)*1e3),d=Math.hypot(h,u);d<=e&&n.push({i:l,j:c,key:Ki(l,c),d})}return n.sort((l,c)=>l.d-c.d||l.i-c.i||l.j-c.j)}var SS=["illustrated","geometry"];function jd(s,t,e,n={place:"medford-square",heading_deg:0}){let i=new URLSearchParams(String(s||"").replace(/^\?/,"")),r=SS.includes(i.get("mode"))?i.get("mode"):"illustrated",o=i.get("city")!=="0",a=String(t||"").replace(/^#/,"").split(",").map(Number),l=e.find(u=>u.key===n.place)||e[0],c={x:l.point[0]/10,y:l.point[1]/10,heading:n.heading_deg||0,place:l.key},h=e.find(u=>"#"+u.key===t);return h?c={x:h.point[0]/10,y:h.point[1]/10,heading:0,place:h.key}:a.length>=2&&a.slice(0,2).every(Number.isFinite)&&(c={x:a[0],y:a[1],heading:Number.isFinite(a[2])?(a[2]%360+360)%360:0,place:null}),{mode:r,city:o,...c}}function ig(s){let t=new URLSearchParams;s.mode!=="illustrated"&&t.set("mode",s.mode),s.city||t.set("city","0");let e=t.toString(),n=(Math.round(s.heading)%360+360)%360;return(e?"?"+e:"")+"#"+s.x.toFixed(1)+","+s.y.toFixed(1)+","+n}function sg(s,t,e){let n=!1;for(let i of e)for(let r=0,o=i.length-2;r<i.length;o=r,r+=2){let a=i[r],l=i[r+1],c=i[o],h=i[o+1];l>t!=h>t&&s<(c-a)*(t-l)/(h-l)+a&&(n=!n)}return n}function rg(s,t,e){return s.p.filter(n=>n[3].some(i=>sg(t,e,i)))}function og(s){let t=s.trim().split(/\r?\n/),e=t[0].split(","),n=e.indexOf("source_row"),i=e.indexOf("height_ft"),r=e.indexOf("struct_id"),o=new Map;for(let a=1;a<t.length;a++){let l=t[a].split(",");l[i]!==""&&Number(l[i])>0&&o.set(Number(l[n]),{ft:Number(l[i]),struct:l[r]})}return o}function ag(s){let t=s.fields,e=s.strings,n=c=>t.indexOf(c),[i,r,o,a,l]=["OBJECTID","east","north","Common_Name","Diameter_at_Breast_Height"].map(n);return s.trees.map(c=>{let h=c[a]==null?"":e[c[a]],u=/^vacant site/i.test(h)?"vacant":/^stump/i.test(h)?"stump":"tree";return{id:c[i],x:c[r]/10,y:c[o]/10,name:h,kind:u,dbh:l>=0&&c[l]>0?c[l]:0}})}function ji(s,t,e){for(let n of s){let i=1/0,r=1/0,o=-1/0,a=-1/0,l=typeof n.g[0]=="number"?[n.g]:n.g;for(let p of l)for(let g=0;g<p.length;g+=2)p[g]<i&&(i=p[g]),p[g]>o&&(o=p[g]),p[g+1]<r&&(r=p[g+1]),p[g+1]>a&&(a=p[g+1]);let[c,h]=Ji(i/10,r/10),[u,d]=Ji(o/10,a/10);for(let p=c;p<=u;p++)for(let g=h;g<=d;g++){let x=Ki(p,g);t.has(x)||t.set(x,[]),t.get(x).push({layer:e,f:n})}}return t}function Yl(s){if(!s.length)return{frames:0,median:null,p95:null};let t=[...s].sort((n,i)=>n-i),e=n=>t[Math.min(t.length-1,Math.floor(n*t.length))];return{frames:t.length,median:+e(.5).toFixed(2),p95:+e(.95).toFixed(2)}}function po(s,t,e,n){let i=s*10,r=t*10,o=e*10;for(let a of n){let l=a.bbox;if(!(s<l[0]-e||s>l[2]+e||t<l[1]-e||t>l[3]+e))for(let c of a.rings){if(sg(i,r,c))return a;for(let h of c)for(let u=0,d=h.length-2;u<h.length;d=u,u+=2){let p=h[d],g=h[d+1],x=h[u]-p,f=h[u+1]-g,m=Math.max(0,Math.min(1,((i-p)*x+(r-g)*f)/(x*x+f*f||1)));if(Math.hypot(p+m*x-i,g+m*f-r)<o)return a}}}return null}function lg(s,t,e,n,i,r){return po(s,t,i,r)?[s+e,t+n]:po(s+e,t+n,i,r)?po(s+e,t,i,r)?po(s,t+n,i,r)?[s,t]:[s,t+n]:[s+e,t]:[s+e,t+n]}var Qd={MassGIS:"MassGIS structures and parcels",City:"City of Medford GIS (reuse terms unconfirmed)",OSM:"(c) OpenStreetMap contributors",MBTA:"MBTA schedule feed (approximate)",USGS:"USGS 3DEP terrain"},cg={motorway:44,trunk:40,primary:40,secondary:34,tertiary:30,unclassified:24,residential:24,living_street:20,service:12,track:10,busway:12};function ai(s){let t=parseFloat(s.width);if(Number.isFinite(t)&&t>2&&t<40)return t*3.2808;let e=String(s.highway||"").replace(/_link$/,"");return cg[e]||0}var wS=s=>s.tags&&cg[String(s.tags.highway||"").replace(/_link$/,"")]!==void 0&&!/^(proposed|construction)$/.test(s.tags.highway),TS=s=>s.kind==="tree",AS=s=>s.kind!=="tree",ES={name:"geometry",background:"#e4e6e8",ground:"#d7d4ca",groundSource:"USGS",passes:[{layer:"osm:parks",kind:"fill",color:"#f6d3b0",source:"OSM"},{layer:"city:parks-rec",kind:"outline",color:"#2f8f8a",width:1.5,source:"City"},{layer:"city:open-space",kind:"outline",color:"#2f8f8a",width:1.5,source:"City"},{layer:"city:cemeteries",kind:"outline",color:"#2f8f8a",width:1.5,source:"City"},{layer:"city:recreation",kind:"outline",color:"#3aa39d",width:1,source:"City"},{layer:"osm:water",kind:"fill",color:"#f2b98a",source:"OSM"},{layer:"city:ponds",kind:"fill",color:"#7cbfc0",source:"City"},{layer:"city:mystic-river",kind:"fill",color:"#7cbfc0",source:"City"},{layer:"city:streams",kind:"line",color:"#4fa7a8",width:3,source:"City"},{layer:"city:driveways",kind:"fill",color:"#a9d4d0",source:"City"},{layer:"city:sidewalks",kind:"fill",color:"#6fbab4",source:"City"},{layer:"city:bridges",kind:"fill",color:"#0d4f6b88",source:"City"},{layer:"city:bridges",kind:"outline",color:"#0d4f6b",width:2.5,source:"City"},{layer:"city:trails",kind:"line",color:"#2f8f8a",width:1.5,dash:[6,4],source:"City"},{layer:"city:asphalt-paint",kind:"line",color:"#0e5652",width:1,source:"City"},{layer:"massgis:parcels",kind:"lot",color:"#3f4f73",width:.9,source:"MassGIS"},{layer:"osm:paths",kind:"line",color:"#e9a15c",width:1.2,source:"OSM"},{layer:"osm:sidewalks",kind:"line",color:"#e48a3a",width:1.6,source:"OSM"},{layer:"osm:water-line",kind:"line",color:"#f2b98a",width:3,source:"OSM"},{layer:"osm:streets",kind:"line",color:"#c8571a",width:2.2,source:"OSM"},{layer:"osm:crossings-line",kind:"line",color:"#a83c0c",width:1.4,source:"OSM"},{layer:"mbta:bus",kind:"line",color:"#a479c2",width:1.6,source:"MBTA"},{layer:"mbta:rail",kind:"line",color:"#6d2f94",width:3.5,source:"MBTA"},{layer:"mbta:stops",kind:"dot",color:"#6d2f94",radius:2.5,source:"MBTA"},{layer:"osm:crossings",kind:"dot",color:"#a83c0c",radius:2,source:"OSM"},{layer:"osm:signals",kind:"dot",color:"#6e1f00",radius:3,source:"OSM"},{layer:"city:trees",kind:"dot",color:"#0b4a47",radius:1.6,filter:TS,source:"City"},{layer:"city:trees",kind:"ring",color:"#0b4a47",radius:1.6,width:.5,filter:AS,source:"City"}],building:{wall:"#c5cad4",roof:"#a3abba",slab:"#efebe0",slabRoof:"#f4f1e8",slabEdge:"#4b4336"},fog:[900,2100],light:{hemi:2.2,sun:1.6}},CS={name:"illustrated",background:"#bcd3e2",ground:"#a8b68c",groundIllustration:"ground colour",passes:[{layer:"osm:parks",kind:"fill",color:"#93ad72",source:"OSM",illustration:"park colour"},{layer:"city:parks-rec",kind:"fill",color:"#93ad72",source:"City",illustration:"park colour"},{layer:"city:open-space",kind:"fill",color:"#8ea86e",source:"City",illustration:"park colour"},{layer:"city:cemeteries",kind:"fill",color:"#9bb27c",source:"City",illustration:"park colour"},{layer:"city:recreation",kind:"fill",color:"#a5b98b",source:"City",illustration:"field colour"},{layer:"osm:water",kind:"fill",color:"#7fa9c2",source:"OSM",illustration:"water colour"},{layer:"city:ponds",kind:"fill",color:"#7fa9c2",source:"City",illustration:"water colour"},{layer:"city:mystic-river",kind:"fill",color:"#7fa9c2",source:"City",illustration:"water colour"},{layer:"city:streams",kind:"line",color:"#7fa9c2",width:4,source:"City",illustration:"water colour"},{layer:"osm:water-line",kind:"line",color:"#7fa9c2",width:4,source:"OSM",illustration:"water colour"},{layer:"osm:streets",kind:"road",color:"#6c6e72",filter:wS,source:"OSM",illustration:"street width (class default where OpenStreetMap maps none)"},{layer:"city:driveways",kind:"fill",color:"#9c9890",source:"City",illustration:"paving colour"},{layer:"city:sidewalks",kind:"fill",color:"#cfcbc2",raise:.5,source:"City",illustration:"paving colour and kerb height"},{layer:"osm:sidewalks",kind:"line",color:"#cfcbc2",width:5,source:"OSM",illustration:"sidewalk width"},{layer:"osm:paths",kind:"line",color:"#c9b99a",width:4,source:"OSM",illustration:"path width"},{layer:"city:bridges",kind:"fill",color:"#8d8a84",source:"City",illustration:"deck colour"},{layer:"city:bridges",kind:"outline",color:"#0d4f6b",width:2,source:"City"},{layer:"city:trails",kind:"line",color:"#b9a67f",width:3,source:"City",illustration:"trail width"},{layer:"osm:crossings-line",kind:"line",color:"#e9e5da",width:6,source:"OSM",illustration:"crossing width"},{layer:"city:asphalt-paint",kind:"line",color:"#f4f1e6",width:1,source:"City"},{layer:"massgis:parcels",kind:"lot",color:"#4a5a7a55",width:.6,source:"MassGIS"},{layer:"mbta:bus",kind:"line",color:"#a479c288",width:.8,source:"MBTA"},{layer:"mbta:rail",kind:"line",color:"#6d2f94",width:3,source:"MBTA"},{layer:"mbta:stops",kind:"dot",color:"#6d2f94",radius:2,source:"MBTA"},{layer:"osm:crossings",kind:"dot",color:"#f4f1e6",radius:2,source:"OSM"},{layer:"osm:signals",kind:"dot",color:"#3b3b3b",radius:2.5,source:"OSM"}],building:{walls:["#d9ccb6","#cbb79c","#bba78f","#e2d8c6","#aaa59b","#c08a68","#d3c2a3","#b9b2a4"],roof:"#77706a",edge:"#5e5750",slab:"#efebe0",slabRoof:"#f4f1e8",slabEdge:"#4b4336"},illustrations:["sky and clouds","sunlight and shadows","ground colour","surface colours and textures","street widths","kerb lines and height","paint line width","roof forms and covers (fitted inside the recorded height)","eaves, rakes and cornices","wall finishes and paint","window bays and rhythm, glass and rooms","doors and stoops","shopfronts (only on a retail or mixed-use assessor record)","height of a structure with none recorded, drawn from its parcel's assessor storeys","signal posts","tree canopies"],fog:[700,2e3],light:{hemi:1.9,sun:2.2}},hg={geometry:ES,illustrated:CS};function ug(s){return s=Math.imul(s^2654435769,2246822507),s^=s>>>13,Math.imul(s,3266489909)>>>0}function IS(s){let t=0;for(let e=0,n=s.length-2;e<s.length;n=e,e+=2)t+=s[n]*s[e+1]-s[e]*s[n+1];return t/2}function tp(s,t,e){let n=1/0,i=-1/0,r=0,o=0,a=0;for(let u of s[5]){let d=u[0];for(let p=0;p<d.length;p+=2){let g=e(d[p]/10,d[p+1]/10);n=Math.min(n,g),i=Math.max(i,g),r+=d[p],o+=d[p+1],a++}}let l=t?t.get(s[0]):void 0,c=n-.3;if(!l)return{base:c,top:i+1.5,height:null};let h=Math.max(e(r/a/10,o/a/10)+l.ft,c+2);return{base:c,top:h,height:l.ft}}function fg(s,t,e,n,i,r={}){let o=[],a=[],l=[],c=[],h=[],u=[],d=[],g=new s.Color,x=i.name==="illustrated",f=0,m=(S,A,b)=>o.push(S,A,-b),_=(S,A)=>{g.set(S);for(let b=0;b<A;b++)a.push(g.r,g.g,g.b)};for(let S of t.b){let A=tp(S,e,n);l.push(f);let b=1/0,T=1/0,P=-1/0,U=-1/0;for(let k of S[5])for(let D=0;D<k[0].length;D+=2)b=Math.min(b,k[0][D]/10),P=Math.max(P,k[0][D]/10),T=Math.min(T,k[0][D+1]/10),U=Math.max(U,k[0][D+1]/10);c.push({row:S[0],struct:S[1],imageryDate:S[2],imagery:S[3],type:S[4],...A,bbox:[b,T,P,U],rings:S[5]});let V=A.height!==null,W=i.building,z=V?x?W.walls[ug(S[0])%W.walls.length]:W.wall:W.slab,R=V?W.roof:W.slabRoof;for(let k of S[5]){for(let j of k){let ot=x&&V&&A.top-A.base>4?.8:0;for(let pt=0,X=j.length-2;pt<j.length;X=pt,pt+=2){let K=j[X]/10,N=j[X+1]/10,B=j[pt]/10,q=j[pt+1]/10,O=A.top-ot;m(K,A.base,N),m(B,A.base,q),m(B,O,q),m(K,A.base,N),m(B,O,q),m(K,O,N),_(z,6),f+=2,ot&&(m(K,O,N),m(B,O,q),m(B,A.top,q),m(K,O,N),m(B,A.top,q),m(K,A.top,N),_(W.edge,6),f+=2),V||d.push(K,A.top+.05,-N,B,A.top+.05,-q)}}let D=[],Z=[];k.forEach((j,ot)=>{let pt=[];for(let X=0;X<j.length;X+=2)pt.push(new s.Vector2(j[X]/10,j[X+1]/10));ot?Z.push(pt):D.push(...pt)});let st=D.concat(...Z);for(let j of s.ShapeUtils.triangulateShape(D,Z)){for(let ot of j)m(st[ot].x,A.top,st[ot].y);_(R,3),f++}if(x&&V&&A.height>=8){let j=k[0],ot=IS(j)>0?1:-1,pt=A.top-A.height+.6,X=A.top-.8-.2,K=Math.max(1,Math.round(A.height/10.5));for(let N=0,B=j.length-2;N<j.length;B=N,N+=2){let q=j[B]/10,O=j[B+1]/10,Q=j[N]/10,nt=j[N+1]/10,ut=Math.hypot(Q-q,nt-O);if(ut<6||X-pt<5)continue;let I=ot*(nt-O)/ut*.2,tt=-ot*(Q-q)/ut*.2,H=[q+I,O+tt],Y=[Q+I,nt+tt],G=Math.max(1,Math.round(ut/9));h.push(H[0],pt,-H[1],Y[0],pt,-Y[1],Y[0],X,-Y[1],H[0],pt,-H[1],Y[0],X,-Y[1],H[0],X,-H[1]),u.push(0,0,G,0,G,K,0,0,G,K,0,K)}}}}let y=new s.BufferGeometry;y.setAttribute("position",new s.Float32BufferAttribute(o,3)),y.setAttribute("color",new s.Float32BufferAttribute(a,3)),y.computeVertexNormals(),y.computeBoundingSphere();let v=new s.Mesh(y,r.material||new s.MeshLambertMaterial({vertexColors:!0,side:s.DoubleSide}));v.name="structures "+t.tile.join("_"),v.userData={source:"MassGIS",heights:e?"City":null,kind:"structures",starts:l,records:c},x&&(v.userData.illustration="wall colours and roof edge band");let M=null;if(d.length){let S=new s.BufferGeometry;S.setAttribute("position",new s.Float32BufferAttribute(d,3)),M=new s.LineSegments(S,r.edgeMaterial||new s.LineBasicMaterial({color:i.building.slabEdge})),M.name="height not mapped "+t.tile.join("_"),M.userData={source:"MassGIS",kind:"no-height outline"},M.raycast=()=>{}}let w=null;if(h.length){let S=new s.BufferGeometry;S.setAttribute("position",new s.Float32BufferAttribute(h,3)),S.setAttribute("uv",new s.Float32BufferAttribute(u,2)),w=new s.Mesh(S,r.windowMaterial||new s.MeshBasicMaterial({color:3424334})),w.name="window rhythm "+t.tile.join("_"),w.userData={illustration:"window rhythm",kind:"windows"},w.raycast=()=>{}}return{mesh:v,windows:w,outlines:M,starts:l,records:c}}function dg(s,t,e,n,i,r,o){let a=Math.round(1e3/i),l=[],c=[],h=[];for(let p=0;p<=a;p++)for(let g=0;g<=a;g++){let x=t*1e3+g*i,f=e*1e3+p*i;l.push(x,n(x,f),-f),c.push(g/a,p/a)}for(let p=0;p<a;p++)for(let g=0;g<a;g++){let x=p*(a+1)+g,f=x+1,m=x+a+1,_=m+1;h.push(x,f,_,x,_,m)}let u=new s.BufferGeometry;u.setAttribute("position",new s.Float32BufferAttribute(l,3)),u.setAttribute("uv",new s.Float32BufferAttribute(c,2)),u.setIndex(h),u.computeVertexNormals(),u.computeBoundingSphere();let d=new s.Mesh(u,new s.MeshLambertMaterial(r?{map:r}:{color:o.ground}));return d.name="ground "+t+"_"+e,d.userData={source:"USGS",kind:"ground",tile:[t,e]},o.groundIllustration&&(d.userData.illustration="ground and surface colours"),d}function pg(s,t,e){let n=t.filter(u=>u.kind==="tree");if(!n.length)return null;let i=new s.Group;i.name="tree canopies",i.userData={illustration:"tree canopies",source:"City"};let r=new s.InstancedMesh(new s.IcosahedronGeometry(1,1),new s.MeshLambertMaterial({color:6258501,flatShading:!0}),n.length),o=new s.InstancedMesh(new s.CylinderGeometry(.5,.7,1,6),new s.MeshLambertMaterial({color:7034435}),n.length),a=new s.Matrix4,l=new s.Quaternion,c=new s.Vector3,h=new s.Vector3;n.forEach((u,d)=>{let p=e(u.x,u.y),g=7+ug(u.id)%5;a.compose(h.set(u.x,p+9+g*.8,-u.y),l,c.set(g,g*.85,g)),r.setMatrixAt(d,a),a.compose(h.set(u.x,p+5,-u.y),l,c.set(1,10,1)),o.setMatrixAt(d,a)});for(let u of[r,o])u.userData={illustration:"tree canopies"},u.raycast=()=>{},i.add(u);return i}function mg(s,t,e){let n=new s.Group;n.name="stations",n.userData={source:"MBTA",approximate:!0};let i=new s.MeshLambertMaterial({color:7155604});for(let r of t){let o=e(r.point[0],r.point[1]),a=new s.Mesh(new s.BoxGeometry(1,14,1),i);a.position.set(r.point[0],o+7,-r.point[1]);let l=new s.Mesh(new s.BoxGeometry(6,3,.6),i);l.position.set(r.point[0],o+14,-r.point[1]);for(let c of[a,l])c.userData={source:"MBTA",kind:"station",station:r,approximate:!0},n.add(c)}return n}function gg(s,t,e){if(!t.length)return null;let n=new s.InstancedMesh(new s.CylinderGeometry(.25,.3,1,6),new s.MeshLambertMaterial({color:4014147}),t.length),i=new s.InstancedMesh(new s.BoxGeometry(1.1,3.2,1.1),new s.MeshLambertMaterial({color:2829615}),t.length),r=new s.Matrix4,o=new s.Quaternion,a=new s.Vector3,l=new s.Vector3;t.forEach(([h,u],d)=>{let p=e(h,u);r.compose(l.set(h,p+7,-u),o,a.set(1,14,1)),n.setMatrixAt(d,r),r.compose(l.set(h,p+12.5,-u),o,a.set(1,1,1)),i.setMatrixAt(d,r)});let c=new s.Group;c.name="signal posts",c.userData={illustration:"signal posts",source:"OSM"};for(let h of[n,i])h.userData={illustration:"signal posts"},h.raycast=()=>{},c.add(h);return c}function xg(s){let t=[];return s.traverseVisible(e=>{e.userData&&e.userData.illustration&&t.push([e.name,e.userData.illustration])}),t}function yg(s,t,e,n){let i=[];if(t.position.length){let r=new s.BufferGeometry;r.setAttribute("position",new s.Float32BufferAttribute(t.position,3)),r.setAttribute("color",new s.Float32BufferAttribute(t.color,4)),r.computeVertexNormals(),r.computeBoundingSphere();let o=new s.Mesh(r,new s.MeshLambertMaterial({vertexColors:!0,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}));o.name="mapped ground "+n.join("_"),o.renderOrder=1,o.userData={kind:"overlay",sources:[...new Set(t.passes.map(a=>a.source))],passes:t.passes},e.name==="illustrated"&&(o.userData.illustration="ground and surface colours"),o.raycast=()=>{},i.push(o)}if(t.kerbs.length){let r=new s.BufferGeometry;r.setAttribute("position",new s.Float32BufferAttribute(t.kerbs,3)),r.computeVertexNormals();let o=new s.Mesh(r,new s.MeshLambertMaterial({color:12170410,side:s.DoubleSide}));o.name="kerbs "+n.join("_"),o.userData={illustration:"kerb height"},o.raycast=()=>{},i.push(o)}return i}var PS=180/Math.PI;function vg(s,t={}){if(!Array.isArray(s))throw new TypeError("paths must be an array");let e=t.nodeTolerance??1,n=t.headingLookahead??30,i=t.uTurnDegrees??150,r=t.sameStreetBias??60,o=t.maxHops??1e4,a=s.length,l=new Array(a),c=new Array(a),h=new Array(a),u=new Array(a),d=new Float64Array(a),p=new Uint8Array(a),g=new Int32Array(a),x=new Int32Array(a),f=1/0,m=1/0,_=-1/0,y=-1/0;for(let X=0;X<a;X++){let K=Array.isArray(s[X])?s[X]:[],N=K[1];h[X]=K[0]==null?"":String(K[0]),u[X]=h[X].trim().toLowerCase(),p[X]=K[2]?1:0;let B=N&&typeof N.length=="number"?N.length>>1:0,q=new Float64Array(B*2);for(let ut=0;ut<B*2;ut++){let I=+N[ut];if(!Number.isFinite(I)){B=0;break}q[ut]=I/10}let O=new Float64Array(Math.max(B,1)),Q=-1,nt=-1;for(let ut=1;ut<B;ut++){let I=Math.hypot(q[2*ut]-q[2*ut-2],q[2*ut+1]-q[2*ut-1]);O[ut]=O[ut-1]+I,I>0&&(Q<0&&(Q=ut-1),nt=ut-1)}if(l[X]=B?q:new Float64Array(0),c[X]=O,d[X]=B?O[B-1]:0,g[X]=Q,x[X]=nt,d[X]>0)for(let ut=0;ut<B;ut++){let I=q[2*ut],tt=q[2*ut+1];I<f&&(f=I),I>_&&(_=I),tt<m&&(m=tt),tt>y&&(y=tt)}}function v(X,K,N){let B=c[X],q=l[X].length>>1,O=0,Q=q-1;if(N>0){for(;O<Q;){let nt=O+Q+1>>1;B[nt]<=K?O=nt:Q=nt-1}return O>x[X]?x[X]:O}for(;O<Q;){let nt=O+Q>>1;B[nt]>=K?Q=nt:O=nt+1}return O-1<g[X]?g[X]:O-1}function M(X,K,N){let B=v(X,K,1),q=c[X],O=l[X],Q=(K-q[B])/(q[B+1]-q[B]);return N[0]=O[2*B]+Q*(O[2*B+2]-O[2*B]),N[1]=O[2*B+1]+Q*(O[2*B+3]-O[2*B+1]),N}let w=new Int32Array(2*a).fill(-1),S=new Float64Array(4*a),A=[];{let X=new Map,K=[0,0],N=[0,0];for(let B=0;B<a;B++){if(!(d[B]>0))continue;let q=s[B],O=q[1],Q=l[B].length>>1;for(let nt=0;nt<2;nt++){let ut=q[3+nt],I=l[B][nt?2*Q-2:0],tt=l[B][nt?2*Q-1:1],H=ut==null||ut===""?"p"+O[nt?2*Q-2:0]+","+O[nt?2*Q-1:1]:"n"+ut,Y=X.get(H);if(Y===void 0&&(Y=A.length,A.push({x:I,y:tt,ends:[]}),X.set(H,Y)),Math.hypot(A[Y].x-I,A[Y].y-tt)>e)continue;A[Y].ends.push(2*B+nt),w[2*B+nt]=Y;let G=Math.min(n,d[B]);M(B,nt?d[B]:0,K),M(B,nt?d[B]-G:G,N);let rt=Math.hypot(N[0]-K[0],N[1]-K[1])||1;S[4*B+2*nt]=(N[0]-K[0])/rt,S[4*B+2*nt+1]=(N[1]-K[1])/rt}}}let b=(X,K,N,B)=>-Math.atan2(X*B-K*N,X*N+K*B)*PS;function T(X,K){let N=w[2*X+K];if(N<0)return[];let B=-S[4*X+2*K],q=-S[4*X+2*K+1],O=[];for(let Q of A[N].ends){if(Q===2*X+K)continue;let nt=Q>>1,ut=Q&1,I=b(B,q,S[2*Q],S[2*Q+1]);Math.abs(I)>i||O.push({i:nt,d:ut?d[nt]:0,dir:ut?-1:1,angle:I})}return O}function P(X,K){let N=null,B=1/0;for(let q of T(X,K)){let O=Math.abs(q.angle);u[X]&&u[q.i]===u[X]||(O+=r),p[q.i]!==p[X]&&(O+=5),O<B&&(B=O,N=q)}return N}function U(X){let K=X&&X.i;if(!Number.isInteger(K)||K<0||K>=a)throw new RangeError("bad path index: "+K);let N=+X.d;return N>0||(N=0),N>d[K]&&(N=d[K]),{i:K,d:N,dir:X.dir<0?-1:1}}let V=t.cellSize??200,W=()=>Math.floor((_-f)/V)+1,z=()=>Math.floor((y-m)/V)+1;if(f!==1/0)for(;W()*z()>4e6;)V*=2;let R=f===1/0?0:W(),k=f===1/0?0:z(),D=new Array(R*k);for(let X=0;X<a;X++){if(!(d[X]>0))continue;let K=l[X],N=c[X];for(let B=g[X];B<=x[X];B++){if(N[B+1]===N[B])continue;let q=K[2*B],O=K[2*B+1],Q=K[2*B+2],nt=K[2*B+3],ut=Math.floor((Math.min(q,Q)-f)/V),I=Math.floor((Math.max(q,Q)-f)/V),tt=Math.floor((Math.min(O,nt)-m)/V),H=Math.floor((Math.max(O,nt)-m)/V);for(let Y=ut;Y<=I;Y++)for(let G=tt;G<=H;G++){let rt=G*R+Y;(D[rt]||(D[rt]=[])).push(X,B)}}}function Z(X,K,N={}){if(!R||!Number.isFinite(X)||!Number.isFinite(K))return null;let B=N.maxDist??1/0,q=Math.floor((X-f)/V),O=Math.floor((K-m)/V),Q=Math.max(Math.abs(q),Math.abs(q-R+1),Math.abs(O),Math.abs(O-k+1)),nt=1/0,ut=-1,I=0,tt=0,H=(G,rt)=>{if(G<0||rt<0||G>=R||rt>=k)return;let ct=D[rt*R+G];if(ct)for(let dt=0;dt<ct.length;dt+=2){let gt=ct[dt],vt=ct[dt+1],L=l[gt],E=L[2*vt],J=L[2*vt+1],ht=L[2*vt+2]-E,yt=L[2*vt+3]-J,ft=ht*ht+yt*yt,Lt=((X-E)*ht+(K-J)*yt)/ft;Lt=Lt<0?0:Lt>1?1:Lt;let wt=Math.hypot(E+Lt*ht-X,J+Lt*yt-K);(wt<nt||wt===nt&&gt<ut)&&(nt=wt,ut=gt,tt=vt,I=c[gt][vt]+Lt*(c[gt][vt+1]-c[gt][vt]))}};for(let G=0;G<=Q;G++){if(G===0)H(q,O);else for(let rt=-G;rt<=G;rt++)H(q+rt,O-G),H(q+rt,O+G),rt>-G&&rt<G&&(H(q-G,O+rt),H(q+G,O+rt));if(nt<=G*V||G*V>B)break}if(ut<0||nt>B)return null;let Y=1;if(N.dx!=null||N.dy!=null){let G=l[ut];Y=(G[2*tt+2]-G[2*tt])*(N.dx||0)+(G[2*tt+3]-G[2*tt+1])*(N.dy||0)<0?-1:1}return{i:ut,d:I,dir:Y,dist:nt}}function st(X){let{i:K,d:N,dir:B}=U(X),q=l[K];if(!(d[K]>0))return{x:q.length?q[0]:NaN,y:q.length?q[1]:NaN,dx:0,dy:0,name:h[K]};let O=v(K,N,B),Q=c[K],nt=Q[O+1]-Q[O],ut=(N-Q[O])/nt,I=q[2*O+2]-q[2*O],tt=q[2*O+3]-q[2*O+1];return{x:q[2*O]+ut*I,y:q[2*O+1]+ut*tt,dx:B*I/nt,dy:B*tt/nt,name:h[K]}}function j(X,K){let{i:N,d:B,dir:q}=U(X);if(K=+K,!K||!(d[N]>0))return{i:N,d:B,dir:q};if(K<0){let Q=j({i:N,d:B,dir:-q},-K);return{i:Q.i,d:Q.d,dir:-Q.dir}}let O=K;for(let Q=0;;Q++){let nt=q>0?d[N]-B:B;if(O<=nt)return B+=q*O,{i:N,d:B<0?0:B>d[N]?d[N]:B,dir:q};O-=nt,B=q>0?d[N]:0;let ut=Q<o?P(N,q>0?1:0):null;if(!ut)return{i:N,d:B,dir:q};N=ut.i,B=ut.d,q=ut.dir}}function ot(X,{maxAhead:K=5280,limit:N=3}={}){let{i:B,d:q,dir:O}=U(X),Q=[],nt=new Set;if(!(d[B]>0))return Q;let ut=0;for(let I=0;I<o&&Q.length<N;I++){ut+=O>0?d[B]-q:q;let tt=O>0?1:0;if(ut>K||nt.has(2*B+tt))break;nt.add(2*B+tt);let H=T(B,tt);if(!H.length)break;H.length>1&&Q.push(H.slice().sort((Y,G)=>Y.angle-G.angle).map(Y=>({pos:{i:Y.i,d:Y.d,dir:Y.dir},name:h[Y.i],angle:Math.round(Y.angle*10)/10+0,major:!!p[Y.i],distance:ut}))),{i:B,d:q,dir:O}=H.length===1?H[0]:P(B,tt)}return Q}function pt(X,{maxAhead:K=600}={}){return ot(X,{maxAhead:K,limit:1})[0]??[]}return{nearest:Z,sample:st,advance:j,turns:pt,junctions:ot}}var Zl={roads:"road surface widened from OpenStreetMap centerlines",curbs:"kerbs along City sidewalk edges beside a street",markings:"paint line width",footpaths:"path width",walksFromLines:"sidewalk width from OpenStreetMap lines"},LS=/^(motorway|trunk|primary|secondary)(_link)?$/,Mg=s=>s.kind==="line"&&ai(s.tags||{})>0&&!/^(proposed|construction|raceway)$/.test(s.tags.highway),Hs=s=>typeof s[0]=="number"?[s]:s;function DS(s){let t=s.length;return t>4&&s[0]===s[t-2]&&s[1]===s[t-1]?s.slice(0,t-2):s}function _g(s,t,e){let n=!1;for(let i=0,r=e.length-2;i<e.length;r=i,i+=2)e[i+1]>t!=e[r+1]>t&&s<(e[r]-e[i])*(t-e[i+1])/(e[r+1]-e[i+1])+e[i]&&(n=!n);return n}function US(s){let t=s.map(DS).filter(i=>i.length>=6);if(t.length<2)return t.map(i=>[i]);let e=t.map((i,r)=>t.reduce((o,a,l)=>o+(l!==r&&_g(i[0],i[1],a)?1:0),0)),n=t.filter((i,r)=>e[r]%2===0).map(i=>[i]);return t.forEach((i,r)=>{if(e[r]%2===0)return;let o=n.find(a=>_g(i[0],i[1],a[0]));o&&o.push(i)}),n}function FS(s,t,e){let n=[];for(let i=0;i<8;i++)n.push(Math.round(s+e*Math.cos(i*Math.PI/4)),Math.round(t+e*Math.sin(i*Math.PI/4)));return[n]}function Mu(s,t,e=!0){let n=[],i=t*5;for(let r=2;r<s.length;r+=2){let o=s[r-2],a=s[r-1],l=s[r],c=s[r+1],h=Math.hypot(l-o,c-a);if(h<1)continue;let u=-(c-a)/h*i,d=(l-o)/h*i;n.push([[o+u,a+d,o-u,a-d,l-u,c-d,l+u,c+d].map(Math.round)])}if(e&&t>1.5)for(let r=0;r<s.length;r+=2)n.push(FS(s[r],s[r+1],i));return n}function NS(s){let e=new Map;for(let{line:n,half:i}of s)for(let r=2;r<n.length;r+=2){let o=[n[r-2],n[r-1],n[r],n[r+1],i],a=Math.floor(Math.min(o[0],o[2])/500),l=Math.floor(Math.max(o[0],o[2])/500),c=Math.floor(Math.min(o[1],o[3])/500),h=Math.floor(Math.max(o[1],o[3])/500);for(let u=a;u<=l;u++)for(let d=c;d<=h;d++){let p=u+","+d;e.has(p)||e.set(p,[]),e.get(p).push(o)}}return{edge(n,i){let r=1/0,o=Math.floor(n/500),a=Math.floor(i/500);for(let l=o-1;l<=o+1;l++)for(let c=a-1;c<=a+1;c++)for(let[h,u,d,p,g]of e.get(l+","+c)||[]){let x=d-h,f=p-u,m=Math.max(0,Math.min(1,((n-h)*x+(i-u)*f)/(x*x+f*f||1)));r=Math.min(r,Math.hypot(h+m*x-n,u+m*f-i)-g)}return r}}}function BS(s,t,e=9){let n=[];for(let i of s){let r=i[0],o=r.length/2,a=null,l=()=>{a&&a.length>=4&&n.push(a),a=null};for(let c=0;c<o;c++){let h=r[2*c],u=r[2*c+1],d=r[(2*c+2)%r.length],p=r[(2*c+3)%r.length];t.edge((h+d)/2,(u+p)/2)<=e*10&&Math.hypot(d-h,p-u)>=3?(a||(a=[h,u]),a.push(d,p)):l()}l()}return n}function OS(s){let t=s.filter(Mg).flatMap(o=>Hs(o.g).map(a=>({f:o,line:a}))),e=new Map;for(let{line:o}of t)for(let a=0;a<o.length;a+=2){let l=o[a]+","+o[a+1];e.set(l,(e.get(l)||0)+(a===0||a===o.length-2?2:1))}let n=new Map,i=(o,a)=>{let l=o+","+a;return n.has(l)||n.set(l,n.size+1),n.get(l)},r=[];for(let{f:o,line:a}of t){let l=o.tags.name||"",c=LS.test(o.tags.highway)?1:0,h=0;for(let u=2;u<a.length;u+=2){if(!(u===a.length-2)&&e.get(a[u]+","+a[u+1])<2)continue;let p=a.slice(h,u+2);p.length>=4&&r.push([l,p,c,i(p[0],p[1]),i(p[p.length-2],p[p.length-1])]),h=u}}return r}function bg(s,t=[]){let e=h=>s[h]||[],n=e("city:sidewalks").length>0,i=h=>h.flatMap(u=>e(u).filter(d=>d.kind!=="line"&&d.kind!=="point").flatMap(d=>US(Hs(d.g)))),r=e("osm:streets").filter(Mg),o=r.flatMap(h=>Hs(h.g).flatMap(u=>Mu(u,ai(h.tags)))),a=NS(r.flatMap(h=>Hs(h.g).map(u=>({line:u,half:ai(h.tags)*5})))),l=n?i(["city:sidewalks"]):e("osm:sidewalks").flatMap(h=>Hs(h.g).flatMap(u=>Mu(u,5))),c={roads:Zl.roads,markings:Zl.markings,footpaths:Zl.footpaths};return n?c.curbs=Zl.curbs:c.walks=Zl.walksFromLines,{roads:o,walks:l,drives:i(["city:driveways"]),parking:[],footpaths:e("osm:paths").filter(h=>h.kind==="line"&&h.tags.highway!=="steps").flatMap(h=>Hs(h.g).flatMap(u=>Mu(u,5))),lawns:i(["osm:parks","city:parks-rec","city:open-space","city:cemeteries","city:recreation"]),islands:[],markings:e("city:asphalt-paint").flatMap(h=>Hs(h.g).flatMap(u=>Mu(u,.5,!1))),curbs:n?BS(l,a):[],paths:OS(e("osm:streets")),lights:[],water:i(["osm:water","city:ponds","city:mystic-river"]),trees:t.filter(h=>h.kind==="tree").map(h=>[Math.round(h.x*10),Math.round(h.y*10),h.dbh||0]),illustration:c}}var Sg="../../";async function Qi(s){let t=await fetch(Sg+s);if(!t.ok)throw new Error(s+" "+t.status);if(!s.endsWith(".gz"))return t.json();let e=await new Response(t.body.pipeThrough(new DecompressionStream("gzip"))).text();return JSON.parse(e)}async function kS(s){let t=await fetch(Sg+s);if(!t.ok)throw new Error(s+" "+t.status);return t.text()}function zS(s,t){let n=(i,r,o=[0,0])=>(o[0]=(s.surface(i+2,r)-s.surface(i-2,r))/4,o[1]=(s.surface(i,r+2)-s.surface(i,r-2))/4,o);return{enabled:!0,data:{grid:{west:s.west,north:s.north}},elevationAt:(i,r)=>s.surface(i,r),slopeAt:n,normalAt(i,r,o){let[a,l]=n(i,r);return(o||t()).set(-a,1,l).normalize()}}}function wg(s){let t={manifest:null,terrain:null,viewerTerrain:null,layers:{},items:new Map,heights:null,trees:[],stations:[],boundary:null,streets:null,nav:null,tiles:new Map};return t.load=async()=>{t.manifest=await Qi("data/medford/walk/manifest.json");let e=Object.fromEntries(t.manifest.layers.map(n=>[n.key,n]));return t.terrain=ng(await Qi(e.terrain.path)),t.viewerTerrain=zS(t.terrain,()=>new s.THREE.Vector3),t},t.loadLayers=async e=>{let n=t.manifest,i=new Map,r={},o=null,a=[],l=null,c=[],h=n.osm.layers.map(async d=>{let p=await Qi(d.path);if(d.key==="boundary")return void(o=p.features.flatMap(f=>f.g));r["osm:"+d.key]=p.features;let g=p.features.filter(f=>f.kind==="line"&&(d.key==="water"||d.key==="crossings")),x=p.features.filter(f=>!g.includes(f));ji(x,i,"osm:"+d.key),ji(g,i,"osm:"+d.key+"-line")}),u=Object.fromEntries(n.layers.map(d=>[d.key,d]));return h.push(Qi(u["service-shapes"].path).then(d=>{ji(d.shapes.map(p=>({g:p.line.flat().map(g=>Math.round(g*10)),route:p.route})),i,"mbta:rail"),a=d.stations})),h.push(Qi(u["bus-routes"].path).then(d=>{let p=[];for(let g of d.routes)for(let x of g.patterns)x.typicality==="typical"&&p.push({g:x.line.flat().map(f=>Math.round(f*10)),route:g.name});ji(p,i,"mbta:bus"),ji(d.stops.map(g=>({g:g.point.map(x=>Math.round(x*10)),stop:g})),i,"mbta:stops")})),e&&n.city&&(h.push(...n.city.layers.map(async d=>{let p=(await Qi(d.path)).features;r["city:"+d.key]=p,ji(p,i,"city:"+d.key)})),h.push(kS(n.city.heights.path).then(d=>l=og(d))),h.push(Qi(n.city.trees.path).then(d=>{c=ag(d),ji(c.map(p=>({g:[p.x*10,p.y*10],kind:p.kind,tree:p})),i,"city:trees")}))),await Promise.all(h),Object.assign(t,{layers:r,items:i,boundary:o,stations:a,heights:l,trees:c}),t.streets=bg(r,c),t.nav=t.streets.paths.length?vg(t.streets.paths):null,t},t.walkTile=e=>{if(t.tiles.has(e))return t.tiles.get(e);let n=t.manifest.tiles.find(r=>Ki(...r.tile)===e),i=n?Qi("data/medford/walk/"+n.file):Promise.resolve({tile:e.split("_").map(Number),b:[],p:[]});return t.tiles.set(e,i),i},t.radius=e=>(s.phone()?1400:2e3)*(e==="illustrated"?.75:1),t.level=(e,n)=>n==="geometry"&&e<=(s.phone()?200:320)?3:e<=900?2:1,t.plan=(e,n,i,r)=>{let o=t.radius(i),a=t.terrain.bounds,l=ql(e,n,o).filter(u=>(u.i+1)*1e3>a.west&&u.i*1e3<a.east&&(u.j+1)*1e3>a.south&&u.j*1e3<a.north).map(u=>({...u,level:t.level(u.d,i)})),c=new Set(l.map(u=>u.key)),h=[...r].filter(u=>{let[d,p]=u.split("_").map(Number);return!c.has(u)&&Math.hypot((d+.5)*1e3-e,(p+.5)*1e3-n)>o+900});return{wanted:l,drop:h}},t}function ep(s){let t;do t=s.next();while(!t.done);return t.value}function sp(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=Ag(s,0,i,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=XS(s,t,r,e)),s.length>80*e){a=s[0],l=s[1];let h=a,u=l;for(let d=e;d<i;d+=e){let p=s[d],g=s[d+1];p<a&&(a=p),g<l&&(l=g),p>h&&(h=p),g>u&&(u=g)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return Jl(r,o,e,a,l,c,0),o}function Ag(s,t,e,n,i){let r;if(i===nw(s,t,e,n)>0)for(let o=t;o<e;o+=n)r=Tg(o/n|0,s[o],s[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Tg(o/n|0,s[o],s[o+1],r);return r&&mo(r,r.next)&&(jl(r),r=r.next),r}function Ws(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(mo(e,e.next)||Ae(e.prev,e,e.next)===0)){if(jl(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Jl(s,t,e,n,i,r,o){if(!s)return;!o&&r&&JS(s,n,i,r);let a=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?GS(s,n,i,r):VS(s)){t.push(l.i,s.i,c.i),jl(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=HS(Ws(s),t),Jl(s,t,e,n,i,r,2)):o===2&&WS(s,t,e,n,i,r):Jl(Ws(s),t,e,n,i,r,1);break}}}function VS(s){let t=s.prev,e=s,n=s.next;if(Ae(t,e,n)>=0)return!1;let i=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(i,r,o),u=Math.min(a,l,c),d=Math.max(i,r,o),p=Math.max(a,l,c),g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=p&&$l(i,a,r,l,o,c,g.x,g.y)&&Ae(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function GS(s,t,e,n){let i=s.prev,r=s,o=s.next;if(Ae(i,r,o)>=0)return!1;let a=i.x,l=r.x,c=o.x,h=i.y,u=r.y,d=o.y,p=Math.min(a,l,c),g=Math.min(h,u,d),x=Math.max(a,l,c),f=Math.max(h,u,d),m=np(p,g,t,e,n),_=np(x,f,t,e,n),y=s.prevZ,v=s.nextZ;for(;y&&y.z>=m&&v&&v.z<=_;){if(y.x>=p&&y.x<=x&&y.y>=g&&y.y<=f&&y!==i&&y!==o&&$l(a,h,l,u,c,d,y.x,y.y)&&Ae(y.prev,y,y.next)>=0||(y=y.prevZ,v.x>=p&&v.x<=x&&v.y>=g&&v.y<=f&&v!==i&&v!==o&&$l(a,h,l,u,c,d,v.x,v.y)&&Ae(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;y&&y.z>=m;){if(y.x>=p&&y.x<=x&&y.y>=g&&y.y<=f&&y!==i&&y!==o&&$l(a,h,l,u,c,d,y.x,y.y)&&Ae(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;v&&v.z<=_;){if(v.x>=p&&v.x<=x&&v.y>=g&&v.y<=f&&v!==i&&v!==o&&$l(a,h,l,u,c,d,v.x,v.y)&&Ae(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function HS(s,t){let e=s;do{let n=e.prev,i=e.next.next;!mo(n,i)&&Cg(n,e,e.next,i)&&Kl(n,i)&&Kl(i,n)&&(t.push(n.i,e.i,i.i),jl(e),jl(e.next),e=s=i),e=e.next}while(e!==s);return Ws(e)}function WS(s,t,e,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&QS(o,a)){let l=Rg(o,a);o=Ws(o,o.next),l=Ws(l,l.next),Jl(o,t,e,n,i,r,0),Jl(l,t,e,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function XS(s,t,e,n){let i=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:s.length,c=Ag(s,a,l,n,!1);c===c.next&&(c.steiner=!0),i.push(jS(c))}i.sort(qS);for(let r=0;r<i.length;r++)e=YS(i[r],e);return e}function qS(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function YS(s,t){let e=ZS(s,t);if(!e)return t;let n=Rg(e,s);return Ws(n,n.next),Ws(e,e.next)}function ZS(s,t){let e=t,n=s.x,i=s.y,r=-1/0,o;if(mo(s,e))return e;do{if(mo(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let u=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Eg(i<c?n:r,i,l,c,i<c?r:n,i,e.x,e.y)){let u=Math.abs(i-e.y)/(n-e.x);Kl(e,s)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&$S(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function $S(s,t){return Ae(s.prev,s,t.prev)<0&&Ae(t.next,s,s.next)<0}function JS(s,t,e,n){let i=s;do i.z===0&&(i.z=np(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,KS(i)}function KS(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,e*=2}while(t>1);return s}function np(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function jS(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Eg(s,t,e,n,i,r,o,a){return(i-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(i-o)*(n-a)}function $l(s,t,e,n,i,r,o,a){return!(s===o&&t===a)&&Eg(s,t,e,n,i,r,o,a)}function QS(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!tw(s,t)&&(Kl(s,t)&&Kl(t,s)&&ew(s,t)&&(Ae(s.prev,s,t.prev)||Ae(s,t.prev,t))||mo(s,t)&&Ae(s.prev,s,s.next)>0&&Ae(t.prev,t,t.next)>0)}function Ae(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function mo(s,t){return s.x===t.x&&s.y===t.y}function Cg(s,t,e,n){let i=Su(Ae(s,t,e)),r=Su(Ae(s,t,n)),o=Su(Ae(e,n,s)),a=Su(Ae(e,n,t));return!!(i!==r&&o!==a||i===0&&bu(s,e,t)||r===0&&bu(s,n,t)||o===0&&bu(e,s,n)||a===0&&bu(e,t,n))}function bu(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Su(s){return s>0?1:s<0?-1:0}function tw(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&Cg(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Kl(s,t){return Ae(s.prev,s,s.next)<0?Ae(s,t,s.next)>=0&&Ae(s,s.prev,t)>=0:Ae(s,t,s.prev)<0||Ae(s,s.next,t)<0}function ew(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function Rg(s,t){let e=ip(s.i,s.x,s.y),n=ip(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Tg(s,t,e,n){let i=ip(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function jl(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function ip(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function nw(s,t,e,n){let i=0;for(let r=t,o=e-n;r<e;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var t2=new _t(15592156),e2=new _t(16762454),n2=new _t(11051153),i2=new _t(8682864);var iw=512,r2=iw-1;var rp=new WeakMap;function Ig(s){if(rp.has(s))return rp.get(s);let t=0,e=0;for(let r=0;r<s.length;r+=2){let o=(r+2)%s.length,a=s[o]-s[r],l=s[o+1]-s[r+1],c=a*a+l*l;if(!c)continue;let h=a*a-l*l,u=2*a*l;t+=(h*h-u*u)/c,e+=2*h*u/c}let n=Math.atan2(e,t)/4,i=[Math.cos(n),Math.sin(n)];return rp.set(s,i),i}var Pg=new WeakMap,M2=2*Math.PI,sw=new _t(16777215);var Xs=class{constructor(t){this.f=t,this.pos=[],this.uv=[],this.rgb=[],this.ix=[]}point(t,e,n,i){if(this.pos.push(t,n,-e),this.types&&this.types.push(this.kind||0),this.ink)this.uv.push(0,this.paint?2:0);else if(this.axis){let[r,o]=this.axis;this.uv.push((t*r+e*o)/this.f.w,(e*r-t*o)/this.f.h)}else this.uv.push(t/this.f.w,e/this.f.h);return this.rgb.push(i.r,i.g,i.b),this.pos.length/3-1}quad(t,e,n,i,r,o,a){let l=this.point(...t,r);if(this.point(...e,r),this.point(...n,r),this.point(...i,r),o!==void 0)for(let c=0;c<4;c++)this.uv[(l+c)*2]=c===0||c===3?o:a,this.uv[(l+c)*2+1]=this.relief?-1+this.pos[(l+c)*3+1]:1;this.ix.push(l,l+1,l+2,l,l+2,l+3)}plane(t,e,n=sw,i){let r=Pg.get(t);if(!r){let a=[],l=[];for(let c of t){a.length&&l.push(a.length/2);for(let h of c)a.push(h)}r=sp(a,l,2),Pg.set(t,r)}this.alignSlabs&&(this.axis=i??Ig(t[0]));let o=this.pos.length/3;for(let a of t)for(let l=0;l<a.length;l+=2)this.point(a[l]*.1,a[l+1]*.1,e,n);for(let a of r)this.ix.push(o+a)}mount(t,e,n=!1){if(!this.ix.length)return;let i=new qt;i.setAttribute("position",new Ct(this.pos,3)),i.setAttribute("uv",new Ct(this.uv,2)),i.setAttribute("color",new Ct(this.rgb,3)),this.types&&i.setAttribute("pavingType",new Ct(this.types,1)),i.setIndex(this.ix),i.computeVertexNormals();let r=new de(i,this.f.mat);r.name=e,r.receiveShadow=!0,r.castShadow=n,t.add(r)}},Lg=new _t(12828082),Dg=new _t(10327950);function Ug(s,t){let e=t[0]/10,n=t[1]/10,i=0,r=0,o=0,a;for(let l=0;l<t.length;l+=2){let c=r,h=o;if(l+2<t.length){let x=t[l+2]/10-e,f=t[l+3]/10-n,m=Math.hypot(x,f)||1;c=-f/m,h=x/m,l===0&&(r=c,o=h)}let u=Math.max(.72,1+c*r+h*o),d=(r+c)*.26/u,p=(o+h)*.26/u,g=s.ink?[[e-d,n-p,-.05],[e-d,n-p,.38],[e-d*.84,n-p*.84,.429],[e+d*.84,n+p*.84,.429],[e+d,n+p,.38],[e+d,n+p,-.05]]:[[e-d,n-p,-.05],[e-d,n-p,.415],[e+d,n+p,.415],[e+d,n+p,-.05]];if(a&&s.ink){let x=i+Math.hypot(e-t[l-2]/10,n-t[l-1]/10);for(let f=0;f<5;f++)s.quad(a[f],g[f],g[f+1],a[f+1],f===0||f===4?Dg:Lg,i,x);i=x}else if(a)for(let x=0;x<3;x++)s.quad(a[x],g[x],g[x+1],a[x+1],x===1?Lg:Dg);a=g,e=t[l+2]/10,n=t[l+3]/10,r=c,o=h}}var b2=new _t(5266272),S2=new _t(8950678),w2=new _t(12041920),T2=new _t(16773838),A2=new _t(11906722);var qs=`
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
`,Fg=`
varying vec3 ray;
uniform vec3 towardSun, towardMoon, high, low, halo, horizon;
uniform float cloudBias, nightFactor, mist, dusk, veil;
uniform vec2 cloudShift;
uniform bool lite;
${qs}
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
`;var op=0,ap=1,Ng=2;var lp=`
float ocHash(float n){ return fract(sin(n*12.9898+4.1414)*43758.5453); }
// Four fixed choices per room, worked out once per window wherever possible.
vec4 ocDice(float seed){ return vec4(ocHash(seed),ocHash(seed+1.7),ocHash(seed+3.1),ocHash(seed+5.3)); }
`,wu=`
${lp}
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
`;function Bg(s,t){return{room:new wn(new Float32Array(s.flat()),4),pane:new wn(new Float32Array(t.flat()),4)}}var Me={on:{value:0},sun:{value:new F(.6,.6,.4)},cool:{value:new _t(1,1,1)},warm:{value:new _t(1,1,1)},high:{value:new _t},low:{value:new _t},lite:{value:!1},day:{value:1},glow:{value:0},depth:{value:1}},Og={springAfterRain:{cool:[.94,.94,1.02],warm:[1.18,1.07,.88],day:1,glow:.3},morning:{cool:[.72,.86,1.12],warm:[1.05,1,.9],day:.95,glow:.2},day:{cool:[.76,.88,1.08],warm:[1.05,1.01,.92],day:1,glow:.15},golden:{cool:[.66,.77,1],warm:[1.12,1,.82],day:.62,glow:.62},blueHourEmber:{cool:[.86,.92,1.1],warm:[1.08,1,.9],day:.16,glow:.95},rain:{cool:[.88,.95,1.1],warm:[1.05,1,.92],day:.05,glow:1}};function kg(s,t,e,n=0){let i=Og[s]??Og.day;Me.cool.value.setRGB(...i.cool),Me.warm.value.setRGB(...i.warm),Me.day.value=i.day+(.05-i.day)*n,Me.glow.value=i.glow+(1-i.glow)*n,Me.depth.value=1-.5*n,Me.lite.value=e,Me.sun.value.copy(t.towardSun.value),Me.high.value.copy(t.high.value),Me.low.value.copy(t.low.value)}var rw=`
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
`;function qn(s,t="wall"){let e=t==="facade";return t!=="ground"&&(s.userData.architecture=!0),s.defaultAttributeValues={wallBase:[0],wallInfo:[0,0]},s.customProgramCacheKey=()=>"oc-architecture-"+t,s.onBeforeCompile=n=>{Object.assign(n.uniforms,{ocOn:Me.on,ocDepth:Me.depth,ocSun:Me.sun,ocCool:Me.cool,ocWarm:Me.warm}),e&&Object.assign(n.uniforms,{ocHigh:Me.high,ocLow:Me.low,ocLite:Me.lite,ocDay:Me.day,ocGlow:Me.glow}),n.vertexShader=`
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
`:"")+rw+(e?`
      uniform vec3 ocSun, ocHigh, ocLow;
      uniform bool ocLite;
      varying vec3 vRay;
      ${qs}
      ${wu}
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
    `)},s}var ow=qn(new Pn({vertexColors:!0,side:qe}));ow.userData.shared=!0;var Ql=25,aw=925;function lw(...s){return ep(zg(...s))}function*zg(s,t,e){if(!t.enabled)return s;s.attributes.normal||s.computeVertexNormals();let n=Object.keys(s.attributes),{west:i,north:r}=t.data.grid;n.sort((z,R)=>(R==="position")-(z==="position")||(R==="normal")-(z==="normal"));let o=n.map(z=>s.attributes[z].itemSize),a=n.map(z=>{let R=s.attributes[z];return R.normalized?Float32Array.from(R.array,(k,D)=>R.getComponent(Math.floor(D/R.itemSize),D%R.itemSize)):R.array}),l=2+o.reduce((z,R)=>z+R,0),c=s.index?.array,h=c?c.length:s.attributes.position.count,u=l,d=l+1,p=c?new Int32Array(s.attributes.position.count).fill(-1):null,g=[0,0],x=Math.max(1024,2*h),f=0,m=new Uint32Array(3*x),_=0,y=o.map(z=>new Float32Array(z*x)),v=z=>{let R=new z.constructor(2*z.length);return R.set(z),R},M=[-1/0,-1/0],w=[1/0,1/0];if(e){let z=(e[0]-i)/Ql,R=(r-e[1])/Ql,k=aw/Ql;M[0]=Math.floor(z-k),w[0]=Math.ceil(z+k),M[1]=Math.floor(R-k),w[1]=Math.ceil(R+k)}let S=[],A=0;function b(z,R,k,D){let Z=[],st=[],j=z.length;for(let ot=0;ot<j;ot++){let pt=z[ot],X=z[(ot+1)%j],K=R*pt[0]+k*pt[1]-D,N=R*X[0]+k*X[1]-D;if(Math.abs(K)<1e-7&&(K=0),Math.abs(N)<1e-7&&(N=0),K<=0&&Z.push(pt),K>=0&&st.push(pt),K*N<0){let B=K/(K-N),q=S[A++]??=new Float64Array(l+2);for(let O=0;O<l;O++)q[O]=pt[O]+(X[O]-pt[O])*B;q[u]=q[d]=-1,Z.push(q),st.push(q)}}return[Z,st]}function T(z){let R=z.length;if(!(R<3)){if(f+R>x){x*=2;for(let k=0;k<y.length;k++)y[k]=v(y[k])}_+3*R>m.length&&(m=v(m));for(let k=0;k<R;k++){let D=z[k];if(D[d]>=0)continue;D[d]=f,D[u]>=0&&(p[D[u]]=f);let Z=D[2],st=-D[4],j=3*f;t.slopeAt(Z,st,g),y[0][j]=Z,y[0][j+1]=D[3]+t.elevationAt(Z,st),y[0][j+2]=D[4];let ot=D[5]-g[0]*D[6],pt=D[6],X=D[7]+g[1]*D[6],K=Math.sqrt(ot*ot+pt*pt+X*X)||1;y[1][j]=ot/K,y[1][j+1]=pt/K,y[1][j+2]=X/K;for(let N=2,B=8;N<o.length;B+=o[N++])for(let q=0;q<o[N];q++)y[N][o[N]*f+q]=D[B+q];f++}for(let k=2;k<R;k++)m[_++]=z[0][d],m[_++]=z[k-1][d],m[_++]=z[k][d]}}function P(z,R,k){let D=1/0,Z=-1/0;for(let K of z)D=Math.min(D,K[R]),Z=Math.max(Z,K[R]);if(Z<=M[R]||D>=w[R])return;let st=1-R,j=R,ot=z,pt=Math.floor(D+1e-7);pt<M[R]&&(ot=b(ot,st,j,pt=M[R])[1]);let X=Math.min(w[R],Math.max(pt+1,Math.ceil(Z-1e-7)));for(;pt<X&&ot.length>2;pt++){if(Z<=pt+1+1e-7)return k(ot,pt);let[K,N]=b(ot,st,j,pt+1),B=A;k(K,pt),A=B,ot=N}}let U=[0,1,2].map(()=>new Float64Array(l+2));for(let z=0;z<h;z+=3){z&&!(z%384)&&(yield),A=0;let R=U;for(let Z=0;Z<3;Z++){let st=c?c[z+Z]:z+Z,j=R[Z];j[u]=c?st:-1,j[d]=p?p[st]:-1;for(let ot=0,pt=2;ot<o.length;pt+=o[ot++])for(let X=0;X<o[ot];X++)j[pt+X]=a[ot][st*o[ot]+X];j[0]=(j[2]-i)/Ql,j[1]=(r+j[4])/Ql}let k=Math.floor(R[0][0]),D=Math.floor(R[0][1]);if(Math.floor(R[1][0])===k&&Math.floor(R[2][0])===k&&Math.floor(R[1][1])===D&&Math.floor(R[2][1])===D){if(k<M[0]||k>=w[0]||D<M[1]||D>=w[1])continue;let Z=st=>st[0]-st[1]>=k-D;if(Z(R[0])===Z(R[1])&&Z(R[1])===Z(R[2])){T(R);continue}}P(R,0,(Z,st)=>P(Z,1,(j,ot)=>{let[pt,X]=b(j,1,-1,st-ot);T(pt),T(X)}))}let V=new qt;n.forEach((z,R)=>V.setAttribute(z,new se(y[R].slice(0,f*o[R]),o[R])));let W=f<=65535?new Uint16Array(m.subarray(0,_)):m.slice(0,_);return V.setIndex(new se(W,1)),s.dispose(),V}function*cw(s,t){let e=s.geometry.attributes.position;for(let n=0;n<e.count;n++)n&&n%8192===0&&(yield),e.setY(n,e.getY(n)+t.elevationAt(e.getX(n),-e.getZ(n)));e.needsUpdate=!0,s.geometry.computeBoundingSphere()}function*Vg(s,t,e,n){if(t.enabled){for(let i of s.children)yield,i.isInstancedMesh?hw(i,t):i.name==="Street lights"?yield*cw(i,t):i.geometry=yield*zg(i.geometry,t,[e,n]);for(let i of s.userData.lampHeads||[])i.y+=t.elevationAt(i.x,-i.z)}}function hw(s,t){if(!t.enabled)return;s.updateWorldMatrix(!0,!0);let e=new F,n=new F,i=new Gt;s.traverse(r=>{if(!r.geometry)return;let o=r.matrixWorld;if(i.copy(o).invert(),n.set(0,1,0).applyMatrix3(new Zt().setFromMatrix4(i)),r.isInstancedMesh){let l=r.instanceMatrix.array;for(let c=0;c<r.count;c++){let h=16*c+12;e.fromArray(l,h).applyMatrix4(o);let u=t.elevationAt(e.x,-e.z);l[h]+=n.x*u,l[h+1]+=n.y*u,l[h+2]+=n.z*u}r.instanceMatrix.needsUpdate=!0,r.boundingBox=r.boundingSphere=null;return}if(r.isMesh&&(r.name==="Charles River paths"||/paint|symbols/i.test(r.name))&&o.equals(new Gt)){r.geometry=lw(r.geometry,t);return}let a=r.geometry.attributes.position;for(let l=0;l<a.count;l++){e.fromBufferAttribute(a,l).applyMatrix4(o);let c=t.elevationAt(e.x,-e.z);a.setXYZ(l,a.getX(l)+c*n.x,a.getY(l)+c*n.y,a.getZ(l)+c*n.z)}a.needsUpdate=!0,r.geometry.boundingBox=r.geometry.boundingSphere=null})}var cp=s=>new _t(s),H2=cp(12165784),W2=cp(10985879),X2=cp(7307140);var Wg=Math.PI,Y2=Wg/2;var Gg=7809;function ge(){return((Gg=Math.imul(1664525,Gg)+1013904223>>>0)>>>0)/4294967296}var Hg=s=>s[Math.floor(ge()*s.length)],Yn=(s,t)=>s+ge()*(t-s);function Ti(s,t,e,n=4){let i=document.createElement("canvas");i.width=s,i.height=t,e(i.getContext("2d",{willReadFrequently:!0}),s,t);let r=new Dr(i);return r.colorSpace=Ue,r.wrapS=r.wrapT=_n,r.anisotropy=n,r}function Ys(s,t,e,n){let i=s.getImageData(0,0,t,e),r=i.data;for(let o=0;o<r.length;o+=4){let a=n*(ge()+ge()-1);r[o]+=a,r[o+1]+=a,r[o+2]+=a}s.putImageData(i,0,0)}function ye(s,t,e,n,i,r){s.fillStyle=t,s.fillRect(e,n,i,r)}var uw=s=>"rgb("+[s,s,s]+")";function Tu(){let s={},t=(e,n,i,r)=>s[e]={mat:new Pn({map:r,vertexColors:!0,side:qe}),w:n,h:i};return t("solid",1,1,null),t("boards",9,8,Ti(512,512,(e,n,i)=>{for(let r=0;r<i;r+=32){let o=e.createLinearGradient(0,r,0,r+32);o.addColorStop(0,"#8f8f8c"),o.addColorStop(.1,"#cececa"),o.addColorStop(.35,"#e9e8e6"),o.addColorStop(.95,"#fcfbf9"),o.addColorStop(1,"#fffefa"),ye(e,o,0,r,n,32),ye(e,"#858485",0,r,n,1);for(let a=0;a<65;a++)ye(e,"#7051340c",ge()*n,r+ge()*32,ge()*80,1)}Ys(e,n,i,7)})),t("shingle",10,8,Ti(512,512,(e,n,i)=>{ye(e,"#686765",0,0,n,i);for(let r=0;r<512;r+=32)for(let o=r%64?-32:0;o<n;o+=64)ye(e,uw(Yn(167,225)),o,r,63,30),ye(e,"#20202b44",o,r,63,4),ye(e,"#ffffff44",o,r+29,63,1);Ys(e,n,i,35)})),t("brick",8,8,Ti(576,576,(e,n,i)=>{ye(e,"#dbc4ac",0,0,n,i);for(let r=0;r<i;r+=16)for(let o=r%32?-24:0;o<n;o+=48)ye(e,`rgb(${Yn(163,202)},${Yn(71,112)},${Yn(52,82)})`,o,r,46,14.4),ye(e,"#451f1f66",o,r,46,1.5);Ys(e,n,i,21)})),t("tan",8,8,Ti(384,384,(e,n,i)=>{ye(e,"#c3b5a1",0,0,n,i);for(let r=0;r<i;r+=12)for(let o=r%24?0:-18;o<n;o+=36){let a=Yn(-15,16);ye(e,`rgb(${177+a},${143+a},${105+a})`,o,r,35,10.91),ye(e,"#4129143d",o,r,35,1)}Ys(e,n,i,22)})),t("walk",5,5,Ti(384,384,(e,n,i)=>{ye(e,"#c2bbae",0,0,n,i);for(let r=0;r<2400;r++)ye(e,"#47403618",ge()*n,ge()*i,ge()*3,ge()*2);for(let r of[0,2])ye(e,r?"#efe9dc":"#857d72",r,r,n,2),ye(e,r?"#efe9dc":"#857d72",r,r,2,i);Ys(e,n,i,24)})),t("pave",18,18,Ti(768,768,(e,n,i)=>{ye(e,"#797b80",0,0,n,i);for(let r=0;r<5e3;r++)ye(e,"#3f41491a",ge()*n,ge()*i,ge()*4,ge()*2);for(let r=0;r<45;r++){e.beginPath();let o=ge()*n,a=ge()*i;e.moveTo(o,a);for(let l=0;l<20;l++)e.lineTo(o+=ge()*8-3,a+=ge()*8-2);e.strokeStyle="#3e343315",e.lineWidth=ge()*2,e.stroke()}Ys(e,n,i,35)},8)),t("grass",9,9,Ti(384,384,(e,n,i)=>{ye(e,"#759341",0,0,n,i);for(let r=0;r<26e3;r++)ye(e,Hg(["#afb04b82","#b3bf6c9c","#304f276f","#70542867"]),ge()*n,ge()*i,1+ge()*2,ge()*5+1);Ys(e,n,i,26)})),t("glass",1,1,Ti(192,288,(e,n,i)=>{let r=e.createLinearGradient(0,0,12,i);r.addColorStop(0,"#263941"),r.addColorStop(.35,"#466071"),r.addColorStop(.65,"#91a4ad"),r.addColorStop(1,"#3d484b"),ye(e,r,0,0,n,i);for(let o=0;o<85;o++){let a=ge()*n,l=Yn(100,310),c=l-85;e.fillStyle=Hg(["#122b32aa","#28403a86","#3b4a3948"]),e.beginPath(),e.arc(a,l,ge()*c*.43,0,Wg*2),e.fill()}for(let o=8;o<i;o+=7)ye(e,"#eee7d529",0,o,n,2);for(let o=2;o<n;o+=5)ye(e,"#d9d4bb0e",o,0,3,i)})),s}function Xg(s){let t=Ti(2048,768,(n,i,r)=>{let o=n.createLinearGradient(0,0,0,768);o.addColorStop(0,"#4086c0"),o.addColorStop(.28,"#64a5dd"),o.addColorStop(.6,"#a6d4f2"),o.addColorStop(.82,"#f5f0dc"),o.addColorStop(1,"#eee6d3"),ye(n,o,0,0,i,r);for(let a=0;a<45;a++){let l=ge()*i,c=Yn(170,555),h=Yn(.3,1);for(let u=0;u<52;u++){let d=l+Yn(-140,140)*h,p=c+Yn(-26,25)*h,g=Yn(7,63)*h;for(let x of[0,i,-i]){let f=n.createRadialGradient(d+x,p,0,d+x,p,g);f.addColorStop(0,"#fffef434"),f.addColorStop(.63,"#fffef41e"),f.addColorStop(1,"#fffef400"),ye(n,f,d+x-g,p-g,2*g,2*g)}}}});t.wrapT=on;let e=new de(new Hi(840,48,32),new Sn({map:t,side:Te,fog:!1,depthWrite:!1}));return e.material.map.repeat.y=2,e.material.map.offset.y=-.85,e.renderOrder=-10,s.add(e),e}function qg(s,t){let e=s;for(let n=0;n<t.length&&e.length;n++){let[i,r]=t[n],[o,a]=t[(n+1)%t.length],l=h=>(o-i)*(h[1]-r)-(a-r)*(h[0]-i),c=e;e=[];for(let h=0;h<c.length;h++){let u=c[h],d=c[(h+1)%c.length],p=l(u),g=l(d);if(p>=0&&e.push(u),p>=0!=g>=0){let x=p/(p-g);e.push([u[0]+x*(d[0]-u[0]),u[1]+x*(d[1]-u[1])])}}}return e.length>=3?e:[]}function Yg(s){let t=0;for(let e=0,n=s.length-1;e<s.length;n=e++)t+=s[n][0]*s[e][1]-s[e][0]*s[n][1];return t/2}function Zg(s,t,e){let n=!1;for(let i=0,r=e.length-1;i<e.length;r=i++){let[o,a]=e[i],[l,c]=e[r];a>t!=c>t&&s<(l-o)*(t-a)/(c-a)+o&&(n=!n)}return n}var $g=s=>{let t=[];for(let e=0;e<s.length;e+=2)t.push([s[e]/10,s[e+1]/10]);return t.length>1&&t[0][0]===t[t.length-1][0]&&t[0][1]===t[t.length-1][1]&&t.pop(),t};function fw(s){let t=s.map($g).filter(i=>i.length>=3);if(t.length<2)return t.map(i=>[i]);let e=t.map((i,r)=>t.reduce((o,a,l)=>o+(l!==r&&Zg(i[0][0],i[0][1],a)?1:0),0)),n=t.map((i,r)=>e[r]%2?null:[i]).filter(Boolean);return t.forEach((i,r)=>{if(e[r]%2===0)return;let o=n.find(a=>Zg(i[0][0],i[0][1],a[0]));o&&o.push(i)}),n}function Cu(s,t,e){let n=[];for(let i=0;i<8;i++)n.push([s+e*Math.cos(i*Math.PI/4),t+e*Math.sin(i*Math.PI/4)]);return n}function Au(s,t){let e=$g(s),n=[],i=t/2;for(let r=1;r<e.length;r++){let[o,a]=e[r-1],[l,c]=e[r],h=Math.hypot(l-o,c-a);if(h<1e-6)continue;let u=-(c-a)/h*i,d=(l-o)/h*i;n.push([[[o+u,a+d],[o-u,a-d],[l-u,c-d],[l+u,c+d]]]),r<e.length-1&&t>1.5&&n.push([Cu(l,c,i)])}return n}var Eu=s=>typeof s[0]=="number"?[s]:s;function dw(s,t,e){let n=s.width||1;switch(s.kind){case"fill":return fw(Eu(t.g));case"outline":return Eu(t.g).flatMap(i=>Au([...i,i[0],i[1]],n));case"line":return Eu(t.g).flatMap(i=>Au(i,n));case"road":return Eu(t.g).flatMap(i=>Au(i,ai(t.tags)));case"dot":return[[Cu(t.g[0]/10,t.g[1]/10,s.radius)]];case"ring":return[[Cu(t.g[0]/10,t.g[1]/10,s.radius+n/2),Cu(t.g[0]/10,t.g[1]/10,Math.max(.1,s.radius-n/2)).reverse()]];case"lot":{let i=[],r=[e[0]*1e3*10,e[1]*1e3*10],o=[r[0]+1e3*10,r[1]+1e3*10];for(let a of t[3])for(let l of a)for(let c=0,h=l.length-2;c<l.length;h=c,c+=2){let u=l[h],d=l[h+1],p=l[c],g=l[c+1];u===p&&(u<=r[0]||u>=o[0])||d===g&&(d<=r[1]||d>=o[1])||i.push(...Au([u,d,p,g],n))}return i}}return[]}function Jg(s,t,e,n,i,r,o,a){let l=r.step,c=s*1e3,h=t*1e3,u=Math.round(1e3/l),d=[],p=[],g=[],x=[],f=new Map;for(let m of e||[])f.has(m.layer)||f.set(m.layer,[]),f.get(m.layer).push(m.f);return i.passes.forEach((m,_)=>{let y=m.layer==="massgis:parcels"?n||[]:f.get(m.layer)||[];if(m.filter&&(y=y.filter(m.filter)),!y.length)return;let v=a(m.color),M=.04+_*.004+(m.raise||0),w=0;for(let S of y)for(let A of dw(m,S,[s,t])){let b=1/0,T=1/0,P=-1/0,U=-1/0;for(let[k,D]of A[0])b=Math.min(b,k),P=Math.max(P,k),T=Math.min(T,D),U=Math.max(U,D);let V=Math.max(0,Math.floor((b-c)/l)),W=Math.min(u-1,Math.floor((P-c)/l)),z=Math.max(0,Math.floor((T-h)/l)),R=Math.min(u-1,Math.floor((U-h)/l));for(let k=V;k<=W;k++)for(let D=z;D<=R;D++){let Z=c+k*l,st=h+D*l,j=Z+l,ot=st+l;for(let pt of[[[Z,st],[j,st],[j,ot]],[[Z,st],[j,ot],[Z,ot]]]){let X=qg(A[0],pt);if(!X.length||Math.abs(Yg(X))<1e-4)continue;let K=A.slice(1).map(B=>qg(B,pt)).filter(B=>B.length&&Math.abs(Yg(B))>1e-4),N=X.concat(...K);for(let B of o(X.map(q=>({x:q[0],y:q[1]})),K.map(q=>q.map(O=>({x:O[0],y:O[1]}))))){for(let q of B){let[O,Q]=N[q];d.push(O,r.surface(O,Q)+M,-Q),p.push(...v)}w++}}}if(m.raise)for(let k of A)for(let D=0;D<k.length;D++){let[Z,st]=k[D],[j,ot]=k[(D+1)%k.length],pt=(Z+j)/2,X=(st+ot)/2;if(pt<c||pt>=c+1e3||X<h||X>=h+1e3)continue;let K=Math.hypot(j-Z,ot-st),N=Math.max(1,Math.ceil(K/20));for(let B=0;B<N;B++){let q=B/N,O=(B+1)/N,Q=[Z+(j-Z)*q,st+(ot-st)*q],nt=[Z+(j-Z)*O,st+(ot-st)*O],ut=r.surface(Q[0],Q[1]),I=r.surface(nt[0],nt[1]);g.push(Q[0],ut,-Q[1],nt[0],I,-nt[1],nt[0],I+M,-nt[1],Q[0],ut,-Q[1],nt[0],I+M,-nt[1],Q[0],ut+M,-Q[1])}}}x.push({layer:m.layer,n:y.length,triangles:w,source:m.source,illustration:m.illustration})}),{position:d,color:p,passes:x,kerbs:g}}function Ru(s,t,e){s.beginPath();for(let n of t){s.moveTo(n[0],n[1]);for(let i=2;i<n.length;i+=2)s.lineTo(n[i],n[i+1]);e&&s.closePath()}}var Iu=s=>typeof s[0]=="number"?[s]:s;function Kg(s,t,e,n,i,r,o){let a=t/1e3,l=10/a;s.setTransform(a/10,0,0,-a/10,-e*1e3*a,(n+1)*1e3*a),s.fillStyle=o.ground,s.fillRect(e*1e3*10,n*1e3*10,1e3*10,1e3*10);let c=[{layer:"ground",n:1,source:o.groundSource||"USGS",illustration:o.groundIllustration}],h=new Map;for(let p of i||[])h.has(p.layer)||h.set(p.layer,[]),h.get(p.layer).push(p.f);let u=[e*1e3*10,n*1e3*10],d=[(e+1)*1e3*10,(n+1)*1e3*10];for(let p of o.passes){let g=p.layer==="massgis:parcels"?r||[]:h.get(p.layer)||[];if(p.filter&&(g=g.filter(p.filter)),!!g.length){if(s.fillStyle=s.strokeStyle=p.color,s.lineWidth=Math.max((p.width||1)*10,l),s.lineCap=s.lineJoin="round",s.setLineDash&&s.setLineDash(p.dash?p.dash.map(x=>x*10):[]),p.kind==="fill")for(let x of g)Ru(s,Iu(x.g),!0),s.fill("evenodd");else if(p.kind==="outline")for(let x of g)Ru(s,Iu(x.g),!0),s.stroke();else if(p.kind==="line")Ru(s,g.flatMap(x=>Iu(x.g)),!1),s.stroke();else if(p.kind==="road"){let x=[...g].sort((f,m)=>ai(m.tags)-ai(f.tags));for(let f of x)s.lineWidth=Math.max(ai(f.tags)*10,l),Ru(s,Iu(f.g),!1),s.stroke()}else if(p.kind==="lot"){s.beginPath();for(let x of g)for(let f of x[3])for(let m of f)for(let _=0,y=m.length-2;_<m.length;y=_,_+=2){let v=m[y],M=m[y+1],w=m[_],S=m[_+1];v===w&&(v<=u[0]||v>=d[0])||M===S&&(M<=u[1]||M>=d[1])||(s.moveTo(v,M),s.lineTo(w,S))}s.stroke()}else if(p.kind==="dot"||p.kind==="ring"){let x=Math.max(p.radius*10,l);s.beginPath();for(let f of g)s.moveTo(f.g[0]+x,f.g[1]),s.arc(f.g[0],f.g[1],x,0,Math.PI*2);p.kind==="dot"?s.fill():s.stroke()}c.push({layer:p.layer,n:g.length,source:p.source,illustration:p.illustration})}}return s.setLineDash&&s.setLineDash([]),c}var pw=155,mw=.6,jg=new WeakMap;function Qg(s,t,e,n,i){let r=jg.get(s);r||(r=new Float32Array(4*s.length),s.forEach((c,h)=>{let u=Array.isArray(c[0])?c[0]:c,d=1/0,p=-1/0,g=1/0,x=-1/0;for(let f=0;f<u.length;f+=2)d=Math.min(d,u[f]),p=Math.max(p,u[f]),g=Math.min(g,u[f+1]),x=Math.max(x,u[f+1]);r.set([d,p,g,x],4*h)}),jg.set(s,r));let o=t*10,a=e*10,l=n*n*100;for(let c=0;c<s.length;c++){let h=4*c,u=Math.max(0,r[h]-o,o-r[h+1]),d=Math.max(0,r[h+2]-a,a-r[h+3]);u*u+d*d<=l&&i(s[c])}}function tx(s){let{THREE:t,data:e}=s,n=s.renderer.capabilities.getMaxAnisotropy(),i=null,r=null,o=null,a=null,l=(()=>{let m=new t.Color;return _=>(m.set(_.slice(0,7)),[m.r,m.g,m.b,_.length>7?parseInt(_.slice(7,9),16)/255:1])})(),c=m=>m.map(_=>new t.Vector2(_.x,_.y)),h=(m,_)=>t.ShapeUtils.triangulateShape(c(m),_.map(c)),u={1:[256,128],2:[1024,512],3:[256,128]};function d(m){let _=s.style(),y=_.name==="illustrated",v=u[m.level][s.phone()?1:0],M=document.createElement("canvas");M.width=M.height=v;let w=m.level===3?{..._,passes:[]}:_,S=Kg(M.getContext("2d"),v,m.i,m.j,m.items,m.data.p,w),A=new t.CanvasTexture(M);A.colorSpace=t.SRGBColorSpace,A.anisotropy=n,A.minFilter=t.LinearMipmapLinearFilter;let b=new t.Group,T=y?(U,V)=>e.terrain.height(U,V)-mw:e.terrain.height,P=dg(t,m.i,m.j,T,e.terrain.step,A,_);if(P.userData.painted=S,P.userData.parcels=m.data.p,P.receiveShadow=!0,b.add(P),m.level===3){let U=Jg(m.i,m.j,m.items,m.data.p,_,e.terrain,h,l);for(let V of yg(t,U,_,[m.i,m.j]))b.add(V);P.userData.painted=U.passes}return b}function p(){if(i)return i;i=Tu();for(let m of Object.values(i))m.mat.map&&(m.mat.map.anisotropy=Math.min(8,n)),m.mat.userData.shared=!0;return i}function*g(m,_){let y=e.streets,v=p(),M=s.phone()?420:640,w=new Xs(v.grass),S=new Xs(v.pave),A=new Xs(v.walk),b=new Xs(v.solid),T=new t.Color(16777215),P=new t.Color(5341075),U=new t.Color(15657433),V=0,W=function*(D,Z,st,j=T){let ot=[];Qg(D,m,_,M,pt=>ot.push(pt));for(let pt of ot)Z.plane(pt,st,j),++V%300===0&&(yield)};yield*W(y.lawns,w,.31),yield*W(y.water,b,-.13,P),yield*W(y.roads,S,0),yield*W(y.drives,S,.33),yield*W(y.footpaths,A,.365),yield*W(y.walks,A,.39),yield*W(y.markings,b,.025,U);let z=[];Qg(y.curbs,m,_,M,D=>z.push(D));for(let D=0;D<z.length;D++)Ug(b,z[D]),D%64===63&&(yield);let R=new t.Group;R.name="street section",w.mount(R,"Lawns and parks"),S.mount(R,"Roads and driveways"),A.mount(R,"Sidewalks and paths"),b.mount(R,"Kerbs, paint and water");let k={"Lawns and parks":"lawn texture on mapped parks and open space","Roads and driveways":"asphalt texture; "+y.illustration.roads,"Sidewalks and paths":"paving texture"+(y.illustration.walks?"; "+y.illustration.walks:"")+"; "+y.illustration.footpaths,"Kerbs, paint and water":(y.illustration.curbs?y.illustration.curbs+" and kerb height; ":"")+y.illustration.markings+"; water colour"};for(let D of R.children)D.userData={illustration:k[D.name],kind:"street section"},D.raycast=()=>{};return yield,yield*Vg(R,e.viewerTerrain,m,_),R}function x(){r&&(s.world.remove(r.group),r.group.traverse(m=>m.geometry&&m.geometry.dispose()),r=null),o=null}function f(){if(s.state.mode!=="illustrated"||!e.streets||!s.ready())return;let m=s.camera.position.x,_=-s.camera.position.z;if(!o&&(!r||Math.hypot(m-r.x,_-r.y)>pw)&&(o={x:m,y:_,it:g(m,_),t0:performance.now(),work:0}),!o)return;let y=performance.now()+(s.phone()?4:6),v=performance.now();for(;performance.now()<y;){let M=o.it.next();if(!M.done)continue;let w=r;r={x:o.x,y:o.y,group:M.value},s.world.add(M.value),w&&(s.world.remove(w.group),w.group.traverse(S=>S.geometry&&S.geometry.dispose())),o.work+=performance.now()-v,a={x:o.x,y:o.y,wallMs:Math.round(performance.now()-o.t0),workMs:Math.round(o.work),meshes:M.value.children.length,triangles:M.value.children.reduce((S,A)=>S+(A.geometry.index?A.geometry.index.count:A.geometry.attributes.position.count)/3,0)},s.emit("block",a),o=null;return}o.work+=performance.now()-v}return{tile:d,frame:f,mode:x,streets:x,stats:()=>({block:a,building:!!o}),settled:()=>s.state.mode!=="illustrated"||!!r&&!o}}function gw(s){return s=Math.imul((s|0)^2654435769,2246822507),s^=s>>>13,s=Math.imul(s,3266489909),(s^s>>>16)>>>0}function ax(s){let t=new Map;for(let[e,n,i,r]of s.structures)t.set(e,[n,i,r]);return{snapshot:s.snapshot,get(e){let n=t.get(e);if(!n)return null;let[i,r,o,a,l,c,h,u]=s.parcels[n[0]];return{loc:i,use:r,style:s.styles[o],stories:a,year:l,units:c,front:s.fronts[h],useDesc:s.uses[u],main:!!n[1],share:n[2]}}}}function xw(s){let t=[];for(let e of s[5]){let n=e[0],i=[];for(let a=0;a<n.length;a+=2)i.push([n[a]/10,n[a+1]/10]);i.length>2&&i[0][0]===i[i.length-1][0]&&i[0][1]===i[i.length-1][1]&&i.pop();let r=0;for(let a=0,l=i.length-1;a<i.length;l=a++)r+=i[l][0]*i[a][1]-i[a][0]*i[l][1];r<0&&i.reverse();let o=[];for(let a=0;a<i.length;a++){let l=i[(a+i.length-1)%i.length],c=i[a],h=i[(a+1)%i.length],u=c[0]-l[0],d=c[1]-l[1],p=h[0]-c[0],g=h[1]-c[1],x=Math.hypot(u,d),f=Math.hypot(p,g);x<.3||f>.3&&Math.abs(u*g-d*p)/(x*f)<.035&&u*p+d*g>0||o.push(c)}o.length>=3&&t.push({pts:o,area:Math.abs(r)/2,holes:e.length-1})}return t.sort((e,n)=>n.area-e.area)}function yw(s,t){let e=null;for(let _=0;_<s.length;_++){let y=s[_],v=s[(_+1)%s.length],M=Math.hypot(v[0]-y[0],v[1]-y[1]);if(M<1e-6)continue;let w=(v[0]-y[0])/M,S=(v[1]-y[1])/M,A=1/0,b=-1/0,T=1/0,P=-1/0;for(let[V,W]of s){let z=V*w+W*S,R=-V*S+W*w;A=Math.min(A,z),b=Math.max(b,z),T=Math.min(T,R),P=Math.max(P,R)}let U=(b-A)*(P-T);(!e||U<e.s)&&(e={s:U,ux:w,uy:S,a0:A,a1:b,b0:T,b1:P})}let{ux:n,uy:i,a0:r,a1:o,b0:a,b1:l,s:c}=e,h=(r+o)/2,u=(a+l)/2,d=h*n-u*i,p=h*i+u*n,g=n,x=i,f=(o-r)/2,m=(l-a)/2;return m>f&&([g,x,f,m]=[-i,n,m,f]),{cx:d,cy:p,ax:g,ay:x,L:f,W:m,fill:c>0?t/c:0}}var ex=["#f1eee1","#bbcbc9","#c4bcad","#8d9c93","#b5bbc1","#d5cfb8","#9eacb6","#ece7d8","#d9c6b7","#a6aba3","#d6d9d5","#768d9c","#f0d59f","#637a85","#8e9b89","#b9b9ab","#8094ac","#e4dccb","#c9cfc4"],nx=["#efe8d6","#ede6db","#fbf8f0","#e7e4dc"],ix=["#3f5054","#4f5a44","#704738","#354b57","#745d50","#454744","#7a3b32","#2f3f4f"],sx=["#ffffff","#f3e6dc","#e8ddd8","#fbeee2"],rx=["#d9d2c3","#cfc6b4","#e2ddd2","#bdb6a8","#c9c2b0"],ox=[[.58,.58,.6],[.5,.47,.45],[.42,.44,.48],[.62,.56,.5],[.36,.37,.4]],vw=[[/^Col|Garr|Tudor/i,"COLONIAL"],[/Cape/i,"CAPE"],[/Victorian/i,"VICTORIAN"],[/3 Family/i,"THREE-DECKER"],[/2 Family|Duplex|Conv 2/i,"TWO-FAMILY"],[/Convent/i,"CONVENTIONAL"],[/Modern|Contemp/i,"MODERN"],[/Mid\/Hi|Office/i,"CONDO-MID"],[/4-8|Apart|Garden|Dorm/i,"APARTMENTS"]];function _w(s){for(let[t,e]of vw)if(t.test(s||""))return e;return String(s||"").toUpperCase()}function Mw(s,t){return s?s.main?s.front==="house"&&t<300?"outbuilding":s.front:t<900?"outbuilding":s.front==="house"?"house":s.front:t<450?"outbuilding":"other"}function bw(s,t,e){let n=gw(s),i=e?.year||0,r=_w(e?.style),o,a=(n>>>8)%100;t==="house"||t==="threedecker"||t==="outbuilding"||t==="other"?o=t==="outbuilding"?a<70?"boards":"stucco":a<66?"boards":a<84?"shingle":i&&i<1950&&a<93?"brick":"stucco":t==="apartment"?o=a<55?"brick":a<80?"tan":"stucco":t==="shop"?o=a<50?"brick":a<70?"tan":"stucco":t==="office"||t==="civic"?o=a<45?"brick":a<70?"tan":"stucco":o=a<60?"block":a<80?"brick":"stucco";let l=o==="brick"||o==="tan",c=l?sx[(n>>>4)%sx.length]:o==="stucco"||o==="block"?rx[(n>>>4)%rx.length]:ex[(n>>>10)%ex.length],h=t==="industrial"||t==="office"||r==="MODERN"||r==="CONDO-MID"||i>=1960&&t!=="house"?"modern":t==="threedecker"||t==="apartment"||t==="shop"||/COLONIAL/.test(r)?"paired":"single";return{seed:n,finish:o,wall:c,shape:h,year:i,style:r,kind:o==="boards"||o==="shingle"?"wood":l?"brick":"stucco",trim:nx[n%nx.length],accent:ix[(n>>>3)%ix.length],roofTint:ox[(n>>>6)%ox.length],flatTint:.62+(n>>>20)%10*.025}}function Sw(s,t,e,n){let i=t?.style||"",r=e.fill>.86;if(s==="threedecker"||s==="apartment"||s==="shop"||s==="office"||s==="industrial")return{form:"flat"};if(s==="civic")return/Church/i.test(i)&&e.W<40?{form:"gable",pitch:1}:{form:"flat"};if(e.W>24||e.fill<.6)return{form:"flat"};if(s==="outbuilding")return r&&e.W<14?{form:"gable",pitch:.45}:{form:"flat"};if(/Modern|Contemp/i.test(i))return{form:"flat"};let o=.72;return/Cape/i.test(i)?o=.92:/Ranch|Split/i.test(i)?o=.42:/Bungalow/i.test(i)&&(o=.62),{form:r&&(/Ranch|Bungalow/i.test(i)&&n%3===0||/Col|Convent|Family/i.test(i)&&n%7===0)?"hip":"gable",pitch:o}}function lx(s,t,e,n){let i=xw(s);if(!i.length)return null;let r=i[0],o=i.reduce((S,A)=>S+A.area,0),a=Mw(e,o),l=t.top,c=0;if(t.height===null){let S=e&&e.main&&e.stories>0&&o>=250?e.stories:0;if(!S)return null;c=S}let h=yw(r.pts,r.area),u=-1/0;for(let S of i)for(let[A,b]of S.pts)u=Math.max(u,n(A,b));let d=bw(s[0],a,e),p=d.kind==="wood"?1.75:a==="shop"||a==="industrial"?.35:.9,g=Math.max(t.base+.3,u+p),x=Sw(a,e,h,d.seed);if(c){let S=Math.max(1,Math.floor(c+.01)),A=c-S>.2,b=g+S*(a==="shop"||a==="industrial"?12:10);x.form!=="flat"?l=b+Math.min(h.W*x.pitch,A?12:9):l=b+2}if(l-g<6)return null;let f=0;x.form!=="flat"&&i.length===1&&!r.holes?(f=Math.min(h.W*x.pitch,.48*(l-g),l-g-7.5),f<2.5&&(x={form:"flat"})):x={form:"flat"};let m=x.form==="flat"?l:l-f,_=m-g-(x.form==="flat"?1.6:.4),y=e&&e.main&&e.stories>=1?Math.floor(e.stories+.01):0;(!y||_/y<7.6||_/y>14.5)&&(y=Math.max(1,Math.round(_/(a==="industrial"?14:10.5)))),_/y>14.5&&(y=Math.ceil(_/13));let v=_/y,M=[],w=[];for(let S of i){let A=S.pts,b=[];if(x.form==="gable"&&S===r){let T=([U,V])=>-(U-h.cx)*h.ay+(V-h.cy)*h.ax,P=[];for(let U=0;U<A.length;U++){let V=A[U],W=A[(U+1)%A.length],z=T(V),R=T(W);if(P.push(V),z>.05&&R<-.05||z<-.05&&R>.05){let k=z/(z-R);P.push([V[0]+(W[0]-V[0])*k,V[1]+(W[1]-V[1])*k])}}A=P;for(let U of A)b.push(m+f*Math.max(0,1-Math.abs(T(U))/h.W))}else for(let T=0;T<A.length;T++)b.push(m);w.push({pts:A,tops:b,main:S===r});for(let T=0;T<A.length;T++){let P=(T+1)%A.length,[U,V]=A[T],[W,z]=A[P],R=Math.hypot(W-U,z-V);R<.05||M.push({x0:U,y0:V,x1:W,y1:z,len:R,nx:(z-V)/R,ny:-(W-U)/R,z0:b[T],z1:b[P],body:R>=5.5&&_>=6.5})}}return{row:s[0],cls:a,look:d,roof:{...x,rise:f,box:h},base:t.base,floor:g,eave:m,top:l,levels:y,storey:v,wallH:_,rings:w,walls:M,drawnFrom:c,area:o,info:e}}function cx(s,t=120){let e=new Map;for(let[n,i,r]of s||[])for(let o=0;o+3<i.length;o+=2){let a={x0:i[o]/10,y0:i[o+1]/10,x1:i[o+2]/10,y1:i[o+3]/10,name:n,major:r},l=Math.floor(Math.min(a.x0,a.x1)/t),c=Math.floor(Math.max(a.x0,a.x1)/t),h=Math.floor(Math.min(a.y0,a.y1)/t),u=Math.floor(Math.max(a.y0,a.y1)/t);for(let d=l;d<=c;d++)for(let p=h;p<=u;p++){let g=d+","+p;e.has(g)||e.set(g,[]),e.get(g).push(a)}}return{near(n,i,r){let o=new Set;for(let a=Math.floor((n-r)/t);a<=Math.floor((n+r)/t);a++)for(let l=Math.floor((i-r)/t);l<=Math.floor((i+r)/t);l++)for(let c of e.get(a+","+l)||[])o.add(c);return o}}}function ww(s,t,e=75){let n=(t.x0+t.x1)/2,i=(t.y0+t.y1)/2,r=null;for(let o of s.near(n+t.nx*e/2,i+t.ny*e/2,e/2+10)){let a=o.x1-o.x0,l=o.y1-o.y0,c=t.nx*l-t.ny*a;if(Math.abs(c)<1e-6)continue;let h=((o.x0-n)*l-(o.y0-i)*a)/c,u=((o.x0-n)*t.ny-(o.y0-i)*t.nx)/c;if(h<=0||h>e||u<-.02||u>1.02)continue;let d=Math.hypot(a,l),p=Math.abs(t.nx*a+t.ny*l)/d;p>.55||(!r||h<r.d)&&(r={d:h,name:o.name,major:o.major,square:1-p})}return r}function hx(s,t){if(!t)return-1;let e=-1,n=-1/0;return s.walls.forEach((i,r)=>{if(!i.body||i.len<7.5)return;let o=ww(t,i);if(!o||o.d>70)return;let a=Math.min(i.len,40)*.6-o.d*.5+(o.name?6:0)+o.major*4+o.square*8;a>n&&([n,e,i.streetD]=[a,r,o.d])}),e>=0&&(s.walls[e].street=!0),e}function go(s){let t=Math.max(1,Math.round(s.len/8.1));return{n:t,slot:s.len/t}}function ux(s){if(s.front<0||s.look.kind!=="wood"||s.cls!=="house"&&s.cls!=="threedecker")return 0;let t=s.walls[s.front];return!t||t.len<15||!(t.streetD>=30)||go(t).n<2?0:s.cls==="threedecker"?Math.min(3,s.levels):/TWO-FAMILY|CONVENTIONAL/.test(s.look.style)&&s.levels>=2?s.look.seed%3?2:1:s.look.seed%3===0?0:1}function Pu(s,t){let{n:e}=go(t);return e<=1?0:e===3&&/COLONIAL|CAPE/.test(s.look.style)?1:s.look.seed%2?0:e-1}var Tw=.9;function Aw(){return{pos:[],uv:[],col:[],wb:[],wi:[],fp:[],site:[],starts:[],tris:0}}function fx(s,t,e,n=""){let i=new Map,r=new s.Color,o=new s.Color,a=new s.Color,l=t.map(f=>f.record),c=-1,h=f=>{i.has(f)||i.set(f,Aw());let m=i.get(f);for(;m.starts.length<=c;)m.starts.push(m.tris);return m},u=null;function d(f,m,_){for(let y=0;y<3;y++){let[v,M,w]=m[y];f.pos.push(v,w,-M),f.uv.push(_[y][0],_[y][1]),f.col.push(u.col.r,u.col.g,u.col.b),f.wb.push(u.base),f.wi.push(u.eaveRel,u.interior),f.fp.push(u.frame.r,u.frame.g,u.frame.b),f.site.push(u.cx,u.cy)}f.tris++}function p(f,m,_,y,v,M,w,S,A){let b=(m.x1-m.x0)/m.len,T=(m.y1-m.y0)/m.len,P=(st,j)=>[m.x0+b*st,m.y0+T*st,j],U=P(_,v),V=P(y,M),W=P(y,S),z=P(_,w),R=A(_,v),k=A(y,M),D=A(y,S),Z=A(_,w);d(f,[U,V,W],[R,k,D]),d(f,[U,W,z],[R,D,Z])}function g(f,m,_,y){let v=m.map(([M,w])=>new s.Vector2(M,w));for(let M of s.ShapeUtils.triangulateShape(v,[])){let w=M.map(S=>[m[S][0],m[S][1],_(m[S])]);d(f,w,w.map(y))}}for(let f of t){c++;let m=f.look,_=m.finish==="brick"||m.finish==="tan";r.set(m.wall),o.set(m.trim),u={col:r.clone(),frame:o.clone(),base:f.base,eaveRel:f.eave-f.base,interior:(f.cls==="house"||f.cls==="threedecker"||f.cls==="apartment"?0:2)+f.row*.618%1*.4,cx:f.roof.box.cx,cy:f.roof.box.cy};let y=u.col,v=u.frame,M=_?a.set("#b9a99a"):a.set(m.finish==="block"?"#a8a39a":"#9d978d"),w=f.floor+f.levels*f.storey;f.walls.forEach((R,k)=>{let D=ot=>ot,Z=(ot,pt)=>[D(ot)/8,(pt-f.base)/8];u.col=M,p(h("plain:stucco"),R,0,R.len,f.base,f.base,f.floor,f.floor,Z),u.col=y;let st=R.z0,j=R.z1;if(R.body){let{slot:ot}=go(R),pt=(N,B)=>[N/ot,(B-f.floor)/f.storey];f.front===k&&f.cls==="shop"?(p(h("mask:"+m.finish+":shop"),R,0,R.len,f.floor,f.floor,f.floor+f.storey,f.floor+f.storey,pt),f.levels>1&&p(h("mask:"+m.finish+":"+m.shape),R,0,R.len,f.floor+f.storey,f.floor+f.storey,w,w,pt)):p(h("mask:"+m.finish+":"+m.shape),R,0,R.len,f.floor,f.floor,w,w,pt);let K=(N,B)=>[N/ot,(B-f.floor)/f.storey];(st>w+.02||j>w+.02)&&p(h("plain:"+m.finish),R,0,R.len,w,w,st,j,K)}else p(h("plain:"+m.finish),R,0,R.len,f.floor,f.floor,st,j,(ot,pt)=>[ot/8.1,(pt-f.floor)/10.5])});let S=f.roof,A=S.box,{ax:b,ay:T,cx:P,cy:U,L:V,W}=A,z=(R,k)=>[P+b*R-T*k,U+T*R+b*k];if(u.col=a.setRGB(...m.roofTint),S.form==="gable"||S.form==="hip"){let R=A.fill>.86,k=h("roof");if(R||S.form==="hip"){let D=Tw,Z=S.form==="hip"?D:.8,st=N=>f.eave+S.rise*(1-Math.abs(N)/W),j=S.form==="hip"?Math.max(0,V-W):V+Z,ot=Math.hypot(W,S.rise),pt=(N,B)=>[N/10,(W-Math.abs(B))/W*ot/8];for(let N of[1,-1]){let B=N*(W+D),q=st(W+D),O=[[-(V+Z),B],[V+Z,B],[j,0],[-j,0]],Q=O.map(([ut,I])=>[...z(ut,I),I===0?f.eave+S.rise:q]),nt=O.map(([ut,I])=>pt(ut,I));if(d(k,[Q[0],Q[1],Q[2]],[nt[0],nt[1],nt[2]]),d(k,[Q[0],Q[2],Q[3]],[nt[0],nt[2],nt[3]]),S.form==="hip"){let ut=N*(V+D),I=f.eave-S.rise*D/W,tt=[[ut,-(W+D)],[ut,W+D],[N*j,0]],H=tt.map(([G,rt],ct)=>[...z(G,rt),ct===2?f.eave+S.rise:I]),Y=tt.map(([G,rt])=>[rt/10,(V+D-Math.abs(G))/W*ot/8]);d(k,H,Y)}}u.col=v;let X=h("trim"),K=st(W+D);for(let N of[1,-1]){let B=N*(W+D),q=[...z(-(V+Z),B),K],O=[...z(V+Z,B),K],Q=[q[0],q[1],K-.55],nt=[O[0],O[1],K-.55];if(d(X,[Q,nt,O],[[0,0],[1,0],[1,1]]),d(X,[Q,O,q],[[0,0],[1,1],[0,1]]),S.form==="gable")for(let ut of[1,-1]){let I=ut*(V+Z),tt=[...z(I,B),K],H=[...z(I,0),f.eave+S.rise];d(X,[[tt[0],tt[1],tt[2]-.5],[H[0],H[1],H[2]-.5],H],[[0,0],[1,0],[1,1]]),d(X,[[tt[0],tt[1],tt[2]-.5],H,tt],[[0,0],[1,1],[0,1]])}}u.col=y}else{let D=f.rings.find(st=>st.main),Z=([st,j])=>-(st-P)*T+(j-U)*b;for(let st of[1,-1]){let j=D.pts.filter(ot=>st*Z(ot)>=-.06);j.length<3||g(k,j,ot=>f.eave+S.rise*Math.max(0,1-Math.abs(Z(ot))/W),ot=>[(ot[0]-P)*b/10+(ot[1]-U)*T/10,Z(ot)/8])}}}else{let R=h("flat");u.col=a.setScalar(m.flatTint);for(let k of f.rings)g(R,k.pts,()=>f.top-.05,D=>[D[0]/12,D[1]/12]);if(u.col=y,f.cls!=="outbuilding"&&f.cls!=="industrial"&&f.top-f.floor>12){u.col=_?a.set("#d8cfbf"):v;let k=h("trim"),D=f.rings.find(ot=>ot.main),Z=f.cls==="threedecker"?1.3:.85,st=f.top-(f.cls==="threedecker"?1.5:1.1),j=f.top+.3;for(let ot of f.walls){if(!ot.body&&ot.len<2||!D.pts.some(nt=>nt[0]===ot.x0&&nt[1]===ot.y0))continue;let pt=(ot.x1-ot.x0)/ot.len,X=(ot.y1-ot.y0)/ot.len,K=(nt,ut,I)=>[ot.x0+pt*nt+ot.nx*ut,ot.y0+X*nt+ot.ny*ut,I],N=-Z,B=ot.len+Z,q=[K(N,Z,st),K(B,Z,st),K(B,Z,j),K(N,Z,j)],O=[K(N,0,st),K(B,0,st),K(B,Z,st),K(N,Z,st)],Q=[K(N,Z,j),K(B,Z,j),K(B,0,j),K(N,0,j)];for(let nt of[q,O,Q])d(k,[nt[0],nt[1],nt[2]],[[0,0],[1,0],[1,1]]),d(k,[nt[0],nt[2],nt[3]],[[0,0],[1,1],[0,1]])}u.col=y}}}c=t.length;let x=new s.Group;x.name="fronts "+n;for(let[f,m]of i){if(!m.tris)continue;for(;m.starts.length<t.length;)m.starts.push(m.tris);let _=new s.BufferGeometry;_.setAttribute("position",new s.Float32BufferAttribute(m.pos,3)),_.setAttribute("uv",new s.Float32BufferAttribute(m.uv,2)),_.setAttribute("color",new s.Float32BufferAttribute(m.col,3)),_.setAttribute("wallBase",new s.Float32BufferAttribute(m.wb,1)),_.setAttribute("wallInfo",new s.Float32BufferAttribute(m.wi,2)),f.startsWith("mask:")&&(_.setAttribute("framePaint",new s.Float32BufferAttribute(m.fp,3)),_.setAttribute("site",new s.Float32BufferAttribute(m.site,2))),_.computeVertexNormals(),_.computeBoundingSphere();let[y,v,M]=f.split(":"),w=y==="mask"?e.masked(v,M):y==="plain"?e.plain(v):y==="roof"?e.roof:y==="flat"?e.flat:e.trim,S=new s.Mesh(_,w);S.name="fronts "+f+" "+n,S.castShadow=S.receiveShadow=!0,S.userData={kind:"structures",source:"MassGIS",starts:m.starts,records:l,illustration:y==="roof"||y==="flat"?"roof form and cover":y==="trim"?"eaves, rakes and cornices":"wall finish, paint and painted windows"},x.add(S)}return x}function mx(s){let t=s>>>0||2654435769;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function gx(s){let t=2166136261;for(let e=0;e<s.length;e++)t^=s.charCodeAt(e),t=Math.imul(t,16777619);return t>>>0}var Zn=(s,t,e)=>s<t?t:s>e?e:s;function yo(s,t){if(typeof s=="string"){let e=s.trim().replace(/^#/,"");if(/^[0-9a-f]{3}$/i.test(e)&&(e=e.replace(/./g,n=>n+n)),/^[0-9a-f]{6}$/i.test(e))return"#"+e.toLowerCase()}return typeof s=="number"&&s>=0&&s<=16777215?"#"+(s|0).toString(16).padStart(6,"0"):t}function Qt(s,t){let e=parseInt(s.slice(1),16);return"#"+[e>>16,e>>8&255,e&255].map(i=>Zn(Math.round(t>=1?i+(255-i)*(t-1):i*t),0,255)).map(i=>i.toString(16).padStart(2,"0")).join("")}var li=(s,t)=>Number.isFinite(+s)?+s:t;function xx(s,t,e){let n=String(s||"").toUpperCase();return t==="glass"||t==="metal"||/MODERN|CONTEMP|CONDO-?MID|OFFICE|LAB/.test(n)||e>=1960?"modern":/TUDOR/.test(n)?"tudor":/THREE|DECKER|3-DECK|TRIPLE/.test(n)?"threedecker":/COLONIAL|CAPE|GARRISON|GEORGIAN|FEDERAL/.test(n)?e&&e<1830?"federal":"colonial":/GREEK/.test(n)?"greek":/ITALIAN|MANSARD|EMPIRE/.test(n)?"italianate":/QUEEN|SHINGLE|STICK/.test(n)?"queenanne":/APART|MULT|ROW|TENEMENT|>8|4-8/.test(n)?e&&e<1885?"italianate":e&&e<1945?"apartment":"modern":e?e<1830?"federal":e<1858?"greek":e<1885?"italianate":e<1912?/VICTORIAN/.test(n)||e<1895?"queenanne":"threedecker":e<1945?"colonial":"modern":/VICTORIAN/.test(n)?"queenanne":"threedecker"}function yx(){let s=[],t=0,e=0;return{items:s,feature(n){t++,e=n},B(n,i,r,o,a,l,c){i-n<1e-4||o-r<1e-4||l-a<1e-4||s.push({x0:n,x1:i,y0:r,y1:o,z0:a,z1:l,color:c,group:t,prio:e})},trim(n){for(;s.length>n;){let i=s[0];for(let o of s)(o.prio>i.prio||o.prio===i.prio&&o.group>i.group)&&(i=o);let r=i.group;for(let o=s.length-1;o>=0;o--)s[o].group===r&&s.splice(o,1)}}}}function vx(s,t,e,n){let i=e/2,r=0;for(let o of s){let a=Math.max(o.x0,-i),l=Math.min(o.x1,i),c=Math.max(o.y0,0),h=Math.min(o.y1,n),u=Math.max(o.z0,.006);l-a<1e-4||h-c<1e-4||o.z1-u<1e-4||(t((a+l)/2,(c+h)/2,(u+o.z1)/2,l-a,h-c,o.z1-u,o.color),r++)}return r}var dx={federal:[[[3,3],[3,3]],[[3,2],[3,2]]],greek:[[[3,2],[3,2]]],italianate:[[[2,1],[2,1]],[[1,1],[1,1]]],queenanne:[["border",[1,1]],[[1,1],[1,1]],[[2,1],[1,1]]],threedecker:[[[1,1],[1,1]],[[2,1],[1,1]],[["vert3"],[1,1]]],colonial:[[[3,2],[1,1]],[[3,2],[3,2]],[[2,2],[1,1]]],apartment:[[[1,1],[1,1]],[[2,1],[2,1]],[[3,1],[1,1]]],tudor:[[[2,3],[2,3]]],modern:[[[1,1],[1,1]]]},xo=["#cbc2ad","#aaa7a1","#8d5c4a","#d6cfbf"],px=["#24303a","#2b3640","#1f2a31","#303b44"];function Lu(s,t,e){if(typeof t!="function"||typeof e!="function")throw new TypeError("detailBay needs box and pane callbacks");s=s||{};let n=Zn(li(s.width,6),3.2,11),i=Zn(li(s.height,9),6,14),r=["wood","brick","stone","stucco","metal","glass"].includes(s.kind)?s.kind:"wood",o=li(s.year,0),a=Math.max(0,li(s.story,0)|0),l=Math.max(1,li(s.levels,1)|0),c=s.quality!==0,h=xx(s.style,r,o),u=mx(gx(String(s.seed??0)+"|"+h+"|"+r)),d=yo(s.trim,"#f2efe6"),p=yo(s.accent,"#2f3a33"),g=r==="brick"||r==="stone"||r==="stucco",x=px[u()*px.length|0],f=yx(),m=[];if(h==="modern")return tt(I());let _=(h==="italianate"||h==="apartment")&&u()<.5?p:d,y=g?0:h==="federal"||h==="greek"?.42:h==="threedecker"?.38:.36,v=g?.3:.12,M=c&&!g&&(h==="colonial"||h==="greek"||h==="federal")&&s.front!==!1&&u()<.65,w=Zn(h==="apartment"||h==="italianate"?3.1:h==="federal"?2.7:2.85,2.2,3.3)*(.96+u()*.08),S=n-2*(y+v)-.12,A=(h==="threedecker"||h==="apartment"||h==="colonial")&&S>=2*w+.4&&n>=7.5,b=A?2*w+.4:w,T=M?b/2:0;b=Math.min(b,S-2*T>2?S-2*T:S);let P=M&&S-b>=2*T-1e-9&&T>.8,U=h==="italianate"?1:h==="greek"||h==="federal"?.85:g?.62:.6,V=Zn(a===0?2.75:2.55,1.1,i*.34),W=Zn(i*(a===0?.6:.56)+(u()-.5)*.3,3.2,i-V-U-.12);h==="italianate"&&a===0&&(W=Math.min(W+.5,i-V-U-.12));let z=-b/2,R=b/2,k=V,D=V+W,Z=k+W*.5;if(!c)return tt(ut());e(0,(Z+D)/2,.07,b,D-Z,x),e(0,(k+Z)/2,.064,b,Z-k,Qt(x,.9)),m.push(2);let st=A?.17:.18,j=.2;f.feature(0),f.B(z,z+st,k,D,.05,.165,_),f.B(R-st,R,k,D,.05,.165,_),f.B(z+st-.01,R-st+.01,D-.16,D-.004,.08,.175,_),f.B(z+st-.01,R-st+.01,k,k+j+.04,.05,.155,_),f.B(z+st-.01,R-st+.01,Z-.06,Z+.07,.05,.185,_),A&&(f.feature(0),f.B(-.2,.2,k,D+.012,.04,.2,d));let ot=dx[h]||dx.threedecker,[pt,X]=ot[u()*ot.length|0],K=A?[[z+st,-.2],[.2,R-st]]:[[z+st,R-st]],N=.065,B=.075,q=.145,O=(H,Y,G)=>{f.feature(1);for(let[rt,ct]of K)if(H==="border"){let dt=Math.min(.32,(ct-rt)*.16);f.B(rt+dt-N/2,rt+dt+N/2,Y,G,B,q,_),f.B(ct-dt-N/2,ct-dt+N/2,Y,G,B,q,_),f.B(rt,ct,G-dt-N/2,G-dt+N/2,B,q-.005,_)}else if(H[0]==="vert3")for(let dt=1;dt<3;dt++){let gt=rt+(ct-rt)*dt/3;f.B(gt-N/2,gt+N/2,Y,G,B,q,_)}else{let[dt,gt]=H;for(let vt=1;vt<dt;vt++){let L=rt+(ct-rt)*vt/dt;f.B(L-N/2,L+N/2,Y,G,B,q,_)}for(let vt=1;vt<gt;vt++){let L=Y+(G-Y)*vt/gt;f.B(rt,ct,L-N/2,L+N/2,B,q-.005,_)}}};return pt.length===2&&pt[0]===1&&pt[1]===1||O(pt,Z+.07,D-.16),X.length===2&&X[0]===1&&X[1]===1||O(X,k+j+.04,Z-.06),g?nt():Q(),tt();function Q(){let H=z-y,Y=R+y;f.feature(1),f.B(z-.07,z+.01,k,D+.02,.006,.215,d),f.B(R-.01,R+.07,k,D+.02,.006,.215,d),f.feature(0),f.B(H,z-.06,k,D,.006,.115,d),f.B(R+.06,Y,k,D,.006,.115,d);let G=D+U;if(f.feature(0),f.B(H-.012,Y+.012,D-.01,G-.18,.006,.135,d),h==="italianate"){f.feature(1),f.B(H-v-.08,Y+v+.08,G-.18,G,.006,.42,d),f.feature(2);let rt=.14;f.B(H+.02,H+.02+rt,G-.62,G-.16,.12,.36,Qt(d,.96)),f.B(Y-.02-rt,Y-.02,G-.62,G-.16,.12,.36,Qt(d,.96))}else h==="queenanne"?(f.feature(1),f.B(H-v,Y+v,G-.18,G-.06,.006,.3,d),f.feature(2),f.B(-b*.18,b*.18,G-.06,G,.006,.24,d),f.feature(2),f.B(H,H+y,D-.02,D+y*.9,.11,.17,Qt(d,.97)),f.B(Y-y,Y,D-.02,D+y*.9,.11,.17,Qt(d,.97))):(f.feature(1),f.B(H-v,Y+v,G-.18,G-.05,.006,.3,d),f.feature(3),f.B(H-.03,Y+.03,G-.26,G-.17,.006,.19,Qt(d,.95)),(h==="federal"||h==="greek")&&(f.feature(2),f.B(H-v+.03,Y+v-.03,G-.05,G,.006,.24,d)));if(f.feature(0),f.B(H-v,Y+v,k-.14,k+.01,.006,.3,d),f.feature(1),f.B(H+.05,Y-.05,k-.5,k-.14,.006,.1,d),h==="italianate"&&a===0&&(f.feature(2),f.B(H,H+.13,k-.42,k-.14,.1,.26,d),f.B(Y-.13,Y,k-.42,k-.14,.1,.26,d)),f.feature(3),f.B(H-.07,H+.01,k,D+.01,.006,.155,Qt(d,.97)),f.B(Y-.01,Y+.07,k,D+.01,.006,.155,Qt(d,.97)),P){f.feature(2);let rt=T;f.B(H-.1-rt,H-.1,k,D,.02,.09,p),f.B(Y+.1,Y+.1+rt,k,D,.02,.09,p)}}function nt(){let H=r==="stone"?Qt(xo[u()*2|0],1.04):xo[u()*xo.length|0],Y=r==="brick"?Qt(["#8a3d2d","#7a3428","#9b5038"][u()*3|0],.85):r==="stone"?Qt(H,.8):Qt(d,.9),G=r==="stucco"?.34:.36;f.feature(0),f.B(z-.08,z+.01,k,D,.006,G,Y),f.B(R-.01,R+.08,k,D,.006,G,Y),f.feature(0),f.B(z-.085,R+.085,D-.01,D+.07,.006,G+.006,Qt(Y,.8)),f.feature(3),f.B(z+.005,z+.07,k,D+.02,.03,.2,d),f.B(R-.07,R-.005,k,D+.02,.03,.2,d);let rt=D+U;r==="stucco"?(f.feature(1),f.B(z-.24,R+.24,D+.07,D+.24,.006,.058,Qt(d,.96)),f.feature(2),f.B(z-.2,z-.08,k,D+.1,.006,.05,Qt(d,.96)),f.B(R+.08,R+.2,k,D+.1,.006,.05,Qt(d,.96)),h==="tudor"&&(f.feature(2),f.B(z-.35,R+.35,D+.22,D+.4,.006,.14,p))):h==="italianate"&&r==="brick"?(f.feature(0),f.B(z-v,R+v,D+.07,rt-.1,.006,.12,H),f.feature(1),f.B(z-v-.08,R+v+.08,rt-.1,rt,.006,.26,H),f.feature(2),f.B(z-v+.02,z-v+.16,rt-.42,rt-.08,.1,.24,H),f.B(R+v-.16,R+v-.02,rt-.42,rt-.08,.1,.24,H)):(f.feature(0),f.B(z-v,R+v,D+.07,rt,.006,.14,H),(r==="stone"||h==="apartment"||u()<.3)&&(f.feature(2),f.B(-.16,.16,D+.02,rt-.012,.08,.2,Qt(H,1.05)))),f.feature(0),f.B(z-v,R+v,k-.32,k+.02,.006,.3,r==="stucco"?Qt(d,.95):H),f.feature(2),f.B(z-v+.03,R+v-.03,k-.38,k-.32,.006,.2,Qt(r==="stucco"?d:H,.82))}function ut(){let H=z-(g?.1:y),Y=R+(g?.1:y),G=g?_:d;f.feature(0),f.B(H,Y,k,D,.006,.1,G),e(0,(Z+D)/2,.106,b-.3,D-Z-.2,x),e(0,(k+Z)/2,.106,b-.3,Z-k-.2,Qt(x,.9)),m.push(2),f.feature(0),f.B(z+.1,R-.1,Z-.07,Z+.07,.05,.16,G);let rt=g?r==="stucco"?Qt(d,.95):xo[u()*xo.length|0]:d;f.feature(0),f.B(H-v,Y+v,D,D+U-.12,.006,g?.14:.13,rt),f.feature(0),f.B(H-v,Y+v,k-.2,k+.01,.006,.28,rt),f.feature(1),f.B(H-v-.06,Y+v+.06,D+U-.12,D+U,.006,h==="italianate"?.4:.26,rt),A?(f.feature(1),f.B(-.2,.2,k+.004,D-.004,.05,.17,G)):(f.feature(2),f.B(H+.05,Y-.05,k-.48,k-.2,.006,.09,rt))}function I(){let H=r==="glass"?yo(s.accent,"#8c9297"):p;if(r==="glass"){let E=Zn(i*.2,1.2,2.6),J=.11;e(0,(E+i)/2,.1,n-2*J,i-E-J,x),e(0,E/2,.1,n-2*J,E-J/2,Qt(x,1.25)),m.push(2),f.feature(0),f.B(-n/2,-n/2+J,0,i,.006,c?.32:.22,H),f.B(n/2-J,n/2,0,i,.006,c?.32:.22,H),f.feature(0),f.B(-n/2+J-.01,n/2-J+.01,E-.06,E+.06,.006,.2,H),f.feature(0),f.B(-n/2+J-.01,n/2-J+.01,i-.1,i-.004,.006,.2,H),f.feature(1),f.B(-n/2+J-.01,n/2-J+.01,.004,.1,.006,.2,H),n>6.5&&(f.feature(1),f.B(-.05,.05,E,i-.1,.006,.26,H)),c&&(f.feature(2),f.B(-n/2+J-.01,n/2-J+.01,i-1.3,i-1.22,.006,.16,H),f.feature(3),f.B(-n/2+J-.01,n/2-J+.01,E+.06,E+.1,.12,.17,Qt(H,.7)));return}let Y=Zn(n*(g?.5:.55)*(.95+u()*.1),2.4,n-.7),G=Zn(a===0?2.4:2.2,1,i*.3),rt=Zn(i*.58,3.2,i-G-.6),ct=-Y/2,dt=Y/2,gt=G+rt,vt=.14,L=gt-Math.min(1.2,rt*.25);e(0,(L+gt)/2,.08,Y-2*vt,gt-L-vt,x),e(0,(G+L)/2,.08,Y-2*vt,L-G-vt,Qt(x,.92)),m.push(2),f.feature(0),f.B(ct,ct+vt,G,gt,.03,.168,H),f.B(dt-vt,dt,G,gt,.03,.168,H),f.feature(0),f.B(ct+vt-.01,dt-vt+.01,gt-vt,gt-.004,.03,.16,H),f.B(ct+vt-.01,dt-vt+.01,G+.004,G+vt,.03,.16,H),f.feature(0),f.B(ct-.12,dt+.12,G-.1,G+.01,.006,.24,c?Qt(H,1.2):H),f.feature(1),f.B(ct+vt-.01,dt-vt+.01,L-.05,L+.05,.04,.14,H),c&&(f.feature(1),Y>4&&f.B(-.05,.05,G+vt,L-.05,.04,.133,H),f.feature(2),f.B(ct-.09,ct,G,gt+.09,.006,.3,Qt(g?d:H,.85)),f.B(dt,dt+.09,G,gt+.09,.006,.3,Qt(g?d:H,.85)),f.feature(2),f.B(ct-.095,dt+.095,gt,gt+.095,.006,.306,Qt(g?d:H,.85)))}function tt(){return f.trim(c?22:6),{boxes:vx(f.items,t,n,i),panes:2,period:h}}}function _x(s,t){if(typeof t!="function")throw new TypeError("belt needs a box callback");s=s||{};let e=Math.max(.5,li(s.width,20)),n=Zn(li(s.height,9),6,14),i=["wood","brick","stone","stucco","metal","glass"].includes(s.kind)?s.kind:"wood",r=li(s.year,0),o=Math.max(0,li(s.story,0)|0),a=Math.max(1,li(s.levels,1)|0),l=xx(s.style,i,r),c=o>=a-1,h=yo(s.trim,"#f2efe6"),u=yo(s.accent,"#2f3a33"),d=mx(gx(String(s.seed??0)+"|belt|"+l)),p=yx(),g=n-.8,x=e/2,f=i==="brick"||i==="stone"||i==="stucco",m=i==="glass"||i==="metal"?yo(s.accent,"#8c9297"):f&&i!=="stucco"?xo[d()*3|0]:h;return c?l==="modern"?(p.feature(0),p.B(-x,x,n-.45,n-.12,.006,.12,m),p.feature(0),p.B(-x,x,n-.12,n,.006,.22,Qt(m,.85))):f&&i!=="stucco"?(p.feature(0),p.B(-x,x,g,g+.22,.006,.1,i==="brick"?Qt("#8a3d2d",.9):m),p.feature(0),p.B(-x,x,g+.22,g+.44,.006,.2,i==="brick"?Qt("#8a3d2d",.95):m),p.feature(0),p.B(-x,x,g+.44,g+.62,.006,.32,m),p.feature(0),p.B(-x,x,g+.62,n,.006,.42,Qt(m,1.06)),(l==="italianate"||l==="apartment")&&_(.29,m,4)):(p.feature(0),p.B(-x,x,g,g+.42,.006,.1,h),p.feature(0),p.B(-x,x,g+.42,g+.52,.006,.2,Qt(h,.95)),p.feature(0),p.B(-x,x,g+.52,g+.7,.006,l==="threedecker"?.55:.48,h),p.feature(0),p.B(-x,x,g+.7,n,.006,l==="threedecker"?.6:.53,Qt(h,1.04)),l==="italianate"||l==="queenanne"?_(.44,l==="queenanne"?u:h,4):(l==="greek"||l==="federal")&&(p.feature(1),p.B(-x,x,g+.06,g+.12,.1,.13,Qt(h,.92)))):l==="modern"?(p.feature(0),p.B(-x,x,n-.3,n-.1,.006,.12,m)):f&&i!=="stucco"?(p.feature(0),p.B(-x,x,n-.55,n-.2,.006,.14,m),p.feature(0),p.B(-x,x,n-.2,n-.12,.006,.2,Qt(m,1.05))):(p.feature(0),p.B(-x,x,n-.6,n-.18,.006,.09,h),p.feature(0),p.B(-x,x,n-.18,n-.1,.006,.17,Qt(h,1.03))),p.trim(8),{boxes:vx(p.items,t,e,n),period:l};function _(y,v,M){p.feature(1);let w=.18,S=Math.min(.5,e*.05),A=e<3?2:M;for(let b=0;b<A;b++){let T=-x+S+w/2+(e-2*S-w)*(A===1?.5:b/(A-1));p.B(T-w/2,T+w/2,g+.06,g+.56,.1,y,v)}}}var up=s=>s.split(" ").map(t=>t.split("/").map(e=>"#"+e)),dT=up("8baaaa/f6e8cd/613a33 c18c62/ffedcb/3c5550 688292/fff4df/713d38 e8c489/fff5df/35534d ac6e5b/f4dec3/3a4846 b7b393/fbefd4/4e5549 a2aca9/fdf4e1/274650 87947c/fff1d6/723d37 d8d2bf/fbf8ec/3b5262 677d73/f2e5d1/3a3133"),pT=up("ece6d7/fff9ea/263d39 d6bd8d/fff6e8/393f41 c5c8c3/f7f6ea/254254 e9e4d9/fffdf0/80352b a2acab/f6eee4/303e44 b8b49d/f6f3e8/3d4a41"),mT=up("a29a88/f3f0e5/394c55 849298/efe7da/743e31 bba58b/fcf2dc/354e43 c4c2bb/fff8e9/344558 788383/eee8dd/512f2d 9d978c/f3efdd/2d4842");var vo;function fp(){if(vo)return vo;let s=512,t=new Uint8Array(s*s*4),e=7913,n=()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296;for(let r=0;r<s;r+=32){let o=Math.floor(n()*45);for(let a=0;a<s;){let l=Math.floor(18+n()*30);s-a-l<16&&(l=s-a);let c=208+n()*38;for(let h=0;h<l;h++){let u=n()*12-6;for(let d=0;d<32;d++){let p=4*((r+d)*s+(o+a+h)%s),g=h===0?.55:d===31?.47:d>27?.78:d===0?1.14:h===1?.87:1-d*.003,x=Math.min(255,Math.round((c+u+n()*8-4)*g));t[p]=t[p+1]=t[p+2]=x,t[p+3]=255}}a+=l}}let i=new He(t,s,s);return i.colorSpace=Ue,i.wrapS=i.wrapT=_n,i.generateMipmaps=!0,i.anisotropy=4,i.minFilter=tn,i.magFilter=_e,i.needsUpdate=!0,vo=qn(new Pn({map:i,side:qe,vertexColors:!0})),vo.name="Painted cedar shakes",vo.userData.shared=!0,vo}var hp=new Map;function Mx(s,t=!1){let e=s[8]?.[1],n=["membrane","gravel","rolled"].includes(e)?e:!e&&(s[8]?.[0]==="flat"||t)?"membrane":null;if(!n)return null;if(hp.has(n))return hp.get(n);let i=256,r=new Uint8Array(i*i*4),o=19;for(let c=0;c<i;c++)for(let h=0;h<i;h++){o=Math.imul(o,1664525)+1013904223>>>0;let u=o/4294967296-.5,d=(h+c*i)*4,p=h%(n==="rolled"?64:128),g=n==="gravel"?174+u*88:(p<2?155:p===2?219:196)+u*14+(h>=128?3:-3),x=Math.round(g);r.set([x,x,x,255],d)}let a=new He(r,i,i);a.wrapS=a.wrapT=_n,a.magFilter=_e,a.minFilter=tn,a.generateMipmaps=!0,a.colorSpace=Ue,a.needsUpdate=!0;let l=qn(new Pn({map:a,side:qe,vertexColors:!0}));return l.name="Flat roof "+n,l.userData.shared=!0,hp.set(n,l),l}function bx(s,t){s.userData.reflective=!0,s.customProgramCacheKey=()=>"oc-window-sky-v1-rooms",s.onBeforeCompile=e=>{Object.assign(e.uniforms,{ocSun:t.towardSun,ocHigh:t.high,ocLow:t.low,ocLite:t.lite,ocDay:Me.day,ocGlow:Me.glow,ocOn:Me.on}),e.vertexShader=`
      attribute vec4 room, pane;
      flat varying vec4 vRoom;
      flat varying vec4 vPane;
      flat varying vec4 vDice;
      varying vec3 vRay, vSide, vFace;
      varying vec2 vAt;
      ${lp}
    `+e.vertexShader.replace("#include <project_vertex>",`
      #include <project_vertex>
      vec4 ocAt = vec4(transformed,1.0);
      vec3 ocN = objectNormal;
      #ifdef USE_INSTANCING
        ocAt = instanceMatrix*ocAt;
        ocN = mat3(instanceMatrix)*ocN;
      #endif
      vFace = normalize(mat3(modelMatrix)*ocN);
      vSide = normalize(cross(vec3(0.,1.,0.),vFace)+vec3(1e-6,0.,0.));
      vRay = (modelMatrix*ocAt).xyz-cameraPosition;
      vRoom = room; vPane = pane; vDice = ocDice(room.z);
      vAt = pane.xy+(uv-.5)*pane.zw;
    `),e.fragmentShader=`
      uniform vec3 ocSun, ocHigh, ocLow;
      uniform bool ocLite;
      uniform float ocOn;
      flat varying vec4 vRoom;
      flat varying vec4 vPane;
      flat varying vec4 vDice;
      varying vec3 vRay, vSide, vFace;
      varying vec2 vAt;
      ${qs}
      ${wu}
    `+e.fragmentShader.replace("#include <opaque_fragment>",`
      if (ocOn>.5 && vRoom.x>0.) {
        vec3 ocN = normalize(vFace), ocEye = -normalize(vRay);
        if (dot(ocN,ocEye)<0.) ocN = -ocN;
        vec3 sunIn = min(reflectedLight.directDiffuse/max(diffuseColor.rgb,vec3(.03)),vec3(1.5));
        vec3 inside = ocRoom(vAt,vec3(dot(vRay,vSide),vRay.y,dot(vRay,ocN)),vRoom,vPane,vDice,sunIn,ocLite);
        outgoingLight = ocGlass(inside,ocN,ocEye,ocSun,ocHigh,ocLow);
      } else {
        // Keep the existing sky reflection for skylights and views without rooms.
        vec3 ocEye = normalize(vViewPosition);
        vec3 ocRay = (vec4(reflect(-ocEye,normal),0.0)*viewMatrix).xyz;
        float ocF = pow(1.0-clamp(abs(dot(ocEye,normal)),0.0,1.0),5.0);
        float ocRise = smoothstep(-0.09,0.34,ocRay.y);
        vec3 ocSky = ocLite ? streetSkyLite(ocRay,ocSun,ocHigh,ocLow)
                            : streetSky(ocRay,ocSun,ocHigh,ocLow);
        float ocPane = clamp(dot(diffuseColor.rgb,vec3(.21,.72,.07))*3.0,.15,1.0);
        outgoingLight = mix(outgoingLight,ocSky*(.54+.38*ocPane),
                             (.035+.22*ocRise+.32*ocF)*(.6+.4*ocPane));
      }
      #include <opaque_fragment>
    `)}}function Ew(s,t,e){let o=new Uint8Array(65536),a=d=>Math.max(0,Math.min(128,Math.round(128*d)));function l(d,p,g,x,f){let m=a(.5+(p-x/2)/8.1),_=a(.5+(p+x/2)/8.1),y=a((g-f/2)/10.5),v=a((g+f/2)/10.5);for(let M=y;M<v;M++)for(let w=m;w<_;w++){let S=(M*128+w)*4;o[S]=o[S+1]=o[S+2]=0,o[S+d]=255}}let c=[],h={modern:"modern",single:"greek",paired:"colonial",shop:"modern"}[e];if(e==="shop")l(2,0,.45,8.1,.9),l(1,0,4.6,8.1-.9,7.4),l(0,0,4.6,.35,7.4),l(2,0,9.3,8.1,1.5);else{Lu({width:8.1,height:10.5,kind:t?"wood":"brick",style:h,quality:0,trim:"#ffffff",accent:"#ffffff"},(d,p,g,x,f,m,_)=>l(_==="#ffffff"?0:2,d,p,x,f),(d,p,g,x,f)=>c.push([d,p,x,f]));for(let d of c)l(1,...d);if(e==="paired")for(let[,d,,p]of c)l(0,0,d,.4,p)}let u=new s.DataTexture(o,128,128);return u.wrapS=u.wrapT=s.RepeatWrapping,u.magFilter=s.LinearFilter,u.minFilter=s.LinearMipmapLinearFilter,u.generateMipmaps=!0,u.needsUpdate=!0,u}function Sx(s,t){let e=Tu(),n=Math.min(8,t.capabilities.getMaxAnisotropy());for(let{mat:v}of Object.values(e))v.map&&(v.map.anisotropy=n);let i=new s.DataTexture(new Uint8Array([236,236,236,255]),1,1);i.needsUpdate=!0;let r=(()=>{let M=new Uint8Array(262144),w=41;for(let A=0;A<256;A++)for(let b=0;b<256;b++){w=Math.imul(w,1664525)+1013904223>>>0;let T=Math.floor(A/32),U=A%32<2||(b+T%2*64)%128<2?168:222+(w>>>24)%14-7;M.set([U,U,U,255],(A*256+b)*4)}let S=new s.DataTexture(M,256,256);return S.wrapS=S.wrapT=s.RepeatWrapping,S.colorSpace=s.SRGBColorSpace,S.minFilter=s.LinearMipmapLinearFilter,S.magFilter=s.LinearFilter,S.generateMipmaps=!0,S.anisotropy=n,S.needsUpdate=!0,S})(),o={boards:e.boards.mat.map,shingle:null,brick:e.brick.mat.map,tan:e.tan.mat.map,stucco:i,block:r},a={value:new s.Vector3(0,0,-1)},l=v=>(v.userData.shared=!0,v),c=new Map,h=(v,M)=>(c.has(v)||c.set(v,M()),c.get(v)),u=v=>v==="shingle"?fp().map:o[v],d=v=>h("plain:"+v,()=>v==="shingle"?fp():l(qn(new s.MeshLambertMaterial({map:u(v),vertexColors:!0,side:s.DoubleSide})))),p=(v,M)=>h("mask:"+v+":"+M,()=>{let w=Ew(s,v==="boards"||v==="shingle",M),S=l(new s.MeshLambertMaterial({map:u(v),vertexColors:!0,side:s.DoubleSide}));qn(S,"facade");let A=S.onBeforeCompile;return S.customProgramCacheKey=()=>"medford-front-windows",S.defaultAttributeValues.framePaint=[1,1,1],S.defaultAttributeValues.site=[0,0],S.onBeforeCompile=b=>{A(b),b.uniforms.ocWindowMask={value:w},b.uniforms.mfNear=a,b.vertexShader=`attribute vec3 framePaint;
attribute vec2 site;
varying vec3 vFramePaint;
varying float vFar;
uniform vec3 mfNear;
`+b.vertexShader.replace("#include <color_vertex>",`#include <color_vertex>
vFramePaint = framePaint;
vFar = mfNear.z > 0. && distance(site, mfNear.xy) < mfNear.z ? 0. : 1.;`),b.fragmentShader=`uniform sampler2D ocWindowMask;
varying vec3 vFramePaint;
varying float vFar;
`+b.fragmentShader.replace("#include <color_fragment>",`
          #include <color_fragment>
          vec3 windowParts = texture2D(ocWindowMask, vMapUv).rgb * vFar;
          diffuseColor.rgb = diffuseColor.rgb * max(0., 1.-dot(windowParts,vec3(1.)))
            + vFramePaint * (windowParts.r + windowParts.b*.65)
            + vec3(.055,.08,.105)*windowParts.g;
          diffuseColor.a = 1.-.5*windowParts.g;
        `)},S}),g=h("trim",()=>l(qn(new s.MeshLambertMaterial({vertexColors:!0,side:s.DoubleSide})))),x=h("roof",()=>l(qn(e.shingle.mat.clone()))),f=h("flat",()=>Mx({},!0)),m=h("solid",()=>l(qn(new s.MeshLambertMaterial({side:s.FrontSide})))),_=null;function y(v){return _||(_=l(e.glass.mat.clone()),_.vertexColors=!1,_.side=s.FrontSide,v&&bx(_,v),_)}return{plain:d,masked:p,trim:g,roof:x,flat:f,solid:m,glassFor:y,near:a,base:e}}function Cw(s){let t=s>>>0||2654435769;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Rw(s){let t=2166136261;for(let e=0;e<s.length;e++)t^=s.charCodeAt(e),t=Math.imul(t,16777619);return t>>>0}var Zs=(s,t,e)=>s<t?t:s>e?e:s,dp=(s,t)=>Number.isFinite(+s)?+s:t;function Iw(s,t){if(typeof s=="string"){let e=s.trim().replace(/^#/,"");if(/^[0-9a-f]{3}$/i.test(e)&&(e=e.replace(/./g,n=>n+n)),/^[0-9a-f]{6}$/i.test(e))return"#"+e.toLowerCase()}return typeof s=="number"&&s>=0&&s<=16777215?"#"+(s|0).toString(16).padStart(6,"0"):t}function Ne(s,t){let e=parseInt(s.slice(1),16);return"#"+[e>>16,e>>8&255,e&255].map(i=>Zs(Math.round(t>=1?i+(255-i)*(t-1):i*t),0,255)).map(i=>i.toString(16).padStart(2,"0")).join("")}var wx=["#2f5d3a","#7a2430","#22385c","#3d3a36","#8a5a1f"],Tx="#efe8d8",Ax=["#2a3640","#25313a","#2e3b44"];function Ex(s,t,e){if(typeof t!="function"||typeof e!="function")throw new TypeError("storefront needs box and pane callbacks");s=s||{};let n=Zs(dp(s.width,10),7,15),i=Zs(dp(s.height,11),8,14),r=dp(s.year,1925),o=String(s.kind||""),a=o==="glass"||o==="metal"||r>=1985?"glass":r>=1945||o==="brick"&&r>=1940?"midcentury":"prewar",l=Cw(Rw(String(s.seed??0)+"|shop|"+a)),c=Iw(s.accent,a==="prewar"?"#2f4a3a":a==="midcentury"?"#3b3530":"#2b2e31"),h=s.door!==!1&&s.door!==0&&s.door!=null?!!s.door:!1,u=Ax[l()*Ax.length|0],d=[],p=[],g=0,x=0,f=O=>{g++,x=O},m=(O,Q,nt,ut,I,tt,H)=>{Q-O>1e-4&&ut-nt>1e-4&&tt-I>1e-4&&d.push({x0:O,x1:Q,y0:nt,y1:ut,z0:I,z1:tt,c:H,group:g,prio:x})},_=(O,Q,nt,ut,I,tt)=>{Q-O>.001&&ut-nt>.001&&p.push({x0:O,x1:Q,y0:nt,y1:ut,z:I,c:tt})},y=n/2,v=a==="glass"?.5:a==="midcentury"?.9+l()*.3:.7+l()*.2,M=a==="glass"?.35:.5,w=Zs(i*.13,1.1,1.8),S=i-M,A=S-w,b=Zs(7+(l()-.5)*.3,6.8,Math.min(7.4,A-.6)),T=b,P=a==="prewar"?1.5+l()*.4:a==="midcentury"?1.2+l()*.5:.45,U=-y+v,V=y-v,W=3,z=h?a==="prewar"&&l()<.65?"center":l()<.5?"left":"right":null,R=z==="center"?-W/2:z==="left"?U+.15:V-.15-W,k=R+W,D=a==="glass"?.2:.3,Z=.4,st=a==="midcentury"?["#8a4433","#7a3c2e","#9a5a44"][l()*3|0]:a==="glass"?"#6f6c69":c,j=a==="midcentury"?l()<.5?"#3b3530":"#b5b9bc":a==="glass"?Ne(c,.9):c,ot=Ne(c,.32);f(0),m(-y,U,0,S-.003,.006,a==="midcentury"?.34:.36,st),m(V,y,0,S-.003,.006,a==="midcentury"?.34:.36,st),a==="prewar"&&(f(3),m(-y+.08,U-.08,P,A-.2,.3,.39,Ne(st,1.08)),m(V+.08,y-.08,P,A-.2,.3,.39,Ne(st,1.08))),a==="glass"&&(f(1),m(-y+.01,y-.01,.004,.16,.006,.412,"#7d7b78")),f(0),m(-y+.02,y-.02,A,S+.01,.006,A<7.5?.38:.4,ot),f(1),m(-y+.04,y-.04,A-.12,A+.004,.006,.41,Ne(j,.9));let pt=S>=7.5?a==="glass"?.5:.62:.42;f(0),m(-y,y,S,i-.14,.006,pt-.06,a==="glass"?"#5d6064":Ne(c,1.15)),f(1),m(-y,y,i-.14,i,.006,pt,a==="glass"?"#4a4d51":Ne(c,1.25)),a==="prewar"&&(f(2),m(-y+.012,-y+.6,A-.05,S+.016,.006,.42,Ne(c,1.1)),m(y-.6,y-.012,A-.05,S+.016,.006,.42,Ne(c,1.1)));let X=.12;f(0),m(U,V,T-.16,T,.006,Z,j);let K=a==="prewar"?Math.max(3,Math.round((V-U)/1.2)):a==="midcentury"?2:1;if(_(U+.05,V-.05,T,A-.12,X,Ne(u,a==="prewar"?1.3:1.15)),f(2),m(U,V,A-.3,A-.12,.006,.24,Ne(j,.85)),f(1),m(U,V,T,T+.1,.006,.26,Ne(j,1.1)),K>1){f(2);for(let O=1;O<K;O++){let Q=U+(V-U)*O/K;m(Q-.04,Q+.04,T+.1,A-.3,.08,.2,j)}}let N=[];if(h?(R-U>.6&&N.push([U,R-.12]),V-k>.6&&N.push([k+.12,V])):N.push([U,V]),N.forEach(([O,Q],nt)=>{let ut=nt?Ne(u,.94):u;_(O+.04,Q-.04,P+.14,T-.16,D,ut),f(0),m(O,Q,0,P,.006,Z,a==="midcentury"?st:a==="glass"?"#4c4f52":c),f(0),m(O-.02,Q+.02,P,P+.14,.006,.42,j),a==="prewar"&&(f(2),m(O+.25,Q-.25,.3,P-.3,Z-.01,.42-.005,Ne(c,1.12))),f(1),m(O,O+.1,P+.14,T-.16,.1,Z-.02,j),m(Q-.1,Q,P+.14,T-.16,.1,Z-.02,j);let I=Q-O,tt=Math.floor(a==="glass"?I/4.5:I/3.6);if(tt>0){f(1);for(let G=1;G<=tt;G++){let rt=O+I*G/(tt+1);m(rt-.05,rt+.05,P+.14,T-.16,.1,a==="glass"?.3:.38,j)}}f(3);let H=Math.min(1.6,I*.35),Y=O+.3+l()*Math.max(.01,I-H-.6);if(m(Y,Y+H,P+.144,P+.5+l()*.6,.03,D-.08,["#c9b89a","#8c6f52","#d8d2c4","#5f6b70"][l()*4|0]),I>3){let G=Zs(Y+H+.3,O+.2,Q-.9);m(G,Math.min(Q-.2,G+.7),P+.148,P+1.2+l()*.8,.03,D-.1,["#b44a3a","#e3dccb","#3e5a4a","#a88f5a"][l()*4|0])}}),h){let O=a==="prewar"?Ne(c,.85):j;_(R+.3,k-.3,a==="prewar"?1.4:.7,b-.42,.05,Ne(u,.85)),f(0),m(R,R+.3,.06,b-.16,.006,.1,O),m(k-.3,k,.06,b-.16,.006,.1,O),f(0),m(R+.29,k-.29,b-.42,b-.164,.006,.09,O),f(0),m(R+.29,k-.29,.064,a==="prewar"?1.4:.7,.006,.09,O),f(1),m(R-.12,k+.12,0,.06,.006,.42-.01,"#8d8a85"),f(2),m(R+.42,R+.47,3.3,3.9,.09,.16,"#c8b273"),a!=="glass"&&(f(1),m(R-.12,R,.06,T-.16,.006,Z-.03,j),m(k,k+.12,.06,T-.16,.006,Z-.03,j))}let B=A-.12-7.5;if(!s.fittedAwning&&B>=.9){let O=a==="glass"?"canopy":a==="midcentury"?l()<.5?"cloth":"none":l()<.7?"stripe":"cloth",Q=wx[l()*wx.length|0],nt=A-.126,ut=Math.min(B,2.2),I=U-.1,tt=V+.1;if(O==="canopy")f(2),m(I,tt,nt-.25,nt-.12,.006,1.5,"#4a4d51"),m(I,tt,nt-.32,nt-.25,1.38,1.52,"#3a3d40");else if(O!=="none"){let G=Math.min(.6,ut*.3),rt=ut-G;for(let gt=0;gt<3;gt++){f(2);let vt=nt-rt*gt/3,L=nt-rt*(gt+1)/3;m(I,tt,L,vt,.006,1.55*(gt+1)/3,O==="stripe"?gt%2?Tx:Q:Ne(Q,1-.05*gt))}let ct=nt-ut,dt=nt-rt;if(O==="stripe"){let gt=Zs(Math.round((tt-I)/1.1),4,9);f(2);for(let vt=0;vt<gt;vt++){let L=I+(tt-I)*vt/gt,E=I+(tt-I)*(vt+1)/gt;m(L,E,ct,dt,1.55-.06,1.55,vt%2?Tx:Q)}}else f(2),m(I,tt,ct,dt,1.55-.06,1.55,Ne(Q,.9));f(3),m(I+.012,I+.07,ct+.01,nt-.01,1.55*.2,1.55-.08,Ne(Q,.8)),m(tt-.07,tt-.012,ct+.01,nt-.01,1.55*.2,1.55-.08,Ne(Q,.8))}}for(;d.length>38;){let O=d[0];for(let nt of d)(nt.prio>O.prio||nt.prio===O.prio&&nt.group>O.group)&&(O=nt);let Q=O.group;for(let nt=d.length-1;nt>=0;nt--)d[nt].group===Q&&d.splice(nt,1)}let q=0;for(let O of d){let Q=Math.max(O.x0,-y),nt=Math.min(O.x1,y),ut=Math.max(O.y0,0),I=Math.min(O.y1,i),tt=Math.max(O.z0,.006),H=Math.min(O.z1,ut<7.5?.42:1.7);nt-Q<1e-4||I-ut<1e-4||H-tt<1e-4||(t((Q+nt)/2,(ut+I)/2,(tt+H)/2,nt-Q,I-ut,H-tt,O.c),q++)}for(let O of p.slice(0,6))e((O.x0+O.x1)/2,(O.y0+O.y1)/2,O.z,O.x1-O.x0,O.y1-O.y0,O.c);return{boxes:q,panes:Math.min(6,p.length),era:a}}var Cx={desktop:{bayFt:60,entryFt:90,maxEntries:40,factor:1.8,capFt:.75,revealFt:.27},mobile:{bayFt:35,entryFt:50,maxEntries:16,factor:1.5,capFt:.6,revealFt:.22}},$s=.006,Rx=s=>Cx[s?"mobile":"desktop"];function Ix(s,t,e=Cx.desktop){let n=[],i=1/0,r=-1/0,o=1/0,a=-1/0,l={boxes:0,deepened:0};return{stats:l,pane(c,h,u,d,p,g){i=Math.min(i,c-d/2),r=Math.max(r,c+d/2),o=Math.min(o,h-p/2),a=Math.max(a,h+p/2),t(c,h,u,d,p,g)},box(...c){n.push(c)},flush(){let c=r>i,h=[];for(let[g,x,f,m,_,y]of n){let v=x-_/2,M=x+_/2,w=c&&v>=a-.03&&M>=a+.2,S=c&&M<=o+.03&&v<=o-.1;h.push((w||S)&&g+m/2>i-.6&&g-m/2<r+.6)}let u=n.map(([g,x,f,m,_,y])=>({x0:g-m/2,x1:g+m/2,y0:x-_/2,y1:x+_/2,b:f-y/2,f:f+y/2})),d=(g,x)=>g.x0<x.x1+1e-6&&x.x0<g.x1+1e-6&&g.y0<x.y1+1e-6&&x.y0<g.y1+1e-6;for(let g=!0;g;)g=!1,u.forEach((x,f)=>{h[f]&&x.b>$s+1e-6&&!u.some((m,_)=>_!==f&&h[_]&&Math.abs(m.f-x.b)<1e-6&&d(x,m))&&(h[f]=!1,g=!0)});let p=e.factor;return u.forEach((g,x)=>{h[x]&&(p=Math.min(p,(e.capFt-$s)/(g.f-$s)))}),p=Math.max(1,p),n.forEach(([g,x,f,m,_,y,v],M)=>{let w=h[M]?$s+(u[M].b-$s)*p:u[M].b,S=h[M]?$s+(u[M].f-$s)*p:u[M].f;h[M]&&p>1&&l.deepened++,s(g,x,(w+S)/2,m,_,S-w,v),l.boxes++}),n.length=0,l}}}var Du="#2f3134";function*Px(s,t,e){let{eye:n,fine:i,mats:r,ground:o,mobile:a}=e,l=Rx(a),c=[],h=[],u=new Map,d=f=>(u.has(f)||u.set(f,new s.Color(f)),u.get(f)),p=0;for(let f of t){++p%6===0&&(yield);let m=f.look,_=f.cls==="shop"?ap:f.cls==="house"||f.cls==="threedecker"||f.cls==="apartment"?op:Ng;f.walls.forEach((y,v)=>{if(!y.body)return;let M=(y.x0+y.x1)/2,w=(y.y0+y.y1)/2,S=Math.hypot(M-n[0],w-n[1]),A=(y.x1-y.x0)/y.len,b=(y.y1-y.y0)/y.len,{n:T,slot:P}=go(y),U=0,V=0,W=null,z=(X,K,N,B,q,O,Q,nt)=>{if(!(q>0&&O>0&&Q>0))return;let ut=U+K;X.push([y.x0+A*ut+y.nx*B,y.y0+b*ut+y.ny*B,V+N,y.nx,y.ny,q,O,Q,nt,W,X===h?[W?K:0,N,q,O]:null])},R=(X,K,N,B,q,O,Q)=>z(c,X,K,N,B,q,O,Q),k=(X,K,N,B,q,O)=>z(h,X,K,N,B,q,.01,O),D=S<i,Z=f.front===v,st=m.kind==="wood",j={kind:m.kind==="stucco"?"stucco":m.kind,style:m.style,year:m.year,trim:m.trim,accent:m.accent,front:Z,levels:f.levels};if(U=y.len/2,V=f.floor,R(0,.08,.06,y.len+(st?.3:0),.18,st?.16:.12,st?m.trim:"#c9c0b0"),st&&D)for(let X of[-1,1])R(X*(y.len/2-.2),f.levels*f.storey/2,.06,.42,f.levels*f.storey,.12,m.trim);for(let X=0;X<f.levels;X++){if(V=f.floor+X*f.storey,U=y.len/2,W=null,(X<f.levels-1||f.roof.form==="flat")&&_x({...j,width:y.len,height:f.storey,story:X,seed:m.seed+X},R),X===0&&Z&&f.cls==="shop"){let B=Math.max(1,Math.round(y.len/13)),q=y.len/B;if(q<7.2)continue;R(0,-.2,.1,y.len,.45,.22,"#89847a");for(let O=0;O<B;O++)U=q*(O+.5),W=[q-.1,Math.min(13.6,f.storey-.4),m.seed%997+O*7.3,ap],Ex({width:q-.04,height:Math.min(13.6,Math.max(8,f.storey-.4)),year:m.year||1925,kind:m.kind,accent:m.accent,seed:m.seed+O*71,door:O===Math.floor(B/2),quality:D?1:0},R,k);W=null;continue}let K=Z?ux(f):0;if(K&&X===0){let B=Pu(f,y),q=B===0?1:B-1;U=P*((Math.min(B,q)+Math.max(B,q))/2+.5),ot(Math.min(2*P-.4,17),K,B<q?-1:1,D),U=y.len/2}let N=X===0&&Z&&(f.cls==="house"||f.cls==="threedecker"||f.cls==="apartment"||f.cls==="office"||f.cls==="civic")?Pu(f,y):-1;for(let B=0;B<T;B++){U=P*(B+.5);let q=Math.min(10.9,P-.22);if(q<3.2)continue;if(B===N){pt(f,y,R,k,q,D,K);continue}let O=m.seed+X*109+B*31>>>0;W=[Math.max(P-.3,q),f.storey,O%9973*.37,_];let Q={...j,width:q,height:Math.min(14,Math.max(6,f.storey)),story:X,seed:O,quality:D?1:0},nt=D&&S<l.bayFt?Ix(R,k,l):null;Lu(Q,nt?nt.box:R,nt?nt.pane:k),nt?.flush(),W=null}}function ot(X,K,N,B){let O=m.trim,Q="#8d867c",nt=f.storey,ut=y.x0+A*U+y.nx*6.5,I=y.y0+b*U+y.ny*6.5,tt=Math.max(.6,f.floor-o(ut,I));R(0,-tt/2-.4,6.5/2,X-.3,tt-.8,6.5-.3,"#6f685f");let H=N*(X/4);for(let rt=0;rt<K;rt++){let ct=rt*nt;R(0,ct-.35,6.5/2,X,.7,6.5,rt?O:Q),R(0,ct-.35,6.5-.05,X+.1,.75,.12,O);for(let gt of X>13?[-X/2+.35,0,X/2-.35]:[-X/2+.35,X/2-.35])R(gt,ct+nt/2,6.5-.35,.5,nt-.7,.5,O);let dt=rt?[[-X/2+.6,X/2-.6]]:[[-X/2+.6,H-2.2],[H+2.2,X/2-.6]];for(let[gt,vt]of dt)if(!(vt-gt<.6))if(R((gt+vt)/2,ct+3,6.5-.35,vt-gt,.22,.3,O),R((gt+vt)/2,ct+.45,6.5-.35,vt-gt,.18,.25,O),B)for(let L=gt+.25;L<vt-.1;L+=.45)R(L,ct+1.72,6.5-.35,.12,2.35,.12,O);else R((gt+vt)/2,ct+1.72,6.5-.38,vt-gt,2.3,.06,O);for(let gt of[-1,1])if(R(gt*(X/2-.35),ct+3,(6.5-.35)/2,.3,.22,6.5-.6,O),B)for(let vt=.3;vt<6.5-.6;vt+=.45)R(gt*(X/2-.35),ct+1.72,vt,.12,2.35,.12,O);else R(gt*(X/2-.35),ct+1.72,(6.5-.35)/2,.06,2.3,6.5-.6,O)}R(0,K*nt-.25,6.5/2+.2,X+.6,.5,6.5+.4,"#77706a"),R(0,K*nt-.55,6.5+.35,X+.7,.6,.14,O);let Y=Math.min(8,Math.max(1,Math.round(tt/.62))),G=tt/Y;for(let rt=1;rt<Y;rt++)R(H,(-tt-rt*G)/2,6.5+(rt-.5)*.95,4,tt-rt*G,.95,"#9c958a")}function pt(X,K,N,B,q,O,Q=0){let ut=Math.min(7.2,X.storey-1.6),I=m.trim,tt=m.accent;if(N(-(3.1/2+.22),ut/2+.25,.1,.44,ut+.5,.2,I),N(3.1/2+.22,ut/2+.25,.1,.44,ut+.5,.2,I),N(0,ut+.75,.14,3.1+1.1,.5,.28,I),N(0,ut/2-.15,.03,3.1,ut-.3,.06,tt),O){for(let gt of[ut*.27,ut*.62])N(0,gt,.07,3.1-.9,ut*.24,.04,tt);N(3.1/2-.45,ut*.47,.09,.12,.12,.12,"#c9b27a")}if(W=[3.1+4,X.storey,m.seed%977*.41,op],B(0,ut+.25,.05,3.1-.3,.42,"#2a3640"),W=null,Q)return;if(N(0,ut+1.3,1.25,3.1+2.4,.22,2.6,I),O)for(let gt of[-1,1])N(gt*(3.1/2+.7),ut+.85,.45,.22,.75,.8,I);let H=K.x0+A*U+K.nx*4,Y=K.y0+b*U+K.ny*4,G=Math.max(0,X.floor-o(H,Y)),rt=Math.min(8,Math.max(1,Math.round(G/.62))),ct=G/rt,dt=st?"#b8b0a2":"#a9a196";N(0,-G/2,1.6,3.1+2.2,G,3.2,dt);for(let gt=1;gt<rt;gt++)N(0,-G+(rt-gt)*ct/2,3.2+gt*1-.5,3.1+2.2+gt*.02,(rt-gt)*ct,1,dt);if(O&&rt>=3)for(let gt of[-1,1]){let vt=gt*2.6;N(vt,1.4,.3,.12,2.8,.12,Du),N(vt,1.4-G,3.2+(rt-1)-.3,.12,2.8,.12,Du),N(vt,2.8,1.6,.1,.1,3.2,Du);for(let L=1;L<rt;L++)N(vt,2.8-L*ct,3.2+L-.5,.1,.1,1,Du)}}})}yield;let g=new s.Group;g.name="front relief",g.userData.illustration="window bays, doors, stoops, belts and shopfronts";let x=new s.Matrix4;for(let[f,m]of[[c,!1],[h,!0]]){if(!f.length)continue;let _=m?new s.PlaneGeometry:new s.BoxGeometry,y=new s.InstancedMesh(_,m?r.glassFor(e.sky):r.solid,f.length);for(let v=0;v<f.length;v++){let[M,w,S,A,b,T,P,U,V]=f[v];x.set(-b*T,0,A*U,M,0,P,0,S,-A*T,0,-b*U,-w,0,0,0,1),y.setMatrixAt(v,x),y.setColorAt(v,m?d(V).clone().lerp(d("#eaf1f2"),.67):d(V)),v&&v%4096===0&&(yield)}if(m){let{room:v,pane:M}=Bg(f.map(w=>w[9]||[0,0,0,-1]),f.map(w=>w[10]||[0,0,0,0]));_.setAttribute("room",v),_.setAttribute("pane",M)}y.instanceMatrix.needsUpdate=!0,y.castShadow=!m,y.receiveShadow=!0,y.computeBoundingSphere(),y.name=m?"front glazing":"front trim",y.userData={illustration:m?"window glass and rooms":"window bays, doors, stoops, belts and shopfronts"},y.raycast=()=>{},g.add(y)}return g.userData.counts={boxes:c.length,panes:h.length},g}var Lx="../../data/medford/walk/fronts/fronts.json.gz";function Dx(s){let{THREE:t,data:e}=s,n=(()=>{let M=document.createElement("canvas");M.width=M.height=64;let w=M.getContext("2d");w.fillStyle="#2f3a48",w.fillRect(18,12,28,34),w.fillStyle="#56657a",w.fillRect(20,14,24,13);let S=new t.CanvasTexture(M);return S.wrapS=S.wrapT=t.RepeatWrapping,S.colorSpace=t.SRGBColorSpace,S.anisotropy=s.renderer.capabilities.getMaxAnisotropy(),S})(),i={material:new t.MeshLambertMaterial({vertexColors:!0,side:t.DoubleSide}),edgeMaterial:new t.LineBasicMaterial({color:4932406}),windowMaterial:new t.MeshBasicMaterial({map:n,alphaTest:.5,side:t.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})};for(let M of Object.values(i))M.userData.shared=!0;let r=null,o=new Map,a=new Map,l=null,c=null,h=fetch(Lx).then(async M=>{if(!M.ok)throw new Error(Lx+" "+M.status);let w=await new Response(M.body.pipeThrough(new DecompressionStream("gzip"))).text();l=ax(JSON.parse(w))}).catch(M=>console.warn("Medford fronts not loaded; drawing plain structures.",M)),u={group:null,at:[1/0,1/0],job:null,dirty:!0,ms:0,counts:null},d=()=>s.phone()?150:260,p=()=>s.phone()?70:115,g=null,x=()=>g||(s.scene.traverse(M=>{let w=M.material&&M.material.uniforms;!g&&w&&w.towardSun&&w.high&&w.low&&(g=w)}),g);function f(){u.group&&(s.world.remove(u.group),u.group.traverse(M=>M.geometry&&M.geometry.dispose()),u.group=null),u.job=null,r&&r.near.value.set(0,0,-1)}function m(M,w){let S=d(),A=[];for(let b of ql(M,w,S+60))for(let T of a.get(b.key)||[])Math.hypot(T.roof.box.cx-M,T.roof.box.cy-w)<S&&A.push(T);A.sort((b,T)=>Math.hypot(b.roof.box.cx-M,b.roof.box.cy-w)-Math.hypot(T.roof.box.cx-M,T.roof.box.cy-w)),u.job={gen:Px(t,A,{eye:[M,w],fine:p(),mats:r,sky:x(),ground:e.terrain.surface,mobile:s.phone()}),x:M,y:w,r:S,t0:performance.now(),work:0},u.at=[M,w],u.dirty=!1}function _(){if(s.style().name!=="illustrated"||!r)return;let M=s.camera.position.x,w=-s.camera.position.z;!u.job&&(u.dirty||Math.hypot(M-u.at[0],w-u.at[1])>(s.phone()?45:70))&&m(M,w);let S=u.job;if(!S)return;let A=performance.now(),b;do b=S.gen.next();while(!b.done&&performance.now()-A<3);S.work+=performance.now()-A,b.done&&(u.job=null,u.group&&(s.world.remove(u.group),u.group.traverse(T=>T.geometry&&T.geometry.dispose())),u.group=b.value,s.world.add(u.group),u.ms=+S.work.toFixed(1),u.counts=u.group.userData.counts,r.near.value.set(S.x,S.y,S.r),s.emit("block",{relief:!0}))}function y(M){if(!M.data.b.length)return null;let w=s.style(),S=e.terrain.surface,A=new t.Group,b=[],T=M.data.b;if(w.name==="illustrated"&&l){r??=Sx(t,s.renderer),c??=e.streets?cx(e.streets.paths):null,T=[];for(let U of M.data.b){let V=tp(U,e.heights,S),W=lx(U,V,l.get(U[0]),S);if(!W){T.push(U);continue}W.front=hx(W,c);let z=1/0,R=1/0,k=-1/0,D=-1/0;for(let st of U[5])for(let j=0;j<st[0].length;j+=2)z=Math.min(z,st[0][j]/10),k=Math.max(k,st[0][j]/10),R=Math.min(R,st[0][j+1]/10),D=Math.max(D,st[0][j+1]/10);let Z=W.info;W.record={row:U[0],struct:U[1],imageryDate:U[2],imagery:U[3],type:U[4],...V,bbox:[z,R,k,D],rings:U[5],drawnFrom:W.drawnFrom||0,drawnTop:W.top,front:Z?{loc:Z.loc,style:Z.style,stories:Z.stories,year:Z.year,use:Z.useDesc,useCode:Z.use,main:Z.main,cls:W.cls}:null,illustration:`Roof form (${W.roof.form}), wall finish, paint, windows, doors`+(W.cls==="shop"?", shopfront":"")+" are illustration."},b.push(W)}if(b.length){let U=fx(t,b,r,M.key);A.add(U)}a.set(M.key,b),u.dirty=!0}let P=b.map(U=>U.record);if(T.length){let U=fg(t,{...M.data,b:T},e.heights,S,w,i);U.mesh.castShadow=U.mesh.receiveShadow=!0,A.add(...[U.mesh,U.windows,U.outlines].filter(Boolean)),P=P.concat(U.records)}return A.userData.records=P,o.set(M.key,P),A.userData.dispose=()=>{o.delete(M.key),a.delete(M.key)},A}function v(){let M=s.style().name==="illustrated";Me.on.value=M?1:0,f(),u.dirty=!0}return{tile:y,frame:_,mode:v,streets(){c=null,f()},ready:()=>h,plans:()=>[...a.values()].flat(),near(M,w,S=60){let A=[];for(let b of ql(M,w,S))o.has(b.key)&&A.push(...o.get(b.key));return A},count:()=>[...o.values()].reduce((M,w)=>M+w.length,0),stats:()=>({relief:u.group?{ms:u.ms,...u.counts}:null,planned:[...a.values()].reduce((M,w)=>M+w.length,0)})}}var ci;function Pw(){if(ci)return ci;let s=512,t=s*s,e=new Float32Array(t),n=new Float32Array(t),i=new Uint8Array(t*4),r=74325;for(let o=0;o<4;o++){e.fill(0);let a=.56;for(let l=8;l<=s;l*=2){for(let h=0;h<l*l;h++)r=Math.imul(1664525,r)+1013904223>>>0,n[h]=r/4294967296-.5;let c=l/s;for(let h=0;h<s;h++){let u=Math.floor(h*c),d=(u+1)%l,p=h*c-u,g=p*p*(3-2*p);for(let x=0;x<s;x++){let f=Math.floor(x*c),m=(f+1)%l,_=x*c-f,y=_*_*(3-2*_),v=(1-y)*n[u*l+f]+y*n[u*l+m],M=(1-y)*n[d*l+f]+y*n[d*l+m];e[h*s+x]+=a*(v+g*(M-v))}}a*=o===3?.77:.55}for(let l=0;l<t;l++)i[4*l+o]=Math.max(0,Math.min(255,Math.round((e[l]+.5)*255)))}return ci=new He(i,s,s),ci.wrapS=ci.wrapT=_n,ci.magFilter=_e,ci.minFilter=tn,ci.generateMipmaps=!0,ci.needsUpdate=!0,ci}var Lw=`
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
}`;function Ux(s){let t={field:{value:Pw()},towardSun:{value:s},high:{value:new _t},low:{value:new _t},humidity:{value:0},coverage:{value:0},warmth:{value:0},lite:{value:!1}},e=new ke({name:"Charles River daylight",side:Te,depthWrite:!1,uniforms:t,vertexShader:`
      varying vec3 ray;
      void main() {
        ray = position;
        gl_Position = (projectionMatrix * modelViewMatrix * vec4(position, 1.)).xyww;
      }`,fragmentShader:Lw}),n={day:[4360646,14937586,.035,.085,.02],morning:[5083343,16772052,.24,.1,-.016],autumn:[2648489,13754860,.08,0,-.021],springAfterRain:[6397139,14805489,.06,.66,.065],golden:[5271468,16764576,.91,.14,-.008]};function i(r,o=!1){if(!Object.hasOwn(n,r))return!1;let[a,l,c,h,u]=n[r];return t.high.value.setHex(a),t.low.value.setHex(l),t.warmth.value=c,t.humidity.value=h,t.coverage.value=u,t.lite.value=o,!0}return i("day"),{material:e,set:i}}var _o={springAfterRain:{offset:[205,150,90],sun:16774116,strength:2.3,sky:15134970,ground:13159613,fill:1.8,haze:14871278,density:.00115,foliage:15660768,high:10338275,low:15659242,halo:16773850,mist:.8,mobile:{background:13229035,strength:1.55,fill:1.95}},blueHourEmber:{offset:[-330,36,55],sun:16757628,strength:.52,sky:7177398,ground:4342350,fill:1.36,haze:6056845,density:.00139,foliage:12108750,high:1979493,low:13012084,halo:16760200,mist:.55,mobile:{background:4871544,strength:.36,fill:1.48}},rain:{offset:[-248,70,130],sun:8887756,strength:.63,sky:9545700,ground:9668006,fill:.91,haze:7370395,foliage:6450838,high:1058124,low:9406368,halo:5515297},autumn:{offset:[101,148,222],sun:16771272,strength:3,sky:13033210,ground:13745583,fill:1.44,haze:12372952,density:.00148,foliage:16773851,high:1271203,low:13031910,halo:16768684,mobile:{background:11258853,strength:1.85,fill:1.62}},morning:{offset:[251,120,78],sun:16768681,strength:3.22,sky:14019327,ground:14800069,fill:1.46,haze:15196116,foliage:15591662,high:5344192,low:16772302,halo:16767895},day:{offset:[119,218,145],sun:16773596,strength:2.52,sky:16186367,ground:15391432,fill:1.63,haze:15198428,foliage:16777215},golden:{offset:[-250,87,125],sun:16759927,strength:3.9,sky:12703487,ground:15582899,fill:1.18,haze:15716798,foliage:15055256,high:5270439,low:16761764,halo:16756051}};function pp(s){return s==null?"springAfterRain":s==="live"||s==="time"||Object.hasOwn(_o,s)?s:"day"}function Dw(s){return new ke({uniforms:{autumn:{value:!1},clouds:{value:s},cloudBias:{value:0},cloudShift:{value:new mt},nightFactor:{value:0},towardSun:{value:new F},dusk:{value:0},lite:{value:!1},mist:{value:0},high:{value:new _t},low:{value:new _t},halo:{value:new _t}},side:Te,depthWrite:!1,vertexShader:`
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
      ${qs}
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
      }`})}function Fx(s,t,e,n,i){let r=i?.clone(),o=e.material;e.renderOrder=10,o.depthWrite=!1,o.onBeforeCompile=y=>{y.vertexShader=y.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
 gl_Position = gl_Position.xyww;`)};let a=Dw(o.map),l=a.uniforms,c=new F,h={value:0},u=new ke({uniforms:{...l,towardMoon:{value:c},horizon:{value:n.color},veil:h},vertexShader:a.vertexShader,fragmentShader:Fg,side:Te,depthWrite:!1}),d=new _t,p=_o.day,g=!1,x,f=o,m="day";function _(){if(g&&e.visible&&(f===o||f===a)&&(x??=Ux(l.towardSun.value),x.set(m,l.lite.value))){e.material=x.material;return}e.material=f}return{windowSky:l,skyVertex:a.vertexShader,corridor(y){g=y,_()},drift(y,v){return e.material!==u||l.cloudBias.value===-.5||!(y[0]||y[1])?!1:(l.cloudShift.value.x+=y[0]*v/800,l.cloudShift.value.y+=y[1]*v/800,!0)},set(y,v,M=!1,w){let S=y==="live"||y==="time",A=S&&!v?w:null,b=A?.name??(v||S?"day":pp(y));p=_o[b],A&&(p={...p,...A.palette,offset:A.offset});let T=M?p.mobile:void 0;T?i?.setHex(T.background):i?.copy(r),s.castShadow=!v&&!T&&p.strength>0,s.color.setHex(p.sun),s.intensity=v?1.65:T?.strength??p.strength,t.color.setHex(p.sky),t.groundColor.setHex(p.ground),t.intensity=T?.fill??p.fill,n.color.setHex(p.haze),e.visible=!v,f=A?A.dome??u:p===_o.day?o:a,m=b,l.autumn.value=p===_o.autumn,l.cloudBias.value=A?.cloudBias??0,l.nightFactor.value=A?.nightFactor??0,f===u&&(A.moon&&c.fromArray(A.moon).normalize(),h.value=A.foggy?1:.6*lo.smoothstep(A.cloudBias,.15,.48)),A||l.cloudShift.value.set(0,0),l.lite.value=M,l.dusk.value=b==="rain"?1:0,l.mist.value=p.mist??0,l.towardSun.value.fromArray(p.offset).normalize();for(let U of["high","low","halo"])l[U].value.setHex(p[U]??(U==="high"?8829154:p.haze));A&&b!=="rain"&&(s.intensity*=1-.78*lo.smoothstep(l.cloudBias.value,.08,.47));let P=l.nightFactor.value;return P&&(l.high.value.lerp(d.setHex(1054260),P),l.low.value.lerp(d.setHex(4806011),P),n.color.lerp(d.setHex(3752805),P),t.color.lerp(d.setHex(6781872),P),t.groundColor.lerp(d.setHex(4735575),P),s.intensity*=1-.86*P,t.intensity=lo.lerp(t.intensity,1.05,P)),kg(b,l,M,P),_(),s.castShadow},setFog(y,v){n.density=y?0:p.density??(v?.00194:.0037)},tintTrees(y){for(let v of y.children){v.material.color.setHex(p.foliage);let M=v.material.userData?.autumn;M&&(M.value=p===_o.autumn),l.nightFactor.value&&v.material.color.lerp(d.setHex(4277622),l.nightFactor.value),v.material.userData?.crownSun?.fromArray(p.offset).normalize();let w=v.material.userData?.crownDim;w&&(w.value=Math.max(l.nightFactor.value,.6*l.dusk.value))}},aim(y,v){s.target.position.set(y,10,-v),s.position.fromArray(p.offset).add(s.target.position)}}}function Nx(s){let{THREE:t,scene:e,renderer:n,camera:i}=s;n.shadowMap.enabled=!0,n.shadowMap.type=t.PCFSoftShadowMap,n.shadowMap.autoUpdate=!1;let r=new t.DirectionalLight,o=new t.HemisphereLight;e.add(r,r.target,o);let a=new t.Color("#cfe6ee"),l=new t.FogExp2("#e7e8dc",.0037),c=Xg(e);c.scale.setScalar(1.32),c.userData.illustration="sky and clouds";let h=Fx(r,o,c,l,a);r.shadow.mapSize.setScalar(s.phone()?1024:2048),Object.assign(r.shadow.camera,{left:-165,right:165,bottom:-155,top:155,near:1,far:650}),r.shadow.camera.updateProjectionMatrix(),r.shadow.normalBias=.08,r.shadow.bias=-46e-5;let u=pp(new URLSearchParams(location.search).get("light")),d=[1/0,1/0],p=!1,g=!0;s.on("tile",()=>g=!0),s.on("block",()=>g=!0);function x(){let m=s.style();m.name==="illustrated"?(p=h.set(u,!1,s.phone()),h.setFog(!1,!1),e.background=a,e.fog=l):(h.set("day",!0,s.phone()),p=!1,r.castShadow=!1,r.color.set(16777215),o.color.set(16777215),o.groundColor.set(9077104),r.intensity=m.light.sun,o.intensity=m.light.hemi,r.position.set(-.45,1,.35).multiplyScalar(500),r.target.position.set(0,0,0),e.background=new t.Color(m.background),e.fog=new t.Fog(m.background,s.phone()?m.fog[0]*.75:m.fog[0],s.phone()?1400:m.fog[1])),c.visible=m.name==="illustrated",g=!0}function f(){if(c.position.copy(i.position),!p)return;let m=i.position.x,_=-i.position.z;if(!g&&Math.hypot(m-d[0],_-d[1])<25)return;h.aim(m,_);let y=s.data.terrain.surface(m,_);r.position.y+=y,r.target.position.y+=y,r.target.updateMatrixWorld(),n.shadowMap.needsUpdate=!0,d=[m,_],g=!1}return{mode:x,frame:f,render:()=>n.render(e,i),stats:()=>({look:u,shadows:p})}}function Bx(s){let{THREE:t,data:e}=s;return{tile(n){if(s.state.mode!=="illustrated")return null;let i=n.items.filter(o=>o.layer==="city:trees").map(o=>o.f.tree).filter(o=>Ki(...Ji(o.x,o.y))===n.key),r=pg(t,i,e.terrain.surface);return r&&r.traverse(o=>o.castShadow=!0),r}}}function kx(s){let{camera:t,state:e}=s,n=new Set,i={f:0,s:0,t:0},r=0,o=null,a=null,l=s.renderer.domElement;addEventListener("keydown",f=>{f.target.closest&&f.target.closest("input, select, textarea, button")||(n.add(f.code),(f.code.startsWith("Arrow")||f.code==="Space")&&f.preventDefault(),(f.code==="KeyW"||f.code==="KeyS"||f.code.startsWith("Arrow"))&&g(!1))}),addEventListener("keyup",f=>n.delete(f.code)),addEventListener("blur",()=>n.clear()),l.addEventListener("pointerdown",f=>{l.setPointerCapture(f.pointerId),o={x:f.clientX,y:f.clientY,sx:f.clientX,sy:f.clientY,moved:!1}}),l.addEventListener("pointermove",f=>{if(!o)return;let m=f.clientX-o.x,_=f.clientY-o.y;o.x=f.clientX,o.y=f.clientY,Math.hypot(f.clientX-o.sx,f.clientY-o.sy)>6&&(o.moved=!0),t.rotation.y+=m*.004,r=Math.max(-1.2,Math.min(1.2,r+_*.004)),t.rotation.x=r,c()}),l.addEventListener("pointerup",f=>{o&&!o.moved&&s.emit("pick",{x:f.clientX,y:f.clientY}),o=null}),l.addEventListener("pointercancel",()=>o=null);for(let f of document.querySelectorAll("[data-pad]")){let[m,_]=f.dataset.pad.split(":"),y=M=>{M.preventDefault(),i[m]=Number(_),m==="f"&&g(!1)},v=()=>i[m]=0;f.addEventListener("pointerdown",y),f.addEventListener("pointerup",v),f.addEventListener("pointerleave",v),f.addEventListener("pointercancel",v)}function c(){e.heading=(-t.rotation.y*180/Math.PI%360+360)%360,s.save()}function h(f,m){t.position.set(f,s.data.terrain.surface(f,m)+5.5,-m),e.x=f,e.y=m,s.save()}function u(f,m,_){t.rotation.y=-_*Math.PI/180,r=0,t.rotation.x=0,e.heading=_,a=null,h(f,m)}let d=(f,m)=>s.get("buildings").near(f,m,60),p=(f,m)=>!!po(f,m,0,d(f,m));function g(f){let m=s.data.nav;if(!f||!m){a&&s.emit("walking",!1),a=null;return}let _=e.heading*Math.PI/180,y=m.nearest(e.x,e.y,{dx:Math.sin(_),dy:Math.cos(_)});y&&(a={pos:y},s.emit("walking",!0))}function x(f){let m=n.has("ShiftLeft")||n.has("ShiftRight")?4:1,_=(n.has("KeyW")||n.has("ArrowUp")?1:0)-(n.has("KeyS")||n.has("ArrowDown")?1:0)+i.f,y=(n.has("KeyD")?1:0)-(n.has("KeyA")?1:0)+i.s,v=(n.has("ArrowLeft")||n.has("KeyQ")?1:0)-(n.has("ArrowRight")||n.has("KeyE")?1:0)+i.t;if(v&&(t.rotation.y+=v*f*1.4,c()),a&&s.data.nav){let M=s.data.nav;a.pos=M.advance(a.pos,7*m*f);let w=M.sample(a.pos);if(Number.isFinite(w.x)){if(w.dx||w.dy){let S=Math.atan2(w.dx,w.dy),A=e.heading*Math.PI/180,b=Math.atan2(Math.sin(S-A),Math.cos(S-A));t.rotation.y=-(A+b*Math.min(1,f*3)),c()}h(w.x,w.y),s.emit("moved")}}else if(_||y){let M=7*m*f,w=t.rotation.y,S=-Math.sin(w),A=-Math.cos(w),b=(S*_-A*y)*M,T=-(A*_+S*y)*M,P=t.position.x,U=-t.position.z,[V,W]=lg(P,U,b,T,1,d(P,U));h(V,W),s.emit("moved")}t.position.y=s.data.terrain.surface(t.position.x,-t.position.z)+5.5}return{goTo:u,frame:x,inside:p,walking:()=>!!a,setWalking:g}}function zx(s){let{THREE:t,data:e}=s,n=null;return s.on("layers",()=>{n&&s.world.remove(n),n=null}),{tile(i){if(s.state.mode!=="illustrated")return null;let r=i.items.filter(a=>a.layer==="osm:signals").map(a=>[a.f.g[0]/10,a.f.g[1]/10]).filter(([a,l])=>Ki(...Ji(a,l))===i.key),o=gg(t,r,e.terrain.surface);return o&&o.traverse(a=>a.castShadow=!0),o},frame(){n||!s.ready()||!e.stations.length||(n=mg(t,e.stations,e.terrain.surface),s.world.add(n))}}}var Vx="../map/",Ee=s=>document.querySelector(s),$e=s=>String(s).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]);function Gx(s){let{THREE:t,camera:e,state:n,data:i}=s,r=new t.Raycaster;function o(){let _=i.manifest,y=Ee("#place");y.innerHTML='<option value="">Go to a place\u2026</option>'+_.places.map(M=>`<option value="${M.key}">${$e(M.name)}</option>`).join(""),y.addEventListener("change",()=>{let M=_.places.find(w=>w.key===y.value);M&&s.get("movement").goTo(M.point[0]/10,M.point[1]/10,0),y.value="",y.blur()}),Ee("#mode").addEventListener("click",()=>s.setMode(n.mode==="geometry"?"illustrated":"geometry")),Ee("#city").addEventListener("change",M=>s.setCity(M.target.checked));let v=Ee("#walk");v&&v.addEventListener("click",()=>{let M=s.get("movement");M.setWalking(!M.walking()),v.blur()}),s.on("walking",M=>v&&v.setAttribute("aria-pressed",String(M))),Ee("#info").addEventListener("click",M=>{M.target.matches(".close")&&(Ee("#info").hidden=!0)}),s.on("pick",({x:M,y:w})=>g(M,w))}function a(){let _=s.style();document.body.dataset.mode=_.name,Ee("#mode").setAttribute("aria-pressed",String(_.name==="geometry")),Ee("#mode").textContent=_.name==="geometry"?"Geometry only: on":"Geometry only: off";let y=Ee("#illustration");y.hidden=_.name!=="illustrated",y.textContent="Illustrated: the sky, light, surfaces, street widths, kerbs, wall colours, windows, posts and trees are illustration, not records. The legend lists each one. Turn on Geometry only to see the records alone.",c()}function l(){let _=i.manifest,y=n.city&&_.city;Ee("#credits").innerHTML=`<span>Map data <a href="${_.osm.copyright_url}">${_.osm.attribution}</a>, ODbL, extract ${_.osm.extract_timestamp.slice(0,10)}</span><span>Structures and parcels: MassGIS</span><span>Terrain: USGS 3DEP</span><span>Transit: MBTA feed, approximate</span>`+(y?`<span class="notice">${_.city.notice}. Credit: ${_.city.credit}</span>`:`<span>City of Medford layers ${_.city?"off":"not in this build"}</span>`),Ee("#city").checked=!!y,Ee("#city").disabled=!_.city,Ee("#city-label").title=_.city?_.city.notice:"This build has no City of Medford layer (--no-city)."}function c(){let _=s.style(),y=new Map;for(let M of _.passes)M.source==="City"&&!(n.city&&i.manifest.city)||(y.has(M.source)||y.set(M.source,[]),y.get(M.source).push(`<i style="background:${M.color}"></i>${M.layer.split(":")[1]}${M.illustration?" *":""}`));let v=[`<li><b>${Qd.MassGIS}</b><span><i style="background:${_.building.wall||_.building.walls[0]}"></i>structure: a box to its City height<i style="background:${_.building.slab};border:2px solid ${_.building.slabEdge}"></i>structure with no height mapped: a pale 1.5 ft marker with a dark outline. It is not a low building; its height is unknown.</span></li>`];n.city&&i.manifest.city&&v.push(`<li><b>Bridges</b><span><i style="background:${_.name==="geometry"?"#0d4f6b88":"#8d8a84"};border:2px solid #0d4f6b"></i>City bridge outline, drawn on the ground with a dark blue edge. The deck height is not mapped.</span></li>`),_.name==="illustrated"&&v.push("<li><b>Street section *</b><span>Near you: asphalt on OpenStreetMap street centerlines widened to their mapped width or a class default, City sidewalk and driveway outlines raised as paving, City paint lines, and stone kerbs where a City sidewalk edge faces a street. Medford maps no road edges or kerb lines, so both are drawn as illustration.</span></li>");for(let[M,w]of y)v.push(`<li><b>${Qd[M]}</b><span>${w.join("")}</span></li>`);Ee("#legend-list").innerHTML=v.join("")+(_.name==="illustrated"?`<li class="note">* illustration: ${_.illustrations.join(", ")}.</li>`:"")}let h=0;function u(_){if(_-h<500)return;h=_;let y=s.get("buildings").count(),v=Yl(s.W.frameTimes.slice(-240)),M=s.W.loading;Ee("#status").textContent=`${y.toLocaleString()} of ${i.manifest.counts.buildings.toLocaleString()} structures in view range`+(M>0?` \xB7 loading ${M} tiles`:"")+(v.median?` \xB7 ${v.median} ms a frame`:"")}function d(_){let y=i.manifest,v=_.height!==null?`${_.height.toFixed(1)} ft<br><small>Basis: ${$e(y.city.heights.basis)}. Unit not stated by the City; read as feet.</small>`:`Height not recorded. Drawn as a ${1.5.toFixed(1)} ft marker. No height is invented.`,M=_.height===null&&_.drawnFrom?`Height not recorded; drawn from ${_.drawnFrom} storeys as illustration (MassGIS assessor, parcel ${$e(_.front.loc)}).`:null,w=_.front?`<dt>Assessor (rank 1 parcel ${$e(_.front.loc)})</dt><dd>${$e(_.front.style||"no style")}${_.front.stories?", "+_.front.stories+" storeys":""}${_.front.year?", built "+_.front.year:""}${_.front.use?"; "+$e(_.front.use):""}${_.front.main?"":". Not the largest structure on the parcel."}</dd>`:"",S=_.illustration?`<dt>Illustration</dt><dd>${$e(_.illustration)}</dd>`:"";Ee("#info").innerHTML=`<h2>Structure ${$e(_.struct)}</h2><dl>
      <dt>Snapshot and row</dt><dd>${$e(y.snapshot)}, row ${_.row}</dd>
      <dt>Outline</dt><dd>${$e(_.type)}, traced from ${$e(_.imagery||"imagery not stated")} (${$e(_.imageryDate||"no year")})</dd>
      <dt>Height</dt><dd>${M||v}</dd>${w}${S}</dl>
      <p class="links"><a href="${Vx}#struct=${encodeURIComponent(_.struct)}">Open in the parcel map</a></p>
      <p class="small">Outline: MassGIS Building Structures. The imagery year is when the picture was taken, not when the building was built.</p>`,Ee("#info").hidden=!1}function p(_,y,v){let w=rg({p:v.userData.parcels||[]},_*10,y*10).map(S=>`<li><b>${$e(S[0])}</b>${S[1]?" \xB7 "+$e(S[1]):""}${S[2]?" \xB7 "+$e(S[2]):""} <a href="${Vx}#lot=${encodeURIComponent(S[0])}">Open in the parcel map</a></li>`);Ee("#info").innerHTML=`<h2>Ground</h2><dl><dt>Point</dt><dd>${_.toFixed(1)} ft east, ${y.toFixed(1)} ft north of the Medford origin;
      ground ${i.terrain.surface(_,y).toFixed(1)} ft NAVD88 (USGS 3DEP)</dd>
      <dt>Parcel LOC_ID</dt><dd>${w.length?`<ul>${w.join("")}</ul>`:"No MassGIS parcel here (street, water or outside the town)."}</dd></dl>
      <p class="small">Parcel lines are for planning, not legal or surveyed boundaries.</p>`,Ee("#info").hidden=!1}function g(_,y){let v=s.renderer.domElement,M=v.getBoundingClientRect();r.setFromCamera(new t.Vector2((_-M.left)/M.width*2-1,-((y-M.top)/M.height)*2+1),e);let w=r.intersectObjects(s.world.children,!0)[0];if(!w)return Ee("#info").hidden=!0;let S=w.object.userData;if(S.kind==="structures"){let A=0,b=S.starts.length-1;for(;A<b;){let T=A+b+1>>1;S.starts[T]<=w.faceIndex?A=T:b=T-1}s.W.selected=S.records[A],d(S.records[A])}else S.kind==="ground"?(s.W.selected={ground:[w.point.x,-w.point.z]},p(w.point.x,-w.point.z,w.object)):S.kind==="station"&&(Ee("#info").innerHTML=`<h2>${$e(S.station.name)} station</h2><p>MBTA schedule feed station point, approximate. Routes: ${$e(S.station.routes.join(", "))}.</p>`,Ee("#info").hidden=!1)}let x="",f=null;function m(){let _=Ee("#overview");if(!_||!i.boundary||_.offsetWidth===0)return;let y=e.position.x,v=-e.position.z,M=Math.round(y/4)+","+Math.round(v/4)+","+Math.round(n.heading/3)+","+_.offsetWidth;if(M===x)return;x=M;let w=_.offsetWidth*Math.min(devicePixelRatio,2);_.width!==w&&(_.width=_.height=w);let S=_.getContext("2d");if(!f){let j=1/0,ot=1/0,pt=-1/0,X=-1/0;for(let K of i.boundary)for(let N=0;N<K.length;N+=2)j=Math.min(j,K[N]),pt=Math.max(pt,K[N]),ot=Math.min(ot,K[N+1]),X=Math.max(X,K[N+1]);f=[j/10,ot/10,pt/10,X/10]}let[A,b,T,P]=f,U=w*.06,V=(w-2*U)/Math.max(T-A,P-b),W=U+(w-2*U-(T-A)*V)/2,z=U+(w-2*U-(P-b)*V)/2,R=(j,ot)=>[W+(j-A)*V,w-z-(ot-b)*V];S.clearRect(0,0,w,w),S.beginPath();for(let j of i.boundary){for(let ot=0;ot<j.length;ot+=2)S[ot?"lineTo":"moveTo"](...R(j[ot]/10,j[ot+1]/10));S.closePath()}S.fillStyle="#f3efe3",S.fill("evenodd"),S.lineWidth=w/120,S.strokeStyle="#c8571a",S.stroke(),S.fillStyle="#263752";for(let j of i.manifest.places){let[ot,pt]=R(j.point[0]/10,j.point[1]/10);S.fillRect(ot-w/140,pt-w/140,w/70,w/70)}let[k,D]=R(y,v),Z=n.heading*Math.PI/180,st=w/9;S.beginPath(),S.moveTo(k,D),S.arc(k,D,st,Z-Math.PI/2-.5,Z-Math.PI/2+.5),S.closePath(),S.fillStyle="#176e7b66",S.fill(),S.beginPath(),S.arc(k,D,w/40,0,Math.PI*2),S.fillStyle="#176e7b",S.fill(),S.lineWidth=w/100,S.strokeStyle="#fff",S.stroke()}return{wire:o,mode:a,credits:l,legend:c,pick:g,frame(_,y){m(),u(y)}}}var tc=s=>document.querySelector(s),xp=()=>Math.min(innerWidth,innerHeight)<640||matchMedia("(pointer: coarse)").matches,te={state:null,workTimes:[],buildTimes:[],frameTimes:[],tiles:new Map,ready:!1,loading:-1};window.medfordWalk=te;var ec=new Xl({canvas:tc("#scene"),antialias:!xp(),powerPreference:"high-performance"});ec.setPixelRatio(Math.min(devicePixelRatio,xp()?1.5:2));var Nu=new ws,Js=new Ie(70,1,.5,4200);Js.rotation.order="YXZ";var nc=new Rn;nc.name="world";Nu.add(nc);var Uu=new Map,ce={},Hx=0,ne={THREE:Xn,renderer:ec,scene:Nu,camera:Js,world:nc,W:te,phone:xp,state:null,style:()=>hg[ne.state.mode],ready:()=>te.ready,on(s,t){Uu.has(s)||Uu.set(s,[]),Uu.get(s).push(t)},emit(s,t){for(let e of Uu.get(s)||[])e(t)},get:s=>ce[s],save(){clearTimeout(Hx),Hx=setTimeout(()=>history.replaceState(null,"",location.pathname+ig(ne.state)),150)},setMode:Yx,setCity:Zx},Ai=ne.data=wg(ne);function Wx(s){s.traverse(t=>{t.userData.dispose&&t.userData.dispose(),t.geometry&&t.geometry.dispose();let e=Array.isArray(t.material)?t.material:t.material?[t.material]:[];for(let n of e)n.userData.shared||(n.map&&n.map.dispose(),n.dispose())})}function Xx(s){let t=te.tiles.get(s);t&&(nc.remove(t.group),Wx(t.group),te.tiles.delete(s),ne.emit("untile",s))}function qx(){for(let s of[...te.tiles.keys()])Xx(s)}async function Uw(s){let t=ne.state.mode,e=await Ai.walkTile(s.key);if(ne.state.mode!==t||!te.ready)return;let n=performance.now(),i={...s,data:e,items:Ai.items.get(s.key)||[]},r=te.tiles.get(s.key),o=r?r.group:new Rn;o.name="tile "+s.key;let a=r?r.parts:{};for(let[l,c]of Object.entries(ce))!c.tile||r&&l!=="ground"||(a[l]&&(o.remove(a[l]),Wx(a[l])),a[l]=c.tile(i)||null,a[l]&&o.add(a[l]));r||nc.add(o),te.tiles.set(s.key,{group:o,parts:a,level:s.level,data:e}),te.buildTimes.push({key:s.key,level:s.level,ms:+(performance.now()-n).toFixed(1)}),ne.emit("tile",s.key)}var mp=!1;async function Fw(){if(mp||!te.ready)return;let s=Js.position.x,t=-Js.position.z,{wanted:e,drop:n}=Ai.plan(s,t,ne.state.mode,te.tiles.keys());for(let r of n)Xx(r);let i=e.find(r=>!te.tiles.has(r.key)||te.tiles.get(r.key).level!==r.level&&(r.level>te.tiles.get(r.key).level||r.d>500));if(te.loading=e.filter(r=>!te.tiles.has(r.key)).length,!!i){mp=!0;try{await Uw(i)}finally{mp=!1}}}function Yx(s){if(ne.state.mode!==s){ne.state.mode=s,qx();for(let t of Object.values(ce))t.mode&&t.mode();ne.save()}}async function Zx(s){ne.state.city=s&&!!Ai.manifest.city,qx(),te.ready=!1,te.loading=-1,await Ai.loadLayers(ne.state.city),ne.emit("layers");for(let t of Object.values(ce))t.streets&&t.streets();te.ready=!0,ce.ui.credits(),ce.ui.legend(),ne.save()}var gp=performance.now();function $x(s){let t=Math.min(.1,(s-gp)/1e3);te.ready&&te.frameTimes.push(s-gp),te.frameTimes.length>2e3&&te.frameTimes.splice(0,1e3),gp=s;for(let e of Object.values(ce))e.frame&&e.frame(t,s);Fw(),ce.light.render(),te.ready&&te.workTimes.push(performance.now()-s),te.workTimes.length>2e3&&te.workTimes.splice(0,1e3),requestAnimationFrame($x)}function Fu(){let s=document.documentElement.style;s.setProperty("--bar",tc(".bar").offsetHeight+"px"),s.setProperty("--foot",tc(".foot").offsetHeight+"px"),ec.setSize(innerWidth,innerHeight,!1),Js.aspect=innerWidth/innerHeight,Js.updateProjectionMatrix()}addEventListener("resize",Fu);window.ResizeObserver&&new ResizeObserver(()=>Fu()).observe(document.querySelector(".foot"));te.stats=()=>({mode:ne.state.mode,city:ne.state.city,tiles:te.tiles.size,loading:te.loading,structures:ce.buildings.count(),settled:te.ready&&te.loading===0&&ce.ground.settled(),block:ce.ground.stats().block,light:ce.light.stats(),illustrations:xg(Nu),frame:Yl(te.frameTimes.slice(-300)),work:Yl(te.workTimes.slice(-300)),calls:ec.info.render.calls,triangles:ec.info.render.triangles});Object.assign(te,{setMode:Yx,setCity:Zx,camera:Js,scene:Nu,ctx:ne,modules:ce,goTo:(s,t,e)=>ce.movement.goTo(s,t,e),pick:(s,t)=>ce.ui.pick(s,t),inside:(s,t)=>ce.movement.inside(s,t),nearbyStructures:(s,t)=>ce.buildings.near(s,t,60)});async function Nw(){Fu(),await Ai.load();let s=Ai.manifest;te.manifest=s,te.ground=Ai.terrain,ne.state=te.state=jd(location.search,location.hash,s.places,s.start),s.city||(ne.state.city=!1),ce.movement=kx(ne),ce.ground=tx(ne),ce.buildings=Dx(ne),ce.green=Bx(ne),ce.life=zx(ne),ce.ui=Gx(ne),ce.light=Nx(ne),ce.ui.wire(),addEventListener("hashchange",()=>{let t=jd(location.search,location.hash,s.places,s.start);(Math.hypot(t.x-ne.state.x,t.y-ne.state.y)>1||Math.abs(t.heading-ne.state.heading)>1)&&ce.movement.goTo(t.x,t.y,t.heading)}),ce.movement.goTo(ne.state.x,ne.state.y,ne.state.heading);for(let t of Object.values(ce))t.mode&&t.mode();ce.ui.credits(),requestAnimationFrame($x),await Ai.loadLayers(ne.state.city),ne.emit("layers"),te.ready=!0,ce.ui.credits(),ce.ui.legend(),Fu(),tc("#loading").hidden=!0}Nw().catch(s=>{tc("#loading").textContent="The walk could not load: "+s.message,console.error(s)});})();
