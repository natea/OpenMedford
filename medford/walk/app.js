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
(()=>{var wx=Object.defineProperty;var Tx=(s,t)=>{for(var e in t)wx(s,e,{get:t[e],enumerable:!0})};var bn={};Tx(bn,{ACESFilmicToneMapping:()=>rd,AddEquation:()=>xi,AddOperation:()=>ed,AdditiveAnimationBlendMode:()=>hu,AdditiveBlending:()=>Qh,AgXToneMapping:()=>ad,AlphaFormat:()=>au,AlwaysCompare:()=>bd,AlwaysDepth:()=>Ja,AlwaysStencilFunc:()=>Xc,AmbientLight:()=>Oa,AnimationAction:()=>Za,AnimationClip:()=>Yi,AnimationLoader:()=>ch,AnimationMixer:()=>bh,AnimationObjectGroup:()=>Mh,AnimationUtils:()=>lh,ArcCurve:()=>ia,ArrayCamera:()=>Wa,ArrowHelper:()=>qh,AttachedBindMode:()=>Wc,Audio:()=>qa,AudioAnalyser:()=>_h,AudioContext:()=>Jr,AudioListener:()=>yh,AudioLoader:()=>gh,AxesHelper:()=>Yh,BackSide:()=>Se,BasicDepthPacking:()=>dd,BasicShadowMap:()=>Am,BatchedMesh:()=>$o,Bone:()=>Rr,BooleanKeyframeTrack:()=>Kn,Box2:()=>Lh,Box3:()=>Ue,Box3Helper:()=>Wh,BoxGeometry:()=>ki,BoxHelper:()=>Hh,BufferAttribute:()=>se,BufferGeometry:()=>qt,BufferGeometryLoader:()=>Ha,ByteType:()=>iu,Cache:()=>Bn,Camera:()=>Ss,CameraHelper:()=>Gh,CanvasTexture:()=>Pr,CapsuleGeometry:()=>Qo,CatmullRomCurve3:()=>sa,CineonToneMapping:()=>sd,CircleGeometry:()=>ta,ClampToEdgeWrapping:()=>nn,Clock:()=>Xa,Color:()=>gt,ColorKeyframeTrack:()=>Yr,ColorManagement:()=>ne,CompressedArrayTexture:()=>rh,CompressedCubeTexture:()=>oh,CompressedTexture:()=>Es,CompressedTextureLoader:()=>hh,ConeGeometry:()=>Fr,ConstantAlphaFactor:()=>jf,ConstantColorFactor:()=>Jf,Controls:()=>$h,CubeCamera:()=>ko,CubeReflectionMapping:()=>ei,CubeRefractionMapping:()=>bi,CubeTexture:()=>zi,CubeTextureLoader:()=>uh,CubeUVReflectionMapping:()=>Ls,CubicBezierCurve:()=>Nr,CubicBezierCurve3:()=>ra,CubicInterpolant:()=>Ra,CullFaceBack:()=>Kh,CullFaceFront:()=>Uf,CullFaceFrontBack:()=>Tm,CullFaceNone:()=>Lf,Curve:()=>fn,CurvePath:()=>aa,CustomBlending:()=>Nf,CustomToneMapping:()=>od,CylinderGeometry:()=>Ur,Cylindrical:()=>Ph,Data3DTexture:()=>Ms,DataArrayTexture:()=>_s,DataTexture:()=>Ie,DataTextureLoader:()=>fh,DataUtils:()=>Zc,DecrementStencilOp:()=>zm,DecrementWrapStencilOp:()=>Gm,DefaultLoadingManager:()=>Id,DepthFormat:()=>xs,DepthStencilFormat:()=>Bs,DepthTexture:()=>Dr,DetachedBindMode:()=>cd,DirectionalLight:()=>Na,DirectionalLightHelper:()=>Vh,DiscreteInterpolant:()=>Ia,DodecahedronGeometry:()=>ea,DoubleSide:()=>on,DstAlphaFactor:()=>Xf,DstColorFactor:()=>Yf,DynamicCopyUsage:()=>i0,DynamicDrawUsage:()=>Km,DynamicReadUsage:()=>t0,EdgesGeometry:()=>na,EllipseCurve:()=>Cs,EqualCompare:()=>yd,EqualDepth:()=>ja,EqualStencilFunc:()=>qm,EquirectangularReflectionMapping:()=>jr,EquirectangularRefractionMapping:()=>Qr,Euler:()=>un,EventDispatcher:()=>yn,ExternalTexture:()=>Lr,ExtrudeGeometry:()=>ua,FileLoader:()=>Cn,Float16BufferAttribute:()=>th,Float32BufferAttribute:()=>At,FloatType:()=>sn,Fog:()=>Go,FogExp2:()=>Vo,FramebufferTexture:()=>sh,FrontSide:()=>$n,Frustum:()=>vi,FrustumArray:()=>Zo,GLBufferAttribute:()=>Eh,GLSL1:()=>r0,GLSL3:()=>fu,GreaterCompare:()=>vd,GreaterDepth:()=>tl,GreaterEqualCompare:()=>Md,GreaterEqualDepth:()=>Qa,GreaterEqualStencilFunc:()=>Jm,GreaterStencilFunc:()=>Zm,GridHelper:()=>kh,Group:()=>An,HalfFloatType:()=>Ns,HemisphereLight:()=>Da,HemisphereLightHelper:()=>Bh,IcosahedronGeometry:()=>fa,ImageBitmapLoader:()=>mh,ImageLoader:()=>Zi,ImageUtils:()=>Bo,IncrementStencilOp:()=>km,IncrementWrapStencilOp:()=>Vm,InstancedBufferAttribute:()=>Jn,InstancedBufferGeometry:()=>Ga,InstancedInterleavedBuffer:()=>Ah,InstancedMesh:()=>Yo,Int16BufferAttribute:()=>jc,Int32BufferAttribute:()=>Qc,Int8BufferAttribute:()=>$c,IntType:()=>il,InterleavedBuffer:()=>As,InterleavedBufferAttribute:()=>Vi,Interpolant:()=>Hi,InterpolateDiscrete:()=>vr,InterpolateLinear:()=>Oo,InterpolateSmooth:()=>Po,InterpolationSamplingMode:()=>l0,InterpolationSamplingType:()=>a0,InvertStencilOp:()=>Hm,KeepStencilOp:()=>Li,KeyframeTrack:()=>rn,LOD:()=>Wo,LatheGeometry:()=>da,Layers:()=>bs,LessCompare:()=>xd,LessDepth:()=>Ka,LessEqualCompare:()=>uu,LessEqualDepth:()=>Oi,LessEqualStencilFunc:()=>Ym,LessStencilFunc:()=>Xm,Light:()=>zn,LightProbe:()=>za,Line:()=>kn,Line3:()=>Uh,LineBasicMaterial:()=>He,LineCurve:()=>Or,LineCurve3:()=>oa,LineDashedMaterial:()=>Ca,LineLoop:()=>Jo,LineSegments:()=>Mn,LinearFilter:()=>pe,LinearInterpolant:()=>qr,LinearMipMapLinearFilter:()=>Im,LinearMipMapNearestFilter:()=>Rm,LinearMipmapLinearFilter:()=>Oe,LinearMipmapNearestFilter:()=>to,LinearSRGBColorSpace:()=>Bi,LinearToneMapping:()=>nd,LinearTransfer:()=>Mr,Loader:()=>qe,LoaderUtils:()=>$r,LoadingManager:()=>Zr,LoopOnce:()=>hd,LoopPingPong:()=>fd,LoopRepeat:()=>ud,MOUSE:()=>Sm,Material:()=>Fe,MaterialLoader:()=>Va,MathUtils:()=>oo,Matrix2:()=>Dh,Matrix3:()=>Zt,Matrix4:()=>Gt,MaxEquation:()=>zf,Mesh:()=>fe,MeshBasicMaterial:()=>_n,MeshDepthMaterial:()=>Wr,MeshDistanceMaterial:()=>Xr,MeshLambertMaterial:()=>Mi,MeshMatcapMaterial:()=>Ea,MeshNormalMaterial:()=>Aa,MeshPhongMaterial:()=>wa,MeshPhysicalMaterial:()=>Sa,MeshStandardMaterial:()=>Hr,MeshToonMaterial:()=>Ta,MinEquation:()=>kf,MirroredRepeatWrapping:()=>yr,MixOperation:()=>td,MultiplyBlending:()=>eu,MultiplyOperation:()=>Kr,NearestFilter:()=>Ge,NearestMipMapLinearFilter:()=>Cm,NearestMipMapNearestFilter:()=>Em,NearestMipmapLinearFilter:()=>Us,NearestMipmapNearestFilter:()=>nu,NeutralToneMapping:()=>ld,NeverCompare:()=>gd,NeverDepth:()=>$a,NeverStencilFunc:()=>Wm,NoBlending:()=>Qn,NoColorSpace:()=>ii,NoToneMapping:()=>ti,NormalAnimationBlendMode:()=>Ol,NormalBlending:()=>Ni,NotEqualCompare:()=>_d,NotEqualDepth:()=>el,NotEqualStencilFunc:()=>$m,NumberKeyframeTrack:()=>Wi,Object3D:()=>oe,ObjectLoader:()=>ph,ObjectSpaceNormalMap:()=>md,OctahedronGeometry:()=>Gr,OneFactor:()=>Gf,OneMinusConstantAlphaFactor:()=>Qf,OneMinusConstantColorFactor:()=>Kf,OneMinusDstAlphaFactor:()=>qf,OneMinusDstColorFactor:()=>Zf,OneMinusSrcAlphaFactor:()=>No,OneMinusSrcColorFactor:()=>Wf,OrthographicCamera:()=>Ds,PCFShadowMap:()=>jh,PCFSoftShadowMap:()=>Ff,PMREMGenerator:()=>kl,Path:()=>Rs,PerspectiveCamera:()=>Ce,Plane:()=>Fn,PlaneGeometry:()=>Ps,PlaneHelper:()=>Xh,PointLight:()=>Fa,PointLightHelper:()=>Oh,Points:()=>Ko,PointsMaterial:()=>Ir,PolarGridHelper:()=>zh,PolyhedronGeometry:()=>_i,PositionalAudio:()=>vh,PropertyBinding:()=>he,PropertyMixer:()=>Ya,QuadraticBezierCurve:()=>Br,QuadraticBezierCurve3:()=>kr,Quaternion:()=>Xe,QuaternionKeyframeTrack:()=>Xi,QuaternionLinearInterpolant:()=>Pa,RED_GREEN_RGTC2_Format:()=>Fl,RED_RGTC1_Format:()=>Ll,REVISION:()=>Df,RGBADepthPacking:()=>pd,RGBAFormat:()=>Ke,RGBAIntegerFormat:()=>ll,RGBA_ASTC_10x10_Format:()=>El,RGBA_ASTC_10x5_Format:()=>wl,RGBA_ASTC_10x6_Format:()=>Tl,RGBA_ASTC_10x8_Format:()=>Al,RGBA_ASTC_12x10_Format:()=>Cl,RGBA_ASTC_12x12_Format:()=>Rl,RGBA_ASTC_4x4_Format:()=>gl,RGBA_ASTC_5x4_Format:()=>xl,RGBA_ASTC_5x5_Format:()=>yl,RGBA_ASTC_6x5_Format:()=>vl,RGBA_ASTC_6x6_Format:()=>_l,RGBA_ASTC_8x5_Format:()=>Ml,RGBA_ASTC_8x6_Format:()=>bl,RGBA_ASTC_8x8_Format:()=>Sl,RGBA_BPTC_Format:()=>Il,RGBA_ETC2_EAC_Format:()=>ml,RGBA_PVRTC_2BPPV1_Format:()=>fl,RGBA_PVRTC_4BPPV1_Format:()=>ul,RGBA_S3TC_DXT1_Format:()=>io,RGBA_S3TC_DXT3_Format:()=>so,RGBA_S3TC_DXT5_Format:()=>ro,RGBDepthPacking:()=>Fm,RGBFormat:()=>lu,RGBIntegerFormat:()=>Pm,RGB_BPTC_SIGNED_Format:()=>Pl,RGB_BPTC_UNSIGNED_Format:()=>Dl,RGB_ETC1_Format:()=>dl,RGB_ETC2_Format:()=>pl,RGB_PVRTC_2BPPV1_Format:()=>hl,RGB_PVRTC_4BPPV1_Format:()=>cl,RGB_S3TC_DXT1_Format:()=>no,RGDepthPacking:()=>Nm,RGFormat:()=>cu,RGIntegerFormat:()=>al,RawShaderMaterial:()=>ba,Ray:()=>yi,Raycaster:()=>Ch,RectAreaLight:()=>Ba,RedFormat:()=>ol,RedIntegerFormat:()=>eo,ReinhardToneMapping:()=>id,RenderTarget:()=>Tr,RenderTarget3D:()=>Sh,RepeatWrapping:()=>Je,ReplaceStencilOp:()=>Bm,ReverseSubtractEquation:()=>Bf,RingGeometry:()=>pa,SIGNED_RED_GREEN_RGTC2_Format:()=>Nl,SIGNED_RED_RGTC1_Format:()=>Ul,SRGBColorSpace:()=>We,SRGBTransfer:()=>ue,Scene:()=>Ts,ShaderChunk:()=>jt,ShaderLib:()=>Gn,ShaderMaterial:()=>Ne,ShadowMaterial:()=>Ma,Shape:()=>Zn,ShapeGeometry:()=>ma,ShapePath:()=>Zh,ShapeUtils:()=>En,ShortType:()=>su,Skeleton:()=>qo,SkeletonHelper:()=>Nh,SkinnedMesh:()=>Xo,Source:()=>On,Sphere:()=>Le,SphereGeometry:()=>Gi,Spherical:()=>Ih,SphericalHarmonics3:()=>ka,SplineCurve:()=>zr,SpotLight:()=>Ua,SpotLightHelper:()=>Fh,Sprite:()=>Ho,SpriteMaterial:()=>Cr,SrcAlphaFactor:()=>Fo,SrcAlphaSaturateFactor:()=>$f,SrcColorFactor:()=>Hf,StaticCopyUsage:()=>n0,StaticDrawUsage:()=>br,StaticReadUsage:()=>Qm,StereoCamera:()=>xh,StreamCopyUsage:()=>s0,StreamDrawUsage:()=>jm,StreamReadUsage:()=>e0,StringKeyframeTrack:()=>jn,SubtractEquation:()=>Of,SubtractiveBlending:()=>tu,TOUCH:()=>wm,TangentSpaceNormalMap:()=>Si,TetrahedronGeometry:()=>ga,Texture:()=>Pe,TextureLoader:()=>dh,TextureUtils:()=>Jh,Timer:()=>Rh,TimestampQuery:()=>o0,TorusGeometry:()=>xa,TorusKnotGeometry:()=>ya,Triangle:()=>Nn,TriangleFanDrawMode:()=>Um,TriangleStripDrawMode:()=>Lm,TrianglesDrawMode:()=>Dm,TubeGeometry:()=>va,UVMapping:()=>nl,Uint16BufferAttribute:()=>Ar,Uint32BufferAttribute:()=>Er,Uint8BufferAttribute:()=>Jc,Uint8ClampedBufferAttribute:()=>Kc,Uniform:()=>wh,UniformsGroup:()=>Th,UniformsLib:()=>Tt,UniformsUtils:()=>Ed,UnsignedByteType:()=>Rn,UnsignedInt101111Type:()=>ou,UnsignedInt248Type:()=>Os,UnsignedInt5999Type:()=>ru,UnsignedIntType:()=>ni,UnsignedShort4444Type:()=>sl,UnsignedShort5551Type:()=>rl,UnsignedShortType:()=>Fs,VSMShadowMap:()=>Vn,Vector2:()=>ut,Vector3:()=>P,Vector4:()=>ie,VectorKeyframeTrack:()=>qi,VideoFrameTexture:()=>ih,VideoTexture:()=>jo,WebGL3DRenderTarget:()=>Yc,WebGLArrayRenderTarget:()=>qc,WebGLCoordinateSystem:()=>hn,WebGLCubeRenderTarget:()=>zo,WebGLRenderTarget:()=>vn,WebGLRenderer:()=>zl,WebGLUtils:()=>Y0,WebGPUCoordinateSystem:()=>ys,WebXRController:()=>ws,WireframeGeometry:()=>_a,WrapAroundEnding:()=>_r,ZeroCurvatureEnding:()=>Ui,ZeroFactor:()=>Vf,ZeroSlopeEnding:()=>Fi,ZeroStencilOp:()=>Om,createCanvasElement:()=>Td});var Df="180",Sm={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},wm={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Lf=0,Kh=1,Uf=2,Tm=3,Am=0,jh=1,Ff=2,Vn=3,$n=0,Se=1,on=2,Qn=0,Ni=1,Qh=2,tu=3,eu=4,Nf=5,xi=100,Of=101,Bf=102,kf=103,zf=104,Vf=200,Gf=201,Hf=202,Wf=203,Fo=204,No=205,Xf=206,qf=207,Yf=208,Zf=209,$f=210,Jf=211,Kf=212,jf=213,Qf=214,$a=0,Ja=1,Ka=2,Oi=3,ja=4,Qa=5,tl=6,el=7,Kr=0,td=1,ed=2,ti=0,nd=1,id=2,sd=3,rd=4,od=5,ad=6,ld=7,Wc="attached",cd="detached",nl=300,ei=301,bi=302,jr=303,Qr=304,Ls=306,Je=1e3,nn=1001,yr=1002,Ge=1003,nu=1004,Em=1004,Us=1005,Cm=1005,pe=1006,to=1007,Rm=1007,Oe=1008,Im=1008,Rn=1009,iu=1010,su=1011,Fs=1012,il=1013,ni=1014,sn=1015,Ns=1016,sl=1017,rl=1018,Os=1020,ru=35902,ou=35899,au=1021,lu=1022,Ke=1023,xs=1026,Bs=1027,ol=1028,eo=1029,cu=1030,al=1031,Pm=1032,ll=1033,no=33776,io=33777,so=33778,ro=33779,cl=35840,hl=35841,ul=35842,fl=35843,dl=36196,pl=37492,ml=37496,gl=37808,xl=37809,yl=37810,vl=37811,_l=37812,Ml=37813,bl=37814,Sl=37815,wl=37816,Tl=37817,Al=37818,El=37819,Cl=37820,Rl=37821,Il=36492,Pl=36494,Dl=36495,Ll=36283,Ul=36284,Fl=36285,Nl=36286,hd=2200,ud=2201,fd=2202,vr=2300,Oo=2301,Po=2302,Ui=2400,Fi=2401,_r=2402,Ol=2500,hu=2501,Dm=0,Lm=1,Um=2,dd=3200,pd=3201,Fm=3202,Nm=3203,Si=0,md=1,ii="",We="srgb",Bi="srgb-linear",Mr="linear",ue="srgb",Om=0,Li=7680,Bm=7681,km=7682,zm=7683,Vm=34055,Gm=34056,Hm=5386,Wm=512,Xm=513,qm=514,Ym=515,Zm=516,$m=517,Jm=518,Xc=519,gd=512,xd=513,yd=514,uu=515,vd=516,_d=517,Md=518,bd=519,br=35044,Km=35048,jm=35040,Qm=35045,t0=35049,e0=35041,n0=35046,i0=35050,s0=35042,r0="100",fu="300 es",hn=2e3,ys=2001,o0={COMPUTE:"compute",RENDER:"render"},a0={PERSPECTIVE:"perspective",LINEAR:"linear",FLAT:"flat"},l0={NORMAL:"normal",CENTROID:"centroid",SAMPLE:"sample",FIRST:"first",EITHER:"either"},yn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}},Ye=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],gp=1234567,gs=Math.PI/180,vs=180/Math.PI;function xn(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ye[s&255]+Ye[s>>8&255]+Ye[s>>16&255]+Ye[s>>24&255]+"-"+Ye[t&255]+Ye[t>>8&255]+"-"+Ye[t>>16&15|64]+Ye[t>>24&255]+"-"+Ye[e&63|128]+Ye[e>>8&255]+"-"+Ye[e>>16&255]+Ye[e>>24&255]+Ye[n&255]+Ye[n>>8&255]+Ye[n>>16&255]+Ye[n>>24&255]).toLowerCase()}function Wt(s,t,e){return Math.max(t,Math.min(e,s))}function Sd(s,t){return(s%t+t)%t}function Ax(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function Ex(s,t,e){return s!==t?(e-s)/(t-s):0}function Do(s,t,e){return(1-e)*s+e*t}function Cx(s,t,e,n){return Do(s,t,1-Math.exp(-e*n))}function Rx(s,t=1){return t-Math.abs(Sd(s,t*2)-t)}function Ix(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function Px(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function Dx(s,t){return s+Math.floor(Math.random()*(t-s+1))}function Lx(s,t){return s+Math.random()*(t-s)}function Ux(s){return s*(.5-Math.random())}function Fx(s){s!==void 0&&(gp=s);let t=gp+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Nx(s){return s*gs}function Ox(s){return s*vs}function Bx(s){return(s&s-1)===0&&s!==0}function kx(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function zx(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Vx(s,t,e,n,i){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),f=o((t-n)/2),d=r((n-t)/2),m=o((n-t)/2);switch(i){case"XYX":s.set(a*h,l*u,l*f,a*c);break;case"YZY":s.set(l*f,a*h,l*u,a*c);break;case"ZXZ":s.set(l*u,l*f,a*h,a*c);break;case"XZX":s.set(a*h,l*m,l*d,a*c);break;case"YXY":s.set(l*d,a*h,l*m,a*c);break;case"ZYZ":s.set(l*m,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function en(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Jt(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var oo={DEG2RAD:gs,RAD2DEG:vs,generateUUID:xn,clamp:Wt,euclideanModulo:Sd,mapLinear:Ax,inverseLerp:Ex,lerp:Do,damp:Cx,pingpong:Rx,smoothstep:Ix,smootherstep:Px,randInt:Dx,randFloat:Lx,randFloatSpread:Ux,seededRandom:Fx,degToRad:Nx,radToDeg:Ox,isPowerOfTwo:Bx,ceilPowerOfTwo:kx,floorPowerOfTwo:zx,setQuaternionFromProperEuler:Vx,normalize:Jt,denormalize:en},ut=class s{constructor(t=0,e=0){s.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Wt(this.x,t.x,e.x),this.y=Wt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Wt(this.x,t,e),this.y=Wt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Wt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Wt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Xe=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],f=r[o+0],d=r[o+1],m=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=m,t[e+3]=x;return}if(u!==x||l!==f||c!==d||h!==m){let g=1-a,p=l*f+c*d+h*m+u*x,v=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let M=Math.sqrt(y),w=Math.atan2(M,p*v);g=Math.sin(g*w)/M,a=Math.sin(a*w)/M}let _=a*v;if(l=l*g+f*_,c=c*g+d*_,h=h*g+m*_,u=u*g+x*_,g===1-a){let M=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=M,c*=M,h*=M,u*=M}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[o],f=r[o+1],d=r[o+2],m=r[o+3];return t[e]=a*m+h*u+l*d-c*f,t[e+1]=l*m+h*f+c*u-a*d,t[e+2]=c*m+h*d+a*f-l*u,t[e+3]=h*m-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(r/2),f=l(n/2),d=l(i/2),m=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"YZX":this._x=f*h*u+c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u-f*d*m;break;case"XZY":this._x=f*h*u-c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-i)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-i)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Wt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+i*c-r*l,this._y=i*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+i*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*i+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class s{constructor(t=0,e=0,n=0){s.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(xp.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(xp.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),h=2*(a*e-r*i),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=i+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Wt(this.x,t.x,e.x),this.y=Wt(this.y,t.y,e.y),this.z=Wt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Wt(this.x,t,e),this.y=Wt(this.y,t,e),this.z=Wt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Wt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Fu.copy(this).projectOnVector(t),this.sub(Fu)}reflect(t){return this.sub(Fu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Wt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Fu=new P,xp=new Xe,Zt=class s{constructor(t,e,n,i,r,o,a,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c)}set(t,e,n,i,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],m=n[8],x=i[0],g=i[3],p=i[6],v=i[1],y=i[4],_=i[7],M=i[2],w=i[5],T=i[8];return r[0]=o*x+a*v+l*M,r[3]=o*g+a*y+l*w,r[6]=o*p+a*_+l*T,r[1]=c*x+h*v+u*M,r[4]=c*g+h*y+u*w,r[7]=c*p+h*_+u*T,r[2]=f*x+d*v+m*M,r[5]=f*g+d*y+m*w,r[8]=f*p+d*_+m*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+i*r*c-i*o*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,m=e*u+n*f+i*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=u*x,t[1]=(i*c-h*n)*x,t[2]=(a*n-i*o)*x,t[3]=f*x,t[4]=(h*e-i*l)*x,t[5]=(i*r-a*e)*x,t[6]=d*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Nu.makeScale(t,e)),this}rotate(t){return this.premultiply(Nu.makeRotation(-t)),this}translate(t,e){return this.premultiply(Nu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Nu=new Zt;function wd(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}var Gx={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};function gr(s,t){return new Gx[s](t)}function Sr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Td(){let s=Sr("canvas");return s.style.display="block",s}var yp={};function wr(s){s in yp||(yp[s]=!0,console.warn(s))}function c0(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var vp=new Zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_p=new Zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Hx(){let s={enabled:!0,workingColorSpace:Bi,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ue&&(i.r=gi(i.r),i.g=gi(i.g),i.b=gi(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ue&&(i.r=xr(i.r),i.g=xr(i.g),i.b=xr(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ii?Mr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return wr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return wr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Bi]:{primaries:t,whitePoint:n,transfer:Mr,toXYZ:vp,fromXYZ:_p,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:We},outputColorSpaceConfig:{drawingBufferColorSpace:We}},[We]:{primaries:t,whitePoint:n,transfer:ue,toXYZ:vp,fromXYZ:_p,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:We}}}),s}var ne=Hx();function gi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function xr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Js,Bo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Js===void 0&&(Js=Sr("canvas")),Js.width=t.width,Js.height=t.height;let i=Js.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Js}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Sr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=gi(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(gi(e[n]/255)*255):e[n]=gi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Wx=0,On=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Wx++}),this.uuid=xn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Ou(i[o].image)):r.push(Ou(i[o]))}else r=Ou(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function Ou(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Bo.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Xx=0,Bu=new P,Pe=class s extends yn{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=nn,i=nn,r=pe,o=Oe,a=Ke,l=Rn,c=s.DEFAULT_ANISOTROPY,h=ii){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Xx++}),this.uuid=xn(),this.name="",this.source=new On(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ut(0,0),this.repeat=new ut(1,1),this.center=new ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Bu).x}get height(){return this.source.getSize(Bu).y}get depth(){return this.source.getSize(Bu).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==nl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Je:t.x=t.x-Math.floor(t.x);break;case nn:t.x=t.x<0?0:1;break;case yr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Je:t.y=t.y-Math.floor(t.y);break;case nn:t.y=t.y<0?0:1;break;case yr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Pe.DEFAULT_IMAGE=null;Pe.DEFAULT_MAPPING=nl;Pe.DEFAULT_ANISOTROPY=1;var ie=class s{constructor(t=0,e=0,n=0,i=1){s.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],m=l[9],x=l[2],g=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(m+g)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,_=(d+1)/2,M=(p+1)/2,w=(h+f)/4,T=(u+x)/4,E=(m+g)/4;return y>_&&y>M?y<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(y),i=w/n,r=T/n):_>M?_<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(_),n=w/i,r=E/i):M<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(M),n=T/r,i=E/r),this.set(n,i,r,e),this}let v=Math.sqrt((g-m)*(g-m)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(g-m)/v,this.y=(u-x)/v,this.z=(f-h)/v,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Wt(this.x,t.x,e.x),this.y=Wt(this.y,t.y,e.y),this.z=Wt(this.z,t.z,e.z),this.w=Wt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Wt(this.x,t,e),this.y=Wt(this.y,t,e),this.z=Wt(this.z,t,e),this.w=Wt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Wt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Tr=class extends yn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:pe,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ie(0,0,t,e),this.scissorTest=!1,this.viewport=new ie(0,0,t,e);let i={width:t,height:e,depth:n.depth},r=new Pe(i);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:pe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new On(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},vn=class extends Tr{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},_s=class extends Pe{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ge,this.minFilter=Ge,this.wrapR=nn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},qc=class extends vn{constructor(t=1,e=1,n=1,i={}){super(t,e,i),this.isWebGLArrayRenderTarget=!0,this.depth=n,this.texture=new _s(null,t,e,n),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}},Ms=class extends Pe{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ge,this.minFilter=Ge,this.wrapR=nn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Yc=class extends vn{constructor(t=1,e=1,n=1,i={}){super(t,e,i),this.isWebGL3DRenderTarget=!0,this.depth=n,this.texture=new Ms(null,t,e,n),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}},Ue=class{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Dn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Dn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Dn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Dn):Dn.fromBufferAttribute(r,o),Dn.applyMatrix4(t.matrixWorld),this.expandByPoint(Dn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),nc.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),nc.copy(n.boundingBox)),nc.applyMatrix4(t.matrixWorld),this.union(nc)}let i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Dn),Dn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(xo),ic.subVectors(this.max,xo),Ks.subVectors(t.a,xo),js.subVectors(t.b,xo),Qs.subVectors(t.c,xo),Ai.subVectors(js,Ks),Ei.subVectors(Qs,js),is.subVectors(Ks,Qs);let e=[0,-Ai.z,Ai.y,0,-Ei.z,Ei.y,0,-is.z,is.y,Ai.z,0,-Ai.x,Ei.z,0,-Ei.x,is.z,0,-is.x,-Ai.y,Ai.x,0,-Ei.y,Ei.x,0,-is.y,is.x,0];return!ku(e,Ks,js,Qs,ic)||(e=[1,0,0,0,1,0,0,0,1],!ku(e,Ks,js,Qs,ic))?!1:(sc.crossVectors(Ai,Ei),e=[sc.x,sc.y,sc.z],ku(e,Ks,js,Qs,ic))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Dn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Dn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ci),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ci=[new P,new P,new P,new P,new P,new P,new P,new P],Dn=new P,nc=new Ue,Ks=new P,js=new P,Qs=new P,Ai=new P,Ei=new P,is=new P,xo=new P,ic=new P,sc=new P,ss=new P;function ku(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){ss.fromArray(s,r);let a=i.x*Math.abs(ss.x)+i.y*Math.abs(ss.y)+i.z*Math.abs(ss.z),l=t.dot(ss),c=e.dot(ss),h=n.dot(ss);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var qx=new Ue,yo=new P,zu=new P,Le=class{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):qx.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;yo.subVectors(t,this.center);let e=yo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(yo,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(zu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(yo.copy(t.center).add(zu)),this.expandByPoint(yo.copy(t.center).sub(zu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},hi=new P,Vu=new P,rc=new P,Ci=new P,Gu=new P,oc=new P,Hu=new P,yi=class{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,hi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=hi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(hi.copy(this.origin).addScaledVector(this.direction,e),hi.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Vu.copy(t).add(e).multiplyScalar(.5),rc.copy(e).sub(t).normalize(),Ci.copy(this.origin).sub(Vu);let r=t.distanceTo(e)*.5,o=-this.direction.dot(rc),a=Ci.dot(this.direction),l=-Ci.dot(rc),c=Ci.lengthSq(),h=Math.abs(1-o*o),u,f,d,m;if(h>0)if(u=o*l-a,f=o*a-l,m=r*h,u>=0)if(f>=-m)if(f<=m){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-m?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=m?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Vu).addScaledVector(rc,f),d}intersectSphere(t,e){hi.subVectors(t.center,this.origin);let n=hi.dot(this.direction),i=hi.dot(hi)-n*n,r=t.radius*t.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,i=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,i=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,hi)!==null}intersectTriangle(t,e,n,i,r){Gu.subVectors(e,t),oc.subVectors(n,t),Hu.crossVectors(Gu,oc);let o=this.direction.dot(Hu),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ci.subVectors(this.origin,t);let l=a*this.direction.dot(oc.crossVectors(Ci,oc));if(l<0)return null;let c=a*this.direction.dot(Gu.cross(Ci));if(c<0||l+c>o)return null;let h=-a*Ci.dot(Hu);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Gt=class s{constructor(t,e,n,i,r,o,a,l,c,h,u,f,d,m,x,g){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c,h,u,f,d,m,x,g)}set(t,e,n,i,r,o,a,l,c,h,u,f,d,m,x,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/tr.setFromMatrixColumn(t,0).length(),r=1/tr.setFromMatrixColumn(t,1).length(),o=1/tr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,m=a*h,x=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+m*c,e[5]=f-x*c,e[9]=-a*l,e[2]=x-f*c,e[6]=m+d*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,m=c*h,x=c*u;e[0]=f+x*a,e[4]=m*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-m,e[6]=x+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,m=c*h,x=c*u;e[0]=f-x*a,e[4]=-o*u,e[8]=m+d*a,e[1]=d+m*a,e[5]=o*h,e[9]=x-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,d=o*u,m=a*h,x=a*u;e[0]=l*h,e[4]=m*c-d,e[8]=f*c+x,e[1]=l*u,e[5]=x*c+f,e[9]=d*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,d=o*c,m=a*l,x=a*c;e[0]=l*h,e[4]=x-f*u,e[8]=m*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+m,e[10]=f-x*u}else if(t.order==="XZY"){let f=o*l,d=o*c,m=a*l,x=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+x,e[5]=o*h,e[9]=d*u-m,e[2]=m*u-d,e[6]=a*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Yx,t,Zx)}lookAt(t,e,n){let i=this.elements;return mn.subVectors(t,e),mn.lengthSq()===0&&(mn.z=1),mn.normalize(),Ri.crossVectors(n,mn),Ri.lengthSq()===0&&(Math.abs(n.z)===1?mn.x+=1e-4:mn.z+=1e-4,mn.normalize(),Ri.crossVectors(n,mn)),Ri.normalize(),ac.crossVectors(mn,Ri),i[0]=Ri.x,i[4]=ac.x,i[8]=mn.x,i[1]=Ri.y,i[5]=ac.y,i[9]=mn.y,i[2]=Ri.z,i[6]=ac.z,i[10]=mn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],m=n[2],x=n[6],g=n[10],p=n[14],v=n[3],y=n[7],_=n[11],M=n[15],w=i[0],T=i[4],E=i[8],S=i[12],b=i[1],R=i[5],L=i[9],O=i[13],V=i[2],k=i[6],N=i[10],G=i[14],B=i[3],K=i[7],at=i[11],j=i[15];return r[0]=o*w+a*b+l*V+c*B,r[4]=o*T+a*R+l*k+c*K,r[8]=o*E+a*L+l*N+c*at,r[12]=o*S+a*O+l*G+c*j,r[1]=h*w+u*b+f*V+d*B,r[5]=h*T+u*R+f*k+d*K,r[9]=h*E+u*L+f*N+d*at,r[13]=h*S+u*O+f*G+d*j,r[2]=m*w+x*b+g*V+p*B,r[6]=m*T+x*R+g*k+p*K,r[10]=m*E+x*L+g*N+p*at,r[14]=m*S+x*O+g*G+p*j,r[3]=v*w+y*b+_*V+M*B,r[7]=v*T+y*R+_*k+M*K,r[11]=v*E+y*L+_*N+M*at,r[15]=v*S+y*O+_*G+M*j,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],m=t[3],x=t[7],g=t[11],p=t[15];return m*(+r*l*u-i*c*u-r*a*f+n*c*f+i*a*d-n*l*d)+x*(+e*l*d-e*c*f+r*o*f-i*o*d+i*c*h-r*l*h)+g*(+e*c*u-e*a*d-r*o*u+n*o*d+r*a*h-n*c*h)+p*(-i*a*h-e*l*u+e*a*f+i*o*u-n*o*f+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],m=t[12],x=t[13],g=t[14],p=t[15],v=u*g*c-x*f*c+x*l*d-a*g*d-u*l*p+a*f*p,y=m*f*c-h*g*c-m*l*d+o*g*d+h*l*p-o*f*p,_=h*x*c-m*u*c+m*a*d-o*x*d-h*a*p+o*u*p,M=m*u*l-h*x*l-m*a*f+o*x*f+h*a*g-o*u*g,w=e*v+n*y+i*_+r*M;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/w;return t[0]=v*T,t[1]=(x*f*r-u*g*r-x*i*d+n*g*d+u*i*p-n*f*p)*T,t[2]=(a*g*r-x*l*r+x*i*c-n*g*c-a*i*p+n*l*p)*T,t[3]=(u*l*r-a*f*r-u*i*c+n*f*c+a*i*d-n*l*d)*T,t[4]=y*T,t[5]=(h*g*r-m*f*r+m*i*d-e*g*d-h*i*p+e*f*p)*T,t[6]=(m*l*r-o*g*r-m*i*c+e*g*c+o*i*p-e*l*p)*T,t[7]=(o*f*r-h*l*r+h*i*c-e*f*c-o*i*d+e*l*d)*T,t[8]=_*T,t[9]=(m*u*r-h*x*r-m*n*d+e*x*d+h*n*p-e*u*p)*T,t[10]=(o*x*r-m*a*r+m*n*c-e*x*c-o*n*p+e*a*p)*T,t[11]=(h*a*r-o*u*r-h*n*c+e*u*c+o*n*d-e*a*d)*T,t[12]=M*T,t[13]=(h*x*i-m*u*i+m*n*f-e*x*f-h*n*g+e*u*g)*T,t[14]=(m*a*i-o*x*i-m*n*l+e*x*l+o*n*g-e*a*g)*T,t[15]=(o*u*i-h*a*i+h*n*l-e*u*l-o*n*f+e*a*f)*T,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,m=r*u,x=o*h,g=o*u,p=a*u,v=l*c,y=l*h,_=l*u,M=n.x,w=n.y,T=n.z;return i[0]=(1-(x+p))*M,i[1]=(d+_)*M,i[2]=(m-y)*M,i[3]=0,i[4]=(d-_)*w,i[5]=(1-(f+p))*w,i[6]=(g+v)*w,i[7]=0,i[8]=(m+y)*T,i[9]=(g-v)*T,i[10]=(1-(f+x))*T,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,r=tr.set(i[0],i[1],i[2]).length(),o=tr.set(i[4],i[5],i[6]).length(),a=tr.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],Ln.copy(this);let c=1/r,h=1/o,u=1/a;return Ln.elements[0]*=c,Ln.elements[1]*=c,Ln.elements[2]*=c,Ln.elements[4]*=h,Ln.elements[5]*=h,Ln.elements[6]*=h,Ln.elements[8]*=u,Ln.elements[9]*=u,Ln.elements[10]*=u,e.setFromRotationMatrix(Ln),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,i,r,o,a=hn,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-i),f=(e+t)/(e-t),d=(n+i)/(n-i),m,x;if(l)m=r/(o-r),x=o*r/(o-r);else if(a===hn)m=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===ys)m=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=hn,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-i),f=-(e+t)/(e-t),d=-(n+i)/(n-i),m,x;if(l)m=1/(o-r),x=o/(o-r);else if(a===hn)m=-2/(o-r),x=-(o+r)/(o-r);else if(a===ys)m=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},tr=new P,Ln=new Gt,Yx=new P(0,0,0),Zx=new P(1,1,1),Ri=new P,ac=new P,mn=new P,Mp=new Gt,bp=new Xe,un=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(Wt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Wt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Wt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Wt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Wt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Wt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Mp.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Mp,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return bp.setFromEuler(this),this.setFromQuaternion(bp,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};un.DEFAULT_ORDER="XYZ";var bs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},$x=0,Sp=new P,er=new Xe,ui=new Gt,lc=new P,vo=new P,Jx=new P,Kx=new Xe,wp=new P(1,0,0),Tp=new P(0,1,0),Ap=new P(0,0,1),Ep={type:"added"},jx={type:"removed"},nr={type:"childadded",child:null},Wu={type:"childremoved",child:null},oe=class s extends yn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$x++}),this.uuid=xn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new P,e=new un,n=new Xe,i=new P(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Gt},normalMatrix:{value:new Zt}}),this.matrix=new Gt,this.matrixWorld=new Gt,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new bs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return er.setFromAxisAngle(t,e),this.quaternion.multiply(er),this}rotateOnWorldAxis(t,e){return er.setFromAxisAngle(t,e),this.quaternion.premultiply(er),this}rotateX(t){return this.rotateOnAxis(wp,t)}rotateY(t){return this.rotateOnAxis(Tp,t)}rotateZ(t){return this.rotateOnAxis(Ap,t)}translateOnAxis(t,e){return Sp.copy(t).applyQuaternion(this.quaternion),this.position.add(Sp.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(wp,t)}translateY(t){return this.translateOnAxis(Tp,t)}translateZ(t){return this.translateOnAxis(Ap,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ui.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?lc.copy(t):lc.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),vo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ui.lookAt(vo,lc,this.up):ui.lookAt(lc,vo,this.up),this.quaternion.setFromRotationMatrix(ui),i&&(ui.extractRotation(i.matrixWorld),er.setFromRotationMatrix(ui),this.quaternion.premultiply(er.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ep),nr.child=t,this.dispatchEvent(nr),nr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(jx),Wu.child=t,this.dispatchEvent(Wu),Wu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ui.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ui.multiply(t.parent.matrixWorld)),t.applyMatrix4(ui),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ep),nr.child=t,this.dispatchEvent(nr),nr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vo,t,Jx),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vo,Kx,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=i,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};oe.DEFAULT_UP=new P(0,1,0);oe.DEFAULT_MATRIX_AUTO_UPDATE=!0;oe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Un=new P,fi=new P,Xu=new P,di=new P,ir=new P,sr=new P,Cp=new P,qu=new P,Yu=new P,Zu=new P,$u=new ie,Ju=new ie,Ku=new ie,Nn=class s{constructor(t=new P,e=new P,n=new P){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Un.subVectors(t,e),i.cross(Un);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Un.subVectors(i,e),fi.subVectors(n,e),Xu.subVectors(t,e);let o=Un.dot(Un),a=Un.dot(fi),l=Un.dot(Xu),c=fi.dot(fi),h=fi.dot(Xu),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,m=(o*h-a*l)*f;return r.set(1-d-m,m,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,di)===null?!1:di.x>=0&&di.y>=0&&di.x+di.y<=1}static getInterpolation(t,e,n,i,r,o,a,l){return this.getBarycoord(t,e,n,i,di)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,di.x),l.addScaledVector(o,di.y),l.addScaledVector(a,di.z),l)}static getInterpolatedAttribute(t,e,n,i,r,o){return $u.setScalar(0),Ju.setScalar(0),Ku.setScalar(0),$u.fromBufferAttribute(t,e),Ju.fromBufferAttribute(t,n),Ku.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector($u,r.x),o.addScaledVector(Ju,r.y),o.addScaledVector(Ku,r.z),o}static isFrontFacing(t,e,n,i){return Un.subVectors(n,e),fi.subVectors(t,e),Un.cross(fi).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Un.subVectors(this.c,this.b),fi.subVectors(this.a,this.b),Un.cross(fi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,o,a;ir.subVectors(i,n),sr.subVectors(r,n),qu.subVectors(t,n);let l=ir.dot(qu),c=sr.dot(qu);if(l<=0&&c<=0)return e.copy(n);Yu.subVectors(t,i);let h=ir.dot(Yu),u=sr.dot(Yu);if(h>=0&&u<=h)return e.copy(i);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(ir,o);Zu.subVectors(t,r);let d=ir.dot(Zu),m=sr.dot(Zu);if(m>=0&&d<=m)return e.copy(r);let x=d*c-l*m;if(x<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(n).addScaledVector(sr,a);let g=h*m-d*u;if(g<=0&&u-h>=0&&d-m>=0)return Cp.subVectors(r,i),a=(u-h)/(u-h+(d-m)),e.copy(i).addScaledVector(Cp,a);let p=1/(g+x+f);return o=x*p,a=f*p,e.copy(n).addScaledVector(ir,o).addScaledVector(sr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},h0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ii={h:0,s:0,l:0},cc={h:0,s:0,l:0};function ju(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var gt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=We){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ne.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=ne.workingColorSpace){return this.r=t,this.g=e,this.b=n,ne.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=ne.workingColorSpace){if(t=Sd(t,1),e=Wt(e,0,1),n=Wt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=ju(o,r,t+1/3),this.g=ju(o,r,t),this.b=ju(o,r,t-1/3)}return ne.colorSpaceToWorking(this,i),this}setStyle(t,e=We){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=We){let n=h0[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=gi(t.r),this.g=gi(t.g),this.b=gi(t.b),this}copyLinearToSRGB(t){return this.r=xr(t.r),this.g=xr(t.g),this.b=xr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=We){return ne.workingToColorSpace(Ze.copy(this),t),Math.round(Wt(Ze.r*255,0,255))*65536+Math.round(Wt(Ze.g*255,0,255))*256+Math.round(Wt(Ze.b*255,0,255))}getHexString(t=We){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ne.workingColorSpace){ne.workingToColorSpace(Ze.copy(this),e);let n=Ze.r,i=Ze.g,r=Ze.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ne.workingColorSpace){return ne.workingToColorSpace(Ze.copy(this),e),t.r=Ze.r,t.g=Ze.g,t.b=Ze.b,t}getStyle(t=We){ne.workingToColorSpace(Ze.copy(this),t);let e=Ze.r,n=Ze.g,i=Ze.b;return t!==We?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Ii),this.setHSL(Ii.h+t,Ii.s+e,Ii.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ii),t.getHSL(cc);let n=Do(Ii.h,cc.h,e),i=Do(Ii.s,cc.s,e),r=Do(Ii.l,cc.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ze=new gt;gt.NAMES=h0;var Qx=0,Fe=class extends yn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Qx++}),this.uuid=xn(),this.name="",this.type="Material",this.blending=Ni,this.side=$n,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Fo,this.blendDst=No,this.blendEquation=xi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new gt(0,0,0),this.blendAlpha=0,this.depthFunc=Oi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Xc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Li,this.stencilZFail=Li,this.stencilZPass=Li,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ni&&(n.blending=this.blending),this.side!==$n&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Fo&&(n.blendSrc=this.blendSrc),this.blendDst!==No&&(n.blendDst=this.blendDst),this.blendEquation!==xi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Oi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Xc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Li&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Li&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Li&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},_n=class extends Fe{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.combine=Kr,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},mi=ty();function ty(){let s=new ArrayBuffer(4),t=new Float32Array(s),e=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,i[l]=24,i[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,i[l]=-c-1,i[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,i[l]=13,i[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,i[l]=24,i[l|256]=24):(n[l]=31744,n[l|256]=64512,i[l]=13,i[l|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:o,offsetTable:a}}function cn(s){Math.abs(s)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),s=Wt(s,-65504,65504),mi.floatView[0]=s;let t=mi.uint32View[0],e=t>>23&511;return mi.baseTable[e]+((t&8388607)>>mi.shiftTable[e])}function Ro(s){let t=s>>10;return mi.uint32View[0]=mi.mantissaTable[mi.offsetTable[t]+(s&1023)]+mi.exponentTable[t],mi.floatView[0]}var Zc=class{static toHalfFloat(t){return cn(t)}static fromHalfFloat(t){return Ro(t)}},De=new P,hc=new ut,ey=0,se=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ey++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=br,this.updateRanges=[],this.gpuType=sn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)hc.fromBufferAttribute(this,e),hc.applyMatrix3(t),this.setXY(e,hc.x,hc.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyMatrix3(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyMatrix4(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyNormalMatrix(t),this.setXYZ(e,De.x,De.y,De.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.transformDirection(t),this.setXYZ(e,De.x,De.y,De.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=en(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Jt(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=en(e,this.array)),e}setX(t,e){return this.normalized&&(e=Jt(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=en(e,this.array)),e}setY(t,e){return this.normalized&&(e=Jt(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=en(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Jt(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=en(e,this.array)),e}setW(t,e){return this.normalized&&(e=Jt(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Jt(e,this.array),n=Jt(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Jt(e,this.array),n=Jt(n,this.array),i=Jt(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=Jt(e,this.array),n=Jt(n,this.array),i=Jt(i,this.array),r=Jt(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==br&&(t.usage=this.usage),t}},$c=class extends se{constructor(t,e,n){super(new Int8Array(t),e,n)}},Jc=class extends se{constructor(t,e,n){super(new Uint8Array(t),e,n)}},Kc=class extends se{constructor(t,e,n){super(new Uint8ClampedArray(t),e,n)}},jc=class extends se{constructor(t,e,n){super(new Int16Array(t),e,n)}},Ar=class extends se{constructor(t,e,n){super(new Uint16Array(t),e,n)}},Qc=class extends se{constructor(t,e,n){super(new Int32Array(t),e,n)}},Er=class extends se{constructor(t,e,n){super(new Uint32Array(t),e,n)}},th=class extends se{constructor(t,e,n){super(new Uint16Array(t),e,n),this.isFloat16BufferAttribute=!0}getX(t){let e=Ro(this.array[t*this.itemSize]);return this.normalized&&(e=en(e,this.array)),e}setX(t,e){return this.normalized&&(e=Jt(e,this.array)),this.array[t*this.itemSize]=cn(e),this}getY(t){let e=Ro(this.array[t*this.itemSize+1]);return this.normalized&&(e=en(e,this.array)),e}setY(t,e){return this.normalized&&(e=Jt(e,this.array)),this.array[t*this.itemSize+1]=cn(e),this}getZ(t){let e=Ro(this.array[t*this.itemSize+2]);return this.normalized&&(e=en(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Jt(e,this.array)),this.array[t*this.itemSize+2]=cn(e),this}getW(t){let e=Ro(this.array[t*this.itemSize+3]);return this.normalized&&(e=en(e,this.array)),e}setW(t,e){return this.normalized&&(e=Jt(e,this.array)),this.array[t*this.itemSize+3]=cn(e),this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Jt(e,this.array),n=Jt(n,this.array)),this.array[t+0]=cn(e),this.array[t+1]=cn(n),this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Jt(e,this.array),n=Jt(n,this.array),i=Jt(i,this.array)),this.array[t+0]=cn(e),this.array[t+1]=cn(n),this.array[t+2]=cn(i),this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=Jt(e,this.array),n=Jt(n,this.array),i=Jt(i,this.array),r=Jt(r,this.array)),this.array[t+0]=cn(e),this.array[t+1]=cn(n),this.array[t+2]=cn(i),this.array[t+3]=cn(r),this}},At=class extends se{constructor(t,e,n){super(new Float32Array(t),e,n)}},ny=0,Tn=new Gt,Qu=new oe,rr=new P,gn=new Ue,_o=new Ue,Ve=new P,qt=class s extends yn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ny++}),this.uuid=xn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(wd(t)?Er:Ar)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Zt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Tn.makeRotationFromQuaternion(t),this.applyMatrix4(Tn),this}rotateX(t){return Tn.makeRotationX(t),this.applyMatrix4(Tn),this}rotateY(t){return Tn.makeRotationY(t),this.applyMatrix4(Tn),this}rotateZ(t){return Tn.makeRotationZ(t),this.applyMatrix4(Tn),this}translate(t,e,n){return Tn.makeTranslation(t,e,n),this.applyMatrix4(Tn),this}scale(t,e,n){return Tn.makeScale(t,e,n),this.applyMatrix4(Tn),this}lookAt(t){return Qu.lookAt(t),Qu.updateMatrix(),this.applyMatrix4(Qu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(rr).negate(),this.translate(rr.x,rr.y,rr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new At(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ue);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];gn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ve.addVectors(this.boundingBox.min,gn.min),this.boundingBox.expandByPoint(Ve),Ve.addVectors(this.boundingBox.max,gn.max),this.boundingBox.expandByPoint(Ve)):(this.boundingBox.expandByPoint(gn.min),this.boundingBox.expandByPoint(gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Le);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){let n=this.boundingSphere.center;if(gn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];_o.setFromBufferAttribute(a),this.morphTargetsRelative?(Ve.addVectors(gn.min,_o.min),gn.expandByPoint(Ve),Ve.addVectors(gn.max,_o.max),gn.expandByPoint(Ve)):(gn.expandByPoint(_o.min),gn.expandByPoint(_o.max))}gn.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)Ve.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Ve));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ve.fromBufferAttribute(a,c),l&&(rr.fromBufferAttribute(t,c),Ve.add(rr)),i=Math.max(i,n.distanceToSquared(Ve))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new se(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let E=0;E<n.count;E++)a[E]=new P,l[E]=new P;let c=new P,h=new P,u=new P,f=new ut,d=new ut,m=new ut,x=new P,g=new P;function p(E,S,b){c.fromBufferAttribute(n,E),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,b),f.fromBufferAttribute(r,E),d.fromBufferAttribute(r,S),m.fromBufferAttribute(r,b),h.sub(c),u.sub(c),d.sub(f),m.sub(f);let R=1/(d.x*m.y-m.x*d.y);isFinite(R)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(u,-d.y).multiplyScalar(R),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(R),a[E].add(x),a[S].add(x),a[b].add(x),l[E].add(g),l[S].add(g),l[b].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let E=0,S=v.length;E<S;++E){let b=v[E],R=b.start,L=b.count;for(let O=R,V=R+L;O<V;O+=3)p(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let y=new P,_=new P,M=new P,w=new P;function T(E){M.fromBufferAttribute(i,E),w.copy(M);let S=a[E];y.copy(S),y.sub(M.multiplyScalar(M.dot(S))).normalize(),_.crossVectors(w,S);let R=_.dot(l[E])<0?-1:1;o.setXYZW(E,y.x,y.y,y.z,R)}for(let E=0,S=v.length;E<S;++E){let b=v[E],R=b.start,L=b.count;for(let O=R,V=R+L;O<V;O+=3)T(t.getX(O+0)),T(t.getX(O+1)),T(t.getX(O+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new se(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let i=new P,r=new P,o=new P,a=new P,l=new P,c=new P,h=new P,u=new P;if(t)for(let f=0,d=t.count;f<d;f+=3){let m=t.getX(f+0),x=t.getX(f+1),g=t.getX(f+2);i.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)i.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ve.fromBufferAttribute(t,e),Ve.normalize(),t.setXYZ(e,Ve.x,Ve.y,Ve.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,m=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*h;for(let p=0;p<h;p++)f[m++]=c[d++]}return new se(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Rp=new Gt,rs=new yi,uc=new Le,Ip=new P,fc=new P,dc=new P,pc=new P,tf=new P,mc=new P,Pp=new P,gc=new P,fe=class extends oe{constructor(t=new qt,e=new _n){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(r&&a){mc.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(tf.fromBufferAttribute(u,t),o?mc.addScaledVector(tf,h):mc.addScaledVector(tf.sub(e),h))}e.add(mc)}return e}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),uc.copy(n.boundingSphere),uc.applyMatrix4(r),rs.copy(t.ray).recast(t.near),!(uc.containsPoint(rs.origin)===!1&&(rs.intersectSphere(uc,Ip)===null||rs.origin.distanceToSquared(Ip)>(t.far-t.near)**2))&&(Rp.copy(r).invert(),rs.copy(t.ray).applyMatrix4(Rp),!(n.boundingBox!==null&&rs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,rs)))}_computeIntersections(t,e,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){let g=f[m],p=o[g.materialIndex],v=Math.max(g.start,d.start),y=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let _=v,M=y;_<M;_+=3){let w=a.getX(_),T=a.getX(_+1),E=a.getX(_+2);i=xc(this,p,t,n,c,h,u,w,T,E),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let m=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let v=a.getX(g),y=a.getX(g+1),_=a.getX(g+2);i=xc(this,o,t,n,c,h,u,v,y,_),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){let g=f[m],p=o[g.materialIndex],v=Math.max(g.start,d.start),y=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let _=v,M=y;_<M;_+=3){let w=_,T=_+1,E=_+2;i=xc(this,p,t,n,c,h,u,w,T,E),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let m=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let v=g,y=g+1,_=g+2;i=xc(this,o,t,n,c,h,u,v,y,_),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}};function iy(s,t,e,n,i,r,o,a){let l;if(t.side===Se?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,t.side===$n,a),l===null)return null;gc.copy(a),gc.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(gc);return c<e.near||c>e.far?null:{distance:c,point:gc.clone(),object:s}}function xc(s,t,e,n,i,r,o,a,l,c){s.getVertexPosition(a,fc),s.getVertexPosition(l,dc),s.getVertexPosition(c,pc);let h=iy(s,t,e,n,fc,dc,pc,Pp);if(h){let u=new P;Nn.getBarycoord(Pp,fc,dc,pc,u),i&&(h.uv=Nn.getInterpolatedAttribute(i,a,l,c,u,new ut)),r&&(h.uv1=Nn.getInterpolatedAttribute(r,a,l,c,u,new ut)),o&&(h.normal=Nn.getInterpolatedAttribute(o,a,l,c,u,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new P,materialIndex:0};Nn.getNormal(fc,dc,pc,f.normal),h.face=f,h.barycoord=u}return h}var ki=class s extends qt{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,i,o,2),m("x","z","y",1,-1,t,n,-e,i,o,3),m("x","y","z",1,-1,t,e,n,i,r,4),m("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new At(c,3)),this.setAttribute("normal",new At(h,3)),this.setAttribute("uv",new At(u,2));function m(x,g,p,v,y,_,M,w,T,E,S){let b=_/T,R=M/E,L=_/2,O=M/2,V=w/2,k=T+1,N=E+1,G=0,B=0,K=new P;for(let at=0;at<N;at++){let j=at*R-O;for(let ct=0;ct<k;ct++){let mt=ct*b-L;K[x]=mt*v,K[g]=j*y,K[p]=V,c.push(K.x,K.y,K.z),K[x]=0,K[g]=0,K[p]=w>0?1:-1,h.push(K.x,K.y,K.z),u.push(ct/T),u.push(1-at/E),G+=1}}for(let at=0;at<E;at++)for(let j=0;j<T;j++){let ct=f+j+k*at,mt=f+j+k*(at+1),Q=f+(j+1)+k*(at+1),tt=f+(j+1)+k*at;l.push(ct,mt,tt),l.push(mt,Q,tt),B+=6}a.addGroup(d,B,S),d+=B,f+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function ks(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function je(s){let t={};for(let e=0;e<s.length;e++){let n=ks(s[e]);for(let i in n)t[i]=n[i]}return t}function sy(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Ad(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ne.workingColorSpace}var Ed={clone:ks,merge:je},ry=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,oy=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ne=class extends Fe{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ry,this.fragmentShader=oy,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ks(t.uniforms),this.uniformsGroups=sy(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Ss=class extends oe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Gt,this.projectionMatrix=new Gt,this.projectionMatrixInverse=new Gt,this.coordinateSystem=hn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Pi=new P,Dp=new ut,Lp=new ut,Ce=class extends Ss{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=vs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(gs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return vs*2*Math.atan(Math.tan(gs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Pi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Pi.x,Pi.y).multiplyScalar(-t/Pi.z),Pi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Pi.x,Pi.y).multiplyScalar(-t/Pi.z)}getViewSize(t,e){return this.getViewBounds(t,Dp,Lp),e.subVectors(Lp,Dp)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(gs*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},or=-90,ar=1,ko=class extends oe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Ce(or,ar,t,e);i.layers=this.layers,this.add(i);let r=new Ce(or,ar,t,e);r.layers=this.layers,this.add(r);let o=new Ce(or,ar,t,e);o.layers=this.layers,this.add(o);let a=new Ce(or,ar,t,e);a.layers=this.layers,this.add(a);let l=new Ce(or,ar,t,e);l.layers=this.layers,this.add(l);let c=new Ce(or,ar,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===hn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ys)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},zi=class extends Pe{constructor(t=[],e=ei,n,i,r,o,a,l,c,h){super(t,e,n,i,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},zo=class extends vn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new zi(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new ki(5,5,5),r=new Ne({name:"CubemapFromEquirect",uniforms:ks(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Se,blending:Qn});r.uniforms.tEquirect.value=e;let o=new fe(i,r),a=e.minFilter;return e.minFilter===Oe&&(e.minFilter=pe),new ko(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}},An=class extends oe{constructor(){super(),this.isGroup=!0,this.type="Group"}},ay={type:"move"},ws=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new An,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new An,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new An,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),p=this._getHandJoint(c,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;c.inputState.pinching&&f>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ay)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new An;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Vo=class s{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new gt(t),this.density=e}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},Go=class s{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new gt(t),this.near=e,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ts=class extends oe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new un,this.environmentIntensity=1,this.environmentRotation=new un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},As=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=br,this.updateRanges=[],this.version=0,this.uuid=xn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=xn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=xn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},tn=new P,Vi=class s{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.applyMatrix4(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.applyNormalMatrix(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.transformDirection(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=en(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Jt(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Jt(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Jt(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Jt(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Jt(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=en(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=en(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=en(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=en(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Jt(e,this.array),n=Jt(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Jt(e,this.array),n=Jt(n,this.array),i=Jt(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Jt(e,this.array),n=Jt(n,this.array),i=Jt(i,this.array),r=Jt(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new se(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Cr=class extends Fe{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new gt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},lr,Mo=new P,cr=new P,hr=new P,ur=new ut,bo=new ut,u0=new Gt,yc=new P,So=new P,vc=new P,Up=new ut,ef=new ut,Fp=new ut,Ho=class extends oe{constructor(t=new Cr){if(super(),this.isSprite=!0,this.type="Sprite",lr===void 0){lr=new qt;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new As(e,5);lr.setIndex([0,1,2,0,2,3]),lr.setAttribute("position",new Vi(n,3,0,!1)),lr.setAttribute("uv",new Vi(n,2,3,!1))}this.geometry=lr,this.material=t,this.center=new ut(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),cr.setFromMatrixScale(this.matrixWorld),u0.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),hr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&cr.multiplyScalar(-hr.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let o=this.center;_c(yc.set(-.5,-.5,0),hr,o,cr,i,r),_c(So.set(.5,-.5,0),hr,o,cr,i,r),_c(vc.set(.5,.5,0),hr,o,cr,i,r),Up.set(0,0),ef.set(1,0),Fp.set(1,1);let a=t.ray.intersectTriangle(yc,So,vc,!1,Mo);if(a===null&&(_c(So.set(-.5,.5,0),hr,o,cr,i,r),ef.set(0,1),a=t.ray.intersectTriangle(yc,vc,So,!1,Mo),a===null))return;let l=t.ray.origin.distanceTo(Mo);l<t.near||l>t.far||e.push({distance:l,point:Mo.clone(),uv:Nn.getInterpolation(Mo,yc,So,vc,Up,ef,Fp,new ut),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function _c(s,t,e,n,i,r){ur.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(bo.x=r*ur.x-i*ur.y,bo.y=i*ur.x+r*ur.y):bo.copy(ur),s.copy(t),s.x+=bo.x,s.y+=bo.y,s.applyMatrix4(u0)}var Mc=new P,Np=new P,Wo=class extends oe{constructor(){super(),this.isLOD=!0,this._currentLevel=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]}}),this.autoUpdate=!0}copy(t){super.copy(t,!1);let e=t.levels;for(let n=0,i=e.length;n<i;n++){let r=e[n];this.addLevel(r.object.clone(),r.distance,r.hysteresis)}return this.autoUpdate=t.autoUpdate,this}addLevel(t,e=0,n=0){e=Math.abs(e);let i=this.levels,r;for(r=0;r<i.length&&!(e<i[r].distance);r++);return i.splice(r,0,{distance:e,hysteresis:n,object:t}),this.add(t),this}removeLevel(t){let e=this.levels;for(let n=0;n<e.length;n++)if(e[n].distance===t){let i=e.splice(n,1);return this.remove(i[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getObjectForDistance(t){let e=this.levels;if(e.length>0){let n,i;for(n=1,i=e.length;n<i;n++){let r=e[n].distance;if(e[n].object.visible&&(r-=r*e[n].hysteresis),t<r)break}return e[n-1].object}return null}raycast(t,e){if(this.levels.length>0){Mc.setFromMatrixPosition(this.matrixWorld);let i=t.ray.origin.distanceTo(Mc);this.getObjectForDistance(i).raycast(t,e)}}update(t){let e=this.levels;if(e.length>1){Mc.setFromMatrixPosition(t.matrixWorld),Np.setFromMatrixPosition(this.matrixWorld);let n=Mc.distanceTo(Np)/t.zoom;e[0].object.visible=!0;let i,r;for(i=1,r=e.length;i<r;i++){let o=e[i].distance;if(e[i].object.visible&&(o-=o*e[i].hysteresis),n>=o)e[i-1].object.visible=!1,e[i].object.visible=!0;else break}for(this._currentLevel=i-1;i<r;i++)e[i].object.visible=!1}}toJSON(t){let e=super.toJSON(t);this.autoUpdate===!1&&(e.object.autoUpdate=!1),e.object.levels=[];let n=this.levels;for(let i=0,r=n.length;i<r;i++){let o=n[i];e.object.levels.push({object:o.object.uuid,distance:o.distance,hysteresis:o.hysteresis})}return e}},Op=new P,Bp=new ie,kp=new ie,ly=new P,zp=new Gt,bc=new P,nf=new Le,Vp=new Gt,sf=new yi,Xo=class extends fe{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Wc,this.bindMatrix=new Gt,this.bindMatrixInverse=new Gt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ue),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,bc),this.boundingBox.expandByPoint(bc)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Le),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,bc),this.boundingSphere.expandByPoint(bc)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),nf.copy(this.boundingSphere),nf.applyMatrix4(i),t.ray.intersectsSphere(nf)!==!1&&(Vp.copy(i).invert(),sf.copy(t.ray).applyMatrix4(Vp),!(this.boundingBox!==null&&sf.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,sf)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new ie,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Wc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===cd?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,i=this.geometry;Bp.fromBufferAttribute(i.attributes.skinIndex,t),kp.fromBufferAttribute(i.attributes.skinWeight,t),Op.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let o=kp.getComponent(r);if(o!==0){let a=Bp.getComponent(r);zp.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(ly.copy(Op).applyMatrix4(zp),o)}}return e.applyMatrix4(this.bindMatrixInverse)}},Rr=class extends oe{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ie=class extends Pe{constructor(t=null,e=1,n=1,i,r,o,a,l,c=Ge,h=Ge,u,f){super(null,o,a,l,c,h,i,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Gp=new Gt,cy=new Gt,qo=class s{constructor(t=[],e=[]){this.uuid=xn(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Gt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Gt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:cy;Gp.multiplyMatrices(a,e[r]),Gp.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new Ie(e,t,t,Ke,sn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){let r=t.bones[n],o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Rr),this.bones.push(o),this.boneInverses.push(new Gt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let i=0,r=e.length;i<r;i++){let o=e[i];t.bones.push(o.uuid);let a=n[i];t.boneInverses.push(a.toArray())}return t}},Jn=class extends se{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},fr=new Gt,Hp=new Gt,Sc=[],Wp=new Ue,hy=new Gt,wo=new fe,To=new Le,Yo=class extends fe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Jn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,hy)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ue),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,fr),Wp.copy(t.boundingBox).applyMatrix4(fr),this.boundingBox.union(Wp)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Le),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,fr),To.copy(t.boundingSphere).applyMatrix4(fr),this.boundingSphere.union(To)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(wo.geometry=this.geometry,wo.material=this.material,wo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),To.copy(this.boundingSphere),To.applyMatrix4(n),t.ray.intersectsSphere(To)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,fr),Hp.multiplyMatrices(n,fr),wo.matrixWorld=Hp,wo.raycast(t,Sc);for(let o=0,a=Sc.length;o<a;o++){let l=Sc[o];l.instanceId=r,l.object=this,e.push(l)}Sc.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Jn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ie(new Float32Array(i*this.count),i,this.count,ol,sn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},rf=new P,uy=new P,fy=new Zt,Fn=class{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=rf.subVectors(n,e).cross(uy.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(rf),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||fy.getNormalMatrix(t),i=this.coplanarPoint(rf).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},os=new Le,dy=new ut(.5,.5),wc=new P,vi=class{constructor(t=new Fn,e=new Fn,n=new Fn,i=new Fn,r=new Fn,o=new Fn){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=hn,n=!1){let i=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],m=r[8],x=r[9],g=r[10],p=r[11],v=r[12],y=r[13],_=r[14],M=r[15];if(i[0].setComponents(c-o,d-h,p-m,M-v).normalize(),i[1].setComponents(c+o,d+h,p+m,M+v).normalize(),i[2].setComponents(c+a,d+u,p+x,M+y).normalize(),i[3].setComponents(c-a,d-u,p-x,M-y).normalize(),n)i[4].setComponents(l,f,g,_).normalize(),i[5].setComponents(c-l,d-f,p-g,M-_).normalize();else if(i[4].setComponents(c-l,d-f,p-g,M-_).normalize(),e===hn)i[5].setComponents(c+l,d+f,p+g,M+_).normalize();else if(e===ys)i[5].setComponents(l,f,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),os.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),os.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(os)}intersectsSprite(t){os.center.set(0,0,0);let e=dy.distanceTo(t.center);return os.radius=.7071067811865476+e,os.applyMatrix4(t.matrixWorld),this.intersectsSphere(os)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(wc.x=i.normal.x>0?t.max.x:t.min.x,wc.y=i.normal.y>0?t.max.y:t.min.y,wc.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(wc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},qn=new Gt,Yn=new vi,Zo=class s{constructor(){this.coordinateSystem=hn}intersectsObject(t,e){if(!e.isArrayCamera||e.cameras.length===0)return!1;for(let n=0;n<e.cameras.length;n++){let i=e.cameras[n];if(qn.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Yn.setFromProjectionMatrix(qn,i.coordinateSystem,i.reversedDepth),Yn.intersectsObject(t))return!0}return!1}intersectsSprite(t,e){if(!e||!e.cameras||e.cameras.length===0)return!1;for(let n=0;n<e.cameras.length;n++){let i=e.cameras[n];if(qn.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Yn.setFromProjectionMatrix(qn,i.coordinateSystem,i.reversedDepth),Yn.intersectsSprite(t))return!0}return!1}intersectsSphere(t,e){if(!e||!e.cameras||e.cameras.length===0)return!1;for(let n=0;n<e.cameras.length;n++){let i=e.cameras[n];if(qn.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Yn.setFromProjectionMatrix(qn,i.coordinateSystem,i.reversedDepth),Yn.intersectsSphere(t))return!0}return!1}intersectsBox(t,e){if(!e||!e.cameras||e.cameras.length===0)return!1;for(let n=0;n<e.cameras.length;n++){let i=e.cameras[n];if(qn.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Yn.setFromProjectionMatrix(qn,i.coordinateSystem,i.reversedDepth),Yn.intersectsBox(t))return!0}return!1}containsPoint(t,e){if(!e||!e.cameras||e.cameras.length===0)return!1;for(let n=0;n<e.cameras.length;n++){let i=e.cameras[n];if(qn.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Yn.setFromProjectionMatrix(qn,i.coordinateSystem,i.reversedDepth),Yn.containsPoint(t))return!0}return!1}clone(){return new s}};function of(s,t){return s-t}function py(s,t){return s.z-t.z}function my(s,t){return t.z-s.z}var _f=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(t,e,n,i){let r=this.pool,o=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});let a=r[this.index];o.push(a),this.index++,a.start=t,a.count=e,a.z=n,a.index=i}reset(){this.list.length=0,this.index=0}},ln=new Gt,gy=new gt(1,1,1),Xp=new vi,xy=new Zo,Tc=new Ue,as=new Le,Ao=new P,qp=new P,yy=new P,af=new _f,$e=new fe,Ac=[];function vy(s,t,e=0){let n=t.itemSize;if(s.isInterleavedBufferAttribute||s.array.constructor!==t.array.constructor){let i=s.count;for(let r=0;r<i;r++)for(let o=0;o<n;o++)t.setComponent(r+e,o,s.getComponent(r,o))}else t.array.set(s.array,e*n);t.needsUpdate=!0}function ls(s,t){if(s.constructor!==t.constructor){let e=Math.min(s.length,t.length);for(let n=0;n<e;n++)t[n]=s[n]}else{let e=Math.min(s.length,t.length);t.set(new s.constructor(s.buffer,0,e))}}var $o=class extends fe{constructor(t,e,n=e*2,i){super(new qt,i),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=t,this._maxVertexCount=e,this._maxIndexCount=n,this._multiDrawCounts=new Int32Array(t),this._multiDrawStarts=new Int32Array(t),this._multiDrawCount=0,this._multiDrawInstances=null,this._matricesTexture=null,this._indirectTexture=null,this._colorsTexture=null,this._initMatricesTexture(),this._initIndirectTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_initMatricesTexture(){let t=Math.sqrt(this._maxInstanceCount*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4),n=new Ie(e,t,t,Ke,sn);this._matricesTexture=n}_initIndirectTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);let e=new Uint32Array(t*t),n=new Ie(e,t,t,eo,ni);this._indirectTexture=n}_initColorsTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);let e=new Float32Array(t*t*4).fill(1),n=new Ie(e,t,t,Ke,sn);n.colorSpace=ne.workingColorSpace,this._colorsTexture=n}_initializeGeometry(t){let e=this.geometry,n=this._maxVertexCount,i=this._maxIndexCount;if(this._geometryInitialized===!1){for(let r in t.attributes){let o=t.getAttribute(r),{array:a,itemSize:l,normalized:c}=o,h=new a.constructor(n*l),u=new se(h,l,c);e.setAttribute(r,u)}if(t.getIndex()!==null){let r=n>65535?new Uint32Array(i):new Uint16Array(i);e.setIndex(new se(r,1))}this._geometryInitialized=!0}}_validateGeometry(t){let e=this.geometry;if(!!t.getIndex()!=!!e.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(let n in e.attributes){if(!t.hasAttribute(n))throw new Error(`THREE.BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);let i=t.getAttribute(n),r=e.getAttribute(n);if(i.itemSize!==r.itemSize||i.normalized!==r.normalized)throw new Error("THREE.BatchedMesh: All attributes must have a consistent itemSize and normalized value.")}}validateInstanceId(t){let e=this._instanceInfo;if(t<0||t>=e.length||e[t].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${t}. Instance is either out of range or has been deleted.`)}validateGeometryId(t){let e=this._geometryInfo;if(t<0||t>=e.length||e[t].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${t}. Geometry is either out of range or has been deleted.`)}setCustomSort(t){return this.customSort=t,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ue);let t=this.boundingBox,e=this._instanceInfo;t.makeEmpty();for(let n=0,i=e.length;n<i;n++){if(e[n].active===!1)continue;let r=e[n].geometryIndex;this.getMatrixAt(n,ln),this.getBoundingBoxAt(r,Tc).applyMatrix4(ln),t.union(Tc)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Le);let t=this.boundingSphere,e=this._instanceInfo;t.makeEmpty();for(let n=0,i=e.length;n<i;n++){if(e[n].active===!1)continue;let r=e[n].geometryIndex;this.getMatrixAt(n,ln),this.getBoundingSphereAt(r,as).applyMatrix4(ln),t.union(as)}}addInstance(t){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");let n={visible:!0,active:!0,geometryIndex:t},i=null;this._availableInstanceIds.length>0?(this._availableInstanceIds.sort(of),i=this._availableInstanceIds.shift(),this._instanceInfo[i]=n):(i=this._instanceInfo.length,this._instanceInfo.push(n));let r=this._matricesTexture;ln.identity().toArray(r.image.data,i*16),r.needsUpdate=!0;let o=this._colorsTexture;return o&&(gy.toArray(o.image.data,i*4),o.needsUpdate=!0),this._visibilityChanged=!0,i}addGeometry(t,e=-1,n=-1){this._initializeGeometry(t),this._validateGeometry(t);let i={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},r=this._geometryInfo;i.vertexStart=this._nextVertexStart,i.reservedVertexCount=e===-1?t.getAttribute("position").count:e;let o=t.getIndex();if(o!==null&&(i.indexStart=this._nextIndexStart,i.reservedIndexCount=n===-1?o.count:n),i.indexStart!==-1&&i.indexStart+i.reservedIndexCount>this._maxIndexCount||i.vertexStart+i.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let l;return this._availableGeometryIds.length>0?(this._availableGeometryIds.sort(of),l=this._availableGeometryIds.shift(),r[l]=i):(l=this._geometryCount,this._geometryCount++,r.push(i)),this.setGeometryAt(l,t),this._nextIndexStart=i.indexStart+i.reservedIndexCount,this._nextVertexStart=i.vertexStart+i.reservedVertexCount,l}setGeometryAt(t,e){if(t>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(e);let n=this.geometry,i=n.getIndex()!==null,r=n.getIndex(),o=e.getIndex(),a=this._geometryInfo[t];if(i&&o.count>a.reservedIndexCount||e.attributes.position.count>a.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");let l=a.vertexStart,c=a.reservedVertexCount;a.vertexCount=e.getAttribute("position").count;for(let h in n.attributes){let u=e.getAttribute(h),f=n.getAttribute(h);vy(u,f,l);let d=u.itemSize;for(let m=u.count,x=c;m<x;m++){let g=l+m;for(let p=0;p<d;p++)f.setComponent(g,p,0)}f.needsUpdate=!0,f.addUpdateRange(l*d,c*d)}if(i){let h=a.indexStart,u=a.reservedIndexCount;a.indexCount=e.getIndex().count;for(let f=0;f<o.count;f++)r.setX(h+f,l+o.getX(f));for(let f=o.count,d=u;f<d;f++)r.setX(h+f,l);r.needsUpdate=!0,r.addUpdateRange(h,a.reservedIndexCount)}return a.start=i?a.indexStart:a.vertexStart,a.count=i?a.indexCount:a.vertexCount,a.boundingBox=null,e.boundingBox!==null&&(a.boundingBox=e.boundingBox.clone()),a.boundingSphere=null,e.boundingSphere!==null&&(a.boundingSphere=e.boundingSphere.clone()),this._visibilityChanged=!0,t}deleteGeometry(t){let e=this._geometryInfo;if(t>=e.length||e[t].active===!1)return this;let n=this._instanceInfo;for(let i=0,r=n.length;i<r;i++)n[i].active&&n[i].geometryIndex===t&&this.deleteInstance(i);return e[t].active=!1,this._availableGeometryIds.push(t),this._visibilityChanged=!0,this}deleteInstance(t){return this.validateInstanceId(t),this._instanceInfo[t].active=!1,this._availableInstanceIds.push(t),this._visibilityChanged=!0,this}optimize(){let t=0,e=0,n=this._geometryInfo,i=n.map((o,a)=>a).sort((o,a)=>n[o].vertexStart-n[a].vertexStart),r=this.geometry;for(let o=0,a=n.length;o<a;o++){let l=i[o],c=n[l];if(c.active!==!1){if(r.index!==null){if(c.indexStart!==e){let{indexStart:h,vertexStart:u,reservedIndexCount:f}=c,d=r.index,m=d.array,x=t-u;for(let g=h;g<h+f;g++)m[g]=m[g]+x;d.array.copyWithin(e,h,h+f),d.addUpdateRange(e,f),c.indexStart=e}e+=c.reservedIndexCount}if(c.vertexStart!==t){let{vertexStart:h,reservedVertexCount:u}=c,f=r.attributes;for(let d in f){let m=f[d],{array:x,itemSize:g}=m;x.copyWithin(t*g,h*g,(h+u)*g),m.addUpdateRange(t*g,u*g)}c.vertexStart=t}t+=c.reservedVertexCount,c.start=r.index?c.indexStart:c.vertexStart,this._nextIndexStart=r.index?c.indexStart+c.reservedIndexCount:0,this._nextVertexStart=c.vertexStart+c.reservedVertexCount}}return this}getBoundingBoxAt(t,e){if(t>=this._geometryCount)return null;let n=this.geometry,i=this._geometryInfo[t];if(i.boundingBox===null){let r=new Ue,o=n.index,a=n.attributes.position;for(let l=i.start,c=i.start+i.count;l<c;l++){let h=l;o&&(h=o.getX(h)),r.expandByPoint(Ao.fromBufferAttribute(a,h))}i.boundingBox=r}return e.copy(i.boundingBox),e}getBoundingSphereAt(t,e){if(t>=this._geometryCount)return null;let n=this.geometry,i=this._geometryInfo[t];if(i.boundingSphere===null){let r=new Le;this.getBoundingBoxAt(t,Tc),Tc.getCenter(r.center);let o=n.index,a=n.attributes.position,l=0;for(let c=i.start,h=i.start+i.count;c<h;c++){let u=c;o&&(u=o.getX(u)),Ao.fromBufferAttribute(a,u),l=Math.max(l,r.center.distanceToSquared(Ao))}r.radius=Math.sqrt(l),i.boundingSphere=r}return e.copy(i.boundingSphere),e}setMatrixAt(t,e){this.validateInstanceId(t);let n=this._matricesTexture,i=this._matricesTexture.image.data;return e.toArray(i,t*16),n.needsUpdate=!0,this}getMatrixAt(t,e){return this.validateInstanceId(t),e.fromArray(this._matricesTexture.image.data,t*16)}setColorAt(t,e){return this.validateInstanceId(t),this._colorsTexture===null&&this._initColorsTexture(),e.toArray(this._colorsTexture.image.data,t*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(t,e){return this.validateInstanceId(t),e.fromArray(this._colorsTexture.image.data,t*4)}setVisibleAt(t,e){return this.validateInstanceId(t),this._instanceInfo[t].visible===e?this:(this._instanceInfo[t].visible=e,this._visibilityChanged=!0,this)}getVisibleAt(t){return this.validateInstanceId(t),this._instanceInfo[t].visible}setGeometryIdAt(t,e){return this.validateInstanceId(t),this.validateGeometryId(e),this._instanceInfo[t].geometryIndex=e,this}getGeometryIdAt(t){return this.validateInstanceId(t),this._instanceInfo[t].geometryIndex}getGeometryRangeAt(t,e={}){this.validateGeometryId(t);let n=this._geometryInfo[t];return e.vertexStart=n.vertexStart,e.vertexCount=n.vertexCount,e.reservedVertexCount=n.reservedVertexCount,e.indexStart=n.indexStart,e.indexCount=n.indexCount,e.reservedIndexCount=n.reservedIndexCount,e.start=n.start,e.count=n.count,e}setInstanceCount(t){let e=this._availableInstanceIds,n=this._instanceInfo;for(e.sort(of);e[e.length-1]===n.length-1;)n.pop(),e.pop();if(t<n.length)throw new Error(`BatchedMesh: Instance ids outside the range ${t} are being used. Cannot shrink instance count.`);let i=new Int32Array(t),r=new Int32Array(t);ls(this._multiDrawCounts,i),ls(this._multiDrawStarts,r),this._multiDrawCounts=i,this._multiDrawStarts=r,this._maxInstanceCount=t;let o=this._indirectTexture,a=this._matricesTexture,l=this._colorsTexture;o.dispose(),this._initIndirectTexture(),ls(o.image.data,this._indirectTexture.image.data),a.dispose(),this._initMatricesTexture(),ls(a.image.data,this._matricesTexture.image.data),l&&(l.dispose(),this._initColorsTexture(),ls(l.image.data,this._colorsTexture.image.data))}setGeometrySize(t,e){let n=[...this._geometryInfo].filter(a=>a.active);if(Math.max(...n.map(a=>a.vertexStart+a.reservedVertexCount))>t)throw new Error(`BatchedMesh: Geometry vertex values are being used outside the range ${e}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...n.map(l=>l.indexStart+l.reservedIndexCount))>e)throw new Error(`BatchedMesh: Geometry index values are being used outside the range ${e}. Cannot shrink further.`);let r=this.geometry;r.dispose(),this._maxVertexCount=t,this._maxIndexCount=e,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new qt,this._initializeGeometry(r));let o=this.geometry;r.index&&ls(r.index.array,o.index.array);for(let a in r.attributes)ls(r.attributes[a].array,o.attributes[a].array)}raycast(t,e){let n=this._instanceInfo,i=this._geometryInfo,r=this.matrixWorld,o=this.geometry;$e.material=this.material,$e.geometry.index=o.index,$e.geometry.attributes=o.attributes,$e.geometry.boundingBox===null&&($e.geometry.boundingBox=new Ue),$e.geometry.boundingSphere===null&&($e.geometry.boundingSphere=new Le);for(let a=0,l=n.length;a<l;a++){if(!n[a].visible||!n[a].active)continue;let c=n[a].geometryIndex,h=i[c];$e.geometry.setDrawRange(h.start,h.count),this.getMatrixAt(a,$e.matrixWorld).premultiply(r),this.getBoundingBoxAt(c,$e.geometry.boundingBox),this.getBoundingSphereAt(c,$e.geometry.boundingSphere),$e.raycast(t,Ac);for(let u=0,f=Ac.length;u<f;u++){let d=Ac[u];d.object=this,d.batchId=a,e.push(d)}Ac.length=0}$e.material=null,$e.geometry.index=null,$e.geometry.attributes={},$e.geometry.setDrawRange(0,1/0)}copy(t){return super.copy(t),this.geometry=t.geometry.clone(),this.perObjectFrustumCulled=t.perObjectFrustumCulled,this.sortObjects=t.sortObjects,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this._geometryInfo=t._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox!==null?e.boundingBox.clone():null,boundingSphere:e.boundingSphere!==null?e.boundingSphere.clone():null})),this._instanceInfo=t._instanceInfo.map(e=>({...e})),this._availableInstanceIds=t._availableInstanceIds.slice(),this._availableGeometryIds=t._availableGeometryIds.slice(),this._nextIndexStart=t._nextIndexStart,this._nextVertexStart=t._nextVertexStart,this._geometryCount=t._geometryCount,this._maxInstanceCount=t._maxInstanceCount,this._maxVertexCount=t._maxVertexCount,this._maxIndexCount=t._maxIndexCount,this._geometryInitialized=t._geometryInitialized,this._multiDrawCounts=t._multiDrawCounts.slice(),this._multiDrawStarts=t._multiDrawStarts.slice(),this._indirectTexture=t._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=t._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),this._colorsTexture!==null&&(this._colorsTexture=t._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()),this}dispose(){this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null)}onBeforeRender(t,e,n,i,r){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let o=i.getIndex(),a=o===null?1:o.array.BYTES_PER_ELEMENT,l=this._instanceInfo,c=this._multiDrawStarts,h=this._multiDrawCounts,u=this._geometryInfo,f=this.perObjectFrustumCulled,d=this._indirectTexture,m=d.image.data,x=n.isArrayCamera?xy:Xp;f&&!n.isArrayCamera&&(ln.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse).multiply(this.matrixWorld),Xp.setFromProjectionMatrix(ln,n.coordinateSystem,n.reversedDepth));let g=0;if(this.sortObjects){ln.copy(this.matrixWorld).invert(),Ao.setFromMatrixPosition(n.matrixWorld).applyMatrix4(ln),qp.set(0,0,-1).transformDirection(n.matrixWorld).transformDirection(ln);for(let y=0,_=l.length;y<_;y++)if(l[y].visible&&l[y].active){let M=l[y].geometryIndex;this.getMatrixAt(y,ln),this.getBoundingSphereAt(M,as).applyMatrix4(ln);let w=!1;if(f&&(w=!x.intersectsSphere(as,n)),!w){let T=u[M],E=yy.subVectors(as.center,Ao).dot(qp);af.push(T.start,T.count,E,y)}}let p=af.list,v=this.customSort;v===null?p.sort(r.transparent?my:py):v.call(this,p,n);for(let y=0,_=p.length;y<_;y++){let M=p[y];c[g]=M.start*a,h[g]=M.count,m[g]=M.index,g++}af.reset()}else for(let p=0,v=l.length;p<v;p++)if(l[p].visible&&l[p].active){let y=l[p].geometryIndex,_=!1;if(f&&(this.getMatrixAt(p,ln),this.getBoundingSphereAt(y,as).applyMatrix4(ln),_=!x.intersectsSphere(as,n)),!_){let M=u[y];c[g]=M.start*a,h[g]=M.count,m[g]=p,g++}}d.needsUpdate=!0,this._multiDrawCount=g,this._visibilityChanged=!1}onBeforeShadow(t,e,n,i,r,o){this.onBeforeRender(t,null,i,r,o)}},He=class extends Fe{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new gt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},eh=new P,nh=new P,Yp=new Gt,Eo=new yi,Ec=new Le,lf=new P,Zp=new P,kn=class extends oe{constructor(t=new qt,e=new He){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)eh.fromBufferAttribute(e,i-1),nh.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=eh.distanceTo(nh);t.setAttribute("lineDistance",new At(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ec.copy(n.boundingSphere),Ec.applyMatrix4(i),Ec.radius+=r,t.ray.intersectsSphere(Ec)===!1)return;Yp.copy(i).invert(),Eo.copy(t.ray).applyMatrix4(Yp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let x=d,g=m-1;x<g;x+=c){let p=h.getX(x),v=h.getX(x+1),y=Cc(this,t,Eo,l,p,v,x);y&&e.push(y)}if(this.isLineLoop){let x=h.getX(m-1),g=h.getX(d),p=Cc(this,t,Eo,l,x,g,m-1);p&&e.push(p)}}else{let d=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let x=d,g=m-1;x<g;x+=c){let p=Cc(this,t,Eo,l,x,x+1,x);p&&e.push(p)}if(this.isLineLoop){let x=Cc(this,t,Eo,l,m-1,d,m-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Cc(s,t,e,n,i,r,o){let a=s.geometry.attributes.position;if(eh.fromBufferAttribute(a,i),nh.fromBufferAttribute(a,r),e.distanceSqToSegment(eh,nh,lf,Zp)>n)return;lf.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(lf);if(!(c<t.near||c>t.far))return{distance:c,point:Zp.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}var $p=new P,Jp=new P,Mn=class extends kn{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)$p.fromBufferAttribute(e,i),Jp.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+$p.distanceTo(Jp);t.setAttribute("lineDistance",new At(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Jo=class extends kn{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},Ir=class extends Fe{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new gt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Kp=new Gt,Mf=new yi,Rc=new Le,Ic=new P,Ko=class extends oe{constructor(t=new qt,e=new Ir){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Rc.copy(n.boundingSphere),Rc.applyMatrix4(i),Rc.radius+=r,t.ray.intersectsSphere(Rc)===!1)return;Kp.copy(i).invert(),Mf.copy(t.ray).applyMatrix4(Kp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let m=f,x=d;m<x;m++){let g=c.getX(m);Ic.fromBufferAttribute(u,g),jp(Ic,g,l,i,t,e,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let m=f,x=d;m<x;m++)Ic.fromBufferAttribute(u,m),jp(Ic,m,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function jp(s,t,e,n,i,r,o){let a=Mf.distanceSqToPoint(s);if(a<e){let l=new P;Mf.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var jo=class extends Pe{constructor(t,e,n,i,r=pe,o=pe,a,l,c){super(t,e,n,i,r,o,a,l,c),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;let h=this;function u(){h.needsUpdate=!0,h._requestVideoFrameCallbackId=t.requestVideoFrameCallback(u)}"requestVideoFrameCallback"in t&&(this._requestVideoFrameCallbackId=t.requestVideoFrameCallback(u))}clone(){return new this.constructor(this.image).copy(this)}update(){let t=this.image;"requestVideoFrameCallback"in t===!1&&t.readyState>=t.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),super.dispose()}},ih=class extends jo{constructor(t,e,n,i,r,o,a,l){super({},t,e,n,i,r,o,a,l),this.isVideoFrameTexture=!0}update(){}clone(){return new this.constructor().copy(this)}setFrame(t){this.image=t,this.needsUpdate=!0}},sh=class extends Pe{constructor(t,e){super({width:t,height:e}),this.isFramebufferTexture=!0,this.magFilter=Ge,this.minFilter=Ge,this.generateMipmaps=!1,this.needsUpdate=!0}},Es=class extends Pe{constructor(t,e,n,i,r,o,a,l,c,h,u,f){super(null,o,a,l,c,h,i,r,u,f),this.isCompressedTexture=!0,this.image={width:e,height:n},this.mipmaps=t,this.flipY=!1,this.generateMipmaps=!1}},rh=class extends Es{constructor(t,e,n,i,r,o){super(t,e,n,r,o),this.isCompressedArrayTexture=!0,this.image.depth=i,this.wrapR=nn,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},oh=class extends Es{constructor(t,e,n){super(void 0,t[0].width,t[0].height,e,n,ei),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=t}},Pr=class extends Pe{constructor(t,e,n,i,r,o,a,l,c){super(t,e,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Dr=class extends Pe{constructor(t,e,n=ni,i,r,o,a=Ge,l=Ge,c,h=xs,u=1){if(h!==xs&&h!==Bs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,i,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new On(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Lr=class extends Pe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Qo=class s extends qt{constructor(t=1,e=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:i,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=e/2,u=Math.PI/2*t,f=e,d=2*u+f,m=n*2+r,x=i+1,g=new P,p=new P;for(let v=0;v<=m;v++){let y=0,_=0,M=0,w=0;if(v<=n){let S=v/n,b=S*Math.PI/2;_=-h-t*Math.cos(b),M=t*Math.sin(b),w=-t*Math.cos(b),y=S*u}else if(v<=n+r){let S=(v-n)/r;_=-h+S*e,M=t,w=0,y=u+S*f}else{let S=(v-n-r)/n,b=S*Math.PI/2;_=h+t*Math.sin(b),M=t*Math.cos(b),w=t*Math.sin(b),y=u+f+S*u}let T=Math.max(0,Math.min(1,y/d)),E=0;v===0?E=.5/i:v===m&&(E=-.5/i);for(let S=0;S<=i;S++){let b=S/i,R=b*Math.PI*2,L=Math.sin(R),O=Math.cos(R);p.x=-M*O,p.y=_,p.z=M*L,a.push(p.x,p.y,p.z),g.set(-M*O,w,M*L),g.normalize(),l.push(g.x,g.y,g.z),c.push(b+E,T)}if(v>0){let S=(v-1)*x;for(let b=0;b<i;b++){let R=S+b,L=S+b+1,O=v*x+b,V=v*x+b+1;o.push(R,L,O),o.push(L,V,O)}}}this.setIndex(o),this.setAttribute("position",new At(a,3)),this.setAttribute("normal",new At(l,3)),this.setAttribute("uv",new At(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},ta=class s extends qt{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new P,h=new ut;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=n+u/e*i;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new At(o,3)),this.setAttribute("normal",new At(a,3)),this.setAttribute("uv",new At(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ur=class s extends qt{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],f=[],d=[],m=0,x=[],g=n/2,p=0;v(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new At(u,3)),this.setAttribute("normal",new At(f,3)),this.setAttribute("uv",new At(d,2));function v(){let _=new P,M=new P,w=0,T=(e-t)/n;for(let E=0;E<=r;E++){let S=[],b=E/r,R=b*(e-t)+t;for(let L=0;L<=i;L++){let O=L/i,V=O*l+a,k=Math.sin(V),N=Math.cos(V);M.x=R*k,M.y=-b*n+g,M.z=R*N,u.push(M.x,M.y,M.z),_.set(k,T,N).normalize(),f.push(_.x,_.y,_.z),d.push(O,1-b),S.push(m++)}x.push(S)}for(let E=0;E<i;E++)for(let S=0;S<r;S++){let b=x[S][E],R=x[S+1][E],L=x[S+1][E+1],O=x[S][E+1];(t>0||S!==0)&&(h.push(b,R,O),w+=3),(e>0||S!==r-1)&&(h.push(R,L,O),w+=3)}c.addGroup(p,w,0),p+=w}function y(_){let M=m,w=new ut,T=new P,E=0,S=_===!0?t:e,b=_===!0?1:-1;for(let L=1;L<=i;L++)u.push(0,g*b,0),f.push(0,b,0),d.push(.5,.5),m++;let R=m;for(let L=0;L<=i;L++){let V=L/i*l+a,k=Math.cos(V),N=Math.sin(V);T.x=S*N,T.y=g*b,T.z=S*k,u.push(T.x,T.y,T.z),f.push(0,b,0),w.x=k*.5+.5,w.y=N*.5*b+.5,d.push(w.x,w.y),m++}for(let L=0;L<i;L++){let O=M+L,V=R+L;_===!0?h.push(V,V+1,O):h.push(V+1,V,O),E+=3}c.addGroup(p,E,_===!0?1:2),p+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Fr=class s extends Ur{constructor(t=1,e=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},_i=class s extends qt{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],o=[];a(i),c(n),h(),this.setAttribute("position",new At(r,3)),this.setAttribute("normal",new At(r.slice(),3)),this.setAttribute("uv",new At(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let y=new P,_=new P,M=new P;for(let w=0;w<e.length;w+=3)d(e[w+0],y),d(e[w+1],_),d(e[w+2],M),l(y,_,M,v)}function l(v,y,_,M){let w=M+1,T=[];for(let E=0;E<=w;E++){T[E]=[];let S=v.clone().lerp(_,E/w),b=y.clone().lerp(_,E/w),R=w-E;for(let L=0;L<=R;L++)L===0&&E===w?T[E][L]=S:T[E][L]=S.clone().lerp(b,L/R)}for(let E=0;E<w;E++)for(let S=0;S<2*(w-E)-1;S++){let b=Math.floor(S/2);S%2===0?(f(T[E][b+1]),f(T[E+1][b]),f(T[E][b])):(f(T[E][b+1]),f(T[E+1][b+1]),f(T[E+1][b]))}}function c(v){let y=new P;for(let _=0;_<r.length;_+=3)y.x=r[_+0],y.y=r[_+1],y.z=r[_+2],y.normalize().multiplyScalar(v),r[_+0]=y.x,r[_+1]=y.y,r[_+2]=y.z}function h(){let v=new P;for(let y=0;y<r.length;y+=3){v.x=r[y+0],v.y=r[y+1],v.z=r[y+2];let _=g(v)/2/Math.PI+.5,M=p(v)/Math.PI+.5;o.push(_,1-M)}m(),u()}function u(){for(let v=0;v<o.length;v+=6){let y=o[v+0],_=o[v+2],M=o[v+4],w=Math.max(y,_,M),T=Math.min(y,_,M);w>.9&&T<.1&&(y<.2&&(o[v+0]+=1),_<.2&&(o[v+2]+=1),M<.2&&(o[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function d(v,y){let _=v*3;y.x=t[_+0],y.y=t[_+1],y.z=t[_+2]}function m(){let v=new P,y=new P,_=new P,M=new P,w=new ut,T=new ut,E=new ut;for(let S=0,b=0;S<r.length;S+=9,b+=6){v.set(r[S+0],r[S+1],r[S+2]),y.set(r[S+3],r[S+4],r[S+5]),_.set(r[S+6],r[S+7],r[S+8]),w.set(o[b+0],o[b+1]),T.set(o[b+2],o[b+3]),E.set(o[b+4],o[b+5]),M.copy(v).add(y).add(_).divideScalar(3);let R=g(M);x(w,b+0,v,R),x(T,b+2,y,R),x(E,b+4,_,R)}}function x(v,y,_,M){M<0&&v.x===1&&(o[y]=v.x-1),_.x===0&&_.z===0&&(o[y]=M/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.details)}},ea=class s extends _i{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Pc=new P,Dc=new P,cf=new P,Lc=new Nn,na=class extends qt{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let i=Math.pow(10,4),r=Math.cos(gs*e),o=t.getIndex(),a=t.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),f={},d=[];for(let m=0;m<l;m+=3){o?(c[0]=o.getX(m),c[1]=o.getX(m+1),c[2]=o.getX(m+2)):(c[0]=m,c[1]=m+1,c[2]=m+2);let{a:x,b:g,c:p}=Lc;if(x.fromBufferAttribute(a,c[0]),g.fromBufferAttribute(a,c[1]),p.fromBufferAttribute(a,c[2]),Lc.getNormal(cf),u[0]=`${Math.round(x.x*i)},${Math.round(x.y*i)},${Math.round(x.z*i)}`,u[1]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,u[2]=`${Math.round(p.x*i)},${Math.round(p.y*i)},${Math.round(p.z*i)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let v=0;v<3;v++){let y=(v+1)%3,_=u[v],M=u[y],w=Lc[h[v]],T=Lc[h[y]],E=`${_}_${M}`,S=`${M}_${_}`;S in f&&f[S]?(cf.dot(f[S].normal)<=r&&(d.push(w.x,w.y,w.z),d.push(T.x,T.y,T.z)),f[S]=null):E in f||(f[E]={index0:c[v],index1:c[y],normal:cf.clone()})}}for(let m in f)if(f[m]){let{index0:x,index1:g}=f[m];Pc.fromBufferAttribute(a,x),Dc.fromBufferAttribute(a,g),d.push(Pc.x,Pc.y,Pc.z),d.push(Dc.x,Dc.y,Dc.z)}this.setAttribute("position",new At(d,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},fn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);let h=n[i],f=n[i+1]-h,d=(o-h)/f;return(i+d)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),l=e||(o.isVector2?new ut:new P);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new P,i=[],r=[],o=[],a=new P,l=new Gt;for(let d=0;d<=t;d++){let m=d/t;i[d]=this.getTangentAt(m,new P)}r[0]=new P,o[0]=new P;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(Wt(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,m))}o[d].crossVectors(i[d],r[d])}if(e===!0){let d=Math.acos(Wt(r[0].dot(r[t]),-1,1));d/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(i[m],d*m)),o[m].crossVectors(i[m],r[m])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Cs=class extends fn{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new ut){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ia=class extends Cs{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Cd(){let s=0,t=0,e=0,n=0;function i(r,o,a,l){s=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,i(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return s+t*r+e*o+n*a}}}var Uc=new P,hf=new Cd,uf=new Cd,ff=new Cd,sa=class extends fn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new P){let n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%r]:(Uc.subVectors(i[0],i[1]).add(i[0]),c=Uc);let u=i[a%r],f=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(Uc.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Uc),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),hf.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,m,x,g),uf.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,m,x,g),ff.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,m,x,g)}else this.curveType==="catmullrom"&&(hf.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),uf.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),ff.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(hf.calc(l),uf.calc(l),ff.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new P().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Qp(s,t,e,n,i){let r=(n-t)*.5,o=(i-e)*.5,a=s*s,l=s*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*s+e}function _y(s,t){let e=1-s;return e*e*t}function My(s,t){return 2*(1-s)*s*t}function by(s,t){return s*s*t}function Lo(s,t,e,n){return _y(s,t)+My(s,e)+by(s,n)}function Sy(s,t){let e=1-s;return e*e*e*t}function wy(s,t){let e=1-s;return 3*e*e*s*t}function Ty(s,t){return 3*(1-s)*s*s*t}function Ay(s,t){return s*s*s*t}function Uo(s,t,e,n,i){return Sy(s,t)+wy(s,e)+Ty(s,n)+Ay(s,i)}var Nr=class extends fn{constructor(t=new ut,e=new ut,n=new ut,i=new ut){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new ut){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Uo(t,i.x,r.x,o.x,a.x),Uo(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ra=class extends fn{constructor(t=new P,e=new P,n=new P,i=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new P){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Uo(t,i.x,r.x,o.x,a.x),Uo(t,i.y,r.y,o.y,a.y),Uo(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Or=class extends fn{constructor(t=new ut,e=new ut){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ut){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ut){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},oa=class extends fn{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Br=class extends fn{constructor(t=new ut,e=new ut,n=new ut){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ut){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Lo(t,i.x,r.x,o.x),Lo(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},kr=class extends fn{constructor(t=new P,e=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new P){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Lo(t,i.x,r.x,o.x),Lo(t,i.y,r.y,o.y),Lo(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},zr=class extends fn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ut){let n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(Qp(a,l.x,c.x,h.x,u.x),Qp(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new ut().fromArray(i))}return this}},ah=Object.freeze({__proto__:null,ArcCurve:ia,CatmullRomCurve3:sa,CubicBezierCurve:Nr,CubicBezierCurve3:ra,EllipseCurve:Cs,LineCurve:Or,LineCurve3:oa,QuadraticBezierCurve:Br,QuadraticBezierCurve3:kr,SplineCurve:zr}),aa=class extends fn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ah[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new ah[i.type]().fromJSON(i))}return this}},Rs=class extends aa{constructor(t){super(),this.type="Path",this.currentPoint=new ut,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Or(this.currentPoint.clone(),new ut(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new Br(this.currentPoint.clone(),new ut(t,e),new ut(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,o){let a=new Nr(this.currentPoint.clone(),new ut(t,e),new ut(n,i),new ut(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new zr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,r,o),this}absarc(t,e,n,i,r,o){return this.absellipse(t,e,n,n,i,r,o),this}ellipse(t,e,n,i,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,r,o,a,l),this}absellipse(t,e,n,i,r,o,a,l){let c=new Cs(t,e,n,i,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Zn=class extends Rs{constructor(t){super(t),this.uuid=xn(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new Rs().fromJSON(i))}return this}};function Ey(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=f0(s,0,i,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Dy(s,t,r,e)),s.length>80*e){a=1/0,l=1/0;let h=-1/0,u=-1/0;for(let f=e;f<i;f+=e){let d=s[f],m=s[f+1];d<a&&(a=d),m<l&&(l=m),d>h&&(h=d),m>u&&(u=m)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return la(r,o,e,a,l,c,0),o}function f0(s,t,e,n,i){let r;if(i===Hy(s,t,e,n)>0)for(let o=t;o<e;o+=n)r=tm(o/n|0,s[o],s[o+1],r);else for(let o=e-n;o>=t;o-=n)r=tm(o/n|0,s[o],s[o+1],r);return r&&Vr(r,r.next)&&(ha(r),r=r.next),r}function Is(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(Vr(e,e.next)||be(e.prev,e,e.next)===0)){if(ha(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function la(s,t,e,n,i,r,o){if(!s)return;!o&&r&&Oy(s,n,i,r);let a=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?Ry(s,n,i,r):Cy(s)){t.push(l.i,s.i,c.i),ha(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=Iy(Is(s),t),la(s,t,e,n,i,r,2)):o===2&&Py(s,t,e,n,i,r):la(Is(s),t,e,n,i,r,1);break}}}function Cy(s){let t=s.prev,e=s,n=s.next;if(be(t,e,n)>=0)return!1;let i=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(i,r,o),u=Math.min(a,l,c),f=Math.max(i,r,o),d=Math.max(a,l,c),m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=f&&m.y>=u&&m.y<=d&&Io(i,a,r,l,o,c,m.x,m.y)&&be(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Ry(s,t,e,n){let i=s.prev,r=s,o=s.next;if(be(i,r,o)>=0)return!1;let a=i.x,l=r.x,c=o.x,h=i.y,u=r.y,f=o.y,d=Math.min(a,l,c),m=Math.min(h,u,f),x=Math.max(a,l,c),g=Math.max(h,u,f),p=bf(d,m,t,e,n),v=bf(x,g,t,e,n),y=s.prevZ,_=s.nextZ;for(;y&&y.z>=p&&_&&_.z<=v;){if(y.x>=d&&y.x<=x&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&Io(a,h,l,u,c,f,y.x,y.y)&&be(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=d&&_.x<=x&&_.y>=m&&_.y<=g&&_!==i&&_!==o&&Io(a,h,l,u,c,f,_.x,_.y)&&be(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=p;){if(y.x>=d&&y.x<=x&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&Io(a,h,l,u,c,f,y.x,y.y)&&be(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=v;){if(_.x>=d&&_.x<=x&&_.y>=m&&_.y<=g&&_!==i&&_!==o&&Io(a,h,l,u,c,f,_.x,_.y)&&be(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Iy(s,t){let e=s;do{let n=e.prev,i=e.next.next;!Vr(n,i)&&p0(n,e,e.next,i)&&ca(n,i)&&ca(i,n)&&(t.push(n.i,e.i,i.i),ha(e),ha(e.next),e=s=i),e=e.next}while(e!==s);return Is(e)}function Py(s,t,e,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&zy(o,a)){let l=m0(o,a);o=Is(o,o.next),l=Is(l,l.next),la(o,t,e,n,i,r,0),la(l,t,e,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function Dy(s,t,e,n){let i=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:s.length,c=f0(s,a,l,n,!1);c===c.next&&(c.steiner=!0),i.push(ky(c))}i.sort(Ly);for(let r=0;r<i.length;r++)e=Uy(i[r],e);return e}function Ly(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function Uy(s,t){let e=Fy(s,t);if(!e)return t;let n=m0(e,s);return Is(n,n.next),Is(e,e.next)}function Fy(s,t){let e=t,n=s.x,i=s.y,r=-1/0,o;if(Vr(s,e))return e;do{if(Vr(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let u=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&d0(i<c?n:r,i,l,c,i<c?r:n,i,e.x,e.y)){let u=Math.abs(i-e.y)/(n-e.x);ca(e,s)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&Ny(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function Ny(s,t){return be(s.prev,s,t.prev)<0&&be(t.next,s,s.next)<0}function Oy(s,t,e,n){let i=s;do i.z===0&&(i.z=bf(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,By(i)}function By(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,e*=2}while(t>1);return s}function bf(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function ky(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function d0(s,t,e,n,i,r,o,a){return(i-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(i-o)*(n-a)}function Io(s,t,e,n,i,r,o,a){return!(s===o&&t===a)&&d0(s,t,e,n,i,r,o,a)}function zy(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!Vy(s,t)&&(ca(s,t)&&ca(t,s)&&Gy(s,t)&&(be(s.prev,s,t.prev)||be(s,t.prev,t))||Vr(s,t)&&be(s.prev,s,s.next)>0&&be(t.prev,t,t.next)>0)}function be(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Vr(s,t){return s.x===t.x&&s.y===t.y}function p0(s,t,e,n){let i=Nc(be(s,t,e)),r=Nc(be(s,t,n)),o=Nc(be(e,n,s)),a=Nc(be(e,n,t));return!!(i!==r&&o!==a||i===0&&Fc(s,e,t)||r===0&&Fc(s,n,t)||o===0&&Fc(e,s,n)||a===0&&Fc(e,t,n))}function Fc(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Nc(s){return s>0?1:s<0?-1:0}function Vy(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&p0(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function ca(s,t){return be(s.prev,s,s.next)<0?be(s,t,s.next)>=0&&be(s,s.prev,t)>=0:be(s,t,s.prev)<0||be(s,s.next,t)<0}function Gy(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function m0(s,t){let e=Sf(s.i,s.x,s.y),n=Sf(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function tm(s,t,e,n){let i=Sf(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function ha(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Sf(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Hy(s,t,e,n){let i=0;for(let r=t,o=e-n;r<e;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var wf=class{static triangulate(t,e,n=2){return Ey(t,e,n)}},En=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];em(t),nm(n,t);let o=t.length;e.forEach(em);for(let l=0;l<e.length;l++)i.push(o),o+=e[l].length,nm(n,e[l]);let a=wf.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function em(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function nm(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var ua=class s extends qt{constructor(t=new Zn([new ut(.5,.5),new ut(-.5,.5),new ut(-.5,-.5),new ut(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new At(i,3)),this.setAttribute("uv",new At(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:Wy,y,_=!1,M,w,T,E;p&&(y=p.getSpacedPoints(h),_=!0,f=!1,M=p.computeFrenetFrames(h,!1),w=new P,T=new P,E=new P),f||(g=0,d=0,m=0,x=0);let S=a.extractPoints(c),b=S.shape,R=S.holes;if(!En.isClockWise(b)){b=b.reverse();for(let it=0,Z=R.length;it<Z;it++){let J=R[it];En.isClockWise(J)&&(R[it]=J.reverse())}}function O(it){let J=10000000000000001e-36,H=it[0];for(let lt=1;lt<=it.length;lt++){let ht=lt%it.length,yt=it[ht],kt=yt.x-H.x,Nt=yt.y-H.y,I=kt*kt+Nt*Nt,A=Math.max(Math.abs(yt.x),Math.abs(yt.y),Math.abs(H.x),Math.abs(H.y)),W=J*A*A;if(I<=W){it.splice(ht,1),lt--;continue}H=yt}}O(b),R.forEach(O);let V=R.length,k=b;for(let it=0;it<V;it++){let Z=R[it];b=b.concat(Z)}function N(it,Z,J){return Z||console.error("THREE.ExtrudeGeometry: vec does not exist"),it.clone().addScaledVector(Z,J)}let G=b.length;function B(it,Z,J){let H,lt,ht,yt=it.x-Z.x,kt=it.y-Z.y,Nt=J.x-it.x,I=J.y-it.y,A=yt*yt+kt*kt,W=yt*I-kt*Nt;if(Math.abs(W)>Number.EPSILON){let et=Math.sqrt(A),ft=Math.sqrt(Nt*Nt+I*I),ot=Z.x-kt/et,It=Z.y+yt/et,vt=J.x-I/ft,Ut=J.y+Nt/ft,Dt=((vt-ot)*I-(Ut-It)*Nt)/(yt*I-kt*Nt);H=ot+yt*Dt-it.x,lt=It+kt*Dt-it.y;let _t=H*H+lt*lt;if(_t<=2)return new ut(H,lt);ht=Math.sqrt(_t/2)}else{let et=!1;yt>Number.EPSILON?Nt>Number.EPSILON&&(et=!0):yt<-Number.EPSILON?Nt<-Number.EPSILON&&(et=!0):Math.sign(kt)===Math.sign(I)&&(et=!0),et?(H=-kt,lt=yt,ht=Math.sqrt(A)):(H=yt,lt=kt,ht=Math.sqrt(A/2))}return new ut(H/ht,lt/ht)}let K=[];for(let it=0,Z=k.length,J=Z-1,H=it+1;it<Z;it++,J++,H++)J===Z&&(J=0),H===Z&&(H=0),K[it]=B(k[it],k[J],k[H]);let at=[],j,ct=K.concat();for(let it=0,Z=V;it<Z;it++){let J=R[it];j=[];for(let H=0,lt=J.length,ht=lt-1,yt=H+1;H<lt;H++,ht++,yt++)ht===lt&&(ht=0),yt===lt&&(yt=0),j[H]=B(J[H],J[ht],J[yt]);at.push(j),ct=ct.concat(j)}let mt;if(g===0)mt=En.triangulateShape(k,R);else{let it=[],Z=[];for(let J=0;J<g;J++){let H=J/g,lt=d*Math.cos(H*Math.PI/2),ht=m*Math.sin(H*Math.PI/2)+x;for(let yt=0,kt=k.length;yt<kt;yt++){let Nt=N(k[yt],K[yt],ht);Y(Nt.x,Nt.y,-lt),H===0&&it.push(Nt)}for(let yt=0,kt=V;yt<kt;yt++){let Nt=R[yt];j=at[yt];let I=[];for(let A=0,W=Nt.length;A<W;A++){let et=N(Nt[A],j[A],ht);Y(et.x,et.y,-lt),H===0&&I.push(et)}H===0&&Z.push(I)}}mt=En.triangulateShape(it,Z)}let Q=mt.length,tt=m+x;for(let it=0;it<G;it++){let Z=f?N(b[it],ct[it],tt):b[it];_?(T.copy(M.normals[0]).multiplyScalar(Z.x),w.copy(M.binormals[0]).multiplyScalar(Z.y),E.copy(y[0]).add(T).add(w),Y(E.x,E.y,E.z)):Y(Z.x,Z.y,0)}for(let it=1;it<=h;it++)for(let Z=0;Z<G;Z++){let J=f?N(b[Z],ct[Z],tt):b[Z];_?(T.copy(M.normals[it]).multiplyScalar(J.x),w.copy(M.binormals[it]).multiplyScalar(J.y),E.copy(y[it]).add(T).add(w),Y(E.x,E.y,E.z)):Y(J.x,J.y,u/h*it)}for(let it=g-1;it>=0;it--){let Z=it/g,J=d*Math.cos(Z*Math.PI/2),H=m*Math.sin(Z*Math.PI/2)+x;for(let lt=0,ht=k.length;lt<ht;lt++){let yt=N(k[lt],K[lt],H);Y(yt.x,yt.y,u+J)}for(let lt=0,ht=R.length;lt<ht;lt++){let yt=R[lt];j=at[lt];for(let kt=0,Nt=yt.length;kt<Nt;kt++){let I=N(yt[kt],j[kt],H);_?Y(I.x,I.y+y[h-1].y,y[h-1].x+J):Y(I.x,I.y,u+J)}}}U(),F();function U(){let it=i.length/3;if(f){let Z=0,J=G*Z;for(let H=0;H<Q;H++){let lt=mt[H];rt(lt[2]+J,lt[1]+J,lt[0]+J)}Z=h+g*2,J=G*Z;for(let H=0;H<Q;H++){let lt=mt[H];rt(lt[0]+J,lt[1]+J,lt[2]+J)}}else{for(let Z=0;Z<Q;Z++){let J=mt[Z];rt(J[2],J[1],J[0])}for(let Z=0;Z<Q;Z++){let J=mt[Z];rt(J[0]+G*h,J[1]+G*h,J[2]+G*h)}}n.addGroup(it,i.length/3-it,0)}function F(){let it=i.length/3,Z=0;$(k,Z),Z+=k.length;for(let J=0,H=R.length;J<H;J++){let lt=R[J];$(lt,Z),Z+=lt.length}n.addGroup(it,i.length/3-it,1)}function $(it,Z){let J=it.length;for(;--J>=0;){let H=J,lt=J-1;lt<0&&(lt=it.length-1);for(let ht=0,yt=h+g*2;ht<yt;ht++){let kt=G*ht,Nt=G*(ht+1),I=Z+H+kt,A=Z+lt+kt,W=Z+lt+Nt,et=Z+H+Nt;dt(I,A,W,et)}}}function Y(it,Z,J){l.push(it),l.push(Z),l.push(J)}function rt(it,Z,J){xt(it),xt(Z),xt(J);let H=i.length/3,lt=v.generateTopUV(n,i,H-3,H-2,H-1);D(lt[0]),D(lt[1]),D(lt[2])}function dt(it,Z,J,H){xt(it),xt(Z),xt(H),xt(Z),xt(J),xt(H);let lt=i.length/3,ht=v.generateSideWallUV(n,i,lt-6,lt-3,lt-2,lt-1);D(ht[0]),D(ht[1]),D(ht[3]),D(ht[1]),D(ht[2]),D(ht[3])}function xt(it){i.push(l[it*3+0]),i.push(l[it*3+1]),i.push(l[it*3+2])}function D(it){r.push(it.x),r.push(it.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Xy(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new ah[i.type]().fromJSON(i)),new s(n,t.options)}},Wy={generateTopUV:function(s,t,e,n,i){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new ut(r,o),new ut(a,l),new ut(c,h)]},generateSideWallUV:function(s,t,e,n,i,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[i*3],d=t[i*3+1],m=t[i*3+2],x=t[r*3],g=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new ut(o,1-l),new ut(c,1-u),new ut(f,1-m),new ut(x,1-p)]:[new ut(a,1-l),new ut(h,1-u),new ut(d,1-m),new ut(g,1-p)]}};function Xy(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var fa=class s extends _i{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},da=class s extends qt{constructor(t=[new ut(0,-.5),new ut(.5,0),new ut(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=Wt(i,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,u=new P,f=new ut,d=new P,m=new P,x=new P,g=0,p=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:g=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,d.x=p*1,d.y=-g,d.z=p*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:g=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,d.x=p*1,d.y=-g,d.z=p*0,m.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(m)}for(let v=0;v<=e;v++){let y=n+v*h*i,_=Math.sin(y),M=Math.cos(y);for(let w=0;w<=t.length-1;w++){u.x=t[w].x*_,u.y=t[w].y,u.z=t[w].x*M,o.push(u.x,u.y,u.z),f.x=v/e,f.y=w/(t.length-1),a.push(f.x,f.y);let T=l[3*w+0]*_,E=l[3*w+1],S=l[3*w+0]*M;c.push(T,E,S)}}for(let v=0;v<e;v++)for(let y=0;y<t.length-1;y++){let _=y+v*t.length,M=_,w=_+t.length,T=_+t.length+1,E=_+1;r.push(M,w,E),r.push(T,E,w)}this.setIndex(r),this.setAttribute("position",new At(o,3)),this.setAttribute("uv",new At(a,2)),this.setAttribute("normal",new At(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}},Gr=class s extends _i{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Ps=class s extends qt{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=t/a,f=e/l,d=[],m=[],x=[],g=[];for(let p=0;p<h;p++){let v=p*f-o;for(let y=0;y<c;y++){let _=y*u-r;m.push(_,-v,0),x.push(0,0,1),g.push(y/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<a;v++){let y=v+c*p,_=v+c*(p+1),M=v+1+c*(p+1),w=v+1+c*p;d.push(y,_,w),d.push(_,M,w)}this.setIndex(d),this.setAttribute("position",new At(m,3)),this.setAttribute("normal",new At(x,3)),this.setAttribute("uv",new At(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},pa=class s extends qt{constructor(t=.5,e=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);let a=[],l=[],c=[],h=[],u=t,f=(e-t)/i,d=new P,m=new ut;for(let x=0;x<=i;x++){for(let g=0;g<=n;g++){let p=r+g/n*o;d.x=u*Math.cos(p),d.y=u*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),m.x=(d.x/e+1)/2,m.y=(d.y/e+1)/2,h.push(m.x,m.y)}u+=f}for(let x=0;x<i;x++){let g=x*(n+1);for(let p=0;p<n;p++){let v=p+g,y=v,_=v+n+1,M=v+n+2,w=v+1;a.push(y,_,w),a.push(_,M,w)}}this.setIndex(a),this.setAttribute("position",new At(l,3)),this.setAttribute("normal",new At(c,3)),this.setAttribute("uv",new At(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},ma=class s extends qt{constructor(t=new Zn([new ut(0,.5),new ut(-.5,-.5),new ut(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],i=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new At(i,3)),this.setAttribute("normal",new At(r,3)),this.setAttribute("uv",new At(o,2));function c(h){let u=i.length/3,f=h.extractPoints(e),d=f.shape,m=f.holes;En.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,p=m.length;g<p;g++){let v=m[g];En.isClockWise(v)===!0&&(m[g]=v.reverse())}let x=En.triangulateShape(d,m);for(let g=0,p=m.length;g<p;g++){let v=m[g];d=d.concat(v)}for(let g=0,p=d.length;g<p;g++){let v=d[g];i.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let g=0,p=x.length;g<p;g++){let v=x[g],y=v[0]+u,_=v[1]+u,M=v[2]+u;n.push(y,_,M),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return qy(e,t)}static fromJSON(t,e){let n=[];for(let i=0,r=t.shapes.length;i<r;i++){let o=e[t.shapes[i]];n.push(o)}return new s(n,t.curveSegments)}};function qy(s,t){if(t.shapes=[],Array.isArray(s))for(let e=0,n=s.length;e<n;e++){let i=s[e];t.shapes.push(i.uuid)}else t.shapes.push(s.uuid);return t}var Gi=class s extends qt{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new P,f=new P,d=[],m=[],x=[],g=[];for(let p=0;p<=n;p++){let v=[],y=p/n,_=0;p===0&&o===0?_=.5/e:p===n&&l===Math.PI&&(_=-.5/e);for(let M=0;M<=e;M++){let w=M/e;u.x=-t*Math.cos(i+w*r)*Math.sin(o+y*a),u.y=t*Math.cos(o+y*a),u.z=t*Math.sin(i+w*r)*Math.sin(o+y*a),m.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),g.push(w+_,1-y),v.push(c++)}h.push(v)}for(let p=0;p<n;p++)for(let v=0;v<e;v++){let y=h[p][v+1],_=h[p][v],M=h[p+1][v],w=h[p+1][v+1];(p!==0||o>0)&&d.push(y,_,w),(p!==n-1||l<Math.PI)&&d.push(_,M,w)}this.setIndex(d),this.setAttribute("position",new At(m,3)),this.setAttribute("normal",new At(x,3)),this.setAttribute("uv",new At(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},ga=class s extends _i{constructor(t=1,e=0){let n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],i=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,i,t,e),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},xa=class s extends qt{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let o=[],a=[],l=[],c=[],h=new P,u=new P,f=new P;for(let d=0;d<=n;d++)for(let m=0;m<=i;m++){let x=m/i*r,g=d/n*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(x),u.y=(t+e*Math.cos(g))*Math.sin(x),u.z=e*Math.sin(g),a.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(m/i),c.push(d/n)}for(let d=1;d<=n;d++)for(let m=1;m<=i;m++){let x=(i+1)*d+m-1,g=(i+1)*(d-1)+m-1,p=(i+1)*(d-1)+m,v=(i+1)*d+m;o.push(x,g,v),o.push(g,p,v)}this.setIndex(o),this.setAttribute("position",new At(a,3)),this.setAttribute("normal",new At(l,3)),this.setAttribute("uv",new At(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}},ya=class s extends qt{constructor(t=1,e=.4,n=64,i=8,r=2,o=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:t,tube:e,tubularSegments:n,radialSegments:i,p:r,q:o},n=Math.floor(n),i=Math.floor(i);let a=[],l=[],c=[],h=[],u=new P,f=new P,d=new P,m=new P,x=new P,g=new P,p=new P;for(let y=0;y<=n;++y){let _=y/n*r*Math.PI*2;v(_,r,o,t,d),v(_+.01,r,o,t,m),g.subVectors(m,d),p.addVectors(m,d),x.crossVectors(g,p),p.crossVectors(x,g),x.normalize(),p.normalize();for(let M=0;M<=i;++M){let w=M/i*Math.PI*2,T=-e*Math.cos(w),E=e*Math.sin(w);u.x=d.x+(T*p.x+E*x.x),u.y=d.y+(T*p.y+E*x.y),u.z=d.z+(T*p.z+E*x.z),l.push(u.x,u.y,u.z),f.subVectors(u,d).normalize(),c.push(f.x,f.y,f.z),h.push(y/n),h.push(M/i)}}for(let y=1;y<=n;y++)for(let _=1;_<=i;_++){let M=(i+1)*(y-1)+(_-1),w=(i+1)*y+(_-1),T=(i+1)*y+_,E=(i+1)*(y-1)+_;a.push(M,w,E),a.push(w,T,E)}this.setIndex(a),this.setAttribute("position",new At(l,3)),this.setAttribute("normal",new At(c,3)),this.setAttribute("uv",new At(h,2));function v(y,_,M,w,T){let E=Math.cos(y),S=Math.sin(y),b=M/_*y,R=Math.cos(b);T.x=w*(2+R)*.5*E,T.y=w*(2+R)*S*.5,T.z=w*Math.sin(b)*.5}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.tubularSegments,t.radialSegments,t.p,t.q)}},va=class s extends qt{constructor(t=new kr(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new P,l=new P,c=new ut,h=new P,u=[],f=[],d=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new At(u,3)),this.setAttribute("normal",new At(f,3)),this.setAttribute("uv",new At(d,2));function x(){for(let y=0;y<e;y++)g(y);g(r===!1?e:0),v(),p()}function g(y){h=t.getPointAt(y/e,h);let _=o.normals[y],M=o.binormals[y];for(let w=0;w<=i;w++){let T=w/i*Math.PI*2,E=Math.sin(T),S=-Math.cos(T);l.x=S*_.x+E*M.x,l.y=S*_.y+E*M.y,l.z=S*_.z+E*M.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let y=1;y<=e;y++)for(let _=1;_<=i;_++){let M=(i+1)*(y-1)+(_-1),w=(i+1)*y+(_-1),T=(i+1)*y+_,E=(i+1)*(y-1)+_;m.push(M,w,E),m.push(w,T,E)}}function v(){for(let y=0;y<=e;y++)for(let _=0;_<=i;_++)c.x=y/e,c.y=_/i,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new s(new ah[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},_a=class extends qt{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){let e=[],n=new Set,i=new P,r=new P;if(t.index!==null){let o=t.attributes.position,a=t.index,l=t.groups;l.length===0&&(l=[{start:0,count:a.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],f=u.start,d=u.count;for(let m=f,x=f+d;m<x;m+=3)for(let g=0;g<3;g++){let p=a.getX(m+g),v=a.getX(m+(g+1)%3);i.fromBufferAttribute(o,p),r.fromBufferAttribute(o,v),im(i,r,n)===!0&&(e.push(i.x,i.y,i.z),e.push(r.x,r.y,r.z))}}}else{let o=t.attributes.position;for(let a=0,l=o.count/3;a<l;a++)for(let c=0;c<3;c++){let h=3*a+c,u=3*a+(c+1)%3;i.fromBufferAttribute(o,h),r.fromBufferAttribute(o,u),im(i,r,n)===!0&&(e.push(i.x,i.y,i.z),e.push(r.x,r.y,r.z))}}this.setAttribute("position",new At(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};function im(s,t,e){let n=`${s.x},${s.y},${s.z}-${t.x},${t.y},${t.z}`,i=`${t.x},${t.y},${t.z}-${s.x},${s.y},${s.z}`;return e.has(n)===!0||e.has(i)===!0?!1:(e.add(n),e.add(i),!0)}var sm=Object.freeze({__proto__:null,BoxGeometry:ki,CapsuleGeometry:Qo,CircleGeometry:ta,ConeGeometry:Fr,CylinderGeometry:Ur,DodecahedronGeometry:ea,EdgesGeometry:na,ExtrudeGeometry:ua,IcosahedronGeometry:fa,LatheGeometry:da,OctahedronGeometry:Gr,PlaneGeometry:Ps,PolyhedronGeometry:_i,RingGeometry:pa,ShapeGeometry:ma,SphereGeometry:Gi,TetrahedronGeometry:ga,TorusGeometry:xa,TorusKnotGeometry:ya,TubeGeometry:va,WireframeGeometry:_a}),Ma=class extends Fe{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new gt(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}},ba=class extends Ne{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Hr=class extends Fe{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new gt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Si,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Sa=class extends Hr{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ut(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Wt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new gt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new gt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new gt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}},wa=class extends Fe{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new gt(16777215),this.specular=new gt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Si,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.combine=Kr,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ta=class extends Fe{constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new gt(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Si,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Aa=class extends Fe{constructor(t){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Si,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this}},Mi=class extends Fe{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Si,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.combine=Kr,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Wr=class extends Fe{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=dd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Xr=class extends Fe{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Ea=class extends Fe{constructor(t){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new gt(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Si,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={MATCAP:""},this.color.copy(t.color),this.matcap=t.matcap,this.map=t.map,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ca=class extends He{constructor(t){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(t)}copy(t){return super.copy(t),this.scale=t.scale,this.dashSize=t.dashSize,this.gapSize=t.gapSize,this}};function ms(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function g0(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function x0(s){function t(i,r){return s[i]-s[r]}let e=s.length,n=new Array(e);for(let i=0;i!==e;++i)n[i]=i;return n.sort(t),n}function Tf(s,t,e){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=e[r]*t;for(let l=0;l!==t;++l)i[o++]=s[a+l]}return i}function Rd(s,t,e,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(t.push(r.time),e.push(...o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(t.push(r.time),o.toArray(e,e.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(t.push(r.time),e.push(o)),r=s[i++];while(r!==void 0)}function Yy(s,t,e,n,i=30){let r=s.clone();r.name=t;let o=[];for(let l=0;l<r.tracks.length;++l){let c=r.tracks[l],h=c.getValueSize(),u=[],f=[];for(let d=0;d<c.times.length;++d){let m=c.times[d]*i;if(!(m<e||m>=n)){u.push(c.times[d]);for(let x=0;x<h;++x)f.push(c.values[d*h+x])}}u.length!==0&&(c.times=ms(u,c.times.constructor),c.values=ms(f,c.values.constructor),o.push(c))}r.tracks=o;let a=1/0;for(let l=0;l<r.tracks.length;++l)a>r.tracks[l].times[0]&&(a=r.tracks[l].times[0]);for(let l=0;l<r.tracks.length;++l)r.tracks[l].shift(-1*a);return r.resetDuration(),r}function Zy(s,t=0,e=s,n=30){n<=0&&(n=30);let i=e.tracks.length,r=t/n;for(let o=0;o<i;++o){let a=e.tracks[o],l=a.ValueTypeName;if(l==="bool"||l==="string")continue;let c=s.tracks.find(function(p){return p.name===a.name&&p.ValueTypeName===l});if(c===void 0)continue;let h=0,u=a.getValueSize();a.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(h=u/3);let f=0,d=c.getValueSize();c.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(f=d/3);let m=a.times.length-1,x;if(r<=a.times[0]){let p=h,v=u-h;x=a.values.slice(p,v)}else if(r>=a.times[m]){let p=m*u+h,v=p+u-h;x=a.values.slice(p,v)}else{let p=a.createInterpolant(),v=h,y=u-h;p.evaluate(r),x=p.resultBuffer.slice(v,y)}l==="quaternion"&&new Xe().fromArray(x).normalize().conjugate().toArray(x);let g=c.times.length;for(let p=0;p<g;++p){let v=p*d+f;if(l==="quaternion")Xe.multiplyQuaternionsFlat(c.values,v,x,0,c.values,v);else{let y=d-f*2;for(let _=0;_<y;++_)c.values[v+_]-=x[_]}}}return s.blendMode=hu,s}var lh=class{static convertArray(t,e){return ms(t,e)}static isTypedArray(t){return g0(t)}static getKeyframeOrder(t){return x0(t)}static sortedArray(t,e,n){return Tf(t,e,n)}static flattenJSON(t,e,n,i){Rd(t,e,n,i)}static subclip(t,e,n,i,r=30){return Yy(t,e,n,i,r)}static makeClipAdditive(t,e=0,n=t,i=30){return Zy(t,e,n,i)}},Hi=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];t:{e:{let o;n:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=e[++n],t<i)break e}o=e.length;break n}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break e}o=n,n=0;break n}break t}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let o=0;o!==i;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ra=class extends Hi{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ui,endingEnd:Ui}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,o=t+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Fi:r=t,a=2*e-n;break;case _r:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Fi:o=t,l=2*n-e;break;case _r:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-e)/(i-e),x=m*m,g=x*m,p=-f*g+2*f*x-f*m,v=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*m+1,y=(-1-d)*g+(1.5+d)*x+.5*m,_=d*g-d*x;for(let M=0;M!==a;++M)r[M]=p*o[h+M]+v*o[c+M]+y*o[l+M]+_*o[u+M];return r}},qr=class extends Hi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(i-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},Ia=class extends Hi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},rn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ms(e,this.TimeBufferType),this.values=ms(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ms(t.times,Array),values:ms(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ia(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new qr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ra(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case vr:e=this.InterpolantFactoryMethodDiscrete;break;case Oo:e=this.InterpolantFactoryMethodLinear;break;case Po:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return vr;case this.InterpolantFactoryMethodLinear:return Oo;case this.InterpolantFactoryMethodSmooth:return Po}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&g0(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Po,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(i)l=!0;else{let u=a*n,f=u-n,d=u+n;for(let m=0;m!==n;++m){let x=e[u+m];if(x!==e[f+m]||x!==e[d+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};rn.prototype.ValueTypeName="";rn.prototype.TimeBufferType=Float32Array;rn.prototype.ValueBufferType=Float32Array;rn.prototype.DefaultInterpolation=Oo;var Kn=class extends rn{constructor(t,e,n){super(t,e,n)}};Kn.prototype.ValueTypeName="bool";Kn.prototype.ValueBufferType=Array;Kn.prototype.DefaultInterpolation=vr;Kn.prototype.InterpolantFactoryMethodLinear=void 0;Kn.prototype.InterpolantFactoryMethodSmooth=void 0;var Yr=class extends rn{constructor(t,e,n,i){super(t,e,n,i)}};Yr.prototype.ValueTypeName="color";var Wi=class extends rn{constructor(t,e,n,i){super(t,e,n,i)}};Wi.prototype.ValueTypeName="number";var Pa=class extends Hi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e),c=t*a;for(let h=c+a;c!==h;c+=4)Xe.slerpFlat(r,0,o,c-a,o,c,l);return r}},Xi=class extends rn{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new Pa(this.times,this.values,this.getValueSize(),t)}};Xi.prototype.ValueTypeName="quaternion";Xi.prototype.InterpolantFactoryMethodSmooth=void 0;var jn=class extends rn{constructor(t,e,n){super(t,e,n)}};jn.prototype.ValueTypeName="string";jn.prototype.ValueBufferType=Array;jn.prototype.DefaultInterpolation=vr;jn.prototype.InterpolantFactoryMethodLinear=void 0;jn.prototype.InterpolantFactoryMethodSmooth=void 0;var qi=class extends rn{constructor(t,e,n,i){super(t,e,n,i)}};qi.prototype.ValueTypeName="vector";var Yi=class{constructor(t="",e=-1,n=[],i=Ol){this.name=t,this.tracks=n,this.duration=e,this.blendMode=i,this.uuid=xn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(t){let e=[],n=t.tracks,i=1/(t.fps||1);for(let o=0,a=n.length;o!==a;++o)e.push(Jy(n[o]).scale(i));let r=new this(t.name,t.duration,e,t.blendMode);return r.uuid=t.uuid,r.userData=JSON.parse(t.userData||"{}"),r}static toJSON(t){let e=[],n=t.tracks,i={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode,userData:JSON.stringify(t.userData)};for(let r=0,o=n.length;r!==o;++r)e.push(rn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(t,e,n,i){let r=e.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let h=x0(l);l=Tf(l,1,h),c=Tf(c,1,h),!i&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new Wi(".morphTargetInfluences["+e[a].name+"]",l,c).scale(1/n))}return new this(t,-1,o)}static findByName(t,e){let n=t;if(!Array.isArray(t)){let i=t;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===e)return n[i];return null}static CreateClipsFromMorphTargetSequences(t,e,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=t.length;a<l;a++){let c=t[a],h=c.name.match(r);if(h&&h.length>1){let u=h[1],f=i[u];f||(i[u]=f=[]),f.push(c)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],e,n));return o}static parseAnimation(t,e){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,f,d,m,x){if(d.length!==0){let g=[],p=[];Rd(d,g,p,m),g.length!==0&&x.push(new u(f,g,p))}},i=[],r=t.name||"default",o=t.fps||30,a=t.blendMode,l=t.length||-1,c=t.hierarchy||[];for(let u=0;u<c.length;u++){let f=c[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},m;for(m=0;m<f.length;m++)if(f[m].morphTargets)for(let x=0;x<f[m].morphTargets.length;x++)d[f[m].morphTargets[x]]=-1;for(let x in d){let g=[],p=[];for(let v=0;v!==f[m].morphTargets.length;++v){let y=f[m];g.push(y.time),p.push(y.morphTarget===x?1:0)}i.push(new Wi(".morphTargetInfluence["+x+"]",g,p))}l=d.length*o}else{let d=".bones["+e[u].name+"]";n(qi,d+".position",f,"pos",i),n(Xi,d+".quaternion",f,"rot",i),n(qi,d+".scale",f,"scl",i)}}return i.length===0?null:new this(r,l,i,a)}resetDuration(){let t=this.tracks,e=0;for(let n=0,i=t.length;n!==i;++n){let r=this.tracks[n];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){let t=[];for(let n=0;n<this.tracks.length;n++)t.push(this.tracks[n].clone());let e=new this.constructor(this.name,this.duration,t,this.blendMode);return e.userData=JSON.parse(JSON.stringify(this.userData)),e}toJSON(){return this.constructor.toJSON(this)}};function $y(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Wi;case"vector":case"vector2":case"vector3":case"vector4":return qi;case"color":return Yr;case"quaternion":return Xi;case"bool":case"boolean":return Kn;case"string":return jn}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Jy(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=$y(s.type);if(s.times===void 0){let e=[],n=[];Rd(s.keys,e,n,"value"),s.times=e,s.values=n}return t.parse!==void 0?t.parse(s):new t(s.name,s.times,s.values,s.interpolation)}var Bn={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(this.files[s]=t)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},Zr=class{constructor(t,e,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],m=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Id=new Zr,qe=class{constructor(t){this.manager=t!==void 0?t:Id,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};qe.DEFAULT_MATERIAL_NAME="__DEFAULT";var pi={},Af=class extends Error{constructor(t,e){super(t),this.response=e}},Cn=class extends qe{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=Bn.get(`file:${t}`);if(r!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0),r;if(pi[t]!==void 0){pi[t].push({onLoad:e,onProgress:n,onError:i});return}pi[t]=[],pi[t].push({onLoad:e,onProgress:n,onError:i});let o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=pi[t],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,m=d!==0,x=0,g=new ReadableStream({start(p){v();function v(){u.read().then(({done:y,value:_})=>{if(y)p.close();else{x+=_.byteLength;let M=new ProgressEvent("progress",{lengthComputable:m,loaded:x,total:d});for(let w=0,T=h.length;w<T;w++){let E=h[w];E.onProgress&&E.onProgress(M)}p.enqueue(_),v()}},y=>{p.error(y)})}}});return new Response(g)}else throw new Af(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(m=>d.decode(m))}}}).then(c=>{Bn.add(`file:${t}`,c);let h=pi[t];delete pi[t];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{let h=pi[t];if(h===void 0)throw this.manager.itemError(t),c;delete pi[t];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},ch=class extends qe{constructor(t){super(t)}load(t,e,n,i){let r=this,o=new Cn(this.manager);o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(t,function(a){try{e(r.parse(JSON.parse(a)))}catch(l){i?i(l):console.error(l),r.manager.itemError(t)}},n,i)}parse(t){let e=[];for(let n=0;n<t.length;n++){let i=Yi.parse(t[n]);e.push(i)}return e}},hh=class extends qe{constructor(t){super(t)}load(t,e,n,i){let r=this,o=[],a=new Es,l=new Cn(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(r.withCredentials);let c=0;function h(u){l.load(t[u],function(f){let d=r.parse(f,!0);o[u]={width:d.width,height:d.height,format:d.format,mipmaps:d.mipmaps},c+=1,c===6&&(d.mipmapCount===1&&(a.minFilter=pe),a.image=o,a.format=d.format,a.needsUpdate=!0,e&&e(a))},n,i)}if(Array.isArray(t))for(let u=0,f=t.length;u<f;++u)h(u);else l.load(t,function(u){let f=r.parse(u,!0);if(f.isCubemap){let d=f.mipmaps.length/f.mipmapCount;for(let m=0;m<d;m++){o[m]={mipmaps:[]};for(let x=0;x<f.mipmapCount;x++)o[m].mipmaps.push(f.mipmaps[m*f.mipmapCount+x]),o[m].format=f.format,o[m].width=f.width,o[m].height=f.height}a.image=o}else a.image.width=f.width,a.image.height=f.height,a.mipmaps=f.mipmaps;f.mipmapCount===1&&(a.minFilter=pe),a.format=f.format,a.needsUpdate=!0,e&&e(a)},n,i);return a}},dr=new WeakMap,Zi=class extends qe{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Bn.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let u=dr.get(o);u===void 0&&(u=[],dr.set(o,u)),u.push({onLoad:e,onError:i})}return o}let a=Sr("img");function l(){h(),e&&e(this);let u=dr.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}dr.delete(this),r.manager.itemEnd(t)}function c(u){h(),i&&i(u),Bn.remove(`image:${t}`);let f=dr.get(this)||[];for(let d=0;d<f.length;d++){let m=f[d];m.onError&&m.onError(u)}dr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Bn.add(`image:${t}`,a),r.manager.itemStart(t),a.src=t,a}},uh=class extends qe{constructor(t){super(t)}load(t,e,n,i){let r=new zi;r.colorSpace=We;let o=new Zi(this.manager);o.setCrossOrigin(this.crossOrigin),o.setPath(this.path);let a=0;function l(c){o.load(t[c],function(h){r.images[c]=h,a++,a===6&&(r.needsUpdate=!0,e&&e(r))},void 0,i)}for(let c=0;c<t.length;++c)l(c);return r}},fh=class extends qe{constructor(t){super(t)}load(t,e,n,i){let r=this,o=new Ie,a=new Cn(this.manager);return a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(r.withCredentials),a.load(t,function(l){let c;try{c=r.parse(l)}catch(h){if(i!==void 0)i(h);else{console.error(h);return}}c.image!==void 0?o.image=c.image:c.data!==void 0&&(o.image.width=c.width,o.image.height=c.height,o.image.data=c.data),o.wrapS=c.wrapS!==void 0?c.wrapS:nn,o.wrapT=c.wrapT!==void 0?c.wrapT:nn,o.magFilter=c.magFilter!==void 0?c.magFilter:pe,o.minFilter=c.minFilter!==void 0?c.minFilter:pe,o.anisotropy=c.anisotropy!==void 0?c.anisotropy:1,c.colorSpace!==void 0&&(o.colorSpace=c.colorSpace),c.flipY!==void 0&&(o.flipY=c.flipY),c.format!==void 0&&(o.format=c.format),c.type!==void 0&&(o.type=c.type),c.mipmaps!==void 0&&(o.mipmaps=c.mipmaps,o.minFilter=Oe),c.mipmapCount===1&&(o.minFilter=pe),c.generateMipmaps!==void 0&&(o.generateMipmaps=c.generateMipmaps),o.needsUpdate=!0,e&&e(o,c)},n,i),o}},dh=class extends qe{constructor(t){super(t)}load(t,e,n,i){let r=new Pe,o=new Zi(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,i),r}},zn=class extends oe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new gt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Da=class extends zn{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(oe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new gt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},df=new Gt,rm=new P,om=new P,La=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ut(512,512),this.mapType=Rn,this.map=null,this.mapPass=null,this.matrix=new Gt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new vi,this._frameExtents=new ut(1,1),this._viewportCount=1,this._viewports=[new ie(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;rm.setFromMatrixPosition(t.matrixWorld),e.position.copy(rm),om.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(om),e.updateMatrixWorld(),df.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(df,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(df)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ef=class extends La{constructor(){super(new Ce(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=vs*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||i!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=i,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},Ua=class extends zn{constructor(t,e,n=0,i=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(oe.DEFAULT_UP),this.updateMatrix(),this.target=new oe,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Ef}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},am=new Gt,Co=new P,pf=new P,Cf=class extends La{constructor(){super(new Ce(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ut(4,2),this._viewportCount=6,this._viewports=[new ie(2,1,1,1),new ie(0,1,1,1),new ie(3,1,1,1),new ie(1,1,1,1),new ie(3,0,1,1),new ie(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Co.setFromMatrixPosition(t.matrixWorld),n.position.copy(Co),pf.copy(n.position),pf.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(pf),n.updateMatrixWorld(),i.makeTranslation(-Co.x,-Co.y,-Co.z),am.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(am,n.coordinateSystem,n.reversedDepth)}},Fa=class extends zn{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Cf}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Ds=class extends Ss{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Rf=class extends La{constructor(){super(new Ds(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Na=class extends zn{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(oe.DEFAULT_UP),this.updateMatrix(),this.target=new oe,this.shadow=new Rf}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},Oa=class extends zn{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}},Ba=class extends zn{constructor(t,e,n=10,i=10){super(t,e),this.isRectAreaLight=!0,this.type="RectAreaLight",this.width=n,this.height=i}get power(){return this.intensity*this.width*this.height*Math.PI}set power(t){this.intensity=t/(this.width*this.height*Math.PI)}copy(t){return super.copy(t),this.width=t.width,this.height=t.height,this}toJSON(t){let e=super.toJSON(t);return e.object.width=this.width,e.object.height=this.height,e}},ka=class{constructor(){this.isSphericalHarmonics3=!0,this.coefficients=[];for(let t=0;t<9;t++)this.coefficients.push(new P)}set(t){for(let e=0;e<9;e++)this.coefficients[e].copy(t[e]);return this}zero(){for(let t=0;t<9;t++)this.coefficients[t].set(0,0,0);return this}getAt(t,e){let n=t.x,i=t.y,r=t.z,o=this.coefficients;return e.copy(o[0]).multiplyScalar(.282095),e.addScaledVector(o[1],.488603*i),e.addScaledVector(o[2],.488603*r),e.addScaledVector(o[3],.488603*n),e.addScaledVector(o[4],1.092548*(n*i)),e.addScaledVector(o[5],1.092548*(i*r)),e.addScaledVector(o[6],.315392*(3*r*r-1)),e.addScaledVector(o[7],1.092548*(n*r)),e.addScaledVector(o[8],.546274*(n*n-i*i)),e}getIrradianceAt(t,e){let n=t.x,i=t.y,r=t.z,o=this.coefficients;return e.copy(o[0]).multiplyScalar(.886227),e.addScaledVector(o[1],2*.511664*i),e.addScaledVector(o[2],2*.511664*r),e.addScaledVector(o[3],2*.511664*n),e.addScaledVector(o[4],2*.429043*n*i),e.addScaledVector(o[5],2*.429043*i*r),e.addScaledVector(o[6],.743125*r*r-.247708),e.addScaledVector(o[7],2*.429043*n*r),e.addScaledVector(o[8],.429043*(n*n-i*i)),e}add(t){for(let e=0;e<9;e++)this.coefficients[e].add(t.coefficients[e]);return this}addScaledSH(t,e){for(let n=0;n<9;n++)this.coefficients[n].addScaledVector(t.coefficients[n],e);return this}scale(t){for(let e=0;e<9;e++)this.coefficients[e].multiplyScalar(t);return this}lerp(t,e){for(let n=0;n<9;n++)this.coefficients[n].lerp(t.coefficients[n],e);return this}equals(t){for(let e=0;e<9;e++)if(!this.coefficients[e].equals(t.coefficients[e]))return!1;return!0}copy(t){return this.set(t.coefficients)}clone(){return new this.constructor().copy(this)}fromArray(t,e=0){let n=this.coefficients;for(let i=0;i<9;i++)n[i].fromArray(t,e+i*3);return this}toArray(t=[],e=0){let n=this.coefficients;for(let i=0;i<9;i++)n[i].toArray(t,e+i*3);return t}static getBasisAt(t,e){let n=t.x,i=t.y,r=t.z;e[0]=.282095,e[1]=.488603*i,e[2]=.488603*r,e[3]=.488603*n,e[4]=1.092548*n*i,e[5]=1.092548*i*r,e[6]=.315392*(3*r*r-1),e[7]=1.092548*n*r,e[8]=.546274*(n*n-i*i)}},za=class extends zn{constructor(t=new ka,e=1){super(void 0,e),this.isLightProbe=!0,this.sh=t}copy(t){return super.copy(t),this.sh.copy(t.sh),this}fromJSON(t){return this.intensity=t.intensity,this.sh.fromArray(t.sh),this}toJSON(t){let e=super.toJSON(t);return e.object.sh=this.sh.toArray(),e}},Va=class s extends qe{constructor(t){super(t),this.textures={}}load(t,e,n,i){let r=this,o=new Cn(r.manager);o.setPath(r.path),o.setRequestHeader(r.requestHeader),o.setWithCredentials(r.withCredentials),o.load(t,function(a){try{e(r.parse(JSON.parse(a)))}catch(l){i?i(l):console.error(l),r.manager.itemError(t)}},n,i)}parse(t){let e=this.textures;function n(r){return e[r]===void 0&&console.warn("THREE.MaterialLoader: Undefined texture",r),e[r]}let i=this.createMaterialFromType(t.type);if(t.uuid!==void 0&&(i.uuid=t.uuid),t.name!==void 0&&(i.name=t.name),t.color!==void 0&&i.color!==void 0&&i.color.setHex(t.color),t.roughness!==void 0&&(i.roughness=t.roughness),t.metalness!==void 0&&(i.metalness=t.metalness),t.sheen!==void 0&&(i.sheen=t.sheen),t.sheenColor!==void 0&&(i.sheenColor=new gt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(i.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&i.emissive!==void 0&&i.emissive.setHex(t.emissive),t.specular!==void 0&&i.specular!==void 0&&i.specular.setHex(t.specular),t.specularIntensity!==void 0&&(i.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&i.specularColor!==void 0&&i.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(i.shininess=t.shininess),t.clearcoat!==void 0&&(i.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(i.dispersion=t.dispersion),t.iridescence!==void 0&&(i.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(i.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(i.transmission=t.transmission),t.thickness!==void 0&&(i.thickness=t.thickness),t.attenuationDistance!==void 0&&(i.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&i.attenuationColor!==void 0&&i.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(i.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(i.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(i.fog=t.fog),t.flatShading!==void 0&&(i.flatShading=t.flatShading),t.blending!==void 0&&(i.blending=t.blending),t.combine!==void 0&&(i.combine=t.combine),t.side!==void 0&&(i.side=t.side),t.shadowSide!==void 0&&(i.shadowSide=t.shadowSide),t.opacity!==void 0&&(i.opacity=t.opacity),t.transparent!==void 0&&(i.transparent=t.transparent),t.alphaTest!==void 0&&(i.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(i.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(i.depthFunc=t.depthFunc),t.depthTest!==void 0&&(i.depthTest=t.depthTest),t.depthWrite!==void 0&&(i.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(i.colorWrite=t.colorWrite),t.blendSrc!==void 0&&(i.blendSrc=t.blendSrc),t.blendDst!==void 0&&(i.blendDst=t.blendDst),t.blendEquation!==void 0&&(i.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(i.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(i.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(i.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&i.blendColor!==void 0&&i.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(i.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(i.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(i.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(i.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(i.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(i.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(i.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(i.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(i.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(i.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(i.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(i.rotation=t.rotation),t.linewidth!==void 0&&(i.linewidth=t.linewidth),t.dashSize!==void 0&&(i.dashSize=t.dashSize),t.gapSize!==void 0&&(i.gapSize=t.gapSize),t.scale!==void 0&&(i.scale=t.scale),t.polygonOffset!==void 0&&(i.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(i.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(i.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(i.dithering=t.dithering),t.alphaToCoverage!==void 0&&(i.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(i.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(i.forceSinglePass=t.forceSinglePass),t.visible!==void 0&&(i.visible=t.visible),t.toneMapped!==void 0&&(i.toneMapped=t.toneMapped),t.userData!==void 0&&(i.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?i.vertexColors=t.vertexColors>0:i.vertexColors=t.vertexColors),t.uniforms!==void 0)for(let r in t.uniforms){let o=t.uniforms[r];switch(i.uniforms[r]={},o.type){case"t":i.uniforms[r].value=n(o.value);break;case"c":i.uniforms[r].value=new gt().setHex(o.value);break;case"v2":i.uniforms[r].value=new ut().fromArray(o.value);break;case"v3":i.uniforms[r].value=new P().fromArray(o.value);break;case"v4":i.uniforms[r].value=new ie().fromArray(o.value);break;case"m3":i.uniforms[r].value=new Zt().fromArray(o.value);break;case"m4":i.uniforms[r].value=new Gt().fromArray(o.value);break;default:i.uniforms[r].value=o.value}}if(t.defines!==void 0&&(i.defines=t.defines),t.vertexShader!==void 0&&(i.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(i.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(i.glslVersion=t.glslVersion),t.extensions!==void 0)for(let r in t.extensions)i.extensions[r]=t.extensions[r];if(t.lights!==void 0&&(i.lights=t.lights),t.clipping!==void 0&&(i.clipping=t.clipping),t.size!==void 0&&(i.size=t.size),t.sizeAttenuation!==void 0&&(i.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(i.map=n(t.map)),t.matcap!==void 0&&(i.matcap=n(t.matcap)),t.alphaMap!==void 0&&(i.alphaMap=n(t.alphaMap)),t.bumpMap!==void 0&&(i.bumpMap=n(t.bumpMap)),t.bumpScale!==void 0&&(i.bumpScale=t.bumpScale),t.normalMap!==void 0&&(i.normalMap=n(t.normalMap)),t.normalMapType!==void 0&&(i.normalMapType=t.normalMapType),t.normalScale!==void 0){let r=t.normalScale;Array.isArray(r)===!1&&(r=[r,r]),i.normalScale=new ut().fromArray(r)}return t.displacementMap!==void 0&&(i.displacementMap=n(t.displacementMap)),t.displacementScale!==void 0&&(i.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(i.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(i.roughnessMap=n(t.roughnessMap)),t.metalnessMap!==void 0&&(i.metalnessMap=n(t.metalnessMap)),t.emissiveMap!==void 0&&(i.emissiveMap=n(t.emissiveMap)),t.emissiveIntensity!==void 0&&(i.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(i.specularMap=n(t.specularMap)),t.specularIntensityMap!==void 0&&(i.specularIntensityMap=n(t.specularIntensityMap)),t.specularColorMap!==void 0&&(i.specularColorMap=n(t.specularColorMap)),t.envMap!==void 0&&(i.envMap=n(t.envMap)),t.envMapRotation!==void 0&&i.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(i.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(i.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(i.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(i.lightMap=n(t.lightMap)),t.lightMapIntensity!==void 0&&(i.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(i.aoMap=n(t.aoMap)),t.aoMapIntensity!==void 0&&(i.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(i.gradientMap=n(t.gradientMap)),t.clearcoatMap!==void 0&&(i.clearcoatMap=n(t.clearcoatMap)),t.clearcoatRoughnessMap!==void 0&&(i.clearcoatRoughnessMap=n(t.clearcoatRoughnessMap)),t.clearcoatNormalMap!==void 0&&(i.clearcoatNormalMap=n(t.clearcoatNormalMap)),t.clearcoatNormalScale!==void 0&&(i.clearcoatNormalScale=new ut().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(i.iridescenceMap=n(t.iridescenceMap)),t.iridescenceThicknessMap!==void 0&&(i.iridescenceThicknessMap=n(t.iridescenceThicknessMap)),t.transmissionMap!==void 0&&(i.transmissionMap=n(t.transmissionMap)),t.thicknessMap!==void 0&&(i.thicknessMap=n(t.thicknessMap)),t.anisotropyMap!==void 0&&(i.anisotropyMap=n(t.anisotropyMap)),t.sheenColorMap!==void 0&&(i.sheenColorMap=n(t.sheenColorMap)),t.sheenRoughnessMap!==void 0&&(i.sheenRoughnessMap=n(t.sheenRoughnessMap)),i}setTextures(t){return this.textures=t,this}createMaterialFromType(t){return s.createMaterialFromType(t)}static createMaterialFromType(t){let e={ShadowMaterial:Ma,SpriteMaterial:Cr,RawShaderMaterial:ba,ShaderMaterial:Ne,PointsMaterial:Ir,MeshPhysicalMaterial:Sa,MeshStandardMaterial:Hr,MeshPhongMaterial:wa,MeshToonMaterial:Ta,MeshNormalMaterial:Aa,MeshLambertMaterial:Mi,MeshDepthMaterial:Wr,MeshDistanceMaterial:Xr,MeshBasicMaterial:_n,MeshMatcapMaterial:Ea,LineDashedMaterial:Ca,LineBasicMaterial:He,Material:Fe};return new e[t]}},$r=class{static extractUrlBase(t){let e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}},Ga=class extends qt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}},Ha=class extends qe{constructor(t){super(t)}load(t,e,n,i){let r=this,o=new Cn(r.manager);o.setPath(r.path),o.setRequestHeader(r.requestHeader),o.setWithCredentials(r.withCredentials),o.load(t,function(a){try{e(r.parse(JSON.parse(a)))}catch(l){i?i(l):console.error(l),r.manager.itemError(t)}},n,i)}parse(t){let e={},n={};function i(d,m){if(e[m]!==void 0)return e[m];let g=d.interleavedBuffers[m],p=r(d,g.buffer),v=gr(g.type,p),y=new As(v,g.stride);return y.uuid=g.uuid,e[m]=y,y}function r(d,m){if(n[m]!==void 0)return n[m];let g=d.arrayBuffers[m],p=new Uint32Array(g).buffer;return n[m]=p,p}let o=t.isInstancedBufferGeometry?new Ga:new qt,a=t.data.index;if(a!==void 0){let d=gr(a.type,a.array);o.setIndex(new se(d,1))}let l=t.data.attributes;for(let d in l){let m=l[d],x;if(m.isInterleavedBufferAttribute){let g=i(t.data,m.data);x=new Vi(g,m.itemSize,m.offset,m.normalized)}else{let g=gr(m.type,m.array),p=m.isInstancedBufferAttribute?Jn:se;x=new p(g,m.itemSize,m.normalized)}m.name!==void 0&&(x.name=m.name),m.usage!==void 0&&x.setUsage(m.usage),o.setAttribute(d,x)}let c=t.data.morphAttributes;if(c)for(let d in c){let m=c[d],x=[];for(let g=0,p=m.length;g<p;g++){let v=m[g],y;if(v.isInterleavedBufferAttribute){let _=i(t.data,v.data);y=new Vi(_,v.itemSize,v.offset,v.normalized)}else{let _=gr(v.type,v.array);y=new se(_,v.itemSize,v.normalized)}v.name!==void 0&&(y.name=v.name),x.push(y)}o.morphAttributes[d]=x}t.data.morphTargetsRelative&&(o.morphTargetsRelative=!0);let u=t.data.groups||t.data.drawcalls||t.data.offsets;if(u!==void 0)for(let d=0,m=u.length;d!==m;++d){let x=u[d];o.addGroup(x.start,x.count,x.materialIndex)}let f=t.data.boundingSphere;return f!==void 0&&(o.boundingSphere=new Le().fromJSON(f)),t.name&&(o.name=t.name),t.userData&&(o.userData=t.userData),o}},ph=class extends qe{constructor(t){super(t)}load(t,e,n,i){let r=this,o=this.path===""?$r.extractUrlBase(t):this.path;this.resourcePath=this.resourcePath||o;let a=new Cn(this.manager);a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(t,function(l){let c=null;try{c=JSON.parse(l)}catch(u){i!==void 0&&i(u),console.error("THREE:ObjectLoader: Can't parse "+t+".",u.message);return}let h=c.metadata;if(h===void 0||h.type===void 0||h.type.toLowerCase()==="geometry"){i!==void 0&&i(new Error("THREE.ObjectLoader: Can't load "+t)),console.error("THREE.ObjectLoader: Can't load "+t);return}r.parse(c,e)},n,i)}async loadAsync(t,e){let n=this,i=this.path===""?$r.extractUrlBase(t):this.path;this.resourcePath=this.resourcePath||i;let r=new Cn(this.manager);r.setPath(this.path),r.setRequestHeader(this.requestHeader),r.setWithCredentials(this.withCredentials);let o=await r.loadAsync(t,e),a=JSON.parse(o),l=a.metadata;if(l===void 0||l.type===void 0||l.type.toLowerCase()==="geometry")throw new Error("THREE.ObjectLoader: Can't load "+t);return await n.parseAsync(a)}parse(t,e){let n=this.parseAnimations(t.animations),i=this.parseShapes(t.shapes),r=this.parseGeometries(t.geometries,i),o=this.parseImages(t.images,function(){e!==void 0&&e(c)}),a=this.parseTextures(t.textures,o),l=this.parseMaterials(t.materials,a),c=this.parseObject(t.object,r,l,a,n),h=this.parseSkeletons(t.skeletons,c);if(this.bindSkeletons(c,h),this.bindLightTargets(c),e!==void 0){let u=!1;for(let f in o)if(o[f].data instanceof HTMLImageElement){u=!0;break}u===!1&&e(c)}return c}async parseAsync(t){let e=this.parseAnimations(t.animations),n=this.parseShapes(t.shapes),i=this.parseGeometries(t.geometries,n),r=await this.parseImagesAsync(t.images),o=this.parseTextures(t.textures,r),a=this.parseMaterials(t.materials,o),l=this.parseObject(t.object,i,a,o,e),c=this.parseSkeletons(t.skeletons,l);return this.bindSkeletons(l,c),this.bindLightTargets(l),l}parseShapes(t){let e={};if(t!==void 0)for(let n=0,i=t.length;n<i;n++){let r=new Zn().fromJSON(t[n]);e[r.uuid]=r}return e}parseSkeletons(t,e){let n={},i={};if(e.traverse(function(r){r.isBone&&(i[r.uuid]=r)}),t!==void 0)for(let r=0,o=t.length;r<o;r++){let a=new qo().fromJSON(t[r],i);n[a.uuid]=a}return n}parseGeometries(t,e){let n={};if(t!==void 0){let i=new Ha;for(let r=0,o=t.length;r<o;r++){let a,l=t[r];switch(l.type){case"BufferGeometry":case"InstancedBufferGeometry":a=i.parse(l);break;default:l.type in sm?a=sm[l.type].fromJSON(l,e):console.warn(`THREE.ObjectLoader: Unsupported geometry type "${l.type}"`)}a.uuid=l.uuid,l.name!==void 0&&(a.name=l.name),l.userData!==void 0&&(a.userData=l.userData),n[l.uuid]=a}}return n}parseMaterials(t,e){let n={},i={};if(t!==void 0){let r=new Va;r.setTextures(e);for(let o=0,a=t.length;o<a;o++){let l=t[o];n[l.uuid]===void 0&&(n[l.uuid]=r.parse(l)),i[l.uuid]=n[l.uuid]}}return i}parseAnimations(t){let e={};if(t!==void 0)for(let n=0;n<t.length;n++){let i=t[n],r=Yi.parse(i);e[r.uuid]=r}return e}parseImages(t,e){let n=this,i={},r;function o(l){return n.manager.itemStart(l),r.load(l,function(){n.manager.itemEnd(l)},void 0,function(){n.manager.itemError(l),n.manager.itemEnd(l)})}function a(l){if(typeof l=="string"){let c=l,h=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(c)?c:n.resourcePath+c;return o(h)}else return l.data?{data:gr(l.type,l.data),width:l.width,height:l.height}:null}if(t!==void 0&&t.length>0){let l=new Zr(e);r=new Zi(l),r.setCrossOrigin(this.crossOrigin);for(let c=0,h=t.length;c<h;c++){let u=t[c],f=u.url;if(Array.isArray(f)){let d=[];for(let m=0,x=f.length;m<x;m++){let g=f[m],p=a(g);p!==null&&(p instanceof HTMLImageElement?d.push(p):d.push(new Ie(p.data,p.width,p.height)))}i[u.uuid]=new On(d)}else{let d=a(u.url);i[u.uuid]=new On(d)}}}return i}async parseImagesAsync(t){let e=this,n={},i;async function r(o){if(typeof o=="string"){let a=o,l=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(a)?a:e.resourcePath+a;return await i.loadAsync(l)}else return o.data?{data:gr(o.type,o.data),width:o.width,height:o.height}:null}if(t!==void 0&&t.length>0){i=new Zi(this.manager),i.setCrossOrigin(this.crossOrigin);for(let o=0,a=t.length;o<a;o++){let l=t[o],c=l.url;if(Array.isArray(c)){let h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u],m=await r(d);m!==null&&(m instanceof HTMLImageElement?h.push(m):h.push(new Ie(m.data,m.width,m.height)))}n[l.uuid]=new On(h)}else{let h=await r(l.url);n[l.uuid]=new On(h)}}}return n}parseTextures(t,e){function n(r,o){return typeof r=="number"?r:(console.warn("THREE.ObjectLoader.parseTexture: Constant should be in numeric form.",r),o[r])}let i={};if(t!==void 0)for(let r=0,o=t.length;r<o;r++){let a=t[r];a.image===void 0&&console.warn('THREE.ObjectLoader: No "image" specified for',a.uuid),e[a.image]===void 0&&console.warn("THREE.ObjectLoader: Undefined image",a.image);let l=e[a.image],c=l.data,h;Array.isArray(c)?(h=new zi,c.length===6&&(h.needsUpdate=!0)):(c&&c.data?h=new Ie:h=new Pe,c&&(h.needsUpdate=!0)),h.source=l,h.uuid=a.uuid,a.name!==void 0&&(h.name=a.name),a.mapping!==void 0&&(h.mapping=n(a.mapping,Ky)),a.channel!==void 0&&(h.channel=a.channel),a.offset!==void 0&&h.offset.fromArray(a.offset),a.repeat!==void 0&&h.repeat.fromArray(a.repeat),a.center!==void 0&&h.center.fromArray(a.center),a.rotation!==void 0&&(h.rotation=a.rotation),a.wrap!==void 0&&(h.wrapS=n(a.wrap[0],lm),h.wrapT=n(a.wrap[1],lm)),a.format!==void 0&&(h.format=a.format),a.internalFormat!==void 0&&(h.internalFormat=a.internalFormat),a.type!==void 0&&(h.type=a.type),a.colorSpace!==void 0&&(h.colorSpace=a.colorSpace),a.minFilter!==void 0&&(h.minFilter=n(a.minFilter,cm)),a.magFilter!==void 0&&(h.magFilter=n(a.magFilter,cm)),a.anisotropy!==void 0&&(h.anisotropy=a.anisotropy),a.flipY!==void 0&&(h.flipY=a.flipY),a.generateMipmaps!==void 0&&(h.generateMipmaps=a.generateMipmaps),a.premultiplyAlpha!==void 0&&(h.premultiplyAlpha=a.premultiplyAlpha),a.unpackAlignment!==void 0&&(h.unpackAlignment=a.unpackAlignment),a.compareFunction!==void 0&&(h.compareFunction=a.compareFunction),a.userData!==void 0&&(h.userData=a.userData),i[a.uuid]=h}return i}parseObject(t,e,n,i,r){let o;function a(f){return e[f]===void 0&&console.warn("THREE.ObjectLoader: Undefined geometry",f),e[f]}function l(f){if(f!==void 0){if(Array.isArray(f)){let d=[];for(let m=0,x=f.length;m<x;m++){let g=f[m];n[g]===void 0&&console.warn("THREE.ObjectLoader: Undefined material",g),d.push(n[g])}return d}return n[f]===void 0&&console.warn("THREE.ObjectLoader: Undefined material",f),n[f]}}function c(f){return i[f]===void 0&&console.warn("THREE.ObjectLoader: Undefined texture",f),i[f]}let h,u;switch(t.type){case"Scene":o=new Ts,t.background!==void 0&&(Number.isInteger(t.background)?o.background=new gt(t.background):o.background=c(t.background)),t.environment!==void 0&&(o.environment=c(t.environment)),t.fog!==void 0&&(t.fog.type==="Fog"?o.fog=new Go(t.fog.color,t.fog.near,t.fog.far):t.fog.type==="FogExp2"&&(o.fog=new Vo(t.fog.color,t.fog.density)),t.fog.name!==""&&(o.fog.name=t.fog.name)),t.backgroundBlurriness!==void 0&&(o.backgroundBlurriness=t.backgroundBlurriness),t.backgroundIntensity!==void 0&&(o.backgroundIntensity=t.backgroundIntensity),t.backgroundRotation!==void 0&&o.backgroundRotation.fromArray(t.backgroundRotation),t.environmentIntensity!==void 0&&(o.environmentIntensity=t.environmentIntensity),t.environmentRotation!==void 0&&o.environmentRotation.fromArray(t.environmentRotation);break;case"PerspectiveCamera":o=new Ce(t.fov,t.aspect,t.near,t.far),t.focus!==void 0&&(o.focus=t.focus),t.zoom!==void 0&&(o.zoom=t.zoom),t.filmGauge!==void 0&&(o.filmGauge=t.filmGauge),t.filmOffset!==void 0&&(o.filmOffset=t.filmOffset),t.view!==void 0&&(o.view=Object.assign({},t.view));break;case"OrthographicCamera":o=new Ds(t.left,t.right,t.top,t.bottom,t.near,t.far),t.zoom!==void 0&&(o.zoom=t.zoom),t.view!==void 0&&(o.view=Object.assign({},t.view));break;case"AmbientLight":o=new Oa(t.color,t.intensity);break;case"DirectionalLight":o=new Na(t.color,t.intensity),o.target=t.target||"";break;case"PointLight":o=new Fa(t.color,t.intensity,t.distance,t.decay);break;case"RectAreaLight":o=new Ba(t.color,t.intensity,t.width,t.height);break;case"SpotLight":o=new Ua(t.color,t.intensity,t.distance,t.angle,t.penumbra,t.decay),o.target=t.target||"";break;case"HemisphereLight":o=new Da(t.color,t.groundColor,t.intensity);break;case"LightProbe":o=new za().fromJSON(t);break;case"SkinnedMesh":h=a(t.geometry),u=l(t.material),o=new Xo(h,u),t.bindMode!==void 0&&(o.bindMode=t.bindMode),t.bindMatrix!==void 0&&o.bindMatrix.fromArray(t.bindMatrix),t.skeleton!==void 0&&(o.skeleton=t.skeleton);break;case"Mesh":h=a(t.geometry),u=l(t.material),o=new fe(h,u);break;case"InstancedMesh":h=a(t.geometry),u=l(t.material);let f=t.count,d=t.instanceMatrix,m=t.instanceColor;o=new Yo(h,u,f),o.instanceMatrix=new Jn(new Float32Array(d.array),16),m!==void 0&&(o.instanceColor=new Jn(new Float32Array(m.array),m.itemSize));break;case"BatchedMesh":h=a(t.geometry),u=l(t.material),o=new $o(t.maxInstanceCount,t.maxVertexCount,t.maxIndexCount,u),o.geometry=h,o.perObjectFrustumCulled=t.perObjectFrustumCulled,o.sortObjects=t.sortObjects,o._drawRanges=t.drawRanges,o._reservedRanges=t.reservedRanges,o._geometryInfo=t.geometryInfo.map(x=>{let g=null,p=null;return x.boundingBox!==void 0&&(g=new Ue().fromJSON(x.boundingBox)),x.boundingSphere!==void 0&&(p=new Le().fromJSON(x.boundingSphere)),{...x,boundingBox:g,boundingSphere:p}}),o._instanceInfo=t.instanceInfo,o._availableInstanceIds=t._availableInstanceIds,o._availableGeometryIds=t._availableGeometryIds,o._nextIndexStart=t.nextIndexStart,o._nextVertexStart=t.nextVertexStart,o._geometryCount=t.geometryCount,o._maxInstanceCount=t.maxInstanceCount,o._maxVertexCount=t.maxVertexCount,o._maxIndexCount=t.maxIndexCount,o._geometryInitialized=t.geometryInitialized,o._matricesTexture=c(t.matricesTexture.uuid),o._indirectTexture=c(t.indirectTexture.uuid),t.colorsTexture!==void 0&&(o._colorsTexture=c(t.colorsTexture.uuid)),t.boundingSphere!==void 0&&(o.boundingSphere=new Le().fromJSON(t.boundingSphere)),t.boundingBox!==void 0&&(o.boundingBox=new Ue().fromJSON(t.boundingBox));break;case"LOD":o=new Wo;break;case"Line":o=new kn(a(t.geometry),l(t.material));break;case"LineLoop":o=new Jo(a(t.geometry),l(t.material));break;case"LineSegments":o=new Mn(a(t.geometry),l(t.material));break;case"PointCloud":case"Points":o=new Ko(a(t.geometry),l(t.material));break;case"Sprite":o=new Ho(l(t.material));break;case"Group":o=new An;break;case"Bone":o=new Rr;break;default:o=new oe}if(o.uuid=t.uuid,t.name!==void 0&&(o.name=t.name),t.matrix!==void 0?(o.matrix.fromArray(t.matrix),t.matrixAutoUpdate!==void 0&&(o.matrixAutoUpdate=t.matrixAutoUpdate),o.matrixAutoUpdate&&o.matrix.decompose(o.position,o.quaternion,o.scale)):(t.position!==void 0&&o.position.fromArray(t.position),t.rotation!==void 0&&o.rotation.fromArray(t.rotation),t.quaternion!==void 0&&o.quaternion.fromArray(t.quaternion),t.scale!==void 0&&o.scale.fromArray(t.scale)),t.up!==void 0&&o.up.fromArray(t.up),t.castShadow!==void 0&&(o.castShadow=t.castShadow),t.receiveShadow!==void 0&&(o.receiveShadow=t.receiveShadow),t.shadow&&(t.shadow.intensity!==void 0&&(o.shadow.intensity=t.shadow.intensity),t.shadow.bias!==void 0&&(o.shadow.bias=t.shadow.bias),t.shadow.normalBias!==void 0&&(o.shadow.normalBias=t.shadow.normalBias),t.shadow.radius!==void 0&&(o.shadow.radius=t.shadow.radius),t.shadow.mapSize!==void 0&&o.shadow.mapSize.fromArray(t.shadow.mapSize),t.shadow.camera!==void 0&&(o.shadow.camera=this.parseObject(t.shadow.camera))),t.visible!==void 0&&(o.visible=t.visible),t.frustumCulled!==void 0&&(o.frustumCulled=t.frustumCulled),t.renderOrder!==void 0&&(o.renderOrder=t.renderOrder),t.userData!==void 0&&(o.userData=t.userData),t.layers!==void 0&&(o.layers.mask=t.layers),t.children!==void 0){let f=t.children;for(let d=0;d<f.length;d++)o.add(this.parseObject(f[d],e,n,i,r))}if(t.animations!==void 0){let f=t.animations;for(let d=0;d<f.length;d++){let m=f[d];o.animations.push(r[m])}}if(t.type==="LOD"){t.autoUpdate!==void 0&&(o.autoUpdate=t.autoUpdate);let f=t.levels;for(let d=0;d<f.length;d++){let m=f[d],x=o.getObjectByProperty("uuid",m.object);x!==void 0&&o.addLevel(x,m.distance,m.hysteresis)}}return o}bindSkeletons(t,e){Object.keys(e).length!==0&&t.traverse(function(n){if(n.isSkinnedMesh===!0&&n.skeleton!==void 0){let i=e[n.skeleton];i===void 0?console.warn("THREE.ObjectLoader: No skeleton found with UUID:",n.skeleton):n.bind(i,n.bindMatrix)}})}bindLightTargets(t){t.traverse(function(e){if(e.isDirectionalLight||e.isSpotLight){let n=e.target,i=t.getObjectByProperty("uuid",n);i!==void 0?e.target=i:e.target=new oe}})}},Ky={UVMapping:nl,CubeReflectionMapping:ei,CubeRefractionMapping:bi,EquirectangularReflectionMapping:jr,EquirectangularRefractionMapping:Qr,CubeUVReflectionMapping:Ls},lm={RepeatWrapping:Je,ClampToEdgeWrapping:nn,MirroredRepeatWrapping:yr},cm={NearestFilter:Ge,NearestMipmapNearestFilter:nu,NearestMipmapLinearFilter:Us,LinearFilter:pe,LinearMipmapNearestFilter:to,LinearMipmapLinearFilter:Oe},mf=new WeakMap,mh=class extends qe{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(t){return this.options=t,this}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Bn.get(`image-bitmap:${t}`);if(o!==void 0){if(r.manager.itemStart(t),o.then){o.then(c=>{if(mf.has(o)===!0)i&&i(mf.get(o)),r.manager.itemError(t),r.manager.itemEnd(t);else return e&&e(c),r.manager.itemEnd(t),c});return}return setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(t,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Bn.add(`image-bitmap:${t}`,c),e&&e(c),r.manager.itemEnd(t),c}).catch(function(c){i&&i(c),mf.set(l,c),Bn.remove(`image-bitmap:${t}`),r.manager.itemError(t),r.manager.itemEnd(t)});Bn.add(`image-bitmap:${t}`,l),r.manager.itemStart(t)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Oc,Jr=class{static getContext(){return Oc===void 0&&(Oc=new(window.AudioContext||window.webkitAudioContext)),Oc}static setContext(t){Oc=t}},gh=class extends qe{constructor(t){super(t)}load(t,e,n,i){let r=this,o=new Cn(this.manager);o.setResponseType("arraybuffer"),o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(t,function(l){try{let c=l.slice(0);Jr.getContext().decodeAudioData(c,function(u){e(u)}).catch(a)}catch(c){a(c)}},n,i);function a(l){i?i(l):console.error(l),r.manager.itemError(t)}}},hm=new Gt,um=new Gt,cs=new Gt,xh=class{constructor(){this.type="StereoCamera",this.aspect=1,this.eyeSep=.064,this.cameraL=new Ce,this.cameraL.layers.enable(1),this.cameraL.matrixAutoUpdate=!1,this.cameraR=new Ce,this.cameraR.layers.enable(2),this.cameraR.matrixAutoUpdate=!1,this._cache={focus:null,fov:null,aspect:null,near:null,far:null,zoom:null,eyeSep:null}}update(t){let e=this._cache;if(e.focus!==t.focus||e.fov!==t.fov||e.aspect!==t.aspect*this.aspect||e.near!==t.near||e.far!==t.far||e.zoom!==t.zoom||e.eyeSep!==this.eyeSep){e.focus=t.focus,e.fov=t.fov,e.aspect=t.aspect*this.aspect,e.near=t.near,e.far=t.far,e.zoom=t.zoom,e.eyeSep=this.eyeSep,cs.copy(t.projectionMatrix);let i=e.eyeSep/2,r=i*e.near/e.focus,o=e.near*Math.tan(gs*e.fov*.5)/e.zoom,a,l;um.elements[12]=-i,hm.elements[12]=i,a=-o*e.aspect+r,l=o*e.aspect+r,cs.elements[0]=2*e.near/(l-a),cs.elements[8]=(l+a)/(l-a),this.cameraL.projectionMatrix.copy(cs),a=-o*e.aspect-r,l=o*e.aspect-r,cs.elements[0]=2*e.near/(l-a),cs.elements[8]=(l+a)/(l-a),this.cameraR.projectionMatrix.copy(cs)}this.cameraL.matrixWorld.copy(t.matrixWorld).multiply(um),this.cameraR.matrixWorld.copy(t.matrixWorld).multiply(hm)}},Wa=class extends Ce{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}},Xa=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}},hs=new P,gf=new Xe,jy=new P,us=new P,fs=new P,yh=class extends oe{constructor(){super(),this.type="AudioListener",this.context=Jr.getContext(),this.gain=this.context.createGain(),this.gain.connect(this.context.destination),this.filter=null,this.timeDelta=0,this._clock=new Xa}getInput(){return this.gain}removeFilter(){return this.filter!==null&&(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination),this.gain.connect(this.context.destination),this.filter=null),this}getFilter(){return this.filter}setFilter(t){return this.filter!==null?(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination)):this.gain.disconnect(this.context.destination),this.filter=t,this.gain.connect(this.filter),this.filter.connect(this.context.destination),this}getMasterVolume(){return this.gain.gain.value}setMasterVolume(t){return this.gain.gain.setTargetAtTime(t,this.context.currentTime,.01),this}updateMatrixWorld(t){super.updateMatrixWorld(t);let e=this.context.listener;if(this.timeDelta=this._clock.getDelta(),this.matrixWorld.decompose(hs,gf,jy),us.set(0,0,-1).applyQuaternion(gf),fs.set(0,1,0).applyQuaternion(gf),e.positionX){let n=this.context.currentTime+this.timeDelta;e.positionX.linearRampToValueAtTime(hs.x,n),e.positionY.linearRampToValueAtTime(hs.y,n),e.positionZ.linearRampToValueAtTime(hs.z,n),e.forwardX.linearRampToValueAtTime(us.x,n),e.forwardY.linearRampToValueAtTime(us.y,n),e.forwardZ.linearRampToValueAtTime(us.z,n),e.upX.linearRampToValueAtTime(fs.x,n),e.upY.linearRampToValueAtTime(fs.y,n),e.upZ.linearRampToValueAtTime(fs.z,n)}else e.setPosition(hs.x,hs.y,hs.z),e.setOrientation(us.x,us.y,us.z,fs.x,fs.y,fs.z)}},qa=class extends oe{constructor(t){super(),this.type="Audio",this.listener=t,this.context=t.context,this.gain=this.context.createGain(),this.gain.connect(t.getInput()),this.autoplay=!1,this.buffer=null,this.detune=0,this.loop=!1,this.loopStart=0,this.loopEnd=0,this.offset=0,this.duration=void 0,this.playbackRate=1,this.isPlaying=!1,this.hasPlaybackControl=!0,this.source=null,this.sourceType="empty",this._startedAt=0,this._progress=0,this._connected=!1,this.filters=[]}getOutput(){return this.gain}setNodeSource(t){return this.hasPlaybackControl=!1,this.sourceType="audioNode",this.source=t,this.connect(),this}setMediaElementSource(t){return this.hasPlaybackControl=!1,this.sourceType="mediaNode",this.source=this.context.createMediaElementSource(t),this.connect(),this}setMediaStreamSource(t){return this.hasPlaybackControl=!1,this.sourceType="mediaStreamNode",this.source=this.context.createMediaStreamSource(t),this.connect(),this}setBuffer(t){return this.buffer=t,this.sourceType="buffer",this.autoplay&&this.play(),this}play(t=0){if(this.isPlaying===!0){console.warn("THREE.Audio: Audio is already playing.");return}if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}this._startedAt=this.context.currentTime+t;let e=this.context.createBufferSource();return e.buffer=this.buffer,e.loop=this.loop,e.loopStart=this.loopStart,e.loopEnd=this.loopEnd,e.onended=this.onEnded.bind(this),e.start(this._startedAt,this._progress+this.offset,this.duration),this.isPlaying=!0,this.source=e,this.setDetune(this.detune),this.setPlaybackRate(this.playbackRate),this.connect()}pause(){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.isPlaying===!0&&(this._progress+=Math.max(this.context.currentTime-this._startedAt,0)*this.playbackRate,this.loop===!0&&(this._progress=this._progress%(this.duration||this.buffer.duration)),this.source.stop(),this.source.onended=null,this.isPlaying=!1),this}stop(t=0){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this._progress=0,this.source!==null&&(this.source.stop(this.context.currentTime+t),this.source.onended=null),this.isPlaying=!1,this}connect(){if(this.filters.length>0){this.source.connect(this.filters[0]);for(let t=1,e=this.filters.length;t<e;t++)this.filters[t-1].connect(this.filters[t]);this.filters[this.filters.length-1].connect(this.getOutput())}else this.source.connect(this.getOutput());return this._connected=!0,this}disconnect(){if(this._connected!==!1){if(this.filters.length>0){this.source.disconnect(this.filters[0]);for(let t=1,e=this.filters.length;t<e;t++)this.filters[t-1].disconnect(this.filters[t]);this.filters[this.filters.length-1].disconnect(this.getOutput())}else this.source.disconnect(this.getOutput());return this._connected=!1,this}}getFilters(){return this.filters}setFilters(t){return t||(t=[]),this._connected===!0?(this.disconnect(),this.filters=t.slice(),this.connect()):this.filters=t.slice(),this}setDetune(t){return this.detune=t,this.isPlaying===!0&&this.source.detune!==void 0&&this.source.detune.setTargetAtTime(this.detune,this.context.currentTime,.01),this}getDetune(){return this.detune}getFilter(){return this.getFilters()[0]}setFilter(t){return this.setFilters(t?[t]:[])}setPlaybackRate(t){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.playbackRate=t,this.isPlaying===!0&&this.source.playbackRate.setTargetAtTime(this.playbackRate,this.context.currentTime,.01),this}getPlaybackRate(){return this.playbackRate}onEnded(){this.isPlaying=!1,this._progress=0}getLoop(){return this.hasPlaybackControl===!1?(console.warn("THREE.Audio: this Audio has no playback control."),!1):this.loop}setLoop(t){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.loop=t,this.isPlaying===!0&&(this.source.loop=this.loop),this}setLoopStart(t){return this.loopStart=t,this}setLoopEnd(t){return this.loopEnd=t,this}getVolume(){return this.gain.gain.value}setVolume(t){return this.gain.gain.setTargetAtTime(t,this.context.currentTime,.01),this}copy(t,e){return super.copy(t,e),t.sourceType!=="buffer"?(console.warn("THREE.Audio: Audio source type cannot be copied."),this):(this.autoplay=t.autoplay,this.buffer=t.buffer,this.detune=t.detune,this.loop=t.loop,this.loopStart=t.loopStart,this.loopEnd=t.loopEnd,this.offset=t.offset,this.duration=t.duration,this.playbackRate=t.playbackRate,this.hasPlaybackControl=t.hasPlaybackControl,this.sourceType=t.sourceType,this.filters=t.filters.slice(),this)}clone(t){return new this.constructor(this.listener).copy(this,t)}},ds=new P,fm=new Xe,Qy=new P,ps=new P,vh=class extends qa{constructor(t){super(t),this.panner=this.context.createPanner(),this.panner.panningModel="HRTF",this.panner.connect(this.gain)}connect(){return super.connect(),this.panner.connect(this.gain),this}disconnect(){return super.disconnect(),this.panner.disconnect(this.gain),this}getOutput(){return this.panner}getRefDistance(){return this.panner.refDistance}setRefDistance(t){return this.panner.refDistance=t,this}getRolloffFactor(){return this.panner.rolloffFactor}setRolloffFactor(t){return this.panner.rolloffFactor=t,this}getDistanceModel(){return this.panner.distanceModel}setDistanceModel(t){return this.panner.distanceModel=t,this}getMaxDistance(){return this.panner.maxDistance}setMaxDistance(t){return this.panner.maxDistance=t,this}setDirectionalCone(t,e,n){return this.panner.coneInnerAngle=t,this.panner.coneOuterAngle=e,this.panner.coneOuterGain=n,this}updateMatrixWorld(t){if(super.updateMatrixWorld(t),this.hasPlaybackControl===!0&&this.isPlaying===!1)return;this.matrixWorld.decompose(ds,fm,Qy),ps.set(0,0,1).applyQuaternion(fm);let e=this.panner;if(e.positionX){let n=this.context.currentTime+this.listener.timeDelta;e.positionX.linearRampToValueAtTime(ds.x,n),e.positionY.linearRampToValueAtTime(ds.y,n),e.positionZ.linearRampToValueAtTime(ds.z,n),e.orientationX.linearRampToValueAtTime(ps.x,n),e.orientationY.linearRampToValueAtTime(ps.y,n),e.orientationZ.linearRampToValueAtTime(ps.z,n)}else e.setPosition(ds.x,ds.y,ds.z),e.setOrientation(ps.x,ps.y,ps.z)}},_h=class{constructor(t,e=2048){this.analyser=t.context.createAnalyser(),this.analyser.fftSize=e,this.data=new Uint8Array(this.analyser.frequencyBinCount),t.getOutput().connect(this.analyser)}getFrequencyData(){return this.analyser.getByteFrequencyData(this.data),this.data}getAverageFrequency(){let t=0,e=this.getFrequencyData();for(let n=0;n<e.length;n++)t+=e[n];return t/e.length}},Ya=class{constructor(t,e,n){this.binding=t,this.valueSize=n;let i,r,o;switch(e){case"quaternion":i=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(t,e){let n=this.buffer,i=this.valueSize,r=t*i+i,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==i;++a)n[r+a]=n[a];o=e}else{o+=e;let a=e/o;this._mixBufferRegion(n,r,0,a,i)}this.cumulativeWeight=o}accumulateAdditive(t){let e=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(e,i,0,t,n),this.cumulativeWeightAdditive+=t}apply(t){let e=this.valueSize,n=this.buffer,i=t*e+e,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=e*this._origIndex;this._mixBufferRegion(n,i,l,1-r,e)}o>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*e,1,e);for(let l=e,c=e+e;l!==c;++l)if(n[l]!==n[l+e]){a.setValue(n,i);break}}saveOriginalState(){let t=this.binding,e=this.buffer,n=this.valueSize,i=n*this._origIndex;t.getValue(e,i);for(let r=n,o=i;r!==o;++r)e[r]=e[i+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let t=this.valueSize*3;this.binding.setValue(this.buffer,t)}_setAdditiveIdentityNumeric(){let t=this._addIndex*this.valueSize,e=t+this.valueSize;for(let n=t;n<e;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let t=this._origIndex*this.valueSize,e=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[e+n]=this.buffer[t+n]}_select(t,e,n,i,r){if(i>=.5)for(let o=0;o!==r;++o)t[e+o]=t[n+o]}_slerp(t,e,n,i){Xe.slerpFlat(t,e,t,e,t,n,i)}_slerpAdditive(t,e,n,i,r){let o=this._workIndex*r;Xe.multiplyQuaternionsFlat(t,o,t,e,t,n),Xe.slerpFlat(t,e,t,e,t,o,i)}_lerp(t,e,n,i,r){let o=1-i;for(let a=0;a!==r;++a){let l=e+a;t[l]=t[l]*o+t[n+a]*i}}_lerpAdditive(t,e,n,i,r){for(let o=0;o!==r;++o){let a=e+o;t[a]=t[a]+t[n+o]*i}}},Pd="\\[\\]\\.:\\/",tv=new RegExp("["+Pd+"]","g"),Dd="[^"+Pd+"]",ev="[^"+Pd.replace("\\.","")+"]",nv=/((?:WC+[\/:])*)/.source.replace("WC",Dd),iv=/(WCOD+)?/.source.replace("WCOD",ev),sv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Dd),rv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Dd),ov=new RegExp("^"+nv+iv+sv+rv+"$"),av=["material","materials","bones","map"],If=class{constructor(t,e,n){let i=n||he.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},he=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(tv,"")}static parseTrackName(t){let e=ov.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);av.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[i];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};he.Composite=If;he.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};he.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};he.prototype.GetterByBindingType=[he.prototype._getValue_direct,he.prototype._getValue_array,he.prototype._getValue_arrayElement,he.prototype._getValue_toArray];he.prototype.SetterByBindingTypeAndVersioning=[[he.prototype._setValue_direct,he.prototype._setValue_direct_setNeedsUpdate,he.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[he.prototype._setValue_array,he.prototype._setValue_array_setNeedsUpdate,he.prototype._setValue_array_setMatrixWorldNeedsUpdate],[he.prototype._setValue_arrayElement,he.prototype._setValue_arrayElement_setNeedsUpdate,he.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[he.prototype._setValue_fromArray,he.prototype._setValue_fromArray_setNeedsUpdate,he.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Mh=class{constructor(){this.isAnimationObjectGroup=!0,this.uuid=xn(),this._objects=Array.prototype.slice.call(arguments),this.nCachedObjects_=0;let t={};this._indicesByUUID=t;for(let n=0,i=arguments.length;n!==i;++n)t[arguments[n].uuid]=n;this._paths=[],this._parsedPaths=[],this._bindings=[],this._bindingsIndicesByPath={};let e=this;this.stats={objects:{get total(){return e._objects.length},get inUse(){return this.total-e.nCachedObjects_}},get bindingsPerObject(){return e._bindings.length}}}add(){let t=this._objects,e=this._indicesByUUID,n=this._paths,i=this._parsedPaths,r=this._bindings,o=r.length,a,l=t.length,c=this.nCachedObjects_;for(let h=0,u=arguments.length;h!==u;++h){let f=arguments[h],d=f.uuid,m=e[d];if(m===void 0){m=l++,e[d]=m,t.push(f);for(let x=0,g=o;x!==g;++x)r[x].push(new he(f,n[x],i[x]))}else if(m<c){a=t[m];let x=--c,g=t[x];e[g.uuid]=m,t[m]=g,e[d]=x,t[x]=f;for(let p=0,v=o;p!==v;++p){let y=r[p],_=y[x],M=y[m];y[m]=_,M===void 0&&(M=new he(f,n[p],i[p])),y[x]=M}}else t[m]!==a&&console.error("THREE.AnimationObjectGroup: Different objects with the same UUID detected. Clean the caches or recreate your infrastructure when reloading scenes.")}this.nCachedObjects_=c}remove(){let t=this._objects,e=this._indicesByUUID,n=this._bindings,i=n.length,r=this.nCachedObjects_;for(let o=0,a=arguments.length;o!==a;++o){let l=arguments[o],c=l.uuid,h=e[c];if(h!==void 0&&h>=r){let u=r++,f=t[u];e[f.uuid]=h,t[h]=f,e[c]=u,t[u]=l;for(let d=0,m=i;d!==m;++d){let x=n[d],g=x[u],p=x[h];x[h]=g,x[u]=p}}}this.nCachedObjects_=r}uncache(){let t=this._objects,e=this._indicesByUUID,n=this._bindings,i=n.length,r=this.nCachedObjects_,o=t.length;for(let a=0,l=arguments.length;a!==l;++a){let c=arguments[a],h=c.uuid,u=e[h];if(u!==void 0)if(delete e[h],u<r){let f=--r,d=t[f],m=--o,x=t[m];e[d.uuid]=u,t[u]=d,e[x.uuid]=f,t[f]=x,t.pop();for(let g=0,p=i;g!==p;++g){let v=n[g],y=v[f],_=v[m];v[u]=y,v[f]=_,v.pop()}}else{let f=--o,d=t[f];f>0&&(e[d.uuid]=u),t[u]=d,t.pop();for(let m=0,x=i;m!==x;++m){let g=n[m];g[u]=g[f],g.pop()}}}this.nCachedObjects_=r}subscribe_(t,e){let n=this._bindingsIndicesByPath,i=n[t],r=this._bindings;if(i!==void 0)return r[i];let o=this._paths,a=this._parsedPaths,l=this._objects,c=l.length,h=this.nCachedObjects_,u=new Array(c);i=r.length,n[t]=i,o.push(t),a.push(e),r.push(u);for(let f=h,d=l.length;f!==d;++f){let m=l[f];u[f]=new he(m,t,e)}return u}unsubscribe_(t){let e=this._bindingsIndicesByPath,n=e[t];if(n!==void 0){let i=this._paths,r=this._parsedPaths,o=this._bindings,a=o.length-1,l=o[a],c=t[a];e[c]=n,o[n]=l,o.pop(),r[n]=r[a],r.pop(),i[n]=i[a],i.pop()}}},Za=class{constructor(t,e,n=null,i=e.blendMode){this._mixer=t,this._clip=e,this._localRoot=n,this.blendMode=i;let r=e.tracks,o=r.length,a=new Array(o),l={endingStart:Ui,endingEnd:Ui};for(let c=0;c!==o;++c){let h=r[c].createInterpolant(null);a[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=ud,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(t){return this._startTime=t,this}setLoop(t,e){return this.loop=t,this.repetitions=e,this}setEffectiveWeight(t){return this.weight=t,this._effectiveWeight=this.enabled?t:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(t){return this._scheduleFading(t,0,1)}fadeOut(t){return this._scheduleFading(t,1,0)}crossFadeFrom(t,e,n=!1){if(t.fadeOut(e),this.fadeIn(e),n===!0){let i=this._clip.duration,r=t._clip.duration,o=r/i,a=i/r;t.warp(1,o,e),this.warp(a,1,e)}return this}crossFadeTo(t,e,n=!1){return t.crossFadeFrom(this,e,n)}stopFading(){let t=this._weightInterpolant;return t!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}setEffectiveTimeScale(t){return this.timeScale=t,this._effectiveTimeScale=this.paused?0:t,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(t){return this.timeScale=this._clip.duration/t,this.stopWarping()}syncWith(t){return this.time=t.time,this.timeScale=t.timeScale,this.stopWarping()}halt(t){return this.warp(this._effectiveTimeScale,0,t)}warp(t,e,n){let i=this._mixer,r=i.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=i._lendControlInterpolant(),this._timeScaleInterpolant=a);let l=a.parameterPositions,c=a.sampleValues;return l[0]=r,l[1]=r+n,c[0]=t/o,c[1]=e/o,this}stopWarping(){let t=this._timeScaleInterpolant;return t!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(t,e,n,i){if(!this.enabled){this._updateWeight(t);return}let r=this._startTime;if(r!==null){let l=(t-r)*n;l<0||n===0?e=0:(this._startTime=null,e=n*l)}e*=this._updateTimeScale(t);let o=this._updateTime(e),a=this._updateWeight(t);if(a>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case hu:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(o),c[h].accumulateAdditive(a);break;case Ol:default:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(o),c[h].accumulate(i,a)}}}_updateWeight(t){let e=0;if(this.enabled){e=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(t)[0];e*=i,t>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=e,e}_updateTimeScale(t){let e=0;if(!this.paused){e=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let i=n.evaluate(t)[0];e*=i,t>n.parameterPositions[1]&&(this.stopWarping(),e===0?this.paused=!0:this.timeScale=e)}}return this._effectiveTimeScale=e,e}_updateTime(t){let e=this._clip.duration,n=this.loop,i=this.time+t,r=this._loopCount,o=n===fd;if(t===0)return r===-1?i:o&&(r&1)===1?e-i:i;if(n===hd){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));t:{if(i>=e)i=e;else if(i<0)i=0;else{this.time=i;break t}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:t<0?-1:1})}}else{if(r===-1&&(t>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),i>=e||i<0){let a=Math.floor(i/e);i-=e*a,r+=Math.abs(a);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=t>0?e:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:t>0?1:-1});else{if(l===1){let c=t<0;this._setEndings(c,!c,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=i;if(o&&(r&1)===1)return e-i}return i}_setEndings(t,e,n){let i=this._interpolantSettings;n?(i.endingStart=Fi,i.endingEnd=Fi):(t?i.endingStart=this.zeroSlopeAtStart?Fi:Ui:i.endingStart=_r,e?i.endingEnd=this.zeroSlopeAtEnd?Fi:Ui:i.endingEnd=_r)}_scheduleFading(t,e,n){let i=this._mixer,r=i.time,o=this._weightInterpolant;o===null&&(o=i._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,l=o.sampleValues;return a[0]=r,l[0]=e,a[1]=r+t,l[1]=n,this}},lv=new Float32Array(1),bh=class extends yn{constructor(t){super(),this._root=t,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(t,e){let n=t._localRoot||this._root,i=t._clip.tracks,r=i.length,o=t._propertyBindings,a=t._interpolants,l=n.uuid,c=this._bindingsByRootAndName,h=c[l];h===void 0&&(h={},c[l]=h);for(let u=0;u!==r;++u){let f=i[u],d=f.name,m=h[d];if(m!==void 0)++m.referenceCount,o[u]=m;else{if(m=o[u],m!==void 0){m._cacheIndex===null&&(++m.referenceCount,this._addInactiveBinding(m,l,d));continue}let x=e&&e._propertyBindings[u].binding.parsedPath;m=new Ya(he.create(n,d,x),f.ValueTypeName,f.getValueSize()),++m.referenceCount,this._addInactiveBinding(m,l,d),o[u]=m}a[u].resultBuffer=m.buffer}}_activateAction(t){if(!this._isActiveAction(t)){if(t._cacheIndex===null){let n=(t._localRoot||this._root).uuid,i=t._clip.uuid,r=this._actionsByClip[i];this._bindAction(t,r&&r.knownActions[0]),this._addInactiveAction(t,i,n)}let e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){let r=e[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(t)}}_deactivateAction(t){if(this._isActiveAction(t)){let e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){let r=e[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(t)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let t=this;this.stats={actions:{get total(){return t._actions.length},get inUse(){return t._nActiveActions}},bindings:{get total(){return t._bindings.length},get inUse(){return t._nActiveBindings}},controlInterpolants:{get total(){return t._controlInterpolants.length},get inUse(){return t._nActiveControlInterpolants}}}}_isActiveAction(t){let e=t._cacheIndex;return e!==null&&e<this._nActiveActions}_addInactiveAction(t,e,n){let i=this._actions,r=this._actionsByClip,o=r[e];if(o===void 0)o={knownActions:[t],actionByRoot:{}},t._byClipCacheIndex=0,r[e]=o;else{let a=o.knownActions;t._byClipCacheIndex=a.length,a.push(t)}t._cacheIndex=i.length,i.push(t),o.actionByRoot[n]=t}_removeInactiveAction(t){let e=this._actions,n=e[e.length-1],i=t._cacheIndex;n._cacheIndex=i,e[i]=n,e.pop(),t._cacheIndex=null;let r=t._clip.uuid,o=this._actionsByClip,a=o[r],l=a.knownActions,c=l[l.length-1],h=t._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),t._byClipCacheIndex=null;let u=a.actionByRoot,f=(t._localRoot||this._root).uuid;delete u[f],l.length===0&&delete o[r],this._removeInactiveBindingsForAction(t)}_removeInactiveBindingsForAction(t){let e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){let r=e[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(t){let e=this._actions,n=t._cacheIndex,i=this._nActiveActions++,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_takeBackAction(t){let e=this._actions,n=t._cacheIndex,i=--this._nActiveActions,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_addInactiveBinding(t,e,n){let i=this._bindingsByRootAndName,r=this._bindings,o=i[e];o===void 0&&(o={},i[e]=o),o[n]=t,t._cacheIndex=r.length,r.push(t)}_removeInactiveBinding(t){let e=this._bindings,n=t.binding,i=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o[i],l=e[e.length-1],c=t._cacheIndex;l._cacheIndex=c,e[c]=l,e.pop(),delete a[r],Object.keys(a).length===0&&delete o[i]}_lendBinding(t){let e=this._bindings,n=t._cacheIndex,i=this._nActiveBindings++,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_takeBackBinding(t){let e=this._bindings,n=t._cacheIndex,i=--this._nActiveBindings,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_lendControlInterpolant(){let t=this._controlInterpolants,e=this._nActiveControlInterpolants++,n=t[e];return n===void 0&&(n=new qr(new Float32Array(2),new Float32Array(2),1,lv),n.__cacheIndex=e,t[e]=n),n}_takeBackControlInterpolant(t){let e=this._controlInterpolants,n=t.__cacheIndex,i=--this._nActiveControlInterpolants,r=e[i];t.__cacheIndex=i,e[i]=t,r.__cacheIndex=n,e[n]=r}clipAction(t,e,n){let i=e||this._root,r=i.uuid,o=typeof t=="string"?Yi.findByName(i,t):t,a=o!==null?o.uuid:t,l=this._actionsByClip[a],c=null;if(n===void 0&&(o!==null?n=o.blendMode:n=Ol),l!==void 0){let u=l.actionByRoot[r];if(u!==void 0&&u.blendMode===n)return u;c=l.knownActions[0],o===null&&(o=c._clip)}if(o===null)return null;let h=new Za(this,o,e,n);return this._bindAction(h,c),this._addInactiveAction(h,a,r),h}existingAction(t,e){let n=e||this._root,i=n.uuid,r=typeof t=="string"?Yi.findByName(n,t):t,o=r?r.uuid:t,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[i]||null}stopAllAction(){let t=this._actions,e=this._nActiveActions;for(let n=e-1;n>=0;--n)t[n].stop();return this}update(t){t*=this.timeScale;let e=this._actions,n=this._nActiveActions,i=this.time+=t,r=Math.sign(t),o=this._accuIndex^=1;for(let c=0;c!==n;++c)e[c]._update(i,t,r,o);let a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(o);return this}setTime(t){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0;return this.update(t)}getRoot(){return this._root}uncacheClip(t){let e=this._actions,n=t.uuid,i=this._actionsByClip,r=i[n];if(r!==void 0){let o=r.knownActions;for(let a=0,l=o.length;a!==l;++a){let c=o[a];this._deactivateAction(c);let h=c._cacheIndex,u=e[e.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,e[h]=u,e.pop(),this._removeInactiveBindingsForAction(c)}delete i[n]}}uncacheRoot(t){let e=t.uuid,n=this._actionsByClip;for(let o in n){let a=n[o].actionByRoot,l=a[e];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}let i=this._bindingsByRootAndName,r=i[e];if(r!==void 0)for(let o in r){let a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(t,e){let n=this.existingAction(t,e);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}},Sh=class extends Tr{constructor(t=1,e=1,n=1,i={}){super(t,e,i),this.isRenderTarget3D=!0,this.depth=n,this.texture=new Ms(null,t,e,n),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}},wh=class s{constructor(t){this.value=t}clone(){return new s(this.value.clone===void 0?this.value:this.value.clone())}},cv=0,Th=class extends yn{constructor(){super(),this.isUniformsGroup=!0,Object.defineProperty(this,"id",{value:cv++}),this.name="",this.usage=br,this.uniforms=[]}add(t){return this.uniforms.push(t),this}remove(t){let e=this.uniforms.indexOf(t);return e!==-1&&this.uniforms.splice(e,1),this}setName(t){return this.name=t,this}setUsage(t){return this.usage=t,this}dispose(){this.dispatchEvent({type:"dispose"})}copy(t){this.name=t.name,this.usage=t.usage;let e=t.uniforms;this.uniforms.length=0;for(let n=0,i=e.length;n<i;n++){let r=Array.isArray(e[n])?e[n]:[e[n]];for(let o=0;o<r.length;o++)this.uniforms.push(r[o].clone())}return this}clone(){return new this.constructor().copy(this)}},Ah=class extends As{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}},Eh=class{constructor(t,e,n,i,r,o=!1){this.isGLBufferAttribute=!0,this.name="",this.buffer=t,this.type=e,this.itemSize=n,this.elementSize=i,this.count=r,this.normalized=o,this.version=0}set needsUpdate(t){t===!0&&this.version++}setBuffer(t){return this.buffer=t,this}setType(t,e){return this.type=t,this.elementSize=e,this}setItemSize(t){return this.itemSize=t,this}setCount(t){return this.count=t,this}},dm=new Gt,Ch=class{constructor(t,e,n=0,i=1/0){this.ray=new yi(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new bs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return dm.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(dm),this}intersectObject(t,e=!0,n=[]){return Pf(t,this,n,e),n.sort(pm),n}intersectObjects(t,e=!0,n=[]){for(let i=0,r=t.length;i<r;i++)Pf(t[i],this,n,e);return n.sort(pm),n}};function pm(s,t){return s.distance-t.distance}function Pf(s,t,e,n){let i=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let o=0,a=r.length;o<a;o++)Pf(r[o],t,e,!0)}}var Rh=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=hv.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function hv(){this._document.hidden===!1&&this.reset()}var Ih=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Wt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Wt(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},Ph=class{constructor(t=1,e=0,n=0){this.radius=t,this.theta=e,this.y=n}set(t,e,n){return this.radius=t,this.theta=e,this.y=n,this}copy(t){return this.radius=t.radius,this.theta=t.theta,this.y=t.y,this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+n*n),this.theta=Math.atan2(t,n),this.y=e,this}clone(){return new this.constructor().copy(this)}},Dh=class s{constructor(t,e,n,i){s.prototype.isMatrix2=!0,this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}},mm=new ut,Lh=class{constructor(t=new ut(1/0,1/0),e=new ut(-1/0,-1/0)){this.isBox2=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=mm.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(t){return this.isEmpty()?t.set(0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,mm).distanceTo(t)}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},gm=new P,Bc=new P,pr=new P,mr=new P,xf=new P,uv=new P,fv=new P,Uh=class{constructor(t=new P,e=new P){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){gm.subVectors(t,this.start),Bc.subVectors(this.end,this.start);let n=Bc.dot(Bc),r=Bc.dot(gm)/n;return e&&(r=Wt(r,0,1)),r}closestPointToPoint(t,e,n){let i=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(i).add(this.start)}distanceSqToLine3(t,e=uv,n=fv){let i=10000000000000001e-32,r,o,a=this.start,l=t.start,c=this.end,h=t.end;pr.subVectors(c,a),mr.subVectors(h,l),xf.subVectors(a,l);let u=pr.dot(pr),f=mr.dot(mr),d=mr.dot(xf);if(u<=i&&f<=i)return e.copy(a),n.copy(l),e.sub(n),e.dot(e);if(u<=i)r=0,o=d/f,o=Wt(o,0,1);else{let m=pr.dot(xf);if(f<=i)o=0,r=Wt(-m/u,0,1);else{let x=pr.dot(mr),g=u*f-x*x;g!==0?r=Wt((x*d-m*f)/g,0,1):r=0,o=(x*r+d)/f,o<0?(o=0,r=Wt(-m/u,0,1)):o>1&&(o=1,r=Wt((x-m)/u,0,1))}}return e.copy(a).add(pr.multiplyScalar(r)),n.copy(l).add(mr.multiplyScalar(o)),e.sub(n),e.dot(e)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}},xm=new P,Fh=class extends oe{constructor(t,e){super(),this.light=t,this.matrixAutoUpdate=!1,this.color=e,this.type="SpotLightHelper";let n=new qt,i=[0,0,0,0,0,1,0,0,0,1,0,1,0,0,0,-1,0,1,0,0,0,0,1,1,0,0,0,0,-1,1];for(let o=0,a=1,l=32;o<l;o++,a++){let c=o/l*Math.PI*2,h=a/l*Math.PI*2;i.push(Math.cos(c),Math.sin(c),1,Math.cos(h),Math.sin(h),1)}n.setAttribute("position",new At(i,3));let r=new He({fog:!1,toneMapped:!1});this.cone=new Mn(n,r),this.add(this.cone),this.update()}dispose(){this.cone.geometry.dispose(),this.cone.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),this.parent?(this.parent.updateWorldMatrix(!0),this.matrix.copy(this.parent.matrixWorld).invert().multiply(this.light.matrixWorld)):this.matrix.copy(this.light.matrixWorld),this.matrixWorld.copy(this.light.matrixWorld);let t=this.light.distance?this.light.distance:1e3,e=t*Math.tan(this.light.angle);this.cone.scale.set(e,e,t),xm.setFromMatrixPosition(this.light.target.matrixWorld),this.cone.lookAt(xm),this.color!==void 0?this.cone.material.color.set(this.color):this.cone.material.color.copy(this.light.color)}},Di=new P,kc=new Gt,yf=new Gt,Nh=class extends Mn{constructor(t){let e=y0(t),n=new qt,i=[],r=[];for(let c=0;c<e.length;c++){let h=e[c];h.parent&&h.parent.isBone&&(i.push(0,0,0),i.push(0,0,0),r.push(0,0,0),r.push(0,0,0))}n.setAttribute("position",new At(i,3)),n.setAttribute("color",new At(r,3));let o=new He({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0});super(n,o),this.isSkeletonHelper=!0,this.type="SkeletonHelper",this.root=t,this.bones=e,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1;let a=new gt(255),l=new gt(65280);this.setColors(a,l)}updateMatrixWorld(t){let e=this.bones,n=this.geometry,i=n.getAttribute("position");yf.copy(this.root.matrixWorld).invert();for(let r=0,o=0;r<e.length;r++){let a=e[r];a.parent&&a.parent.isBone&&(kc.multiplyMatrices(yf,a.matrixWorld),Di.setFromMatrixPosition(kc),i.setXYZ(o,Di.x,Di.y,Di.z),kc.multiplyMatrices(yf,a.parent.matrixWorld),Di.setFromMatrixPosition(kc),i.setXYZ(o+1,Di.x,Di.y,Di.z),o+=2)}n.getAttribute("position").needsUpdate=!0,super.updateMatrixWorld(t)}setColors(t,e){let i=this.geometry.getAttribute("color");for(let r=0;r<i.count;r+=2)i.setXYZ(r,t.r,t.g,t.b),i.setXYZ(r+1,e.r,e.g,e.b);return i.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}};function y0(s){let t=[];s.isBone===!0&&t.push(s);for(let e=0;e<s.children.length;e++)t.push(...y0(s.children[e]));return t}var Oh=class extends fe{constructor(t,e,n){let i=new Gi(e,4,2),r=new _n({wireframe:!0,fog:!1,toneMapped:!1});super(i,r),this.light=t,this.color=n,this.type="PointLightHelper",this.matrix=this.light.matrixWorld,this.matrixAutoUpdate=!1,this.update()}dispose(){this.geometry.dispose(),this.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.color!==void 0?this.material.color.set(this.color):this.material.color.copy(this.light.color)}},dv=new P,ym=new gt,vm=new gt,Bh=class extends oe{constructor(t,e,n){super(),this.light=t,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="HemisphereLightHelper";let i=new Gr(e);i.rotateY(Math.PI*.5),this.material=new _n({wireframe:!0,fog:!1,toneMapped:!1}),this.color===void 0&&(this.material.vertexColors=!0);let r=i.getAttribute("position"),o=new Float32Array(r.count*3);i.setAttribute("color",new se(o,3)),this.add(new fe(i,this.material)),this.update()}dispose(){this.children[0].geometry.dispose(),this.children[0].material.dispose()}update(){let t=this.children[0];if(this.color!==void 0)this.material.color.set(this.color);else{let e=t.geometry.getAttribute("color");ym.copy(this.light.color),vm.copy(this.light.groundColor);for(let n=0,i=e.count;n<i;n++){let r=n<i/2?ym:vm;e.setXYZ(n,r.r,r.g,r.b)}e.needsUpdate=!0}this.light.updateWorldMatrix(!0,!1),t.lookAt(dv.setFromMatrixPosition(this.light.matrixWorld).negate())}},kh=class extends Mn{constructor(t=10,e=10,n=4473924,i=8947848){n=new gt(n),i=new gt(i);let r=e/2,o=t/e,a=t/2,l=[],c=[];for(let f=0,d=0,m=-a;f<=e;f++,m+=o){l.push(-a,0,m,a,0,m),l.push(m,0,-a,m,0,a);let x=f===r?n:i;x.toArray(c,d),d+=3,x.toArray(c,d),d+=3,x.toArray(c,d),d+=3,x.toArray(c,d),d+=3}let h=new qt;h.setAttribute("position",new At(l,3)),h.setAttribute("color",new At(c,3));let u=new He({vertexColors:!0,toneMapped:!1});super(h,u),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}},zh=class extends Mn{constructor(t=10,e=16,n=8,i=64,r=4473924,o=8947848){r=new gt(r),o=new gt(o);let a=[],l=[];if(e>1)for(let u=0;u<e;u++){let f=u/e*(Math.PI*2),d=Math.sin(f)*t,m=Math.cos(f)*t;a.push(0,0,0),a.push(d,0,m);let x=u&1?r:o;l.push(x.r,x.g,x.b),l.push(x.r,x.g,x.b)}for(let u=0;u<n;u++){let f=u&1?r:o,d=t-t/n*u;for(let m=0;m<i;m++){let x=m/i*(Math.PI*2),g=Math.sin(x)*d,p=Math.cos(x)*d;a.push(g,0,p),l.push(f.r,f.g,f.b),x=(m+1)/i*(Math.PI*2),g=Math.sin(x)*d,p=Math.cos(x)*d,a.push(g,0,p),l.push(f.r,f.g,f.b)}}let c=new qt;c.setAttribute("position",new At(a,3)),c.setAttribute("color",new At(l,3));let h=new He({vertexColors:!0,toneMapped:!1});super(c,h),this.type="PolarGridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}},_m=new P,zc=new P,Mm=new P,Vh=class extends oe{constructor(t,e,n){super(),this.light=t,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="DirectionalLightHelper",e===void 0&&(e=1);let i=new qt;i.setAttribute("position",new At([-e,e,0,e,e,0,e,-e,0,-e,-e,0,-e,e,0],3));let r=new He({fog:!1,toneMapped:!1});this.lightPlane=new kn(i,r),this.add(this.lightPlane),i=new qt,i.setAttribute("position",new At([0,0,0,0,0,1],3)),this.targetLine=new kn(i,r),this.add(this.targetLine),this.update()}dispose(){this.lightPlane.geometry.dispose(),this.lightPlane.material.dispose(),this.targetLine.geometry.dispose(),this.targetLine.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),_m.setFromMatrixPosition(this.light.matrixWorld),zc.setFromMatrixPosition(this.light.target.matrixWorld),Mm.subVectors(zc,_m),this.lightPlane.lookAt(zc),this.color!==void 0?(this.lightPlane.material.color.set(this.color),this.targetLine.material.color.set(this.color)):(this.lightPlane.material.color.copy(this.light.color),this.targetLine.material.color.copy(this.light.color)),this.targetLine.lookAt(zc),this.targetLine.scale.z=Mm.length()}},Vc=new P,Ee=new Ss,Gh=class extends Mn{constructor(t){let e=new qt,n=new He({color:16777215,vertexColors:!0,toneMapped:!1}),i=[],r=[],o={};a("n1","n2"),a("n2","n4"),a("n4","n3"),a("n3","n1"),a("f1","f2"),a("f2","f4"),a("f4","f3"),a("f3","f1"),a("n1","f1"),a("n2","f2"),a("n3","f3"),a("n4","f4"),a("p","n1"),a("p","n2"),a("p","n3"),a("p","n4"),a("u1","u2"),a("u2","u3"),a("u3","u1"),a("c","t"),a("p","c"),a("cn1","cn2"),a("cn3","cn4"),a("cf1","cf2"),a("cf3","cf4");function a(m,x){l(m),l(x)}function l(m){i.push(0,0,0),r.push(0,0,0),o[m]===void 0&&(o[m]=[]),o[m].push(i.length/3-1)}e.setAttribute("position",new At(i,3)),e.setAttribute("color",new At(r,3)),super(e,n),this.type="CameraHelper",this.camera=t,this.camera.updateProjectionMatrix&&this.camera.updateProjectionMatrix(),this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.pointMap=o,this.update();let c=new gt(16755200),h=new gt(16711680),u=new gt(43775),f=new gt(16777215),d=new gt(3355443);this.setColors(c,h,u,f,d)}setColors(t,e,n,i,r){let a=this.geometry.getAttribute("color");return a.setXYZ(0,t.r,t.g,t.b),a.setXYZ(1,t.r,t.g,t.b),a.setXYZ(2,t.r,t.g,t.b),a.setXYZ(3,t.r,t.g,t.b),a.setXYZ(4,t.r,t.g,t.b),a.setXYZ(5,t.r,t.g,t.b),a.setXYZ(6,t.r,t.g,t.b),a.setXYZ(7,t.r,t.g,t.b),a.setXYZ(8,t.r,t.g,t.b),a.setXYZ(9,t.r,t.g,t.b),a.setXYZ(10,t.r,t.g,t.b),a.setXYZ(11,t.r,t.g,t.b),a.setXYZ(12,t.r,t.g,t.b),a.setXYZ(13,t.r,t.g,t.b),a.setXYZ(14,t.r,t.g,t.b),a.setXYZ(15,t.r,t.g,t.b),a.setXYZ(16,t.r,t.g,t.b),a.setXYZ(17,t.r,t.g,t.b),a.setXYZ(18,t.r,t.g,t.b),a.setXYZ(19,t.r,t.g,t.b),a.setXYZ(20,t.r,t.g,t.b),a.setXYZ(21,t.r,t.g,t.b),a.setXYZ(22,t.r,t.g,t.b),a.setXYZ(23,t.r,t.g,t.b),a.setXYZ(24,e.r,e.g,e.b),a.setXYZ(25,e.r,e.g,e.b),a.setXYZ(26,e.r,e.g,e.b),a.setXYZ(27,e.r,e.g,e.b),a.setXYZ(28,e.r,e.g,e.b),a.setXYZ(29,e.r,e.g,e.b),a.setXYZ(30,e.r,e.g,e.b),a.setXYZ(31,e.r,e.g,e.b),a.setXYZ(32,n.r,n.g,n.b),a.setXYZ(33,n.r,n.g,n.b),a.setXYZ(34,n.r,n.g,n.b),a.setXYZ(35,n.r,n.g,n.b),a.setXYZ(36,n.r,n.g,n.b),a.setXYZ(37,n.r,n.g,n.b),a.setXYZ(38,i.r,i.g,i.b),a.setXYZ(39,i.r,i.g,i.b),a.setXYZ(40,r.r,r.g,r.b),a.setXYZ(41,r.r,r.g,r.b),a.setXYZ(42,r.r,r.g,r.b),a.setXYZ(43,r.r,r.g,r.b),a.setXYZ(44,r.r,r.g,r.b),a.setXYZ(45,r.r,r.g,r.b),a.setXYZ(46,r.r,r.g,r.b),a.setXYZ(47,r.r,r.g,r.b),a.setXYZ(48,r.r,r.g,r.b),a.setXYZ(49,r.r,r.g,r.b),a.needsUpdate=!0,this}update(){let t=this.geometry,e=this.pointMap,n=1,i=1,r,o;if(Ee.projectionMatrixInverse.copy(this.camera.projectionMatrixInverse),this.camera.reversedDepth===!0)r=1,o=0;else if(this.camera.coordinateSystem===hn)r=-1,o=1;else if(this.camera.coordinateSystem===ys)r=0,o=1;else throw new Error("THREE.CameraHelper.update(): Invalid coordinate system: "+this.camera.coordinateSystem);Re("c",e,t,Ee,0,0,r),Re("t",e,t,Ee,0,0,o),Re("n1",e,t,Ee,-n,-i,r),Re("n2",e,t,Ee,n,-i,r),Re("n3",e,t,Ee,-n,i,r),Re("n4",e,t,Ee,n,i,r),Re("f1",e,t,Ee,-n,-i,o),Re("f2",e,t,Ee,n,-i,o),Re("f3",e,t,Ee,-n,i,o),Re("f4",e,t,Ee,n,i,o),Re("u1",e,t,Ee,n*.7,i*1.1,r),Re("u2",e,t,Ee,-n*.7,i*1.1,r),Re("u3",e,t,Ee,0,i*2,r),Re("cf1",e,t,Ee,-n,0,o),Re("cf2",e,t,Ee,n,0,o),Re("cf3",e,t,Ee,0,-i,o),Re("cf4",e,t,Ee,0,i,o),Re("cn1",e,t,Ee,-n,0,r),Re("cn2",e,t,Ee,n,0,r),Re("cn3",e,t,Ee,0,-i,r),Re("cn4",e,t,Ee,0,i,r),t.getAttribute("position").needsUpdate=!0}dispose(){this.geometry.dispose(),this.material.dispose()}};function Re(s,t,e,n,i,r,o){Vc.set(i,r,o).unproject(n);let a=t[s];if(a!==void 0){let l=e.getAttribute("position");for(let c=0,h=a.length;c<h;c++)l.setXYZ(a[c],Vc.x,Vc.y,Vc.z)}}var Gc=new Ue,Hh=class extends Mn{constructor(t,e=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=new Float32Array(24),r=new qt;r.setIndex(new se(n,1)),r.setAttribute("position",new se(i,3)),super(r,new He({color:e,toneMapped:!1})),this.object=t,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(){if(this.object!==void 0&&Gc.setFromObject(this.object),Gc.isEmpty())return;let t=Gc.min,e=Gc.max,n=this.geometry.attributes.position,i=n.array;i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=t.x,i[4]=e.y,i[5]=e.z,i[6]=t.x,i[7]=t.y,i[8]=e.z,i[9]=e.x,i[10]=t.y,i[11]=e.z,i[12]=e.x,i[13]=e.y,i[14]=t.z,i[15]=t.x,i[16]=e.y,i[17]=t.z,i[18]=t.x,i[19]=t.y,i[20]=t.z,i[21]=e.x,i[22]=t.y,i[23]=t.z,n.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(t){return this.object=t,this.update(),this}copy(t,e){return super.copy(t,e),this.object=t.object,this}dispose(){this.geometry.dispose(),this.material.dispose()}},Wh=class extends Mn{constructor(t,e=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],r=new qt;r.setIndex(new se(n,1)),r.setAttribute("position",new At(i,3)),super(r,new He({color:e,toneMapped:!1})),this.box=t,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(t){let e=this.box;e.isEmpty()||(e.getCenter(this.position),e.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(t))}dispose(){this.geometry.dispose(),this.material.dispose()}},Xh=class extends kn{constructor(t,e=1,n=16776960){let i=n,r=[1,-1,0,-1,1,0,-1,-1,0,1,1,0,-1,1,0,-1,-1,0,1,-1,0,1,1,0],o=new qt;o.setAttribute("position",new At(r,3)),o.computeBoundingSphere(),super(o,new He({color:i,toneMapped:!1})),this.type="PlaneHelper",this.plane=t,this.size=e;let a=[1,1,0,-1,1,0,-1,-1,0,1,1,0,-1,-1,0,1,-1,0],l=new qt;l.setAttribute("position",new At(a,3)),l.computeBoundingSphere(),this.add(new fe(l,new _n({color:i,opacity:.2,transparent:!0,depthWrite:!1,toneMapped:!1})))}updateMatrixWorld(t){this.position.set(0,0,0),this.scale.set(.5*this.size,.5*this.size,1),this.lookAt(this.plane.normal),this.translateZ(-this.plane.constant),super.updateMatrixWorld(t)}dispose(){this.geometry.dispose(),this.material.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}},bm=new P,Hc,vf,qh=class extends oe{constructor(t=new P(0,0,1),e=new P(0,0,0),n=1,i=16776960,r=n*.2,o=r*.2){super(),this.type="ArrowHelper",Hc===void 0&&(Hc=new qt,Hc.setAttribute("position",new At([0,0,0,0,1,0],3)),vf=new Fr(.5,1,5,1),vf.translate(0,-.5,0)),this.position.copy(e),this.line=new kn(Hc,new He({color:i,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new fe(vf,new _n({color:i,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(t),this.setLength(n,r,o)}setDirection(t){if(t.y>.99999)this.quaternion.set(0,0,0,1);else if(t.y<-.99999)this.quaternion.set(1,0,0,0);else{bm.set(t.z,0,-t.x).normalize();let e=Math.acos(t.y);this.quaternion.setFromAxisAngle(bm,e)}}setLength(t,e=t*.2,n=e*.2){this.line.scale.set(1,Math.max(1e-4,t-e),1),this.line.updateMatrix(),this.cone.scale.set(n,e,n),this.cone.position.y=t,this.cone.updateMatrix()}setColor(t){this.line.material.color.set(t),this.cone.material.color.set(t)}copy(t){return super.copy(t,!1),this.line.copy(t.line),this.cone.copy(t.cone),this}dispose(){this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}},Yh=class extends Mn{constructor(t=1){let e=[0,0,0,t,0,0,0,0,0,0,t,0,0,0,0,0,0,t],n=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],i=new qt;i.setAttribute("position",new At(e,3)),i.setAttribute("color",new At(n,3));let r=new He({vertexColors:!0,toneMapped:!1});super(i,r),this.type="AxesHelper"}setColors(t,e,n){let i=new gt,r=this.geometry.attributes.color.array;return i.set(t),i.toArray(r,0),i.toArray(r,3),i.set(e),i.toArray(r,6),i.toArray(r,9),i.set(n),i.toArray(r,12),i.toArray(r,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}},Zh=class{constructor(){this.type="ShapePath",this.color=new gt,this.subPaths=[],this.currentPath=null}moveTo(t,e){return this.currentPath=new Rs,this.subPaths.push(this.currentPath),this.currentPath.moveTo(t,e),this}lineTo(t,e){return this.currentPath.lineTo(t,e),this}quadraticCurveTo(t,e,n,i){return this.currentPath.quadraticCurveTo(t,e,n,i),this}bezierCurveTo(t,e,n,i,r,o){return this.currentPath.bezierCurveTo(t,e,n,i,r,o),this}splineThru(t){return this.currentPath.splineThru(t),this}toShapes(t){function e(p){let v=[];for(let y=0,_=p.length;y<_;y++){let M=p[y],w=new Zn;w.curves=M.curves,v.push(w)}return v}function n(p,v){let y=v.length,_=!1;for(let M=y-1,w=0;w<y;M=w++){let T=v[M],E=v[w],S=E.x-T.x,b=E.y-T.y;if(Math.abs(b)>Number.EPSILON){if(b<0&&(T=v[w],S=-S,E=v[M],b=-b),p.y<T.y||p.y>E.y)continue;if(p.y===T.y){if(p.x===T.x)return!0}else{let R=b*(p.x-T.x)-S*(p.y-T.y);if(R===0)return!0;if(R<0)continue;_=!_}}else{if(p.y!==T.y)continue;if(E.x<=p.x&&p.x<=T.x||T.x<=p.x&&p.x<=E.x)return!0}}return _}let i=En.isClockWise,r=this.subPaths;if(r.length===0)return[];let o,a,l,c=[];if(r.length===1)return a=r[0],l=new Zn,l.curves=a.curves,c.push(l),c;let h=!i(r[0].getPoints());h=t?!h:h;let u=[],f=[],d=[],m=0,x;f[m]=void 0,d[m]=[];for(let p=0,v=r.length;p<v;p++)a=r[p],x=a.getPoints(),o=i(x),o=t?!o:o,o?(!h&&f[m]&&m++,f[m]={s:new Zn,p:x},f[m].s.curves=a.curves,h&&m++,d[m]=[]):d[m].push({h:a,p:x[0]});if(!f[0])return e(r);if(f.length>1){let p=!1,v=0;for(let y=0,_=f.length;y<_;y++)u[y]=[];for(let y=0,_=f.length;y<_;y++){let M=d[y];for(let w=0;w<M.length;w++){let T=M[w],E=!0;for(let S=0;S<f.length;S++)n(T.p,f[S].p)&&(y!==S&&v++,E?(E=!1,u[S].push(T)):p=!0);E&&u[y].push(T)}}v>0&&p===!1&&(d=u)}let g;for(let p=0,v=f.length;p<v;p++){l=f[p].s,c.push(l),g=d[p];for(let y=0,_=g.length;y<_;y++)l.holes.push(g[y].h)}return c}},$h=class extends yn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){if(t===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function pv(s,t){let e=s.image&&s.image.width?s.image.width/s.image.height:1;return e>t?(s.repeat.x=1,s.repeat.y=e/t,s.offset.x=0,s.offset.y=(1-s.repeat.y)/2):(s.repeat.x=t/e,s.repeat.y=1,s.offset.x=(1-s.repeat.x)/2,s.offset.y=0),s}function mv(s,t){let e=s.image&&s.image.width?s.image.width/s.image.height:1;return e>t?(s.repeat.x=t/e,s.repeat.y=1,s.offset.x=(1-s.repeat.x)/2,s.offset.y=0):(s.repeat.x=1,s.repeat.y=e/t,s.offset.x=0,s.offset.y=(1-s.repeat.y)/2),s}function gv(s){return s.repeat.x=1,s.repeat.y=1,s.offset.x=0,s.offset.y=0,s}function du(s,t,e,n){let i=xv(n);switch(e){case au:return s*t;case ol:return s*t/i.components*i.byteLength;case eo:return s*t/i.components*i.byteLength;case cu:return s*t*2/i.components*i.byteLength;case al:return s*t*2/i.components*i.byteLength;case lu:return s*t*3/i.components*i.byteLength;case Ke:return s*t*4/i.components*i.byteLength;case ll:return s*t*4/i.components*i.byteLength;case no:case io:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case so:case ro:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case hl:case fl:return Math.max(s,16)*Math.max(t,8)/4;case cl:case ul:return Math.max(s,8)*Math.max(t,8)/2;case dl:case pl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case ml:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case gl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case xl:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case yl:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case vl:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case _l:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Ml:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case bl:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Sl:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case wl:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Tl:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Al:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case El:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Cl:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Rl:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Il:case Pl:case Dl:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Ll:case Ul:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Fl:case Nl:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function xv(s){switch(s){case Rn:case iu:return{byteLength:1,components:1};case Fs:case su:case Ns:return{byteLength:2,components:1};case sl:case rl:return{byteLength:2,components:4};case ni:case il:case sn:return{byteLength:4,components:1};case ru:case ou:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}var Jh=class{static contain(t,e){return pv(t,e)}static cover(t,e){return mv(t,e)}static fill(t){return gv(t)}static getByteLength(t,e,n,i){return du(t,e,n,i)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function G0(){let s=null,t=!1,e=null,n=null;function i(r,o){e(r,o),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function yv(s){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=s.createBuffer();s.bindBuffer(l,f),s.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=s.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=s.SHORT;else if(c instanceof Uint32Array)d=s.UNSIGNED_INT;else if(c instanceof Int32Array)d=s.INT;else if(c instanceof Int8Array)d=s.BYTE;else if(c instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(s.bindBuffer(c,a),u.length===0)s.bufferSubData(c,0,h);else{u.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<u.length;d++){let m=u[f],x=u[d];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,m=u.length;d<m;d++){let x=u[d];s.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(s.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}var vv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_v=`#ifdef USE_ALPHAHASH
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
#endif`,Mv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,bv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Sv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,wv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Tv=`#ifdef USE_AOMAP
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
#endif`,Av=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ev=`#ifdef USE_BATCHING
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
#endif`,Cv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Rv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Iv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Pv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Dv=`#ifdef USE_IRIDESCENCE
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
#endif`,Lv=`#ifdef USE_BUMPMAP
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
#endif`,Uv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Fv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Nv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ov=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Bv=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,kv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,zv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Vv=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Gv=`#define PI 3.141592653589793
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
} // validated`,Hv=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Wv=`vec3 transformedNormal = objectNormal;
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
#endif`,Xv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,qv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Yv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Zv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$v="gl_FragColor = linearToOutputTexel( gl_FragColor );",Jv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Kv=`#ifdef USE_ENVMAP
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
#endif`,jv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Qv=`#ifdef USE_ENVMAP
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
#endif`,t_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,e_=`#ifdef USE_ENVMAP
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
#endif`,n_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,i_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,s_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,r_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,o_=`#ifdef USE_GRADIENTMAP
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
}`,a_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,l_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,c_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,h_=`uniform bool receiveShadow;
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
#endif`,u_=`#ifdef USE_ENVMAP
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
#endif`,f_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,d_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,p_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,m_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,g_=`PhysicalMaterial material;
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
#endif`,x_=`struct PhysicalMaterial {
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
}`,y_=`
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
#endif`,v_=`#if defined( RE_IndirectDiffuse )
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
#endif`,__=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,M_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,b_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,S_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,w_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,T_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,A_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,E_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,C_=`#if defined( USE_POINTS_UV )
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
#endif`,R_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,I_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,P_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,D_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,L_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,U_=`#ifdef USE_MORPHTARGETS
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
#endif`,F_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,N_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,O_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,B_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,k_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,z_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,V_=`#ifdef USE_NORMALMAP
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
#endif`,G_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,H_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,W_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,X_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,q_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Y_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Z_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,J_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,K_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,j_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Q_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,t1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,e1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,n1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,i1=`float getShadowMask() {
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
}`,s1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,r1=`#ifdef USE_SKINNING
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
#endif`,o1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,a1=`#ifdef USE_SKINNING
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
#endif`,l1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,c1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,h1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,u1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,f1=`#ifdef USE_TRANSMISSION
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
#endif`,d1=`#ifdef USE_TRANSMISSION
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
#endif`,p1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,m1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,g1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,x1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,y1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,v1=`uniform sampler2D t2D;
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
}`,_1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,M1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,b1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,S1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,w1=`#include <common>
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
}`,T1=`#if DEPTH_PACKING == 3200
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
}`,A1=`#define DISTANCE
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
}`,E1=`#define DISTANCE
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
}`,C1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,R1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,I1=`uniform float scale;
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
}`,P1=`uniform vec3 diffuse;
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
}`,D1=`#include <common>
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
}`,L1=`uniform vec3 diffuse;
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
}`,U1=`#define LAMBERT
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
}`,F1=`#define LAMBERT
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
}`,N1=`#define MATCAP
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
}`,O1=`#define MATCAP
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
}`,B1=`#define NORMAL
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
}`,k1=`#define NORMAL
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
}`,z1=`#define PHONG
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
}`,V1=`#define PHONG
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
}`,G1=`#define STANDARD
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
}`,H1=`#define STANDARD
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
}`,W1=`#define TOON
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
}`,X1=`#define TOON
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
}`,q1=`uniform float size;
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
}`,Y1=`uniform vec3 diffuse;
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
}`,Z1=`#include <common>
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
}`,$1=`uniform vec3 color;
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
}`,J1=`uniform float rotation;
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
}`,K1=`uniform vec3 diffuse;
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
}`,jt={alphahash_fragment:vv,alphahash_pars_fragment:_v,alphamap_fragment:Mv,alphamap_pars_fragment:bv,alphatest_fragment:Sv,alphatest_pars_fragment:wv,aomap_fragment:Tv,aomap_pars_fragment:Av,batching_pars_vertex:Ev,batching_vertex:Cv,begin_vertex:Rv,beginnormal_vertex:Iv,bsdfs:Pv,iridescence_fragment:Dv,bumpmap_pars_fragment:Lv,clipping_planes_fragment:Uv,clipping_planes_pars_fragment:Fv,clipping_planes_pars_vertex:Nv,clipping_planes_vertex:Ov,color_fragment:Bv,color_pars_fragment:kv,color_pars_vertex:zv,color_vertex:Vv,common:Gv,cube_uv_reflection_fragment:Hv,defaultnormal_vertex:Wv,displacementmap_pars_vertex:Xv,displacementmap_vertex:qv,emissivemap_fragment:Yv,emissivemap_pars_fragment:Zv,colorspace_fragment:$v,colorspace_pars_fragment:Jv,envmap_fragment:Kv,envmap_common_pars_fragment:jv,envmap_pars_fragment:Qv,envmap_pars_vertex:t_,envmap_physical_pars_fragment:u_,envmap_vertex:e_,fog_vertex:n_,fog_pars_vertex:i_,fog_fragment:s_,fog_pars_fragment:r_,gradientmap_pars_fragment:o_,lightmap_pars_fragment:a_,lights_lambert_fragment:l_,lights_lambert_pars_fragment:c_,lights_pars_begin:h_,lights_toon_fragment:f_,lights_toon_pars_fragment:d_,lights_phong_fragment:p_,lights_phong_pars_fragment:m_,lights_physical_fragment:g_,lights_physical_pars_fragment:x_,lights_fragment_begin:y_,lights_fragment_maps:v_,lights_fragment_end:__,logdepthbuf_fragment:M_,logdepthbuf_pars_fragment:b_,logdepthbuf_pars_vertex:S_,logdepthbuf_vertex:w_,map_fragment:T_,map_pars_fragment:A_,map_particle_fragment:E_,map_particle_pars_fragment:C_,metalnessmap_fragment:R_,metalnessmap_pars_fragment:I_,morphinstance_vertex:P_,morphcolor_vertex:D_,morphnormal_vertex:L_,morphtarget_pars_vertex:U_,morphtarget_vertex:F_,normal_fragment_begin:N_,normal_fragment_maps:O_,normal_pars_fragment:B_,normal_pars_vertex:k_,normal_vertex:z_,normalmap_pars_fragment:V_,clearcoat_normal_fragment_begin:G_,clearcoat_normal_fragment_maps:H_,clearcoat_pars_fragment:W_,iridescence_pars_fragment:X_,opaque_fragment:q_,packing:Y_,premultiplied_alpha_fragment:Z_,project_vertex:$_,dithering_fragment:J_,dithering_pars_fragment:K_,roughnessmap_fragment:j_,roughnessmap_pars_fragment:Q_,shadowmap_pars_fragment:t1,shadowmap_pars_vertex:e1,shadowmap_vertex:n1,shadowmask_pars_fragment:i1,skinbase_vertex:s1,skinning_pars_vertex:r1,skinning_vertex:o1,skinnormal_vertex:a1,specularmap_fragment:l1,specularmap_pars_fragment:c1,tonemapping_fragment:h1,tonemapping_pars_fragment:u1,transmission_fragment:f1,transmission_pars_fragment:d1,uv_pars_fragment:p1,uv_pars_vertex:m1,uv_vertex:g1,worldpos_vertex:x1,background_vert:y1,background_frag:v1,backgroundCube_vert:_1,backgroundCube_frag:M1,cube_vert:b1,cube_frag:S1,depth_vert:w1,depth_frag:T1,distanceRGBA_vert:A1,distanceRGBA_frag:E1,equirect_vert:C1,equirect_frag:R1,linedashed_vert:I1,linedashed_frag:P1,meshbasic_vert:D1,meshbasic_frag:L1,meshlambert_vert:U1,meshlambert_frag:F1,meshmatcap_vert:N1,meshmatcap_frag:O1,meshnormal_vert:B1,meshnormal_frag:k1,meshphong_vert:z1,meshphong_frag:V1,meshphysical_vert:G1,meshphysical_frag:H1,meshtoon_vert:W1,meshtoon_frag:X1,points_vert:q1,points_frag:Y1,shadow_vert:Z1,shadow_frag:$1,sprite_vert:J1,sprite_frag:K1},Tt={common:{diffuse:{value:new gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new gt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new gt(16777215)},opacity:{value:1},center:{value:new ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},Gn={basic:{uniforms:je([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.fog]),vertexShader:jt.meshbasic_vert,fragmentShader:jt.meshbasic_frag},lambert:{uniforms:je([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new gt(0)}}]),vertexShader:jt.meshlambert_vert,fragmentShader:jt.meshlambert_frag},phong:{uniforms:je([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new gt(0)},specular:{value:new gt(1118481)},shininess:{value:30}}]),vertexShader:jt.meshphong_vert,fragmentShader:jt.meshphong_frag},standard:{uniforms:je([Tt.common,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.roughnessmap,Tt.metalnessmap,Tt.fog,Tt.lights,{emissive:{value:new gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag},toon:{uniforms:je([Tt.common,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.gradientmap,Tt.fog,Tt.lights,{emissive:{value:new gt(0)}}]),vertexShader:jt.meshtoon_vert,fragmentShader:jt.meshtoon_frag},matcap:{uniforms:je([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,{matcap:{value:null}}]),vertexShader:jt.meshmatcap_vert,fragmentShader:jt.meshmatcap_frag},points:{uniforms:je([Tt.points,Tt.fog]),vertexShader:jt.points_vert,fragmentShader:jt.points_frag},dashed:{uniforms:je([Tt.common,Tt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:jt.linedashed_vert,fragmentShader:jt.linedashed_frag},depth:{uniforms:je([Tt.common,Tt.displacementmap]),vertexShader:jt.depth_vert,fragmentShader:jt.depth_frag},normal:{uniforms:je([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,{opacity:{value:1}}]),vertexShader:jt.meshnormal_vert,fragmentShader:jt.meshnormal_frag},sprite:{uniforms:je([Tt.sprite,Tt.fog]),vertexShader:jt.sprite_vert,fragmentShader:jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:jt.background_vert,fragmentShader:jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:jt.backgroundCube_vert,fragmentShader:jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:jt.cube_vert,fragmentShader:jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:jt.equirect_vert,fragmentShader:jt.equirect_frag},distanceRGBA:{uniforms:je([Tt.common,Tt.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:jt.distanceRGBA_vert,fragmentShader:jt.distanceRGBA_frag},shadow:{uniforms:je([Tt.lights,Tt.fog,{color:{value:new gt(0)},opacity:{value:1}}]),vertexShader:jt.shadow_vert,fragmentShader:jt.shadow_frag}};Gn.physical={uniforms:je([Gn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new gt(0)},specularColor:{value:new gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag};var pu={r:0,b:0,g:0},zs=new un,j1=new Gt;function Q1(s,t,e,n,i,r,o){let a=new gt(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function m(y){let _=y.isScene===!0?y.background:null;return _&&_.isTexture&&(_=(y.backgroundBlurriness>0?e:t).get(_)),_}function x(y){let _=!1,M=m(y);M===null?p(a,l):M&&M.isColor&&(p(M,1),_=!0);let w=s.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(y,_){let M=m(_);M&&(M.isCubeTexture||M.mapping===Ls)?(h===void 0&&(h=new fe(new ki(1,1,1),new Ne({name:"BackgroundCubeMaterial",uniforms:ks(Gn.backgroundCube.uniforms),vertexShader:Gn.backgroundCube.vertexShader,fragmentShader:Gn.backgroundCube.fragmentShader,side:Se,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,T,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),zs.copy(_.backgroundRotation),zs.x*=-1,zs.y*=-1,zs.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(zs.y*=-1,zs.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(j1.makeRotationFromEuler(zs)),h.material.toneMapped=ne.getTransfer(M.colorSpace)!==ue,(u!==M||f!==M.version||d!==s.toneMapping)&&(h.material.needsUpdate=!0,u=M,f=M.version,d=s.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new fe(new Ps(2,2),new Ne({name:"BackgroundMaterial",uniforms:ks(Gn.background.uniforms),vertexShader:Gn.background.vertexShader,fragmentShader:Gn.background.fragmentShader,side:$n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=ne.getTransfer(M.colorSpace)!==ue,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||f!==M.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,u=M,f=M.version,d=s.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,_){y.getRGB(pu,Ad(s)),n.buffers.color.setClear(pu.r,pu.g,pu.b,_,o)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,_=1){a.set(y),l=_,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(a,l)},render:x,addToRenderList:g,dispose:v}}function tM(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null),r=i,o=!1;function a(b,R,L,O,V){let k=!1,N=u(O,L,R);r!==N&&(r=N,c(r.object)),k=d(b,O,L,V),k&&m(b,O,L,V),V!==null&&t.update(V,s.ELEMENT_ARRAY_BUFFER),(k||o)&&(o=!1,_(b,R,L,O),V!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return s.createVertexArray()}function c(b){return s.bindVertexArray(b)}function h(b){return s.deleteVertexArray(b)}function u(b,R,L){let O=L.wireframe===!0,V=n[b.id];V===void 0&&(V={},n[b.id]=V);let k=V[R.id];k===void 0&&(k={},V[R.id]=k);let N=k[O];return N===void 0&&(N=f(l()),k[O]=N),N}function f(b){let R=[],L=[],O=[];for(let V=0;V<e;V++)R[V]=0,L[V]=0,O[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:L,attributeDivisors:O,object:b,attributes:{},index:null}}function d(b,R,L,O){let V=r.attributes,k=R.attributes,N=0,G=L.getAttributes();for(let B in G)if(G[B].location>=0){let at=V[B],j=k[B];if(j===void 0&&(B==="instanceMatrix"&&b.instanceMatrix&&(j=b.instanceMatrix),B==="instanceColor"&&b.instanceColor&&(j=b.instanceColor)),at===void 0||at.attribute!==j||j&&at.data!==j.data)return!0;N++}return r.attributesNum!==N||r.index!==O}function m(b,R,L,O){let V={},k=R.attributes,N=0,G=L.getAttributes();for(let B in G)if(G[B].location>=0){let at=k[B];at===void 0&&(B==="instanceMatrix"&&b.instanceMatrix&&(at=b.instanceMatrix),B==="instanceColor"&&b.instanceColor&&(at=b.instanceColor));let j={};j.attribute=at,at&&at.data&&(j.data=at.data),V[B]=j,N++}r.attributes=V,r.attributesNum=N,r.index=O}function x(){let b=r.newAttributes;for(let R=0,L=b.length;R<L;R++)b[R]=0}function g(b){p(b,0)}function p(b,R){let L=r.newAttributes,O=r.enabledAttributes,V=r.attributeDivisors;L[b]=1,O[b]===0&&(s.enableVertexAttribArray(b),O[b]=1),V[b]!==R&&(s.vertexAttribDivisor(b,R),V[b]=R)}function v(){let b=r.newAttributes,R=r.enabledAttributes;for(let L=0,O=R.length;L<O;L++)R[L]!==b[L]&&(s.disableVertexAttribArray(L),R[L]=0)}function y(b,R,L,O,V,k,N){N===!0?s.vertexAttribIPointer(b,R,L,V,k):s.vertexAttribPointer(b,R,L,O,V,k)}function _(b,R,L,O){x();let V=O.attributes,k=L.getAttributes(),N=R.defaultAttributeValues;for(let G in k){let B=k[G];if(B.location>=0){let K=V[G];if(K===void 0&&(G==="instanceMatrix"&&b.instanceMatrix&&(K=b.instanceMatrix),G==="instanceColor"&&b.instanceColor&&(K=b.instanceColor)),K!==void 0){let at=K.normalized,j=K.itemSize,ct=t.get(K);if(ct===void 0)continue;let mt=ct.buffer,Q=ct.type,tt=ct.bytesPerElement,U=Q===s.INT||Q===s.UNSIGNED_INT||K.gpuType===il;if(K.isInterleavedBufferAttribute){let F=K.data,$=F.stride,Y=K.offset;if(F.isInstancedInterleavedBuffer){for(let rt=0;rt<B.locationSize;rt++)p(B.location+rt,F.meshPerAttribute);b.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=F.meshPerAttribute*F.count)}else for(let rt=0;rt<B.locationSize;rt++)g(B.location+rt);s.bindBuffer(s.ARRAY_BUFFER,mt);for(let rt=0;rt<B.locationSize;rt++)y(B.location+rt,j/B.locationSize,Q,at,$*tt,(Y+j/B.locationSize*rt)*tt,U)}else{if(K.isInstancedBufferAttribute){for(let F=0;F<B.locationSize;F++)p(B.location+F,K.meshPerAttribute);b.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let F=0;F<B.locationSize;F++)g(B.location+F);s.bindBuffer(s.ARRAY_BUFFER,mt);for(let F=0;F<B.locationSize;F++)y(B.location+F,j/B.locationSize,Q,at,j*tt,j/B.locationSize*F*tt,U)}}else if(N!==void 0){let at=N[G];if(at!==void 0)switch(at.length){case 2:s.vertexAttrib2fv(B.location,at);break;case 3:s.vertexAttrib3fv(B.location,at);break;case 4:s.vertexAttrib4fv(B.location,at);break;default:s.vertexAttrib1fv(B.location,at)}}}}v()}function M(){E();for(let b in n){let R=n[b];for(let L in R){let O=R[L];for(let V in O)h(O[V].object),delete O[V];delete R[L]}delete n[b]}}function w(b){if(n[b.id]===void 0)return;let R=n[b.id];for(let L in R){let O=R[L];for(let V in O)h(O[V].object),delete O[V];delete R[L]}delete n[b.id]}function T(b){for(let R in n){let L=n[R];if(L[b.id]===void 0)continue;let O=L[b.id];for(let V in O)h(O[V].object),delete O[V];delete L[b.id]}}function E(){S(),o=!0,r!==i&&(r=i,c(r.object))}function S(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:E,resetDefaultState:S,dispose:M,releaseStatesOfGeometry:w,releaseStatesOfProgram:T,initAttributes:x,enableAttribute:g,disableUnusedAttributes:v}}function eM(s,t,e){let n;function i(c){n=c}function r(c,h){s.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(s.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let m=0;m<u;m++)d+=h[m];e.update(d,n,1)}function l(c,h,u,f){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<c.length;m++)o(c[m],h[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let m=0;for(let x=0;x<u;x++)m+=h[x]*f[x];e.update(m,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function nM(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let T=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(T){return!(T!==Ke&&n.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let E=T===Ns&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==Rn&&n.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==sn&&!E)}function l(T){if(T==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),y=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),M=m>0,w=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:M,maxSamples:w}}function iM(s){let t=this,e=null,n=0,i=!1,r=!1,o=new Fn,a=new Zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let m=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,p=s.get(u);if(!i||m===null||m.length===0||r&&!g)r?h(null):c();else{let v=r?0:n,y=v*4,_=p.clippingState||null;l.value=_,_=h(m,f,y,d);for(let M=0;M!==y;++M)_[M]=e[M];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,m){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=l.value,m!==!0||g===null){let p=d+x*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(g===null||g.length<p)&&(g=new Float32Array(p));for(let y=0,_=d;y!==x;++y,_+=4)o.copy(u[y]).applyMatrix4(v,a),o.normal.toArray(g,_),g[_+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function sM(s){let t=new WeakMap;function e(o,a){return a===jr?o.mapping=ei:a===Qr&&(o.mapping=bi),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===jr||a===Qr)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new zo(l.height);return c.fromEquirectangularTexture(s,o),t.set(o,c),o.addEventListener("dispose",i),e(c.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var lo=4,v0=[.125,.215,.35,.446,.526,.582],Hs=20,Ld=new Ds,_0=new gt,Ud=null,Fd=0,Nd=0,Od=!1,Gs=(1+Math.sqrt(5))/2,ao=1/Gs,M0=[new P(-Gs,ao,0),new P(Gs,ao,0),new P(-ao,0,Gs),new P(ao,0,Gs),new P(0,Gs,-ao),new P(0,Gs,ao),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],rM=new P,kl=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100,r={}){let{size:o=256,position:a=rM}=r;Ud=this._renderer.getRenderTarget(),Fd=this._renderer.getActiveCubeFace(),Nd=this._renderer.getActiveMipmapLevel(),Od=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,i,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=w0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=S0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ud,Fd,Nd),this._renderer.xr.enabled=Od,t.scissorTest=!1,mu(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ei||t.mapping===bi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ud=this._renderer.getRenderTarget(),Fd=this._renderer.getActiveCubeFace(),Nd=this._renderer.getActiveMipmapLevel(),Od=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:pe,minFilter:pe,generateMipmaps:!1,type:Ns,format:Ke,colorSpace:Bi,depthBuffer:!1},i=b0(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=b0(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=oM(r)),this._blurMaterial=aM(r,t,e)}return i}_compileMaterial(t){let e=new fe(this._lodPlanes[0],t);this._renderer.compile(e,Ld)}_sceneToCubeUV(t,e,n,i,r){let l=new Ce(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(_0),u.toneMapping=ti,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null));let x=new _n({name:"PMREM.Background",side:Se,depthWrite:!1,depthTest:!1}),g=new fe(new ki,x),p=!1,v=t.background;v?v.isColor&&(x.color.copy(v),t.background=null,p=!0):(x.color.copy(_0),p=!0);for(let y=0;y<6;y++){let _=y%3;_===0?(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[y],r.y,r.z)):_===1?(l.up.set(0,0,c[y]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[y],r.z)):(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[y]));let M=this._cubeSize;mu(i,_*M,y>2?M:0,M,M),u.setRenderTarget(i),p&&u.render(g,l),u.render(t,l)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=v}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===ei||t.mapping===bi;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=w0()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=S0());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new fe(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;mu(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Ld)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=M0[(i-r-1)%M0.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",r),this._halfBlur(o,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new fe(this._lodPlanes[i],c),f=c.uniforms,d=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Hs-1),x=r/m,g=isFinite(r)?1+Math.floor(h*x):Hs;g>Hs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Hs}`);let p=[],v=0;for(let T=0;T<Hs;++T){let E=T/x,S=Math.exp(-E*E/2);p.push(S),T===0?v+=S:T<g&&(v+=2*S)}for(let T=0;T<p.length;T++)p[T]=p[T]/v;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:y}=this;f.dTheta.value=m,f.mipInt.value=y-n;let _=this._sizeLods[i],M=3*_*(i>y-lo?i-y+lo:0),w=4*(this._cubeSize-_);mu(e,M,w,3*_,2*_),l.setRenderTarget(e),l.render(u,Ld)}};function oM(s){let t=[],e=[],n=[],i=s,r=s-lo+1+v0.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);e.push(a);let l=1/a;o>s-lo?l=v0[o-s+lo-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,m=6,x=3,g=2,p=1,v=new Float32Array(x*m*d),y=new Float32Array(g*m*d),_=new Float32Array(p*m*d);for(let w=0;w<d;w++){let T=w%3*2/3-1,E=w>2?0:-1,S=[T,E,0,T+2/3,E,0,T+2/3,E+1,0,T,E,0,T+2/3,E+1,0,T,E+1,0];v.set(S,x*m*w),y.set(f,g*m*w);let b=[w,w,w,w,w,w];_.set(b,p*m*w)}let M=new qt;M.setAttribute("position",new se(v,x)),M.setAttribute("uv",new se(y,g)),M.setAttribute("faceIndex",new se(_,p)),t.push(M),i>lo&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function b0(s,t,e){let n=new vn(s,t,e);return n.texture.mapping=Ls,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function mu(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function aM(s,t,e){let n=new Float32Array(Hs),i=new P(0,1,0);return new Ne({name:"SphericalGaussianBlur",defines:{n:Hs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Yd(),fragmentShader:`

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
		`,blending:Qn,depthTest:!1,depthWrite:!1})}function S0(){return new Ne({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Yd(),fragmentShader:`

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
		`,blending:Qn,depthTest:!1,depthWrite:!1})}function w0(){return new Ne({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Yd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Qn,depthTest:!1,depthWrite:!1})}function Yd(){return`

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
	`}function lM(s){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===jr||l===Qr,h=l===ei||l===bi;if(c||h){let u=t.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new kl(s)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&i(d)?(e===null&&(e=new kl(s)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function i(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function cM(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&wr("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function hM(s,t,e,n){let i={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let m in f.attributes)t.remove(f.attributes[m]);f.removeEventListener("dispose",o),delete i[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,e.memory.geometries++),f}function l(u){let f=u.attributes;for(let d in f)t.update(f[d],s.ARRAY_BUFFER)}function c(u){let f=[],d=u.index,m=u.attributes.position,x=0;if(d!==null){let v=d.array;x=d.version;for(let y=0,_=v.length;y<_;y+=3){let M=v[y+0],w=v[y+1],T=v[y+2];f.push(M,w,w,T,T,M)}}else if(m!==void 0){let v=m.array;x=m.version;for(let y=0,_=v.length/3-1;y<_;y+=3){let M=y+0,w=y+1,T=y+2;f.push(M,w,w,T,T,M)}}else return;let g=new(wd(f)?Er:Ar)(f,1);g.version=x;let p=r.get(u);p&&t.remove(p),r.set(u,g)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function uM(s,t,e){let n;function i(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){s.drawElements(n,d,r,f*o),e.update(d,n,1)}function c(f,d,m){m!==0&&(s.drawElementsInstanced(n,d,r,f*o,m),e.update(d,n,m))}function h(f,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];e.update(g,n,1)}function u(f,d,m,x){if(m===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,x,0,m);let p=0;for(let v=0;v<m;v++)p+=d[v]*x[v];e.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function fM(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function dM(s,t,e){let n=new WeakMap,i=new ie;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let S=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",S)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],y=0;d===!0&&(y=1),m===!0&&(y=2),x===!0&&(y=3);let _=a.attributes.position.count*y,M=1;_>t.maxTextureSize&&(M=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let w=new Float32Array(_*M*4*u),T=new _s(w,_,M,u);T.type=sn,T.needsUpdate=!0;let E=y*4;for(let b=0;b<u;b++){let R=g[b],L=p[b],O=v[b],V=_*M*4*b;for(let k=0;k<R.count;k++){let N=k*E;d===!0&&(i.fromBufferAttribute(R,k),w[V+N+0]=i.x,w[V+N+1]=i.y,w[V+N+2]=i.z,w[V+N+3]=0),m===!0&&(i.fromBufferAttribute(L,k),w[V+N+4]=i.x,w[V+N+5]=i.y,w[V+N+6]=i.z,w[V+N+7]=0),x===!0&&(i.fromBufferAttribute(O,k),w[V+N+8]=i.x,w[V+N+9]=i.y,w[V+N+10]=i.z,w[V+N+11]=O.itemSize===4?i.w:1)}}f={count:u,texture:T,size:new ut(_,M)},n.set(a,f),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let m=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(s,"morphTargetBaseInfluence",m),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function pM(s,t,e,n){let i=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(i.get(u)!==c&&(t.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;i.get(f)!==c&&(f.update(),i.set(f,c))}return u}function o(){i=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var H0=new Pe,T0=new Dr(1,1),W0=new _s,X0=new Ms,q0=new zi,A0=[],E0=[],C0=new Float32Array(16),R0=new Float32Array(9),I0=new Float32Array(4);function ho(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=A0[i];if(r===void 0&&(r=new Float32Array(i),A0[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function Be(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function ke(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function xu(s,t){let e=E0[t];e===void 0&&(e=new Int32Array(t),E0[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function mM(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function gM(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;s.uniform2fv(this.addr,t),ke(e,t)}}function xM(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Be(e,t))return;s.uniform3fv(this.addr,t),ke(e,t)}}function yM(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;s.uniform4fv(this.addr,t),ke(e,t)}}function vM(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Be(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),ke(e,t)}else{if(Be(e,n))return;I0.set(n),s.uniformMatrix2fv(this.addr,!1,I0),ke(e,n)}}function _M(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Be(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),ke(e,t)}else{if(Be(e,n))return;R0.set(n),s.uniformMatrix3fv(this.addr,!1,R0),ke(e,n)}}function MM(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Be(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),ke(e,t)}else{if(Be(e,n))return;C0.set(n),s.uniformMatrix4fv(this.addr,!1,C0),ke(e,n)}}function bM(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function SM(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;s.uniform2iv(this.addr,t),ke(e,t)}}function wM(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Be(e,t))return;s.uniform3iv(this.addr,t),ke(e,t)}}function TM(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;s.uniform4iv(this.addr,t),ke(e,t)}}function AM(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function EM(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;s.uniform2uiv(this.addr,t),ke(e,t)}}function CM(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Be(e,t))return;s.uniform3uiv(this.addr,t),ke(e,t)}}function RM(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;s.uniform4uiv(this.addr,t),ke(e,t)}}function IM(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(T0.compareFunction=uu,r=T0):r=H0,e.setTexture2D(t||r,i)}function PM(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||X0,i)}function DM(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||q0,i)}function LM(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||W0,i)}function UM(s){switch(s){case 5126:return mM;case 35664:return gM;case 35665:return xM;case 35666:return yM;case 35674:return vM;case 35675:return _M;case 35676:return MM;case 5124:case 35670:return bM;case 35667:case 35671:return SM;case 35668:case 35672:return wM;case 35669:case 35673:return TM;case 5125:return AM;case 36294:return EM;case 36295:return CM;case 36296:return RM;case 35678:case 36198:case 36298:case 36306:case 35682:return IM;case 35679:case 36299:case 36307:return PM;case 35680:case 36300:case 36308:case 36293:return DM;case 36289:case 36303:case 36311:case 36292:return LM}}function FM(s,t){s.uniform1fv(this.addr,t)}function NM(s,t){let e=ho(t,this.size,2);s.uniform2fv(this.addr,e)}function OM(s,t){let e=ho(t,this.size,3);s.uniform3fv(this.addr,e)}function BM(s,t){let e=ho(t,this.size,4);s.uniform4fv(this.addr,e)}function kM(s,t){let e=ho(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function zM(s,t){let e=ho(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function VM(s,t){let e=ho(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function GM(s,t){s.uniform1iv(this.addr,t)}function HM(s,t){s.uniform2iv(this.addr,t)}function WM(s,t){s.uniform3iv(this.addr,t)}function XM(s,t){s.uniform4iv(this.addr,t)}function qM(s,t){s.uniform1uiv(this.addr,t)}function YM(s,t){s.uniform2uiv(this.addr,t)}function ZM(s,t){s.uniform3uiv(this.addr,t)}function $M(s,t){s.uniform4uiv(this.addr,t)}function JM(s,t,e){let n=this.cache,i=t.length,r=xu(e,i);Be(n,r)||(s.uniform1iv(this.addr,r),ke(n,r));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||H0,r[o])}function KM(s,t,e){let n=this.cache,i=t.length,r=xu(e,i);Be(n,r)||(s.uniform1iv(this.addr,r),ke(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||X0,r[o])}function jM(s,t,e){let n=this.cache,i=t.length,r=xu(e,i);Be(n,r)||(s.uniform1iv(this.addr,r),ke(n,r));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||q0,r[o])}function QM(s,t,e){let n=this.cache,i=t.length,r=xu(e,i);Be(n,r)||(s.uniform1iv(this.addr,r),ke(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||W0,r[o])}function tb(s){switch(s){case 5126:return FM;case 35664:return NM;case 35665:return OM;case 35666:return BM;case 35674:return kM;case 35675:return zM;case 35676:return VM;case 5124:case 35670:return GM;case 35667:case 35671:return HM;case 35668:case 35672:return WM;case 35669:case 35673:return XM;case 5125:return qM;case 36294:return YM;case 36295:return ZM;case 36296:return $M;case 35678:case 36198:case 36298:case 36306:case 35682:return JM;case 35679:case 36299:case 36307:return KM;case 35680:case 36300:case 36308:case 36293:return jM;case 36289:case 36303:case 36311:case 36292:return QM}}var kd=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=UM(e.type)}},zd=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=tb(e.type)}},Vd=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(t,e[a.id],n)}}},Bd=/(\w+)(\])?(\[|\.)?/g;function P0(s,t){s.seq.push(t),s.map[t.id]=t}function eb(s,t,e){let n=s.name,i=n.length;for(Bd.lastIndex=0;;){let r=Bd.exec(n),o=Bd.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){P0(e,c===void 0?new kd(a,s,t):new zd(a,s,t));break}else{let u=e.map[a];u===void 0&&(u=new Vd(a),P0(e,u)),e=u}}}var co=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=t.getActiveUniform(e,i),o=t.getUniformLocation(e,r.name);eb(r,o,this)}}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function D0(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var nb=37297,ib=0;function sb(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var L0=new Zt;function rb(s){ne._getMatrix(L0,ne.workingColorSpace,s);let t=`mat3( ${L0.elements.map(e=>e.toFixed(4))} )`;switch(ne.getTransfer(s)){case Mr:return[t,"LinearTransferOETF"];case ue:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function U0(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+sb(s.getShaderSource(t),a)}else return r}function ob(s,t){let e=rb(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function ab(s,t){let e;switch(t){case nd:e="Linear";break;case id:e="Reinhard";break;case sd:e="Cineon";break;case rd:e="ACESFilmic";break;case ad:e="AgX";break;case ld:e="Neutral";break;case od:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var gu=new P;function lb(){ne.getLuminanceCoefficients(gu);let s=gu.x.toFixed(4),t=gu.y.toFixed(4),e=gu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function cb(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Bl).join(`
`)}function hb(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function ub(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function Bl(s){return s!==""}function F0(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function N0(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var fb=/^[ \t]*#include +<([\w\d./]+)>/gm;function Gd(s){return s.replace(fb,pb)}var db=new Map;function pb(s,t){let e=jt[t];if(e===void 0){let n=db.get(t);if(n!==void 0)e=jt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Gd(e)}var mb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function O0(s){return s.replace(mb,gb)}function gb(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function B0(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function xb(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===jh?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===Ff?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Vn&&(t="SHADOWMAP_TYPE_VSM"),t}function yb(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case ei:case bi:t="ENVMAP_TYPE_CUBE";break;case Ls:t="ENVMAP_TYPE_CUBE_UV";break}return t}function vb(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case bi:t="ENVMAP_MODE_REFRACTION";break}return t}function _b(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Kr:t="ENVMAP_BLENDING_MULTIPLY";break;case td:t="ENVMAP_BLENDING_MIX";break;case ed:t="ENVMAP_BLENDING_ADD";break}return t}function Mb(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function bb(s,t,e,n){let i=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=xb(e),c=yb(e),h=vb(e),u=_b(e),f=Mb(e),d=cb(e),m=hb(r),x=i.createProgram(),g,p,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Bl).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Bl).join(`
`),p.length>0&&(p+=`
`)):(g=[B0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Bl).join(`
`),p=[B0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ti?"#define TONE_MAPPING":"",e.toneMapping!==ti?jt.tonemapping_pars_fragment:"",e.toneMapping!==ti?ab("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",jt.colorspace_pars_fragment,ob("linearToOutputTexel",e.outputColorSpace),lb(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Bl).join(`
`)),o=Gd(o),o=F0(o,e),o=N0(o,e),a=Gd(a),a=F0(a,e),a=N0(a,e),o=O0(o),a=O0(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===fu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===fu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=v+g+o,_=v+p+a,M=D0(i,i.VERTEX_SHADER,y),w=D0(i,i.FRAGMENT_SHADER,_);i.attachShader(x,M),i.attachShader(x,w),e.index0AttributeName!==void 0?i.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function T(R){if(s.debug.checkShaderErrors){let L=i.getProgramInfoLog(x)||"",O=i.getShaderInfoLog(M)||"",V=i.getShaderInfoLog(w)||"",k=L.trim(),N=O.trim(),G=V.trim(),B=!0,K=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(B=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,x,M,w);else{let at=U0(i,M,"vertex"),j=U0(i,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+k+`
`+at+`
`+j)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(N===""||G==="")&&(K=!1);K&&(R.diagnostics={runnable:B,programLog:k,vertexShader:{log:N,prefix:g},fragmentShader:{log:G,prefix:p}})}i.deleteShader(M),i.deleteShader(w),E=new co(i,x),S=ub(i,x)}let E;this.getUniforms=function(){return E===void 0&&T(this),E};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=i.getProgramParameter(x,nb)),b},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ib++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=M,this.fragmentShader=w,this}var Sb=0,Hd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Wd(t),e.set(t,n)),n}},Wd=class{constructor(t){this.id=Sb++,this.code=t,this.usedTimes=0}};function wb(s,t,e,n,i,r,o){let a=new bs,l=new Hd,c=new Set,h=[],u=i.logarithmicDepthBuffer,f=i.vertexTextures,d=i.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return c.add(S),S===0?"uv":`uv${S}`}function g(S,b,R,L,O){let V=L.fog,k=O.geometry,N=S.isMeshStandardMaterial?L.environment:null,G=(S.isMeshStandardMaterial?e:t).get(S.envMap||N),B=G&&G.mapping===Ls?G.image.height:null,K=m[S.type];S.precision!==null&&(d=i.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));let at=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,j=at!==void 0?at.length:0,ct=0;k.morphAttributes.position!==void 0&&(ct=1),k.morphAttributes.normal!==void 0&&(ct=2),k.morphAttributes.color!==void 0&&(ct=3);let mt,Q,tt,U;if(K){let ce=Gn[K];mt=ce.vertexShader,Q=ce.fragmentShader}else mt=S.vertexShader,Q=S.fragmentShader,l.update(S),tt=l.getVertexShaderID(S),U=l.getFragmentShaderID(S);let F=s.getRenderTarget(),$=s.state.buffers.depth.getReversed(),Y=O.isInstancedMesh===!0,rt=O.isBatchedMesh===!0,dt=!!S.map,xt=!!S.matcap,D=!!G,it=!!S.aoMap,Z=!!S.lightMap,J=!!S.bumpMap,H=!!S.normalMap,lt=!!S.displacementMap,ht=!!S.emissiveMap,yt=!!S.metalnessMap,kt=!!S.roughnessMap,Nt=S.anisotropy>0,I=S.clearcoat>0,A=S.dispersion>0,W=S.iridescence>0,et=S.sheen>0,ft=S.transmission>0,ot=Nt&&!!S.anisotropyMap,It=I&&!!S.clearcoatMap,vt=I&&!!S.clearcoatNormalMap,Ut=I&&!!S.clearcoatRoughnessMap,Dt=W&&!!S.iridescenceMap,_t=W&&!!S.iridescenceThicknessMap,Rt=et&&!!S.sheenColorMap,Xt=et&&!!S.sheenRoughnessMap,Bt=!!S.specularMap,Et=!!S.specularColorMap,Kt=!!S.specularIntensityMap,z=ft&&!!S.transmissionMap,St=ft&&!!S.thicknessMap,wt=!!S.gradientMap,Lt=!!S.alphaMap,Mt=S.alphaTest>0,pt=!!S.alphaHash,Ot=!!S.extensions,$t=ti;S.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&($t=s.toneMapping);let xe={shaderID:K,shaderType:S.type,shaderName:S.name,vertexShader:mt,fragmentShader:Q,defines:S.defines,customVertexShaderID:tt,customFragmentShaderID:U,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:rt,batchingColor:rt&&O._colorsTexture!==null,instancing:Y,instancingColor:Y&&O.instanceColor!==null,instancingMorph:Y&&O.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:F===null?s.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:Bi,alphaToCoverage:!!S.alphaToCoverage,map:dt,matcap:xt,envMap:D,envMapMode:D&&G.mapping,envMapCubeUVHeight:B,aoMap:it,lightMap:Z,bumpMap:J,normalMap:H,displacementMap:f&&lt,emissiveMap:ht,normalMapObjectSpace:H&&S.normalMapType===md,normalMapTangentSpace:H&&S.normalMapType===Si,metalnessMap:yt,roughnessMap:kt,anisotropy:Nt,anisotropyMap:ot,clearcoat:I,clearcoatMap:It,clearcoatNormalMap:vt,clearcoatRoughnessMap:Ut,dispersion:A,iridescence:W,iridescenceMap:Dt,iridescenceThicknessMap:_t,sheen:et,sheenColorMap:Rt,sheenRoughnessMap:Xt,specularMap:Bt,specularColorMap:Et,specularIntensityMap:Kt,transmission:ft,transmissionMap:z,thicknessMap:St,gradientMap:wt,opaque:S.transparent===!1&&S.blending===Ni&&S.alphaToCoverage===!1,alphaMap:Lt,alphaTest:Mt,alphaHash:pt,combine:S.combine,mapUv:dt&&x(S.map.channel),aoMapUv:it&&x(S.aoMap.channel),lightMapUv:Z&&x(S.lightMap.channel),bumpMapUv:J&&x(S.bumpMap.channel),normalMapUv:H&&x(S.normalMap.channel),displacementMapUv:lt&&x(S.displacementMap.channel),emissiveMapUv:ht&&x(S.emissiveMap.channel),metalnessMapUv:yt&&x(S.metalnessMap.channel),roughnessMapUv:kt&&x(S.roughnessMap.channel),anisotropyMapUv:ot&&x(S.anisotropyMap.channel),clearcoatMapUv:It&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:vt&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ut&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Dt&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:_t&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:Rt&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:Xt&&x(S.sheenRoughnessMap.channel),specularMapUv:Bt&&x(S.specularMap.channel),specularColorMapUv:Et&&x(S.specularColorMap.channel),specularIntensityMapUv:Kt&&x(S.specularIntensityMap.channel),transmissionMapUv:z&&x(S.transmissionMap.channel),thicknessMapUv:St&&x(S.thicknessMap.channel),alphaMapUv:Lt&&x(S.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(H||Nt),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!k.attributes.uv&&(dt||Lt),fog:!!V,useFog:S.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:$,skinning:O.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:ct,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:s.shadowMap.enabled&&R.length>0,shadowMapType:s.shadowMap.type,toneMapping:$t,decodeVideoTexture:dt&&S.map.isVideoTexture===!0&&ne.getTransfer(S.map.colorSpace)===ue,decodeVideoTextureEmissive:ht&&S.emissiveMap.isVideoTexture===!0&&ne.getTransfer(S.emissiveMap.colorSpace)===ue,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===on,flipSided:S.side===Se,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Ot&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ot&&S.extensions.multiDraw===!0||rt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return xe.vertexUv1s=c.has(1),xe.vertexUv2s=c.has(2),xe.vertexUv3s=c.has(3),c.clear(),xe}function p(S){let b=[];if(S.shaderID?b.push(S.shaderID):(b.push(S.customVertexShaderID),b.push(S.customFragmentShaderID)),S.defines!==void 0)for(let R in S.defines)b.push(R),b.push(S.defines[R]);return S.isRawShaderMaterial===!1&&(v(b,S),y(b,S),b.push(s.outputColorSpace)),b.push(S.customProgramCacheKey),b.join()}function v(S,b){S.push(b.precision),S.push(b.outputColorSpace),S.push(b.envMapMode),S.push(b.envMapCubeUVHeight),S.push(b.mapUv),S.push(b.alphaMapUv),S.push(b.lightMapUv),S.push(b.aoMapUv),S.push(b.bumpMapUv),S.push(b.normalMapUv),S.push(b.displacementMapUv),S.push(b.emissiveMapUv),S.push(b.metalnessMapUv),S.push(b.roughnessMapUv),S.push(b.anisotropyMapUv),S.push(b.clearcoatMapUv),S.push(b.clearcoatNormalMapUv),S.push(b.clearcoatRoughnessMapUv),S.push(b.iridescenceMapUv),S.push(b.iridescenceThicknessMapUv),S.push(b.sheenColorMapUv),S.push(b.sheenRoughnessMapUv),S.push(b.specularMapUv),S.push(b.specularColorMapUv),S.push(b.specularIntensityMapUv),S.push(b.transmissionMapUv),S.push(b.thicknessMapUv),S.push(b.combine),S.push(b.fogExp2),S.push(b.sizeAttenuation),S.push(b.morphTargetsCount),S.push(b.morphAttributeCount),S.push(b.numDirLights),S.push(b.numPointLights),S.push(b.numSpotLights),S.push(b.numSpotLightMaps),S.push(b.numHemiLights),S.push(b.numRectAreaLights),S.push(b.numDirLightShadows),S.push(b.numPointLightShadows),S.push(b.numSpotLightShadows),S.push(b.numSpotLightShadowsWithMaps),S.push(b.numLightProbes),S.push(b.shadowMapType),S.push(b.toneMapping),S.push(b.numClippingPlanes),S.push(b.numClipIntersection),S.push(b.depthPacking)}function y(S,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),S.push(a.mask)}function _(S){let b=m[S.type],R;if(b){let L=Gn[b];R=Ed.clone(L.uniforms)}else R=S.uniforms;return R}function M(S,b){let R;for(let L=0,O=h.length;L<O;L++){let V=h[L];if(V.cacheKey===b){R=V,++R.usedTimes;break}}return R===void 0&&(R=new bb(s,b,S,r),h.push(R)),R}function w(S){if(--S.usedTimes===0){let b=h.indexOf(S);h[b]=h[h.length-1],h.pop(),S.destroy()}}function T(S){l.remove(S)}function E(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:_,acquireProgram:M,releaseProgram:w,releaseShaderCache:T,programs:h,dispose:E}}function Tb(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function Ab(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function k0(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function z0(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(u,f,d,m,x,g){let p=s[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:m,renderOrder:u.renderOrder,z:x,group:g},s[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=x,p.group=g),t++,p}function a(u,f,d,m,x,g){let p=o(u,f,d,m,x,g);d.transmission>0?n.push(p):d.transparent===!0?i.push(p):e.push(p)}function l(u,f,d,m,x,g){let p=o(u,f,d,m,x,g);d.transmission>0?n.unshift(p):d.transparent===!0?i.unshift(p):e.unshift(p)}function c(u,f){e.length>1&&e.sort(u||Ab),n.length>1&&n.sort(f||k0),i.length>1&&i.sort(f||k0)}function h(){for(let u=t,f=s.length;u<f;u++){let d=s[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:a,unshift:l,finish:h,sort:c}}function Eb(){let s=new WeakMap;function t(n,i){let r=s.get(n),o;return r===void 0?(o=new z0,s.set(n,[o])):i>=r.length?(o=new z0,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function Cb(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new P,color:new gt};break;case"SpotLight":e={position:new P,direction:new P,color:new gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new gt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new gt,groundColor:new gt};break;case"RectAreaLight":e={color:new gt,position:new P,halfWidth:new P,halfHeight:new P};break}return s[t.id]=e,e}}}function Rb(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var Ib=0;function Pb(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Db(s){let t=new Cb,e=Rb(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new P);let i=new P,r=new Gt,o=new Gt;function a(c){let h=0,u=0,f=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let d=0,m=0,x=0,g=0,p=0,v=0,y=0,_=0,M=0,w=0,T=0;c.sort(Pb);for(let S=0,b=c.length;S<b;S++){let R=c[S],L=R.color,O=R.intensity,V=R.distance,k=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=L.r*O,u+=L.g*O,f+=L.b*O;else if(R.isLightProbe){for(let N=0;N<9;N++)n.probe[N].addScaledVector(R.sh.coefficients[N],O);T++}else if(R.isDirectionalLight){let N=t.get(R);if(N.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let G=R.shadow,B=e.get(R);B.shadowIntensity=G.intensity,B.shadowBias=G.bias,B.shadowNormalBias=G.normalBias,B.shadowRadius=G.radius,B.shadowMapSize=G.mapSize,n.directionalShadow[d]=B,n.directionalShadowMap[d]=k,n.directionalShadowMatrix[d]=R.shadow.matrix,v++}n.directional[d]=N,d++}else if(R.isSpotLight){let N=t.get(R);N.position.setFromMatrixPosition(R.matrixWorld),N.color.copy(L).multiplyScalar(O),N.distance=V,N.coneCos=Math.cos(R.angle),N.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),N.decay=R.decay,n.spot[x]=N;let G=R.shadow;if(R.map&&(n.spotLightMap[M]=R.map,M++,G.updateMatrices(R),R.castShadow&&w++),n.spotLightMatrix[x]=G.matrix,R.castShadow){let B=e.get(R);B.shadowIntensity=G.intensity,B.shadowBias=G.bias,B.shadowNormalBias=G.normalBias,B.shadowRadius=G.radius,B.shadowMapSize=G.mapSize,n.spotShadow[x]=B,n.spotShadowMap[x]=k,_++}x++}else if(R.isRectAreaLight){let N=t.get(R);N.color.copy(L).multiplyScalar(O),N.halfWidth.set(R.width*.5,0,0),N.halfHeight.set(0,R.height*.5,0),n.rectArea[g]=N,g++}else if(R.isPointLight){let N=t.get(R);if(N.color.copy(R.color).multiplyScalar(R.intensity),N.distance=R.distance,N.decay=R.decay,R.castShadow){let G=R.shadow,B=e.get(R);B.shadowIntensity=G.intensity,B.shadowBias=G.bias,B.shadowNormalBias=G.normalBias,B.shadowRadius=G.radius,B.shadowMapSize=G.mapSize,B.shadowCameraNear=G.camera.near,B.shadowCameraFar=G.camera.far,n.pointShadow[m]=B,n.pointShadowMap[m]=k,n.pointShadowMatrix[m]=R.shadow.matrix,y++}n.point[m]=N,m++}else if(R.isHemisphereLight){let N=t.get(R);N.skyColor.copy(R.color).multiplyScalar(O),N.groundColor.copy(R.groundColor).multiplyScalar(O),n.hemi[p]=N,p++}}g>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Tt.LTC_FLOAT_1,n.rectAreaLTC2=Tt.LTC_FLOAT_2):(n.rectAreaLTC1=Tt.LTC_HALF_1,n.rectAreaLTC2=Tt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let E=n.hash;(E.directionalLength!==d||E.pointLength!==m||E.spotLength!==x||E.rectAreaLength!==g||E.hemiLength!==p||E.numDirectionalShadows!==v||E.numPointShadows!==y||E.numSpotShadows!==_||E.numSpotMaps!==M||E.numLightProbes!==T)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=_+M-w,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=T,E.directionalLength=d,E.pointLength=m,E.spotLength=x,E.rectAreaLength=g,E.hemiLength=p,E.numDirectionalShadows=v,E.numPointShadows=y,E.numSpotShadows=_,E.numSpotMaps=M,E.numLightProbes=T,n.version=Ib++)}function l(c,h){let u=0,f=0,d=0,m=0,x=0,g=h.matrixWorldInverse;for(let p=0,v=c.length;p<v;p++){let y=c[p];if(y.isDirectionalLight){let _=n.directional[u];_.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(g),u++}else if(y.isSpotLight){let _=n.spot[d];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(g),d++}else if(y.isRectAreaLight){let _=n.rectArea[m];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(g),o.identity(),r.copy(y.matrixWorld),r.premultiply(g),o.extractRotation(r),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),m++}else if(y.isPointLight){let _=n.point[f];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(g),f++}else if(y.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(g),x++}}}return{setup:a,setupView:l,state:n}}function V0(s){let t=new Db(s),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Lb(s){let t=new WeakMap;function e(i,r=0){let o=t.get(i),a;return o===void 0?(a=new V0(s),t.set(i,[a])):r>=o.length?(a=new V0(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Ub=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Fb=`uniform sampler2D shadow_pass;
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
}`;function Nb(s,t,e){let n=new vi,i=new ut,r=new ut,o=new ie,a=new Wr({depthPacking:pd}),l=new Xr,c={},h=e.maxTextureSize,u={[$n]:Se,[Se]:$n,[on]:on},f=new Ne({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ut},radius:{value:4}},vertexShader:Ub,fragmentShader:Fb}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new qt;m.setAttribute("position",new se(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new fe(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=jh;let p=this.type;this.render=function(w,T,E){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;let S=s.getRenderTarget(),b=s.getActiveCubeFace(),R=s.getActiveMipmapLevel(),L=s.state;L.setBlending(Qn),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let O=p!==Vn&&this.type===Vn,V=p===Vn&&this.type!==Vn;for(let k=0,N=w.length;k<N;k++){let G=w[k],B=G.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",G,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;i.copy(B.mapSize);let K=B.getFrameExtents();if(i.multiply(K),r.copy(B.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/K.x),i.x=r.x*K.x,B.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/K.y),i.y=r.y*K.y,B.mapSize.y=r.y)),B.map===null||O===!0||V===!0){let j=this.type!==Vn?{minFilter:Ge,magFilter:Ge}:{};B.map!==null&&B.map.dispose(),B.map=new vn(i.x,i.y,j),B.map.texture.name=G.name+".shadowMap",B.camera.updateProjectionMatrix()}s.setRenderTarget(B.map),s.clear();let at=B.getViewportCount();for(let j=0;j<at;j++){let ct=B.getViewport(j);o.set(r.x*ct.x,r.y*ct.y,r.x*ct.z,r.y*ct.w),L.viewport(o),B.updateMatrices(G,j),n=B.getFrustum(),_(T,E,B.camera,G,this.type)}B.isPointLightShadow!==!0&&this.type===Vn&&v(B,E),B.needsUpdate=!1}p=this.type,g.needsUpdate=!1,s.setRenderTarget(S,b,R)};function v(w,T){let E=t.update(x);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new vn(i.x,i.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,s.setRenderTarget(w.mapPass),s.clear(),s.renderBufferDirect(T,null,E,f,x,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,s.setRenderTarget(w.map),s.clear(),s.renderBufferDirect(T,null,E,d,x,null)}function y(w,T,E,S){let b=null,R=E.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(R!==void 0)b=R;else if(b=E.isPointLight===!0?l:a,s.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){let L=b.uuid,O=T.uuid,V=c[L];V===void 0&&(V={},c[L]=V);let k=V[O];k===void 0&&(k=b.clone(),V[O]=k,T.addEventListener("dispose",M)),b=k}if(b.visible=T.visible,b.wireframe=T.wireframe,S===Vn?b.side=T.shadowSide!==null?T.shadowSide:T.side:b.side=T.shadowSide!==null?T.shadowSide:u[T.side],b.alphaMap=T.alphaMap,b.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,b.map=T.map,b.clipShadows=T.clipShadows,b.clippingPlanes=T.clippingPlanes,b.clipIntersection=T.clipIntersection,b.displacementMap=T.displacementMap,b.displacementScale=T.displacementScale,b.displacementBias=T.displacementBias,b.wireframeLinewidth=T.wireframeLinewidth,b.linewidth=T.linewidth,E.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let L=s.properties.get(b);L.light=E}return b}function _(w,T,E,S,b){if(w.visible===!1)return;if(w.layers.test(T.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&b===Vn)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,w.matrixWorld);let O=t.update(w),V=w.material;if(Array.isArray(V)){let k=O.groups;for(let N=0,G=k.length;N<G;N++){let B=k[N],K=V[B.materialIndex];if(K&&K.visible){let at=y(w,K,S,b);w.onBeforeShadow(s,w,T,E,O,at,B),s.renderBufferDirect(E,null,O,at,w,B),w.onAfterShadow(s,w,T,E,O,at,B)}}}else if(V.visible){let k=y(w,V,S,b);w.onBeforeShadow(s,w,T,E,O,k,null),s.renderBufferDirect(E,null,O,k,w,null),w.onAfterShadow(s,w,T,E,O,k,null)}}let L=w.children;for(let O=0,V=L.length;O<V;O++)_(L[O],T,E,S,b)}function M(w){w.target.removeEventListener("dispose",M);for(let E in c){let S=c[E],b=w.target.uuid;b in S&&(S[b].dispose(),delete S[b])}}}var Ob={[$a]:Ja,[Ka]:tl,[ja]:el,[Oi]:Qa,[Ja]:$a,[tl]:Ka,[el]:ja,[Qa]:Oi};function Bb(s,t){function e(){let z=!1,St=new ie,wt=null,Lt=new ie(0,0,0,0);return{setMask:function(Mt){wt!==Mt&&!z&&(s.colorMask(Mt,Mt,Mt,Mt),wt=Mt)},setLocked:function(Mt){z=Mt},setClear:function(Mt,pt,Ot,$t,xe){xe===!0&&(Mt*=$t,pt*=$t,Ot*=$t),St.set(Mt,pt,Ot,$t),Lt.equals(St)===!1&&(s.clearColor(Mt,pt,Ot,$t),Lt.copy(St))},reset:function(){z=!1,wt=null,Lt.set(-1,0,0,0)}}}function n(){let z=!1,St=!1,wt=null,Lt=null,Mt=null;return{setReversed:function(pt){if(St!==pt){let Ot=t.get("EXT_clip_control");pt?Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.ZERO_TO_ONE_EXT):Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.NEGATIVE_ONE_TO_ONE_EXT),St=pt;let $t=Mt;Mt=null,this.setClear($t)}},getReversed:function(){return St},setTest:function(pt){pt?F(s.DEPTH_TEST):$(s.DEPTH_TEST)},setMask:function(pt){wt!==pt&&!z&&(s.depthMask(pt),wt=pt)},setFunc:function(pt){if(St&&(pt=Ob[pt]),Lt!==pt){switch(pt){case $a:s.depthFunc(s.NEVER);break;case Ja:s.depthFunc(s.ALWAYS);break;case Ka:s.depthFunc(s.LESS);break;case Oi:s.depthFunc(s.LEQUAL);break;case ja:s.depthFunc(s.EQUAL);break;case Qa:s.depthFunc(s.GEQUAL);break;case tl:s.depthFunc(s.GREATER);break;case el:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Lt=pt}},setLocked:function(pt){z=pt},setClear:function(pt){Mt!==pt&&(St&&(pt=1-pt),s.clearDepth(pt),Mt=pt)},reset:function(){z=!1,wt=null,Lt=null,Mt=null,St=!1}}}function i(){let z=!1,St=null,wt=null,Lt=null,Mt=null,pt=null,Ot=null,$t=null,xe=null;return{setTest:function(ce){z||(ce?F(s.STENCIL_TEST):$(s.STENCIL_TEST))},setMask:function(ce){St!==ce&&!z&&(s.stencilMask(ce),St=ce)},setFunc:function(ce,li,Xn){(wt!==ce||Lt!==li||Mt!==Xn)&&(s.stencilFunc(ce,li,Xn),wt=ce,Lt=li,Mt=Xn)},setOp:function(ce,li,Xn){(pt!==ce||Ot!==li||$t!==Xn)&&(s.stencilOp(ce,li,Xn),pt=ce,Ot=li,$t=Xn)},setLocked:function(ce){z=ce},setClear:function(ce){xe!==ce&&(s.clearStencil(ce),xe=ce)},reset:function(){z=!1,St=null,wt=null,Lt=null,Mt=null,pt=null,Ot=null,$t=null,xe=null}}}let r=new e,o=new n,a=new i,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],m=null,x=!1,g=null,p=null,v=null,y=null,_=null,M=null,w=null,T=new gt(0,0,0),E=0,S=!1,b=null,R=null,L=null,O=null,V=null,k=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,G=0,B=s.getParameter(s.VERSION);B.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(B)[1]),N=G>=1):B.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),N=G>=2);let K=null,at={},j=s.getParameter(s.SCISSOR_BOX),ct=s.getParameter(s.VIEWPORT),mt=new ie().fromArray(j),Q=new ie().fromArray(ct);function tt(z,St,wt,Lt){let Mt=new Uint8Array(4),pt=s.createTexture();s.bindTexture(z,pt),s.texParameteri(z,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(z,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ot=0;Ot<wt;Ot++)z===s.TEXTURE_3D||z===s.TEXTURE_2D_ARRAY?s.texImage3D(St,0,s.RGBA,1,1,Lt,0,s.RGBA,s.UNSIGNED_BYTE,Mt):s.texImage2D(St+Ot,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Mt);return pt}let U={};U[s.TEXTURE_2D]=tt(s.TEXTURE_2D,s.TEXTURE_2D,1),U[s.TEXTURE_CUBE_MAP]=tt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),U[s.TEXTURE_2D_ARRAY]=tt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),U[s.TEXTURE_3D]=tt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),F(s.DEPTH_TEST),o.setFunc(Oi),J(!1),H(Kh),F(s.CULL_FACE),it(Qn);function F(z){h[z]!==!0&&(s.enable(z),h[z]=!0)}function $(z){h[z]!==!1&&(s.disable(z),h[z]=!1)}function Y(z,St){return u[z]!==St?(s.bindFramebuffer(z,St),u[z]=St,z===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=St),z===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=St),!0):!1}function rt(z,St){let wt=d,Lt=!1;if(z){wt=f.get(St),wt===void 0&&(wt=[],f.set(St,wt));let Mt=z.textures;if(wt.length!==Mt.length||wt[0]!==s.COLOR_ATTACHMENT0){for(let pt=0,Ot=Mt.length;pt<Ot;pt++)wt[pt]=s.COLOR_ATTACHMENT0+pt;wt.length=Mt.length,Lt=!0}}else wt[0]!==s.BACK&&(wt[0]=s.BACK,Lt=!0);Lt&&s.drawBuffers(wt)}function dt(z){return m!==z?(s.useProgram(z),m=z,!0):!1}let xt={[xi]:s.FUNC_ADD,[Of]:s.FUNC_SUBTRACT,[Bf]:s.FUNC_REVERSE_SUBTRACT};xt[kf]=s.MIN,xt[zf]=s.MAX;let D={[Vf]:s.ZERO,[Gf]:s.ONE,[Hf]:s.SRC_COLOR,[Fo]:s.SRC_ALPHA,[$f]:s.SRC_ALPHA_SATURATE,[Yf]:s.DST_COLOR,[Xf]:s.DST_ALPHA,[Wf]:s.ONE_MINUS_SRC_COLOR,[No]:s.ONE_MINUS_SRC_ALPHA,[Zf]:s.ONE_MINUS_DST_COLOR,[qf]:s.ONE_MINUS_DST_ALPHA,[Jf]:s.CONSTANT_COLOR,[Kf]:s.ONE_MINUS_CONSTANT_COLOR,[jf]:s.CONSTANT_ALPHA,[Qf]:s.ONE_MINUS_CONSTANT_ALPHA};function it(z,St,wt,Lt,Mt,pt,Ot,$t,xe,ce){if(z===Qn){x===!0&&($(s.BLEND),x=!1);return}if(x===!1&&(F(s.BLEND),x=!0),z!==Nf){if(z!==g||ce!==S){if((p!==xi||_!==xi)&&(s.blendEquation(s.FUNC_ADD),p=xi,_=xi),ce)switch(z){case Ni:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Qh:s.blendFunc(s.ONE,s.ONE);break;case tu:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case eu:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case Ni:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Qh:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case tu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case eu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}v=null,y=null,M=null,w=null,T.set(0,0,0),E=0,g=z,S=ce}return}Mt=Mt||St,pt=pt||wt,Ot=Ot||Lt,(St!==p||Mt!==_)&&(s.blendEquationSeparate(xt[St],xt[Mt]),p=St,_=Mt),(wt!==v||Lt!==y||pt!==M||Ot!==w)&&(s.blendFuncSeparate(D[wt],D[Lt],D[pt],D[Ot]),v=wt,y=Lt,M=pt,w=Ot),($t.equals(T)===!1||xe!==E)&&(s.blendColor($t.r,$t.g,$t.b,xe),T.copy($t),E=xe),g=z,S=!1}function Z(z,St){z.side===on?$(s.CULL_FACE):F(s.CULL_FACE);let wt=z.side===Se;St&&(wt=!wt),J(wt),z.blending===Ni&&z.transparent===!1?it(Qn):it(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),r.setMask(z.colorWrite);let Lt=z.stencilWrite;a.setTest(Lt),Lt&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),ht(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?F(s.SAMPLE_ALPHA_TO_COVERAGE):$(s.SAMPLE_ALPHA_TO_COVERAGE)}function J(z){b!==z&&(z?s.frontFace(s.CW):s.frontFace(s.CCW),b=z)}function H(z){z!==Lf?(F(s.CULL_FACE),z!==R&&(z===Kh?s.cullFace(s.BACK):z===Uf?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):$(s.CULL_FACE),R=z}function lt(z){z!==L&&(N&&s.lineWidth(z),L=z)}function ht(z,St,wt){z?(F(s.POLYGON_OFFSET_FILL),(O!==St||V!==wt)&&(s.polygonOffset(St,wt),O=St,V=wt)):$(s.POLYGON_OFFSET_FILL)}function yt(z){z?F(s.SCISSOR_TEST):$(s.SCISSOR_TEST)}function kt(z){z===void 0&&(z=s.TEXTURE0+k-1),K!==z&&(s.activeTexture(z),K=z)}function Nt(z,St,wt){wt===void 0&&(K===null?wt=s.TEXTURE0+k-1:wt=K);let Lt=at[wt];Lt===void 0&&(Lt={type:void 0,texture:void 0},at[wt]=Lt),(Lt.type!==z||Lt.texture!==St)&&(K!==wt&&(s.activeTexture(wt),K=wt),s.bindTexture(z,St||U[z]),Lt.type=z,Lt.texture=St)}function I(){let z=at[K];z!==void 0&&z.type!==void 0&&(s.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function A(){try{s.compressedTexImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function W(){try{s.compressedTexImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function et(){try{s.texSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ft(){try{s.texSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ot(){try{s.compressedTexSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function It(){try{s.compressedTexSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function vt(){try{s.texStorage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ut(){try{s.texStorage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Dt(){try{s.texImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function _t(){try{s.texImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Rt(z){mt.equals(z)===!1&&(s.scissor(z.x,z.y,z.z,z.w),mt.copy(z))}function Xt(z){Q.equals(z)===!1&&(s.viewport(z.x,z.y,z.z,z.w),Q.copy(z))}function Bt(z,St){let wt=c.get(St);wt===void 0&&(wt=new WeakMap,c.set(St,wt));let Lt=wt.get(z);Lt===void 0&&(Lt=s.getUniformBlockIndex(St,z.name),wt.set(z,Lt))}function Et(z,St){let Lt=c.get(St).get(z);l.get(St)!==Lt&&(s.uniformBlockBinding(St,Lt,z.__bindingPointIndex),l.set(St,Lt))}function Kt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},K=null,at={},u={},f=new WeakMap,d=[],m=null,x=!1,g=null,p=null,v=null,y=null,_=null,M=null,w=null,T=new gt(0,0,0),E=0,S=!1,b=null,R=null,L=null,O=null,V=null,mt.set(0,0,s.canvas.width,s.canvas.height),Q.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:F,disable:$,bindFramebuffer:Y,drawBuffers:rt,useProgram:dt,setBlending:it,setMaterial:Z,setFlipSided:J,setCullFace:H,setLineWidth:lt,setPolygonOffset:ht,setScissorTest:yt,activeTexture:kt,bindTexture:Nt,unbindTexture:I,compressedTexImage2D:A,compressedTexImage3D:W,texImage2D:Dt,texImage3D:_t,updateUBOMapping:Bt,uniformBlockBinding:Et,texStorage2D:vt,texStorage3D:Ut,texSubImage2D:et,texSubImage3D:ft,compressedTexSubImage2D:ot,compressedTexSubImage3D:It,scissor:Rt,viewport:Xt,reset:Kt}}function kb(s,t,e,n,i,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ut,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(I,A){return d?new OffscreenCanvas(I,A):Sr("canvas")}function x(I,A,W){let et=1,ft=Nt(I);if((ft.width>W||ft.height>W)&&(et=W/Math.max(ft.width,ft.height)),et<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let ot=Math.floor(et*ft.width),It=Math.floor(et*ft.height);u===void 0&&(u=m(ot,It));let vt=A?m(ot,It):u;return vt.width=ot,vt.height=It,vt.getContext("2d").drawImage(I,0,0,ot,It),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ft.width+"x"+ft.height+") to ("+ot+"x"+It+")."),vt}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ft.width+"x"+ft.height+")."),I;return I}function g(I){return I.generateMipmaps}function p(I){s.generateMipmap(I)}function v(I){return I.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?s.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function y(I,A,W,et,ft=!1){if(I!==null){if(s[I]!==void 0)return s[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let ot=A;if(A===s.RED&&(W===s.FLOAT&&(ot=s.R32F),W===s.HALF_FLOAT&&(ot=s.R16F),W===s.UNSIGNED_BYTE&&(ot=s.R8)),A===s.RED_INTEGER&&(W===s.UNSIGNED_BYTE&&(ot=s.R8UI),W===s.UNSIGNED_SHORT&&(ot=s.R16UI),W===s.UNSIGNED_INT&&(ot=s.R32UI),W===s.BYTE&&(ot=s.R8I),W===s.SHORT&&(ot=s.R16I),W===s.INT&&(ot=s.R32I)),A===s.RG&&(W===s.FLOAT&&(ot=s.RG32F),W===s.HALF_FLOAT&&(ot=s.RG16F),W===s.UNSIGNED_BYTE&&(ot=s.RG8)),A===s.RG_INTEGER&&(W===s.UNSIGNED_BYTE&&(ot=s.RG8UI),W===s.UNSIGNED_SHORT&&(ot=s.RG16UI),W===s.UNSIGNED_INT&&(ot=s.RG32UI),W===s.BYTE&&(ot=s.RG8I),W===s.SHORT&&(ot=s.RG16I),W===s.INT&&(ot=s.RG32I)),A===s.RGB_INTEGER&&(W===s.UNSIGNED_BYTE&&(ot=s.RGB8UI),W===s.UNSIGNED_SHORT&&(ot=s.RGB16UI),W===s.UNSIGNED_INT&&(ot=s.RGB32UI),W===s.BYTE&&(ot=s.RGB8I),W===s.SHORT&&(ot=s.RGB16I),W===s.INT&&(ot=s.RGB32I)),A===s.RGBA_INTEGER&&(W===s.UNSIGNED_BYTE&&(ot=s.RGBA8UI),W===s.UNSIGNED_SHORT&&(ot=s.RGBA16UI),W===s.UNSIGNED_INT&&(ot=s.RGBA32UI),W===s.BYTE&&(ot=s.RGBA8I),W===s.SHORT&&(ot=s.RGBA16I),W===s.INT&&(ot=s.RGBA32I)),A===s.RGB&&(W===s.UNSIGNED_INT_5_9_9_9_REV&&(ot=s.RGB9_E5),W===s.UNSIGNED_INT_10F_11F_11F_REV&&(ot=s.R11F_G11F_B10F)),A===s.RGBA){let It=ft?Mr:ne.getTransfer(et);W===s.FLOAT&&(ot=s.RGBA32F),W===s.HALF_FLOAT&&(ot=s.RGBA16F),W===s.UNSIGNED_BYTE&&(ot=It===ue?s.SRGB8_ALPHA8:s.RGBA8),W===s.UNSIGNED_SHORT_4_4_4_4&&(ot=s.RGBA4),W===s.UNSIGNED_SHORT_5_5_5_1&&(ot=s.RGB5_A1)}return(ot===s.R16F||ot===s.R32F||ot===s.RG16F||ot===s.RG32F||ot===s.RGBA16F||ot===s.RGBA32F)&&t.get("EXT_color_buffer_float"),ot}function _(I,A){let W;return I?A===null||A===ni||A===Os?W=s.DEPTH24_STENCIL8:A===sn?W=s.DEPTH32F_STENCIL8:A===Fs&&(W=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===ni||A===Os?W=s.DEPTH_COMPONENT24:A===sn?W=s.DEPTH_COMPONENT32F:A===Fs&&(W=s.DEPTH_COMPONENT16),W}function M(I,A){return g(I)===!0||I.isFramebufferTexture&&I.minFilter!==Ge&&I.minFilter!==pe?Math.log2(Math.max(A.width,A.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?A.mipmaps.length:1}function w(I){let A=I.target;A.removeEventListener("dispose",w),E(A),A.isVideoTexture&&h.delete(A)}function T(I){let A=I.target;A.removeEventListener("dispose",T),b(A)}function E(I){let A=n.get(I);if(A.__webglInit===void 0)return;let W=I.source,et=f.get(W);if(et){let ft=et[A.__cacheKey];ft.usedTimes--,ft.usedTimes===0&&S(I),Object.keys(et).length===0&&f.delete(W)}n.remove(I)}function S(I){let A=n.get(I);s.deleteTexture(A.__webglTexture);let W=I.source,et=f.get(W);delete et[A.__cacheKey],o.memory.textures--}function b(I){let A=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(A.__webglFramebuffer[et]))for(let ft=0;ft<A.__webglFramebuffer[et].length;ft++)s.deleteFramebuffer(A.__webglFramebuffer[et][ft]);else s.deleteFramebuffer(A.__webglFramebuffer[et]);A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer[et])}else{if(Array.isArray(A.__webglFramebuffer))for(let et=0;et<A.__webglFramebuffer.length;et++)s.deleteFramebuffer(A.__webglFramebuffer[et]);else s.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&s.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let et=0;et<A.__webglColorRenderbuffer.length;et++)A.__webglColorRenderbuffer[et]&&s.deleteRenderbuffer(A.__webglColorRenderbuffer[et]);A.__webglDepthRenderbuffer&&s.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let W=I.textures;for(let et=0,ft=W.length;et<ft;et++){let ot=n.get(W[et]);ot.__webglTexture&&(s.deleteTexture(ot.__webglTexture),o.memory.textures--),n.remove(W[et])}n.remove(I)}let R=0;function L(){R=0}function O(){let I=R;return I>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+i.maxTextures),R+=1,I}function V(I){let A=[];return A.push(I.wrapS),A.push(I.wrapT),A.push(I.wrapR||0),A.push(I.magFilter),A.push(I.minFilter),A.push(I.anisotropy),A.push(I.internalFormat),A.push(I.format),A.push(I.type),A.push(I.generateMipmaps),A.push(I.premultiplyAlpha),A.push(I.flipY),A.push(I.unpackAlignment),A.push(I.colorSpace),A.join()}function k(I,A){let W=n.get(I);if(I.isVideoTexture&&yt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&W.__version!==I.version){let et=I.image;if(et===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{U(W,I,A);return}}else I.isExternalTexture&&(W.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,W.__webglTexture,s.TEXTURE0+A)}function N(I,A){let W=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&W.__version!==I.version){U(W,I,A);return}e.bindTexture(s.TEXTURE_2D_ARRAY,W.__webglTexture,s.TEXTURE0+A)}function G(I,A){let W=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&W.__version!==I.version){U(W,I,A);return}e.bindTexture(s.TEXTURE_3D,W.__webglTexture,s.TEXTURE0+A)}function B(I,A){let W=n.get(I);if(I.version>0&&W.__version!==I.version){F(W,I,A);return}e.bindTexture(s.TEXTURE_CUBE_MAP,W.__webglTexture,s.TEXTURE0+A)}let K={[Je]:s.REPEAT,[nn]:s.CLAMP_TO_EDGE,[yr]:s.MIRRORED_REPEAT},at={[Ge]:s.NEAREST,[nu]:s.NEAREST_MIPMAP_NEAREST,[Us]:s.NEAREST_MIPMAP_LINEAR,[pe]:s.LINEAR,[to]:s.LINEAR_MIPMAP_NEAREST,[Oe]:s.LINEAR_MIPMAP_LINEAR},j={[gd]:s.NEVER,[bd]:s.ALWAYS,[xd]:s.LESS,[uu]:s.LEQUAL,[yd]:s.EQUAL,[Md]:s.GEQUAL,[vd]:s.GREATER,[_d]:s.NOTEQUAL};function ct(I,A){if(A.type===sn&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===pe||A.magFilter===to||A.magFilter===Us||A.magFilter===Oe||A.minFilter===pe||A.minFilter===to||A.minFilter===Us||A.minFilter===Oe)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(I,s.TEXTURE_WRAP_S,K[A.wrapS]),s.texParameteri(I,s.TEXTURE_WRAP_T,K[A.wrapT]),(I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY)&&s.texParameteri(I,s.TEXTURE_WRAP_R,K[A.wrapR]),s.texParameteri(I,s.TEXTURE_MAG_FILTER,at[A.magFilter]),s.texParameteri(I,s.TEXTURE_MIN_FILTER,at[A.minFilter]),A.compareFunction&&(s.texParameteri(I,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(I,s.TEXTURE_COMPARE_FUNC,j[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Ge||A.minFilter!==Us&&A.minFilter!==Oe||A.type===sn&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let W=t.get("EXT_texture_filter_anisotropic");s.texParameterf(I,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,i.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function mt(I,A){let W=!1;I.__webglInit===void 0&&(I.__webglInit=!0,A.addEventListener("dispose",w));let et=A.source,ft=f.get(et);ft===void 0&&(ft={},f.set(et,ft));let ot=V(A);if(ot!==I.__cacheKey){ft[ot]===void 0&&(ft[ot]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,W=!0),ft[ot].usedTimes++;let It=ft[I.__cacheKey];It!==void 0&&(ft[I.__cacheKey].usedTimes--,It.usedTimes===0&&S(A)),I.__cacheKey=ot,I.__webglTexture=ft[ot].texture}return W}function Q(I,A,W){return Math.floor(Math.floor(I/W)/A)}function tt(I,A,W,et){let ot=I.updateRanges;if(ot.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,A.width,A.height,W,et,A.data);else{ot.sort((_t,Rt)=>_t.start-Rt.start);let It=0;for(let _t=1;_t<ot.length;_t++){let Rt=ot[It],Xt=ot[_t],Bt=Rt.start+Rt.count,Et=Q(Xt.start,A.width,4),Kt=Q(Rt.start,A.width,4);Xt.start<=Bt+1&&Et===Kt&&Q(Xt.start+Xt.count-1,A.width,4)===Et?Rt.count=Math.max(Rt.count,Xt.start+Xt.count-Rt.start):(++It,ot[It]=Xt)}ot.length=It+1;let vt=s.getParameter(s.UNPACK_ROW_LENGTH),Ut=s.getParameter(s.UNPACK_SKIP_PIXELS),Dt=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,A.width);for(let _t=0,Rt=ot.length;_t<Rt;_t++){let Xt=ot[_t],Bt=Math.floor(Xt.start/4),Et=Math.ceil(Xt.count/4),Kt=Bt%A.width,z=Math.floor(Bt/A.width),St=Et,wt=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,Kt),s.pixelStorei(s.UNPACK_SKIP_ROWS,z),e.texSubImage2D(s.TEXTURE_2D,0,Kt,z,St,wt,W,et,A.data)}I.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,vt),s.pixelStorei(s.UNPACK_SKIP_PIXELS,Ut),s.pixelStorei(s.UNPACK_SKIP_ROWS,Dt)}}function U(I,A,W){let et=s.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(et=s.TEXTURE_2D_ARRAY),A.isData3DTexture&&(et=s.TEXTURE_3D);let ft=mt(I,A),ot=A.source;e.bindTexture(et,I.__webglTexture,s.TEXTURE0+W);let It=n.get(ot);if(ot.version!==It.__version||ft===!0){e.activeTexture(s.TEXTURE0+W);let vt=ne.getPrimaries(ne.workingColorSpace),Ut=A.colorSpace===ii?null:ne.getPrimaries(A.colorSpace),Dt=A.colorSpace===ii||vt===Ut?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Dt);let _t=x(A.image,!1,i.maxTextureSize);_t=kt(A,_t);let Rt=r.convert(A.format,A.colorSpace),Xt=r.convert(A.type),Bt=y(A.internalFormat,Rt,Xt,A.colorSpace,A.isVideoTexture);ct(et,A);let Et,Kt=A.mipmaps,z=A.isVideoTexture!==!0,St=It.__version===void 0||ft===!0,wt=ot.dataReady,Lt=M(A,_t);if(A.isDepthTexture)Bt=_(A.format===Bs,A.type),St&&(z?e.texStorage2D(s.TEXTURE_2D,1,Bt,_t.width,_t.height):e.texImage2D(s.TEXTURE_2D,0,Bt,_t.width,_t.height,0,Rt,Xt,null));else if(A.isDataTexture)if(Kt.length>0){z&&St&&e.texStorage2D(s.TEXTURE_2D,Lt,Bt,Kt[0].width,Kt[0].height);for(let Mt=0,pt=Kt.length;Mt<pt;Mt++)Et=Kt[Mt],z?wt&&e.texSubImage2D(s.TEXTURE_2D,Mt,0,0,Et.width,Et.height,Rt,Xt,Et.data):e.texImage2D(s.TEXTURE_2D,Mt,Bt,Et.width,Et.height,0,Rt,Xt,Et.data);A.generateMipmaps=!1}else z?(St&&e.texStorage2D(s.TEXTURE_2D,Lt,Bt,_t.width,_t.height),wt&&tt(A,_t,Rt,Xt)):e.texImage2D(s.TEXTURE_2D,0,Bt,_t.width,_t.height,0,Rt,Xt,_t.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){z&&St&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Lt,Bt,Kt[0].width,Kt[0].height,_t.depth);for(let Mt=0,pt=Kt.length;Mt<pt;Mt++)if(Et=Kt[Mt],A.format!==Ke)if(Rt!==null)if(z){if(wt)if(A.layerUpdates.size>0){let Ot=du(Et.width,Et.height,A.format,A.type);for(let $t of A.layerUpdates){let xe=Et.data.subarray($t*Ot/Et.data.BYTES_PER_ELEMENT,($t+1)*Ot/Et.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Mt,0,0,$t,Et.width,Et.height,1,Rt,xe)}A.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Mt,0,0,0,Et.width,Et.height,_t.depth,Rt,Et.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Mt,Bt,Et.width,Et.height,_t.depth,0,Et.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else z?wt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,Mt,0,0,0,Et.width,Et.height,_t.depth,Rt,Xt,Et.data):e.texImage3D(s.TEXTURE_2D_ARRAY,Mt,Bt,Et.width,Et.height,_t.depth,0,Rt,Xt,Et.data)}else{z&&St&&e.texStorage2D(s.TEXTURE_2D,Lt,Bt,Kt[0].width,Kt[0].height);for(let Mt=0,pt=Kt.length;Mt<pt;Mt++)Et=Kt[Mt],A.format!==Ke?Rt!==null?z?wt&&e.compressedTexSubImage2D(s.TEXTURE_2D,Mt,0,0,Et.width,Et.height,Rt,Et.data):e.compressedTexImage2D(s.TEXTURE_2D,Mt,Bt,Et.width,Et.height,0,Et.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):z?wt&&e.texSubImage2D(s.TEXTURE_2D,Mt,0,0,Et.width,Et.height,Rt,Xt,Et.data):e.texImage2D(s.TEXTURE_2D,Mt,Bt,Et.width,Et.height,0,Rt,Xt,Et.data)}else if(A.isDataArrayTexture)if(z){if(St&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Lt,Bt,_t.width,_t.height,_t.depth),wt)if(A.layerUpdates.size>0){let Mt=du(_t.width,_t.height,A.format,A.type);for(let pt of A.layerUpdates){let Ot=_t.data.subarray(pt*Mt/_t.data.BYTES_PER_ELEMENT,(pt+1)*Mt/_t.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,pt,_t.width,_t.height,1,Rt,Xt,Ot)}A.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,_t.width,_t.height,_t.depth,Rt,Xt,_t.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Bt,_t.width,_t.height,_t.depth,0,Rt,Xt,_t.data);else if(A.isData3DTexture)z?(St&&e.texStorage3D(s.TEXTURE_3D,Lt,Bt,_t.width,_t.height,_t.depth),wt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,_t.width,_t.height,_t.depth,Rt,Xt,_t.data)):e.texImage3D(s.TEXTURE_3D,0,Bt,_t.width,_t.height,_t.depth,0,Rt,Xt,_t.data);else if(A.isFramebufferTexture){if(St)if(z)e.texStorage2D(s.TEXTURE_2D,Lt,Bt,_t.width,_t.height);else{let Mt=_t.width,pt=_t.height;for(let Ot=0;Ot<Lt;Ot++)e.texImage2D(s.TEXTURE_2D,Ot,Bt,Mt,pt,0,Rt,Xt,null),Mt>>=1,pt>>=1}}else if(Kt.length>0){if(z&&St){let Mt=Nt(Kt[0]);e.texStorage2D(s.TEXTURE_2D,Lt,Bt,Mt.width,Mt.height)}for(let Mt=0,pt=Kt.length;Mt<pt;Mt++)Et=Kt[Mt],z?wt&&e.texSubImage2D(s.TEXTURE_2D,Mt,0,0,Rt,Xt,Et):e.texImage2D(s.TEXTURE_2D,Mt,Bt,Rt,Xt,Et);A.generateMipmaps=!1}else if(z){if(St){let Mt=Nt(_t);e.texStorage2D(s.TEXTURE_2D,Lt,Bt,Mt.width,Mt.height)}wt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,Rt,Xt,_t)}else e.texImage2D(s.TEXTURE_2D,0,Bt,Rt,Xt,_t);g(A)&&p(et),It.__version=ot.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function F(I,A,W){if(A.image.length!==6)return;let et=mt(I,A),ft=A.source;e.bindTexture(s.TEXTURE_CUBE_MAP,I.__webglTexture,s.TEXTURE0+W);let ot=n.get(ft);if(ft.version!==ot.__version||et===!0){e.activeTexture(s.TEXTURE0+W);let It=ne.getPrimaries(ne.workingColorSpace),vt=A.colorSpace===ii?null:ne.getPrimaries(A.colorSpace),Ut=A.colorSpace===ii||It===vt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ut);let Dt=A.isCompressedTexture||A.image[0].isCompressedTexture,_t=A.image[0]&&A.image[0].isDataTexture,Rt=[];for(let pt=0;pt<6;pt++)!Dt&&!_t?Rt[pt]=x(A.image[pt],!0,i.maxCubemapSize):Rt[pt]=_t?A.image[pt].image:A.image[pt],Rt[pt]=kt(A,Rt[pt]);let Xt=Rt[0],Bt=r.convert(A.format,A.colorSpace),Et=r.convert(A.type),Kt=y(A.internalFormat,Bt,Et,A.colorSpace),z=A.isVideoTexture!==!0,St=ot.__version===void 0||et===!0,wt=ft.dataReady,Lt=M(A,Xt);ct(s.TEXTURE_CUBE_MAP,A);let Mt;if(Dt){z&&St&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Lt,Kt,Xt.width,Xt.height);for(let pt=0;pt<6;pt++){Mt=Rt[pt].mipmaps;for(let Ot=0;Ot<Mt.length;Ot++){let $t=Mt[Ot];A.format!==Ke?Bt!==null?z?wt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Ot,0,0,$t.width,$t.height,Bt,$t.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Ot,Kt,$t.width,$t.height,0,$t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):z?wt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Ot,0,0,$t.width,$t.height,Bt,Et,$t.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Ot,Kt,$t.width,$t.height,0,Bt,Et,$t.data)}}}else{if(Mt=A.mipmaps,z&&St){Mt.length>0&&Lt++;let pt=Nt(Rt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Lt,Kt,pt.width,pt.height)}for(let pt=0;pt<6;pt++)if(_t){z?wt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,Rt[pt].width,Rt[pt].height,Bt,Et,Rt[pt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,Kt,Rt[pt].width,Rt[pt].height,0,Bt,Et,Rt[pt].data);for(let Ot=0;Ot<Mt.length;Ot++){let xe=Mt[Ot].image[pt].image;z?wt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Ot+1,0,0,xe.width,xe.height,Bt,Et,xe.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Ot+1,Kt,xe.width,xe.height,0,Bt,Et,xe.data)}}else{z?wt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,Bt,Et,Rt[pt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,Kt,Bt,Et,Rt[pt]);for(let Ot=0;Ot<Mt.length;Ot++){let $t=Mt[Ot];z?wt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Ot+1,0,0,Bt,Et,$t.image[pt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Ot+1,Kt,Bt,Et,$t.image[pt])}}}g(A)&&p(s.TEXTURE_CUBE_MAP),ot.__version=ft.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function $(I,A,W,et,ft,ot){let It=r.convert(W.format,W.colorSpace),vt=r.convert(W.type),Ut=y(W.internalFormat,It,vt,W.colorSpace),Dt=n.get(A),_t=n.get(W);if(_t.__renderTarget=A,!Dt.__hasExternalTextures){let Rt=Math.max(1,A.width>>ot),Xt=Math.max(1,A.height>>ot);ft===s.TEXTURE_3D||ft===s.TEXTURE_2D_ARRAY?e.texImage3D(ft,ot,Ut,Rt,Xt,A.depth,0,It,vt,null):e.texImage2D(ft,ot,Ut,Rt,Xt,0,It,vt,null)}e.bindFramebuffer(s.FRAMEBUFFER,I),ht(A)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,et,ft,_t.__webglTexture,0,lt(A)):(ft===s.TEXTURE_2D||ft>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ft<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,et,ft,_t.__webglTexture,ot),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Y(I,A,W){if(s.bindRenderbuffer(s.RENDERBUFFER,I),A.depthBuffer){let et=A.depthTexture,ft=et&&et.isDepthTexture?et.type:null,ot=_(A.stencilBuffer,ft),It=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,vt=lt(A);ht(A)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,vt,ot,A.width,A.height):W?s.renderbufferStorageMultisample(s.RENDERBUFFER,vt,ot,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,ot,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,It,s.RENDERBUFFER,I)}else{let et=A.textures;for(let ft=0;ft<et.length;ft++){let ot=et[ft],It=r.convert(ot.format,ot.colorSpace),vt=r.convert(ot.type),Ut=y(ot.internalFormat,It,vt,ot.colorSpace),Dt=lt(A);W&&ht(A)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Dt,Ut,A.width,A.height):ht(A)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Dt,Ut,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,Ut,A.width,A.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function rt(I,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,I),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let et=n.get(A.depthTexture);et.__renderTarget=A,(!et.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),k(A.depthTexture,0);let ft=et.__webglTexture,ot=lt(A);if(A.depthTexture.format===xs)ht(A)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ft,0,ot):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ft,0);else if(A.depthTexture.format===Bs)ht(A)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ft,0,ot):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ft,0);else throw new Error("Unknown depthTexture format")}function dt(I){let A=n.get(I),W=I.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==I.depthTexture){let et=I.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),et){let ft=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,et.removeEventListener("dispose",ft)};et.addEventListener("dispose",ft),A.__depthDisposeCallback=ft}A.__boundDepthTexture=et}if(I.depthTexture&&!A.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");let et=I.texture.mipmaps;et&&et.length>0?rt(A.__webglFramebuffer[0],I):rt(A.__webglFramebuffer,I)}else if(W){A.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer[et]),A.__webglDepthbuffer[et]===void 0)A.__webglDepthbuffer[et]=s.createRenderbuffer(),Y(A.__webglDepthbuffer[et],I,!1);else{let ft=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ot=A.__webglDepthbuffer[et];s.bindRenderbuffer(s.RENDERBUFFER,ot),s.framebufferRenderbuffer(s.FRAMEBUFFER,ft,s.RENDERBUFFER,ot)}}else{let et=I.texture.mipmaps;if(et&&et.length>0?e.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=s.createRenderbuffer(),Y(A.__webglDepthbuffer,I,!1);else{let ft=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ot=A.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ot),s.framebufferRenderbuffer(s.FRAMEBUFFER,ft,s.RENDERBUFFER,ot)}}e.bindFramebuffer(s.FRAMEBUFFER,null)}function xt(I,A,W){let et=n.get(I);A!==void 0&&$(et.__webglFramebuffer,I,I.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),W!==void 0&&dt(I)}function D(I){let A=I.texture,W=n.get(I),et=n.get(A);I.addEventListener("dispose",T);let ft=I.textures,ot=I.isWebGLCubeRenderTarget===!0,It=ft.length>1;if(It||(et.__webglTexture===void 0&&(et.__webglTexture=s.createTexture()),et.__version=A.version,o.memory.textures++),ot){W.__webglFramebuffer=[];for(let vt=0;vt<6;vt++)if(A.mipmaps&&A.mipmaps.length>0){W.__webglFramebuffer[vt]=[];for(let Ut=0;Ut<A.mipmaps.length;Ut++)W.__webglFramebuffer[vt][Ut]=s.createFramebuffer()}else W.__webglFramebuffer[vt]=s.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){W.__webglFramebuffer=[];for(let vt=0;vt<A.mipmaps.length;vt++)W.__webglFramebuffer[vt]=s.createFramebuffer()}else W.__webglFramebuffer=s.createFramebuffer();if(It)for(let vt=0,Ut=ft.length;vt<Ut;vt++){let Dt=n.get(ft[vt]);Dt.__webglTexture===void 0&&(Dt.__webglTexture=s.createTexture(),o.memory.textures++)}if(I.samples>0&&ht(I)===!1){W.__webglMultisampledFramebuffer=s.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let vt=0;vt<ft.length;vt++){let Ut=ft[vt];W.__webglColorRenderbuffer[vt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,W.__webglColorRenderbuffer[vt]);let Dt=r.convert(Ut.format,Ut.colorSpace),_t=r.convert(Ut.type),Rt=y(Ut.internalFormat,Dt,_t,Ut.colorSpace,I.isXRRenderTarget===!0),Xt=lt(I);s.renderbufferStorageMultisample(s.RENDERBUFFER,Xt,Rt,I.width,I.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+vt,s.RENDERBUFFER,W.__webglColorRenderbuffer[vt])}s.bindRenderbuffer(s.RENDERBUFFER,null),I.depthBuffer&&(W.__webglDepthRenderbuffer=s.createRenderbuffer(),Y(W.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ot){e.bindTexture(s.TEXTURE_CUBE_MAP,et.__webglTexture),ct(s.TEXTURE_CUBE_MAP,A);for(let vt=0;vt<6;vt++)if(A.mipmaps&&A.mipmaps.length>0)for(let Ut=0;Ut<A.mipmaps.length;Ut++)$(W.__webglFramebuffer[vt][Ut],I,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ut);else $(W.__webglFramebuffer[vt],I,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0);g(A)&&p(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(It){for(let vt=0,Ut=ft.length;vt<Ut;vt++){let Dt=ft[vt],_t=n.get(Dt),Rt=s.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Rt=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(Rt,_t.__webglTexture),ct(Rt,Dt),$(W.__webglFramebuffer,I,Dt,s.COLOR_ATTACHMENT0+vt,Rt,0),g(Dt)&&p(Rt)}e.unbindTexture()}else{let vt=s.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(vt=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(vt,et.__webglTexture),ct(vt,A),A.mipmaps&&A.mipmaps.length>0)for(let Ut=0;Ut<A.mipmaps.length;Ut++)$(W.__webglFramebuffer[Ut],I,A,s.COLOR_ATTACHMENT0,vt,Ut);else $(W.__webglFramebuffer,I,A,s.COLOR_ATTACHMENT0,vt,0);g(A)&&p(vt),e.unbindTexture()}I.depthBuffer&&dt(I)}function it(I){let A=I.textures;for(let W=0,et=A.length;W<et;W++){let ft=A[W];if(g(ft)){let ot=v(I),It=n.get(ft).__webglTexture;e.bindTexture(ot,It),p(ot),e.unbindTexture()}}}let Z=[],J=[];function H(I){if(I.samples>0){if(ht(I)===!1){let A=I.textures,W=I.width,et=I.height,ft=s.COLOR_BUFFER_BIT,ot=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,It=n.get(I),vt=A.length>1;if(vt)for(let Dt=0;Dt<A.length;Dt++)e.bindFramebuffer(s.FRAMEBUFFER,It.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Dt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,It.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Dt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,It.__webglMultisampledFramebuffer);let Ut=I.texture.mipmaps;Ut&&Ut.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,It.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let Dt=0;Dt<A.length;Dt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ft|=s.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ft|=s.STENCIL_BUFFER_BIT)),vt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,It.__webglColorRenderbuffer[Dt]);let _t=n.get(A[Dt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,_t,0)}s.blitFramebuffer(0,0,W,et,0,0,W,et,ft,s.NEAREST),l===!0&&(Z.length=0,J.length=0,Z.push(s.COLOR_ATTACHMENT0+Dt),I.depthBuffer&&I.resolveDepthBuffer===!1&&(Z.push(ot),J.push(ot),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,J)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Z))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),vt)for(let Dt=0;Dt<A.length;Dt++){e.bindFramebuffer(s.FRAMEBUFFER,It.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Dt,s.RENDERBUFFER,It.__webglColorRenderbuffer[Dt]);let _t=n.get(A[Dt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,It.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Dt,s.TEXTURE_2D,_t,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,It.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){let A=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[A])}}}function lt(I){return Math.min(i.maxSamples,I.samples)}function ht(I){let A=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function yt(I){let A=o.render.frame;h.get(I)!==A&&(h.set(I,A),I.update())}function kt(I,A){let W=I.colorSpace,et=I.format,ft=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||W!==Bi&&W!==ii&&(ne.getTransfer(W)===ue?(et!==Ke||ft!==Rn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),A}function Nt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=O,this.resetTextureUnits=L,this.setTexture2D=k,this.setTexture2DArray=N,this.setTexture3D=G,this.setTextureCube=B,this.rebindTextures=xt,this.setupRenderTarget=D,this.updateRenderTargetMipmap=it,this.updateMultisampleRenderTarget=H,this.setupDepthRenderbuffer=dt,this.setupFrameBufferTexture=$,this.useMultisampledRTT=ht}function Y0(s,t){function e(n,i=ii){let r,o=ne.getTransfer(i);if(n===Rn)return s.UNSIGNED_BYTE;if(n===sl)return s.UNSIGNED_SHORT_4_4_4_4;if(n===rl)return s.UNSIGNED_SHORT_5_5_5_1;if(n===ru)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===ou)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===iu)return s.BYTE;if(n===su)return s.SHORT;if(n===Fs)return s.UNSIGNED_SHORT;if(n===il)return s.INT;if(n===ni)return s.UNSIGNED_INT;if(n===sn)return s.FLOAT;if(n===Ns)return s.HALF_FLOAT;if(n===au)return s.ALPHA;if(n===lu)return s.RGB;if(n===Ke)return s.RGBA;if(n===xs)return s.DEPTH_COMPONENT;if(n===Bs)return s.DEPTH_STENCIL;if(n===ol)return s.RED;if(n===eo)return s.RED_INTEGER;if(n===cu)return s.RG;if(n===al)return s.RG_INTEGER;if(n===ll)return s.RGBA_INTEGER;if(n===no||n===io||n===so||n===ro)if(o===ue)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===no)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===so)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===no)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===io)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===so)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ro)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===cl||n===hl||n===ul||n===fl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===cl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===hl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ul)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===fl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===dl||n===pl||n===ml)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===dl||n===pl)return o===ue?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ml)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===gl||n===xl||n===yl||n===vl||n===_l||n===Ml||n===bl||n===Sl||n===wl||n===Tl||n===Al||n===El||n===Cl||n===Rl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===gl)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===xl)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===yl)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===vl)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===_l)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ml)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===bl)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Sl)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===wl)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Tl)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Al)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===El)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Cl)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Rl)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Il||n===Pl||n===Dl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Il)return o===ue?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Pl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Dl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ll||n===Ul||n===Fl||n===Nl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ll)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ul)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Fl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Nl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Os?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var zb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Vb=`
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

}`,Xd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Lr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ne({vertexShader:zb,fragmentShader:Vb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new fe(new Ps(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},qd=class extends yn{constructor(t,e){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,m=null,x=typeof XRWebGLBinding<"u",g=new Xd,p={},v=e.getContextAttributes(),y=null,_=null,M=[],w=[],T=new ut,E=null,S=new Ce;S.viewport=new ie;let b=new Ce;b.viewport=new ie;let R=[S,b],L=new Wa,O=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(U){let F=M[U];return F===void 0&&(F=new ws,M[U]=F),F.getTargetRaySpace()},this.getControllerGrip=function(U){let F=M[U];return F===void 0&&(F=new ws,M[U]=F),F.getGripSpace()},this.getHand=function(U){let F=M[U];return F===void 0&&(F=new ws,M[U]=F),F.getHandSpace()};function k(U){let F=w.indexOf(U.inputSource);if(F===-1)return;let $=M[F];$!==void 0&&($.update(U.inputSource,U.frame,c||o),$.dispatchEvent({type:U.type,data:U.inputSource}))}function N(){i.removeEventListener("select",k),i.removeEventListener("selectstart",k),i.removeEventListener("selectend",k),i.removeEventListener("squeeze",k),i.removeEventListener("squeezestart",k),i.removeEventListener("squeezeend",k),i.removeEventListener("end",N),i.removeEventListener("inputsourceschange",G);for(let U=0;U<M.length;U++){let F=w[U];F!==null&&(w[U]=null,M[U].disconnect(F))}O=null,V=null,g.reset();for(let U in p)delete p[U];t.setRenderTarget(y),d=null,f=null,u=null,i=null,_=null,tt.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(U){r=U,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(U){a=U,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(U){c=U},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(i,e)),u},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(U){if(i=U,i!==null){if(y=t.getRenderTarget(),i.addEventListener("select",k),i.addEventListener("selectstart",k),i.addEventListener("selectend",k),i.addEventListener("squeeze",k),i.addEventListener("squeezestart",k),i.addEventListener("squeezeend",k),i.addEventListener("end",N),i.addEventListener("inputsourceschange",G),v.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(T),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let $=null,Y=null,rt=null;v.depth&&(rt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,$=v.stencil?Bs:xs,Y=v.stencil?Os:ni);let dt={colorFormat:e.RGBA8,depthFormat:rt,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(dt),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),_=new vn(f.textureWidth,f.textureHeight,{format:Ke,type:Rn,depthTexture:new Dr(f.textureWidth,f.textureHeight,Y,void 0,void 0,void 0,void 0,void 0,void 0,$),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let $={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,e,$),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new vn(d.framebufferWidth,d.framebufferHeight,{format:Ke,type:Rn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),tt.setContext(i),tt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function G(U){for(let F=0;F<U.removed.length;F++){let $=U.removed[F],Y=w.indexOf($);Y>=0&&(w[Y]=null,M[Y].disconnect($))}for(let F=0;F<U.added.length;F++){let $=U.added[F],Y=w.indexOf($);if(Y===-1){for(let dt=0;dt<M.length;dt++)if(dt>=w.length){w.push($),Y=dt;break}else if(w[dt]===null){w[dt]=$,Y=dt;break}if(Y===-1)break}let rt=M[Y];rt&&rt.connect($)}}let B=new P,K=new P;function at(U,F,$){B.setFromMatrixPosition(F.matrixWorld),K.setFromMatrixPosition($.matrixWorld);let Y=B.distanceTo(K),rt=F.projectionMatrix.elements,dt=$.projectionMatrix.elements,xt=rt[14]/(rt[10]-1),D=rt[14]/(rt[10]+1),it=(rt[9]+1)/rt[5],Z=(rt[9]-1)/rt[5],J=(rt[8]-1)/rt[0],H=(dt[8]+1)/dt[0],lt=xt*J,ht=xt*H,yt=Y/(-J+H),kt=yt*-J;if(F.matrixWorld.decompose(U.position,U.quaternion,U.scale),U.translateX(kt),U.translateZ(yt),U.matrixWorld.compose(U.position,U.quaternion,U.scale),U.matrixWorldInverse.copy(U.matrixWorld).invert(),rt[10]===-1)U.projectionMatrix.copy(F.projectionMatrix),U.projectionMatrixInverse.copy(F.projectionMatrixInverse);else{let Nt=xt+yt,I=D+yt,A=lt-kt,W=ht+(Y-kt),et=it*D/I*Nt,ft=Z*D/I*Nt;U.projectionMatrix.makePerspective(A,W,et,ft,Nt,I),U.projectionMatrixInverse.copy(U.projectionMatrix).invert()}}function j(U,F){F===null?U.matrixWorld.copy(U.matrix):U.matrixWorld.multiplyMatrices(F.matrixWorld,U.matrix),U.matrixWorldInverse.copy(U.matrixWorld).invert()}this.updateCamera=function(U){if(i===null)return;let F=U.near,$=U.far;g.texture!==null&&(g.depthNear>0&&(F=g.depthNear),g.depthFar>0&&($=g.depthFar)),L.near=b.near=S.near=F,L.far=b.far=S.far=$,(O!==L.near||V!==L.far)&&(i.updateRenderState({depthNear:L.near,depthFar:L.far}),O=L.near,V=L.far),L.layers.mask=U.layers.mask|6,S.layers.mask=L.layers.mask&3,b.layers.mask=L.layers.mask&5;let Y=U.parent,rt=L.cameras;j(L,Y);for(let dt=0;dt<rt.length;dt++)j(rt[dt],Y);rt.length===2?at(L,S,b):L.projectionMatrix.copy(S.projectionMatrix),ct(U,L,Y)};function ct(U,F,$){$===null?U.matrix.copy(F.matrixWorld):(U.matrix.copy($.matrixWorld),U.matrix.invert(),U.matrix.multiply(F.matrixWorld)),U.matrix.decompose(U.position,U.quaternion,U.scale),U.updateMatrixWorld(!0),U.projectionMatrix.copy(F.projectionMatrix),U.projectionMatrixInverse.copy(F.projectionMatrixInverse),U.isPerspectiveCamera&&(U.fov=vs*2*Math.atan(1/U.projectionMatrix.elements[5]),U.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(U){l=U,f!==null&&(f.fixedFoveation=U),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=U)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(L)},this.getCameraTexture=function(U){return p[U]};let mt=null;function Q(U,F){if(h=F.getViewerPose(c||o),m=F,h!==null){let $=h.views;d!==null&&(t.setRenderTargetFramebuffer(_,d.framebuffer),t.setRenderTarget(_));let Y=!1;$.length!==L.cameras.length&&(L.cameras.length=0,Y=!0);for(let D=0;D<$.length;D++){let it=$[D],Z=null;if(d!==null)Z=d.getViewport(it);else{let H=u.getViewSubImage(f,it);Z=H.viewport,D===0&&(t.setRenderTargetTextures(_,H.colorTexture,H.depthStencilTexture),t.setRenderTarget(_))}let J=R[D];J===void 0&&(J=new Ce,J.layers.enable(D),J.viewport=new ie,R[D]=J),J.matrix.fromArray(it.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(it.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(Z.x,Z.y,Z.width,Z.height),D===0&&(L.matrix.copy(J.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Y===!0&&L.cameras.push(J)}let rt=i.enabledFeatures;if(rt&&rt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let D=u.getDepthInformation($[0]);D&&D.isValid&&D.texture&&g.init(D,i.renderState)}if(rt&&rt.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let D=0;D<$.length;D++){let it=$[D].camera;if(it){let Z=p[it];Z||(Z=new Lr,p[it]=Z);let J=u.getCameraImage(it);Z.sourceTexture=J}}}}for(let $=0;$<M.length;$++){let Y=w[$],rt=M[$];Y!==null&&rt!==void 0&&rt.update(Y,F,c||o)}mt&&mt(U,F),F.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:F}),m=null}let tt=new G0;tt.setAnimationLoop(Q),this.setAnimationLoop=function(U){mt=U},this.dispose=function(){}}},Vs=new un,Gb=new Gt;function Hb(s,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Ad(s)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function i(g,p,v,y,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,_)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,v,y):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Se&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Se&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let v=t.get(p),y=v.envMap,_=v.envMapRotation;y&&(g.envMap.value=y,Vs.copy(_),Vs.x*=-1,Vs.y*=-1,Vs.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Vs.y*=-1,Vs.z*=-1),g.envMapRotation.value.setFromMatrix4(Gb.makeRotationFromEuler(Vs)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,v,y){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*v,g.scale.value=y*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,v){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Se&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let v=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Wb(s,t,e,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,y){let _=y.program;n.uniformBlockBinding(v,_)}function c(v,y){let _=i[v.id];_===void 0&&(m(v),_=h(v),i[v.id]=_,v.addEventListener("dispose",g));let M=y.program;n.updateUBOMapping(v,M);let w=t.render.frame;r[v.id]!==w&&(f(v),r[v.id]=w)}function h(v){let y=u();v.__bindingPointIndex=y;let _=s.createBuffer(),M=v.__size,w=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,M,w),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,y,_),_}function u(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){let y=i[v.id],_=v.uniforms,M=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,y);for(let w=0,T=_.length;w<T;w++){let E=Array.isArray(_[w])?_[w]:[_[w]];for(let S=0,b=E.length;S<b;S++){let R=E[S];if(d(R,w,S,M)===!0){let L=R.__offset,O=Array.isArray(R.value)?R.value:[R.value],V=0;for(let k=0;k<O.length;k++){let N=O[k],G=x(N);typeof N=="number"||typeof N=="boolean"?(R.__data[0]=N,s.bufferSubData(s.UNIFORM_BUFFER,L+V,R.__data)):N.isMatrix3?(R.__data[0]=N.elements[0],R.__data[1]=N.elements[1],R.__data[2]=N.elements[2],R.__data[3]=0,R.__data[4]=N.elements[3],R.__data[5]=N.elements[4],R.__data[6]=N.elements[5],R.__data[7]=0,R.__data[8]=N.elements[6],R.__data[9]=N.elements[7],R.__data[10]=N.elements[8],R.__data[11]=0):(N.toArray(R.__data,V),V+=G.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,L,R.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(v,y,_,M){let w=v.value,T=y+"_"+_;if(M[T]===void 0)return typeof w=="number"||typeof w=="boolean"?M[T]=w:M[T]=w.clone(),!0;{let E=M[T];if(typeof w=="number"||typeof w=="boolean"){if(E!==w)return M[T]=w,!0}else if(E.equals(w)===!1)return E.copy(w),!0}return!1}function m(v){let y=v.uniforms,_=0,M=16;for(let T=0,E=y.length;T<E;T++){let S=Array.isArray(y[T])?y[T]:[y[T]];for(let b=0,R=S.length;b<R;b++){let L=S[b],O=Array.isArray(L.value)?L.value:[L.value];for(let V=0,k=O.length;V<k;V++){let N=O[V],G=x(N),B=_%M,K=B%G.boundary,at=B+K;_+=K,at!==0&&M-at<G.storage&&(_+=M-at),L.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=_,_+=G.storage}}}let w=_%M;return w>0&&(_+=M-w),v.__size=_,v.__cache={},this}function x(v){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=48,y.storage=48):v.isMatrix4?(y.boundary=64,y.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),y}function g(v){let y=v.target;y.removeEventListener("dispose",g);let _=o.indexOf(y.__bindingPointIndex);o.splice(_,1),s.deleteBuffer(i[y.id]),delete i[y.id],delete r[y.id]}function p(){for(let v in i)s.deleteBuffer(i[v]);o=[],i={},r={}}return{bind:l,update:c,dispose:p}}var zl=class{constructor(t={}){let{canvas:e=Td(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let m=new Uint32Array(4),x=new Int32Array(4),g=null,p=null,v=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ti,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,M=!1;this._outputColorSpace=We;let w=0,T=0,E=null,S=-1,b=null,R=new ie,L=new ie,O=null,V=new gt(0),k=0,N=e.width,G=e.height,B=1,K=null,at=null,j=new ie(0,0,N,G),ct=new ie(0,0,N,G),mt=!1,Q=new vi,tt=!1,U=!1,F=new Gt,$=new P,Y=new ie,rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},dt=!1;function xt(){return E===null?B:1}let D=n;function it(C,X){return e.getContext(C,X)}try{let C={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",wt,!1),e.addEventListener("webglcontextrestored",Lt,!1),e.addEventListener("webglcontextcreationerror",Mt,!1),D===null){let X="webgl2";if(D=it(X,C),D===null)throw it(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let Z,J,H,lt,ht,yt,kt,Nt,I,A,W,et,ft,ot,It,vt,Ut,Dt,_t,Rt,Xt,Bt,Et,Kt;function z(){Z=new cM(D),Z.init(),Bt=new Y0(D,Z),J=new nM(D,Z,t,Bt),H=new Bb(D,Z),J.reversedDepthBuffer&&f&&H.buffers.depth.setReversed(!0),lt=new fM(D),ht=new Tb,yt=new kb(D,Z,H,ht,J,Bt,lt),kt=new sM(_),Nt=new lM(_),I=new yv(D),Et=new tM(D,I),A=new hM(D,I,lt,Et),W=new pM(D,A,I,lt),_t=new dM(D,J,yt),vt=new iM(ht),et=new wb(_,kt,Nt,Z,J,Et,vt),ft=new Hb(_,ht),ot=new Eb,It=new Lb(Z),Dt=new Q1(_,kt,Nt,H,W,d,l),Ut=new Nb(_,W,J),Kt=new Wb(D,lt,J,H),Rt=new eM(D,Z,lt),Xt=new uM(D,Z,lt),lt.programs=et.programs,_.capabilities=J,_.extensions=Z,_.properties=ht,_.renderLists=ot,_.shadowMap=Ut,_.state=H,_.info=lt}z();let St=new qd(_,D);this.xr=St,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let C=Z.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=Z.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(C){C!==void 0&&(B=C,this.setSize(N,G,!1))},this.getSize=function(C){return C.set(N,G)},this.setSize=function(C,X,nt=!0){if(St.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=C,G=X,e.width=Math.floor(C*B),e.height=Math.floor(X*B),nt===!0&&(e.style.width=C+"px",e.style.height=X+"px"),this.setViewport(0,0,C,X)},this.getDrawingBufferSize=function(C){return C.set(N*B,G*B).floor()},this.setDrawingBufferSize=function(C,X,nt){N=C,G=X,B=nt,e.width=Math.floor(C*nt),e.height=Math.floor(X*nt),this.setViewport(0,0,C,X)},this.getCurrentViewport=function(C){return C.copy(R)},this.getViewport=function(C){return C.copy(j)},this.setViewport=function(C,X,nt,st){C.isVector4?j.set(C.x,C.y,C.z,C.w):j.set(C,X,nt,st),H.viewport(R.copy(j).multiplyScalar(B).round())},this.getScissor=function(C){return C.copy(ct)},this.setScissor=function(C,X,nt,st){C.isVector4?ct.set(C.x,C.y,C.z,C.w):ct.set(C,X,nt,st),H.scissor(L.copy(ct).multiplyScalar(B).round())},this.getScissorTest=function(){return mt},this.setScissorTest=function(C){H.setScissorTest(mt=C)},this.setOpaqueSort=function(C){K=C},this.setTransparentSort=function(C){at=C},this.getClearColor=function(C){return C.copy(Dt.getClearColor())},this.setClearColor=function(){Dt.setClearColor(...arguments)},this.getClearAlpha=function(){return Dt.getClearAlpha()},this.setClearAlpha=function(){Dt.setClearAlpha(...arguments)},this.clear=function(C=!0,X=!0,nt=!0){let st=0;if(C){let q=!1;if(E!==null){let bt=E.texture.format;q=bt===ll||bt===al||bt===eo}if(q){let bt=E.texture.type,Ct=bt===Rn||bt===ni||bt===Fs||bt===Os||bt===sl||bt===rl,Ft=Dt.getClearColor(),Pt=Dt.getClearAlpha(),Ht=Ft.r,Yt=Ft.g,zt=Ft.b;Ct?(m[0]=Ht,m[1]=Yt,m[2]=zt,m[3]=Pt,D.clearBufferuiv(D.COLOR,0,m)):(x[0]=Ht,x[1]=Yt,x[2]=zt,x[3]=Pt,D.clearBufferiv(D.COLOR,0,x))}else st|=D.COLOR_BUFFER_BIT}X&&(st|=D.DEPTH_BUFFER_BIT),nt&&(st|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(st)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",wt,!1),e.removeEventListener("webglcontextrestored",Lt,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),Dt.dispose(),ot.dispose(),It.dispose(),ht.dispose(),kt.dispose(),Nt.dispose(),W.dispose(),Et.dispose(),Kt.dispose(),et.dispose(),St.dispose(),St.removeEventListener("sessionstart",Xn),St.removeEventListener("sessionend",hp),es.stop()};function wt(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function Lt(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let C=lt.autoReset,X=Ut.enabled,nt=Ut.autoUpdate,st=Ut.needsUpdate,q=Ut.type;z(),lt.autoReset=C,Ut.enabled=X,Ut.autoUpdate=nt,Ut.needsUpdate=st,Ut.type=q}function Mt(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function pt(C){let X=C.target;X.removeEventListener("dispose",pt),Ot(X)}function Ot(C){$t(C),ht.remove(C)}function $t(C){let X=ht.get(C).programs;X!==void 0&&(X.forEach(function(nt){et.releaseProgram(nt)}),C.isShaderMaterial&&et.releaseShaderCache(C))}this.renderBufferDirect=function(C,X,nt,st,q,bt){X===null&&(X=rt);let Ct=q.isMesh&&q.matrixWorld.determinant()<0,Ft=yx(C,X,nt,st,q);H.setMaterial(st,Ct);let Pt=nt.index,Ht=1;if(st.wireframe===!0){if(Pt=A.getWireframeAttribute(nt),Pt===void 0)return;Ht=2}let Yt=nt.drawRange,zt=nt.attributes.position,te=Yt.start*Ht,de=(Yt.start+Yt.count)*Ht;bt!==null&&(te=Math.max(te,bt.start*Ht),de=Math.min(de,(bt.start+bt.count)*Ht)),Pt!==null?(te=Math.max(te,0),de=Math.min(de,Pt.count)):zt!=null&&(te=Math.max(te,0),de=Math.min(de,zt.count));let Ae=de-te;if(Ae<0||Ae===1/0)return;Et.setup(q,st,Ft,nt,Pt);let ve,me=Rt;if(Pt!==null&&(ve=I.get(Pt),me=Xt,me.setIndex(ve)),q.isMesh)st.wireframe===!0?(H.setLineWidth(st.wireframeLinewidth*xt()),me.setMode(D.LINES)):me.setMode(D.TRIANGLES);else if(q.isLine){let Vt=st.linewidth;Vt===void 0&&(Vt=1),H.setLineWidth(Vt*xt()),q.isLineSegments?me.setMode(D.LINES):q.isLineLoop?me.setMode(D.LINE_LOOP):me.setMode(D.LINE_STRIP)}else q.isPoints?me.setMode(D.POINTS):q.isSprite&&me.setMode(D.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)wr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),me.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(Z.get("WEBGL_multi_draw"))me.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let Vt=q._multiDrawStarts,_e=q._multiDrawCounts,re=q._multiDrawCount,dn=Pt?I.get(Pt).bytesPerElement:1,$s=ht.get(st).currentProgram.getUniforms();for(let pn=0;pn<re;pn++)$s.setValue(D,"_gl_DrawID",pn),me.render(Vt[pn]/dn,_e[pn])}else if(q.isInstancedMesh)me.renderInstances(te,Ae,q.count);else if(nt.isInstancedBufferGeometry){let Vt=nt._maxInstanceCount!==void 0?nt._maxInstanceCount:1/0,_e=Math.min(nt.instanceCount,Vt);me.renderInstances(te,Ae,_e)}else me.render(te,Ae)};function xe(C,X,nt){C.transparent===!0&&C.side===on&&C.forceSinglePass===!1?(C.side=Se,C.needsUpdate=!0,ec(C,X,nt),C.side=$n,C.needsUpdate=!0,ec(C,X,nt),C.side=on):ec(C,X,nt)}this.compile=function(C,X,nt=null){nt===null&&(nt=C),p=It.get(nt),p.init(X),y.push(p),nt.traverseVisible(function(q){q.isLight&&q.layers.test(X.layers)&&(p.pushLight(q),q.castShadow&&p.pushShadow(q))}),C!==nt&&C.traverseVisible(function(q){q.isLight&&q.layers.test(X.layers)&&(p.pushLight(q),q.castShadow&&p.pushShadow(q))}),p.setupLights();let st=new Set;return C.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let bt=q.material;if(bt)if(Array.isArray(bt))for(let Ct=0;Ct<bt.length;Ct++){let Ft=bt[Ct];xe(Ft,nt,q),st.add(Ft)}else xe(bt,nt,q),st.add(bt)}),p=y.pop(),st},this.compileAsync=function(C,X,nt=null){let st=this.compile(C,X,nt);return new Promise(q=>{function bt(){if(st.forEach(function(Ct){ht.get(Ct).currentProgram.isReady()&&st.delete(Ct)}),st.size===0){q(C);return}setTimeout(bt,10)}Z.get("KHR_parallel_shader_compile")!==null?bt():setTimeout(bt,10)})};let ce=null;function li(C){ce&&ce(C)}function Xn(){es.stop()}function hp(){es.start()}let es=new G0;es.setAnimationLoop(li),typeof self<"u"&&es.setContext(self),this.setAnimationLoop=function(C){ce=C,St.setAnimationLoop(C),C===null?es.stop():es.start()},St.addEventListener("sessionstart",Xn),St.addEventListener("sessionend",hp),this.render=function(C,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),St.enabled===!0&&St.isPresenting===!0&&(St.cameraAutoUpdate===!0&&St.updateCamera(X),X=St.getCamera()),C.isScene===!0&&C.onBeforeRender(_,C,X,E),p=It.get(C,y.length),p.init(X),y.push(p),F.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),Q.setFromProjectionMatrix(F,hn,X.reversedDepth),U=this.localClippingEnabled,tt=vt.init(this.clippingPlanes,U),g=ot.get(C,v.length),g.init(),v.push(g),St.enabled===!0&&St.isPresenting===!0){let bt=_.xr.getDepthSensingMesh();bt!==null&&Lu(bt,X,-1/0,_.sortObjects)}Lu(C,X,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(K,at),dt=St.enabled===!1||St.isPresenting===!1||St.hasDepthSensing()===!1,dt&&Dt.addToRenderList(g,C),this.info.render.frame++,tt===!0&&vt.beginShadows();let nt=p.state.shadowsArray;Ut.render(nt,C,X),tt===!0&&vt.endShadows(),this.info.autoReset===!0&&this.info.reset();let st=g.opaque,q=g.transmissive;if(p.setupLights(),X.isArrayCamera){let bt=X.cameras;if(q.length>0)for(let Ct=0,Ft=bt.length;Ct<Ft;Ct++){let Pt=bt[Ct];fp(st,q,C,Pt)}dt&&Dt.render(C);for(let Ct=0,Ft=bt.length;Ct<Ft;Ct++){let Pt=bt[Ct];up(g,C,Pt,Pt.viewport)}}else q.length>0&&fp(st,q,C,X),dt&&Dt.render(C),up(g,C,X);E!==null&&T===0&&(yt.updateMultisampleRenderTarget(E),yt.updateRenderTargetMipmap(E)),C.isScene===!0&&C.onAfterRender(_,C,X),Et.resetDefaultState(),S=-1,b=null,y.pop(),y.length>0?(p=y[y.length-1],tt===!0&&vt.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?g=v[v.length-1]:g=null};function Lu(C,X,nt,st){if(C.visible===!1)return;if(C.layers.test(X.layers)){if(C.isGroup)nt=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(X);else if(C.isLight)p.pushLight(C),C.castShadow&&p.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||Q.intersectsSprite(C)){st&&Y.setFromMatrixPosition(C.matrixWorld).applyMatrix4(F);let Ct=W.update(C),Ft=C.material;Ft.visible&&g.push(C,Ct,Ft,nt,Y.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||Q.intersectsObject(C))){let Ct=W.update(C),Ft=C.material;if(st&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Y.copy(C.boundingSphere.center)):(Ct.boundingSphere===null&&Ct.computeBoundingSphere(),Y.copy(Ct.boundingSphere.center)),Y.applyMatrix4(C.matrixWorld).applyMatrix4(F)),Array.isArray(Ft)){let Pt=Ct.groups;for(let Ht=0,Yt=Pt.length;Ht<Yt;Ht++){let zt=Pt[Ht],te=Ft[zt.materialIndex];te&&te.visible&&g.push(C,Ct,te,nt,Y.z,zt)}}else Ft.visible&&g.push(C,Ct,Ft,nt,Y.z,null)}}let bt=C.children;for(let Ct=0,Ft=bt.length;Ct<Ft;Ct++)Lu(bt[Ct],X,nt,st)}function up(C,X,nt,st){let q=C.opaque,bt=C.transmissive,Ct=C.transparent;p.setupLightsView(nt),tt===!0&&vt.setGlobalState(_.clippingPlanes,nt),st&&H.viewport(R.copy(st)),q.length>0&&tc(q,X,nt),bt.length>0&&tc(bt,X,nt),Ct.length>0&&tc(Ct,X,nt),H.buffers.depth.setTest(!0),H.buffers.depth.setMask(!0),H.buffers.color.setMask(!0),H.setPolygonOffset(!1)}function fp(C,X,nt,st){if((nt.isScene===!0?nt.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[st.id]===void 0&&(p.state.transmissionRenderTarget[st.id]=new vn(1,1,{generateMipmaps:!0,type:Z.has("EXT_color_buffer_half_float")||Z.has("EXT_color_buffer_float")?Ns:Rn,minFilter:Oe,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ne.workingColorSpace}));let bt=p.state.transmissionRenderTarget[st.id],Ct=st.viewport||R;bt.setSize(Ct.z*_.transmissionResolutionScale,Ct.w*_.transmissionResolutionScale);let Ft=_.getRenderTarget(),Pt=_.getActiveCubeFace(),Ht=_.getActiveMipmapLevel();_.setRenderTarget(bt),_.getClearColor(V),k=_.getClearAlpha(),k<1&&_.setClearColor(16777215,.5),_.clear(),dt&&Dt.render(nt);let Yt=_.toneMapping;_.toneMapping=ti;let zt=st.viewport;if(st.viewport!==void 0&&(st.viewport=void 0),p.setupLightsView(st),tt===!0&&vt.setGlobalState(_.clippingPlanes,st),tc(C,nt,st),yt.updateMultisampleRenderTarget(bt),yt.updateRenderTargetMipmap(bt),Z.has("WEBGL_multisampled_render_to_texture")===!1){let te=!1;for(let de=0,Ae=X.length;de<Ae;de++){let ve=X[de],me=ve.object,Vt=ve.geometry,_e=ve.material,re=ve.group;if(_e.side===on&&me.layers.test(st.layers)){let dn=_e.side;_e.side=Se,_e.needsUpdate=!0,dp(me,nt,st,Vt,_e,re),_e.side=dn,_e.needsUpdate=!0,te=!0}}te===!0&&(yt.updateMultisampleRenderTarget(bt),yt.updateRenderTargetMipmap(bt))}_.setRenderTarget(Ft,Pt,Ht),_.setClearColor(V,k),zt!==void 0&&(st.viewport=zt),_.toneMapping=Yt}function tc(C,X,nt){let st=X.isScene===!0?X.overrideMaterial:null;for(let q=0,bt=C.length;q<bt;q++){let Ct=C[q],Ft=Ct.object,Pt=Ct.geometry,Ht=Ct.group,Yt=Ct.material;Yt.allowOverride===!0&&st!==null&&(Yt=st),Ft.layers.test(nt.layers)&&dp(Ft,X,nt,Pt,Yt,Ht)}}function dp(C,X,nt,st,q,bt){C.onBeforeRender(_,X,nt,st,q,bt),C.modelViewMatrix.multiplyMatrices(nt.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),q.onBeforeRender(_,X,nt,st,C,bt),q.transparent===!0&&q.side===on&&q.forceSinglePass===!1?(q.side=Se,q.needsUpdate=!0,_.renderBufferDirect(nt,X,st,q,C,bt),q.side=$n,q.needsUpdate=!0,_.renderBufferDirect(nt,X,st,q,C,bt),q.side=on):_.renderBufferDirect(nt,X,st,q,C,bt),C.onAfterRender(_,X,nt,st,q,bt)}function ec(C,X,nt){X.isScene!==!0&&(X=rt);let st=ht.get(C),q=p.state.lights,bt=p.state.shadowsArray,Ct=q.state.version,Ft=et.getParameters(C,q.state,bt,X,nt),Pt=et.getProgramCacheKey(Ft),Ht=st.programs;st.environment=C.isMeshStandardMaterial?X.environment:null,st.fog=X.fog,st.envMap=(C.isMeshStandardMaterial?Nt:kt).get(C.envMap||st.environment),st.envMapRotation=st.environment!==null&&C.envMap===null?X.environmentRotation:C.envMapRotation,Ht===void 0&&(C.addEventListener("dispose",pt),Ht=new Map,st.programs=Ht);let Yt=Ht.get(Pt);if(Yt!==void 0){if(st.currentProgram===Yt&&st.lightsStateVersion===Ct)return mp(C,Ft),Yt}else Ft.uniforms=et.getUniforms(C),C.onBeforeCompile(Ft,_),Yt=et.acquireProgram(Ft,Pt),Ht.set(Pt,Yt),st.uniforms=Ft.uniforms;let zt=st.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(zt.clippingPlanes=vt.uniform),mp(C,Ft),st.needsLights=_x(C),st.lightsStateVersion=Ct,st.needsLights&&(zt.ambientLightColor.value=q.state.ambient,zt.lightProbe.value=q.state.probe,zt.directionalLights.value=q.state.directional,zt.directionalLightShadows.value=q.state.directionalShadow,zt.spotLights.value=q.state.spot,zt.spotLightShadows.value=q.state.spotShadow,zt.rectAreaLights.value=q.state.rectArea,zt.ltc_1.value=q.state.rectAreaLTC1,zt.ltc_2.value=q.state.rectAreaLTC2,zt.pointLights.value=q.state.point,zt.pointLightShadows.value=q.state.pointShadow,zt.hemisphereLights.value=q.state.hemi,zt.directionalShadowMap.value=q.state.directionalShadowMap,zt.directionalShadowMatrix.value=q.state.directionalShadowMatrix,zt.spotShadowMap.value=q.state.spotShadowMap,zt.spotLightMatrix.value=q.state.spotLightMatrix,zt.spotLightMap.value=q.state.spotLightMap,zt.pointShadowMap.value=q.state.pointShadowMap,zt.pointShadowMatrix.value=q.state.pointShadowMatrix),st.currentProgram=Yt,st.uniformsList=null,Yt}function pp(C){if(C.uniformsList===null){let X=C.currentProgram.getUniforms();C.uniformsList=co.seqWithValue(X.seq,C.uniforms)}return C.uniformsList}function mp(C,X){let nt=ht.get(C);nt.outputColorSpace=X.outputColorSpace,nt.batching=X.batching,nt.batchingColor=X.batchingColor,nt.instancing=X.instancing,nt.instancingColor=X.instancingColor,nt.instancingMorph=X.instancingMorph,nt.skinning=X.skinning,nt.morphTargets=X.morphTargets,nt.morphNormals=X.morphNormals,nt.morphColors=X.morphColors,nt.morphTargetsCount=X.morphTargetsCount,nt.numClippingPlanes=X.numClippingPlanes,nt.numIntersection=X.numClipIntersection,nt.vertexAlphas=X.vertexAlphas,nt.vertexTangents=X.vertexTangents,nt.toneMapping=X.toneMapping}function yx(C,X,nt,st,q){X.isScene!==!0&&(X=rt),yt.resetTextureUnits();let bt=X.fog,Ct=st.isMeshStandardMaterial?X.environment:null,Ft=E===null?_.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:Bi,Pt=(st.isMeshStandardMaterial?Nt:kt).get(st.envMap||Ct),Ht=st.vertexColors===!0&&!!nt.attributes.color&&nt.attributes.color.itemSize===4,Yt=!!nt.attributes.tangent&&(!!st.normalMap||st.anisotropy>0),zt=!!nt.morphAttributes.position,te=!!nt.morphAttributes.normal,de=!!nt.morphAttributes.color,Ae=ti;st.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(Ae=_.toneMapping);let ve=nt.morphAttributes.position||nt.morphAttributes.normal||nt.morphAttributes.color,me=ve!==void 0?ve.length:0,Vt=ht.get(st),_e=p.state.lights;if(tt===!0&&(U===!0||C!==b)){let Qe=C===b&&st.id===S;vt.setState(st,C,Qe)}let re=!1;st.version===Vt.__version?(Vt.needsLights&&Vt.lightsStateVersion!==_e.state.version||Vt.outputColorSpace!==Ft||q.isBatchedMesh&&Vt.batching===!1||!q.isBatchedMesh&&Vt.batching===!0||q.isBatchedMesh&&Vt.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&Vt.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&Vt.instancing===!1||!q.isInstancedMesh&&Vt.instancing===!0||q.isSkinnedMesh&&Vt.skinning===!1||!q.isSkinnedMesh&&Vt.skinning===!0||q.isInstancedMesh&&Vt.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Vt.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Vt.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Vt.instancingMorph===!1&&q.morphTexture!==null||Vt.envMap!==Pt||st.fog===!0&&Vt.fog!==bt||Vt.numClippingPlanes!==void 0&&(Vt.numClippingPlanes!==vt.numPlanes||Vt.numIntersection!==vt.numIntersection)||Vt.vertexAlphas!==Ht||Vt.vertexTangents!==Yt||Vt.morphTargets!==zt||Vt.morphNormals!==te||Vt.morphColors!==de||Vt.toneMapping!==Ae||Vt.morphTargetsCount!==me)&&(re=!0):(re=!0,Vt.__version=st.version);let dn=Vt.currentProgram;re===!0&&(dn=ec(st,X,q));let $s=!1,pn=!1,go=!1,Me=dn.getUniforms(),Sn=Vt.uniforms;if(H.useProgram(dn.program)&&($s=!0,pn=!0,go=!0),st.id!==S&&(S=st.id,pn=!0),$s||b!==C){H.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Me.setValue(D,"projectionMatrix",C.projectionMatrix),Me.setValue(D,"viewMatrix",C.matrixWorldInverse);let an=Me.map.cameraPosition;an!==void 0&&an.setValue(D,$.setFromMatrixPosition(C.matrixWorld)),J.logarithmicDepthBuffer&&Me.setValue(D,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(st.isMeshPhongMaterial||st.isMeshToonMaterial||st.isMeshLambertMaterial||st.isMeshBasicMaterial||st.isMeshStandardMaterial||st.isShaderMaterial)&&Me.setValue(D,"isOrthographic",C.isOrthographicCamera===!0),b!==C&&(b=C,pn=!0,go=!0)}if(q.isSkinnedMesh){Me.setOptional(D,q,"bindMatrix"),Me.setOptional(D,q,"bindMatrixInverse");let Qe=q.skeleton;Qe&&(Qe.boneTexture===null&&Qe.computeBoneTexture(),Me.setValue(D,"boneTexture",Qe.boneTexture,yt))}q.isBatchedMesh&&(Me.setOptional(D,q,"batchingTexture"),Me.setValue(D,"batchingTexture",q._matricesTexture,yt),Me.setOptional(D,q,"batchingIdTexture"),Me.setValue(D,"batchingIdTexture",q._indirectTexture,yt),Me.setOptional(D,q,"batchingColorTexture"),q._colorsTexture!==null&&Me.setValue(D,"batchingColorTexture",q._colorsTexture,yt));let wn=nt.morphAttributes;if((wn.position!==void 0||wn.normal!==void 0||wn.color!==void 0)&&_t.update(q,nt,dn),(pn||Vt.receiveShadow!==q.receiveShadow)&&(Vt.receiveShadow=q.receiveShadow,Me.setValue(D,"receiveShadow",q.receiveShadow)),st.isMeshGouraudMaterial&&st.envMap!==null&&(Sn.envMap.value=Pt,Sn.flipEnvMap.value=Pt.isCubeTexture&&Pt.isRenderTargetTexture===!1?-1:1),st.isMeshStandardMaterial&&st.envMap===null&&X.environment!==null&&(Sn.envMapIntensity.value=X.environmentIntensity),pn&&(Me.setValue(D,"toneMappingExposure",_.toneMappingExposure),Vt.needsLights&&vx(Sn,go),bt&&st.fog===!0&&ft.refreshFogUniforms(Sn,bt),ft.refreshMaterialUniforms(Sn,st,B,G,p.state.transmissionRenderTarget[C.id]),co.upload(D,pp(Vt),Sn,yt)),st.isShaderMaterial&&st.uniformsNeedUpdate===!0&&(co.upload(D,pp(Vt),Sn,yt),st.uniformsNeedUpdate=!1),st.isSpriteMaterial&&Me.setValue(D,"center",q.center),Me.setValue(D,"modelViewMatrix",q.modelViewMatrix),Me.setValue(D,"normalMatrix",q.normalMatrix),Me.setValue(D,"modelMatrix",q.matrixWorld),st.isShaderMaterial||st.isRawShaderMaterial){let Qe=st.uniformsGroups;for(let an=0,Uu=Qe.length;an<Uu;an++){let ns=Qe[an];Kt.update(ns,dn),Kt.bind(ns,dn)}}return dn}function vx(C,X){C.ambientLightColor.needsUpdate=X,C.lightProbe.needsUpdate=X,C.directionalLights.needsUpdate=X,C.directionalLightShadows.needsUpdate=X,C.pointLights.needsUpdate=X,C.pointLightShadows.needsUpdate=X,C.spotLights.needsUpdate=X,C.spotLightShadows.needsUpdate=X,C.rectAreaLights.needsUpdate=X,C.hemisphereLights.needsUpdate=X}function _x(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(C,X,nt){let st=ht.get(C);st.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,st.__autoAllocateDepthBuffer===!1&&(st.__useRenderToTexture=!1),ht.get(C.texture).__webglTexture=X,ht.get(C.depthTexture).__webglTexture=st.__autoAllocateDepthBuffer?void 0:nt,st.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,X){let nt=ht.get(C);nt.__webglFramebuffer=X,nt.__useDefaultFramebuffer=X===void 0};let Mx=D.createFramebuffer();this.setRenderTarget=function(C,X=0,nt=0){E=C,w=X,T=nt;let st=!0,q=null,bt=!1,Ct=!1;if(C){let Pt=ht.get(C);if(Pt.__useDefaultFramebuffer!==void 0)H.bindFramebuffer(D.FRAMEBUFFER,null),st=!1;else if(Pt.__webglFramebuffer===void 0)yt.setupRenderTarget(C);else if(Pt.__hasExternalTextures)yt.rebindTextures(C,ht.get(C.texture).__webglTexture,ht.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let zt=C.depthTexture;if(Pt.__boundDepthTexture!==zt){if(zt!==null&&ht.has(zt)&&(C.width!==zt.image.width||C.height!==zt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");yt.setupDepthRenderbuffer(C)}}let Ht=C.texture;(Ht.isData3DTexture||Ht.isDataArrayTexture||Ht.isCompressedArrayTexture)&&(Ct=!0);let Yt=ht.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Yt[X])?q=Yt[X][nt]:q=Yt[X],bt=!0):C.samples>0&&yt.useMultisampledRTT(C)===!1?q=ht.get(C).__webglMultisampledFramebuffer:Array.isArray(Yt)?q=Yt[nt]:q=Yt,R.copy(C.viewport),L.copy(C.scissor),O=C.scissorTest}else R.copy(j).multiplyScalar(B).floor(),L.copy(ct).multiplyScalar(B).floor(),O=mt;if(nt!==0&&(q=Mx),H.bindFramebuffer(D.FRAMEBUFFER,q)&&st&&H.drawBuffers(C,q),H.viewport(R),H.scissor(L),H.setScissorTest(O),bt){let Pt=ht.get(C.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+X,Pt.__webglTexture,nt)}else if(Ct){let Pt=X;for(let Ht=0;Ht<C.textures.length;Ht++){let Yt=ht.get(C.textures[Ht]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Ht,Yt.__webglTexture,nt,Pt)}}else if(C!==null&&nt!==0){let Pt=ht.get(C.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Pt.__webglTexture,nt)}S=-1},this.readRenderTargetPixels=function(C,X,nt,st,q,bt,Ct,Ft=0){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pt=ht.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ct!==void 0&&(Pt=Pt[Ct]),Pt){H.bindFramebuffer(D.FRAMEBUFFER,Pt);try{let Ht=C.textures[Ft],Yt=Ht.format,zt=Ht.type;if(!J.textureFormatReadable(Yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!J.textureTypeReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=C.width-st&&nt>=0&&nt<=C.height-q&&(C.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Ft),D.readPixels(X,nt,st,q,Bt.convert(Yt),Bt.convert(zt),bt))}finally{let Ht=E!==null?ht.get(E).__webglFramebuffer:null;H.bindFramebuffer(D.FRAMEBUFFER,Ht)}}},this.readRenderTargetPixelsAsync=async function(C,X,nt,st,q,bt,Ct,Ft=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pt=ht.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ct!==void 0&&(Pt=Pt[Ct]),Pt)if(X>=0&&X<=C.width-st&&nt>=0&&nt<=C.height-q){H.bindFramebuffer(D.FRAMEBUFFER,Pt);let Ht=C.textures[Ft],Yt=Ht.format,zt=Ht.type;if(!J.textureFormatReadable(Yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!J.textureTypeReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let te=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,te),D.bufferData(D.PIXEL_PACK_BUFFER,bt.byteLength,D.STREAM_READ),C.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Ft),D.readPixels(X,nt,st,q,Bt.convert(Yt),Bt.convert(zt),0);let de=E!==null?ht.get(E).__webglFramebuffer:null;H.bindFramebuffer(D.FRAMEBUFFER,de);let Ae=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await c0(D,Ae,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,te),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,bt),D.deleteBuffer(te),D.deleteSync(Ae),bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,X=null,nt=0){let st=Math.pow(2,-nt),q=Math.floor(C.image.width*st),bt=Math.floor(C.image.height*st),Ct=X!==null?X.x:0,Ft=X!==null?X.y:0;yt.setTexture2D(C,0),D.copyTexSubImage2D(D.TEXTURE_2D,nt,0,0,Ct,Ft,q,bt),H.unbindTexture()};let bx=D.createFramebuffer(),Sx=D.createFramebuffer();this.copyTextureToTexture=function(C,X,nt=null,st=null,q=0,bt=null){bt===null&&(q!==0?(wr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),bt=q,q=0):bt=0);let Ct,Ft,Pt,Ht,Yt,zt,te,de,Ae,ve=C.isCompressedTexture?C.mipmaps[bt]:C.image;if(nt!==null)Ct=nt.max.x-nt.min.x,Ft=nt.max.y-nt.min.y,Pt=nt.isBox3?nt.max.z-nt.min.z:1,Ht=nt.min.x,Yt=nt.min.y,zt=nt.isBox3?nt.min.z:0;else{let wn=Math.pow(2,-q);Ct=Math.floor(ve.width*wn),Ft=Math.floor(ve.height*wn),C.isDataArrayTexture?Pt=ve.depth:C.isData3DTexture?Pt=Math.floor(ve.depth*wn):Pt=1,Ht=0,Yt=0,zt=0}st!==null?(te=st.x,de=st.y,Ae=st.z):(te=0,de=0,Ae=0);let me=Bt.convert(X.format),Vt=Bt.convert(X.type),_e;X.isData3DTexture?(yt.setTexture3D(X,0),_e=D.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(yt.setTexture2DArray(X,0),_e=D.TEXTURE_2D_ARRAY):(yt.setTexture2D(X,0),_e=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,X.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,X.unpackAlignment);let re=D.getParameter(D.UNPACK_ROW_LENGTH),dn=D.getParameter(D.UNPACK_IMAGE_HEIGHT),$s=D.getParameter(D.UNPACK_SKIP_PIXELS),pn=D.getParameter(D.UNPACK_SKIP_ROWS),go=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,ve.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ve.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Ht),D.pixelStorei(D.UNPACK_SKIP_ROWS,Yt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,zt);let Me=C.isDataArrayTexture||C.isData3DTexture,Sn=X.isDataArrayTexture||X.isData3DTexture;if(C.isDepthTexture){let wn=ht.get(C),Qe=ht.get(X),an=ht.get(wn.__renderTarget),Uu=ht.get(Qe.__renderTarget);H.bindFramebuffer(D.READ_FRAMEBUFFER,an.__webglFramebuffer),H.bindFramebuffer(D.DRAW_FRAMEBUFFER,Uu.__webglFramebuffer);for(let ns=0;ns<Pt;ns++)Me&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ht.get(C).__webglTexture,q,zt+ns),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ht.get(X).__webglTexture,bt,Ae+ns)),D.blitFramebuffer(Ht,Yt,Ct,Ft,te,de,Ct,Ft,D.DEPTH_BUFFER_BIT,D.NEAREST);H.bindFramebuffer(D.READ_FRAMEBUFFER,null),H.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(q!==0||C.isRenderTargetTexture||ht.has(C)){let wn=ht.get(C),Qe=ht.get(X);H.bindFramebuffer(D.READ_FRAMEBUFFER,bx),H.bindFramebuffer(D.DRAW_FRAMEBUFFER,Sx);for(let an=0;an<Pt;an++)Me?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,wn.__webglTexture,q,zt+an):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,wn.__webglTexture,q),Sn?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Qe.__webglTexture,bt,Ae+an):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Qe.__webglTexture,bt),q!==0?D.blitFramebuffer(Ht,Yt,Ct,Ft,te,de,Ct,Ft,D.COLOR_BUFFER_BIT,D.NEAREST):Sn?D.copyTexSubImage3D(_e,bt,te,de,Ae+an,Ht,Yt,Ct,Ft):D.copyTexSubImage2D(_e,bt,te,de,Ht,Yt,Ct,Ft);H.bindFramebuffer(D.READ_FRAMEBUFFER,null),H.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Sn?C.isDataTexture||C.isData3DTexture?D.texSubImage3D(_e,bt,te,de,Ae,Ct,Ft,Pt,me,Vt,ve.data):X.isCompressedArrayTexture?D.compressedTexSubImage3D(_e,bt,te,de,Ae,Ct,Ft,Pt,me,ve.data):D.texSubImage3D(_e,bt,te,de,Ae,Ct,Ft,Pt,me,Vt,ve):C.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,bt,te,de,Ct,Ft,me,Vt,ve.data):C.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,bt,te,de,ve.width,ve.height,me,ve.data):D.texSubImage2D(D.TEXTURE_2D,bt,te,de,Ct,Ft,me,Vt,ve);D.pixelStorei(D.UNPACK_ROW_LENGTH,re),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,dn),D.pixelStorei(D.UNPACK_SKIP_PIXELS,$s),D.pixelStorei(D.UNPACK_SKIP_ROWS,pn),D.pixelStorei(D.UNPACK_SKIP_IMAGES,go),bt===0&&X.generateMipmaps&&D.generateMipmap(_e),H.unbindTexture()},this.initRenderTarget=function(C){ht.get(C).__webglFramebuffer===void 0&&yt.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?yt.setTextureCube(C,0):C.isData3DTexture?yt.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?yt.setTexture2DArray(C,0):yt.setTexture2D(C,0),H.unbindTexture()},this.resetState=function(){w=0,T=0,E=null,H.reset(),Et.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ne._getDrawingBufferColorSpace(t),e.unpackColorSpace=ne._getUnpackColorSpace()}};function Z0(s){let t=s.grid,e=s.values.length,n=s.values[0].length,i=new Float32Array(e*n);s.values.forEach((c,h)=>c.forEach((u,f)=>i[h*n+f]=u/10));let r=(c,h)=>i[Math.min(e-1,Math.max(0,h))*n+Math.min(n-1,Math.max(0,c))];function o(c,h){let u=(c-t.west)/t.step,f=(t.north-h)/t.step,d=Math.floor(u),m=Math.floor(f),x=u-d,g=f-m,p=r(d,m),v=r(d+1,m),y=r(d,m+1),_=r(d+1,m+1);return p*(1-x)*(1-g)+v*x*(1-g)+y*(1-x)*g+_*x*g}function a(c,h){let u=(c-t.west)/t.step,f=(h-t.north)/t.step,d=Math.floor(u),m=Math.floor(f),x=u-d,g=f-m,p=-m,v=r(d,p),y=r(d+1,p),_=r(d,p-1),M=r(d+1,p-1);return x>=g?v+x*(y-v)+g*(M-y):v+g*(_-v)+x*(M-_)}let l={west:t.west,north:t.north,east:t.west+(n-1)*t.step,south:t.north-(e-1)*t.step};return{height:o,surface:a,step:t.step,west:t.west,north:t.north,bounds:l,min:s.min_ft,max:s.max_ft}}var $i=(s,t)=>[Math.floor(s/1e3),Math.floor(t/1e3)],Ji=(s,t)=>s+"_"+t;function yu(s,t,e){let n=[],[i,r]=$i(s-e,t-e),[o,a]=$i(s+e,t+e);for(let l=i;l<=o;l++)for(let c=r;c<=a;c++){let h=Math.max(l*1e3-s,0,s-(l+1)*1e3),u=Math.max(c*1e3-t,0,t-(c+1)*1e3),f=Math.hypot(h,u);f<=e&&n.push({i:l,j:c,key:Ji(l,c),d:f})}return n.sort((l,c)=>l.d-c.d||l.i-c.i||l.j-c.j)}var Xb=["illustrated","geometry"];function Zd(s,t,e,n={place:"medford-square",heading_deg:0}){let i=new URLSearchParams(String(s||"").replace(/^\?/,"")),r=Xb.includes(i.get("mode"))?i.get("mode"):"illustrated",o=i.get("city")!=="0",a=String(t||"").replace(/^#/,"").split(",").map(Number),l=e.find(u=>u.key===n.place)||e[0],c={x:l.point[0]/10,y:l.point[1]/10,heading:n.heading_deg||0,place:l.key},h=e.find(u=>"#"+u.key===t);return h?c={x:h.point[0]/10,y:h.point[1]/10,heading:0,place:h.key}:a.length>=2&&a.slice(0,2).every(Number.isFinite)&&(c={x:a[0],y:a[1],heading:Number.isFinite(a[2])?(a[2]%360+360)%360:0,place:null}),{mode:r,city:o,...c}}function $0(s){let t=new URLSearchParams;s.mode!=="illustrated"&&t.set("mode",s.mode),s.city||t.set("city","0");let e=t.toString(),n=(Math.round(s.heading)%360+360)%360;return(e?"?"+e:"")+"#"+s.x.toFixed(1)+","+s.y.toFixed(1)+","+n}function J0(s,t,e){let n=!1;for(let i of e)for(let r=0,o=i.length-2;r<i.length;o=r,r+=2){let a=i[r],l=i[r+1],c=i[o],h=i[o+1];l>t!=h>t&&s<(c-a)*(t-l)/(h-l)+a&&(n=!n)}return n}function K0(s,t,e){return s.p.filter(n=>n[3].some(i=>J0(t,e,i)))}function j0(s){let t=s.trim().split(/\r?\n/),e=t[0].split(","),n=e.indexOf("source_row"),i=e.indexOf("height_ft"),r=e.indexOf("struct_id"),o=new Map;for(let a=1;a<t.length;a++){let l=t[a].split(",");l[i]!==""&&Number(l[i])>0&&o.set(Number(l[n]),{ft:Number(l[i]),struct:l[r]})}return o}function Q0(s){let t=s.fields,e=s.strings,n=c=>t.indexOf(c),[i,r,o,a,l]=["OBJECTID","east","north","Common_Name","Diameter_at_Breast_Height"].map(n);return s.trees.map(c=>{let h=c[a]==null?"":e[c[a]],u=/^vacant site/i.test(h)?"vacant":/^stump/i.test(h)?"stump":"tree";return{id:c[i],x:c[r]/10,y:c[o]/10,name:h,kind:u,dbh:l>=0&&c[l]>0?c[l]:0}})}function Ki(s,t,e){for(let n of s){let i=1/0,r=1/0,o=-1/0,a=-1/0,l=typeof n.g[0]=="number"?[n.g]:n.g;for(let d of l)for(let m=0;m<d.length;m+=2)d[m]<i&&(i=d[m]),d[m]>o&&(o=d[m]),d[m+1]<r&&(r=d[m+1]),d[m+1]>a&&(a=d[m+1]);let[c,h]=$i(i/10,r/10),[u,f]=$i(o/10,a/10);for(let d=c;d<=u;d++)for(let m=h;m<=f;m++){let x=Ji(d,m);t.has(x)||t.set(x,[]),t.get(x).push({layer:e,f:n})}}return t}function Vl(s){if(!s.length)return{frames:0,median:null,p95:null};let t=[...s].sort((n,i)=>n-i),e=n=>t[Math.min(t.length-1,Math.floor(n*t.length))];return{frames:t.length,median:+e(.5).toFixed(2),p95:+e(.95).toFixed(2)}}function uo(s,t,e,n){let i=s*10,r=t*10,o=e*10;for(let a of n){let l=a.bbox;if(!(s<l[0]-e||s>l[2]+e||t<l[1]-e||t>l[3]+e))for(let c of a.rings){if(J0(i,r,c))return a;for(let h of c)for(let u=0,f=h.length-2;u<h.length;f=u,u+=2){let d=h[f],m=h[f+1],x=h[u]-d,g=h[u+1]-m,p=Math.max(0,Math.min(1,((i-d)*x+(r-m)*g)/(x*x+g*g||1)));if(Math.hypot(d+p*x-i,m+p*g-r)<o)return a}}}return null}function tg(s,t,e,n,i,r){return uo(s,t,i,r)?[s+e,t+n]:uo(s+e,t+n,i,r)?uo(s+e,t,i,r)?uo(s,t+n,i,r)?[s,t]:[s,t+n]:[s+e,t]:[s+e,t+n]}var $d={MassGIS:"MassGIS structures and parcels",City:"City of Medford GIS (reuse terms unconfirmed)",OSM:"(c) OpenStreetMap contributors",MBTA:"MBTA schedule feed (approximate)",USGS:"USGS 3DEP terrain"},eg={motorway:44,trunk:40,primary:40,secondary:34,tertiary:30,unclassified:24,residential:24,living_street:20,service:12,track:10,busway:12};function si(s){let t=parseFloat(s.width);if(Number.isFinite(t)&&t>2&&t<40)return t*3.2808;let e=String(s.highway||"").replace(/_link$/,"");return eg[e]||0}var qb=s=>s.tags&&eg[String(s.tags.highway||"").replace(/_link$/,"")]!==void 0&&!/^(proposed|construction)$/.test(s.tags.highway),Yb=s=>s.kind==="tree",Zb=s=>s.kind!=="tree",$b={name:"geometry",background:"#e4e6e8",ground:"#d7d4ca",groundSource:"USGS",passes:[{layer:"osm:parks",kind:"fill",color:"#f6d3b0",source:"OSM"},{layer:"city:parks-rec",kind:"outline",color:"#2f8f8a",width:1.5,source:"City"},{layer:"city:open-space",kind:"outline",color:"#2f8f8a",width:1.5,source:"City"},{layer:"city:cemeteries",kind:"outline",color:"#2f8f8a",width:1.5,source:"City"},{layer:"city:recreation",kind:"outline",color:"#3aa39d",width:1,source:"City"},{layer:"osm:water",kind:"fill",color:"#f2b98a",source:"OSM"},{layer:"city:ponds",kind:"fill",color:"#7cbfc0",source:"City"},{layer:"city:mystic-river",kind:"fill",color:"#7cbfc0",source:"City"},{layer:"city:streams",kind:"line",color:"#4fa7a8",width:3,source:"City"},{layer:"city:driveways",kind:"fill",color:"#a9d4d0",source:"City"},{layer:"city:sidewalks",kind:"fill",color:"#6fbab4",source:"City"},{layer:"city:bridges",kind:"fill",color:"#0d4f6b88",source:"City"},{layer:"city:bridges",kind:"outline",color:"#0d4f6b",width:2.5,source:"City"},{layer:"city:trails",kind:"line",color:"#2f8f8a",width:1.5,dash:[6,4],source:"City"},{layer:"city:asphalt-paint",kind:"line",color:"#0e5652",width:1,source:"City"},{layer:"massgis:parcels",kind:"lot",color:"#3f4f73",width:.9,source:"MassGIS"},{layer:"osm:paths",kind:"line",color:"#e9a15c",width:1.2,source:"OSM"},{layer:"osm:sidewalks",kind:"line",color:"#e48a3a",width:1.6,source:"OSM"},{layer:"osm:water-line",kind:"line",color:"#f2b98a",width:3,source:"OSM"},{layer:"osm:streets",kind:"line",color:"#c8571a",width:2.2,source:"OSM"},{layer:"osm:crossings-line",kind:"line",color:"#a83c0c",width:1.4,source:"OSM"},{layer:"mbta:bus",kind:"line",color:"#a479c2",width:1.6,source:"MBTA"},{layer:"mbta:rail",kind:"line",color:"#6d2f94",width:3.5,source:"MBTA"},{layer:"mbta:stops",kind:"dot",color:"#6d2f94",radius:2.5,source:"MBTA"},{layer:"osm:crossings",kind:"dot",color:"#a83c0c",radius:2,source:"OSM"},{layer:"osm:signals",kind:"dot",color:"#6e1f00",radius:3,source:"OSM"},{layer:"city:trees",kind:"dot",color:"#0b4a47",radius:1.6,filter:Yb,source:"City"},{layer:"city:trees",kind:"ring",color:"#0b4a47",radius:1.6,width:.5,filter:Zb,source:"City"}],building:{wall:"#c5cad4",roof:"#a3abba",slab:"#efebe0",slabRoof:"#f4f1e8",slabEdge:"#4b4336"},fog:[900,2100],light:{hemi:2.2,sun:1.6}},Jb={name:"illustrated",background:"#bcd3e2",ground:"#a8b68c",groundIllustration:"ground colour",passes:[{layer:"osm:parks",kind:"fill",color:"#93ad72",source:"OSM",illustration:"park colour"},{layer:"city:parks-rec",kind:"fill",color:"#93ad72",source:"City",illustration:"park colour"},{layer:"city:open-space",kind:"fill",color:"#8ea86e",source:"City",illustration:"park colour"},{layer:"city:cemeteries",kind:"fill",color:"#9bb27c",source:"City",illustration:"park colour"},{layer:"city:recreation",kind:"fill",color:"#a5b98b",source:"City",illustration:"field colour"},{layer:"osm:water",kind:"fill",color:"#7fa9c2",source:"OSM",illustration:"water colour"},{layer:"city:ponds",kind:"fill",color:"#7fa9c2",source:"City",illustration:"water colour"},{layer:"city:mystic-river",kind:"fill",color:"#7fa9c2",source:"City",illustration:"water colour"},{layer:"city:streams",kind:"line",color:"#7fa9c2",width:4,source:"City",illustration:"water colour"},{layer:"osm:water-line",kind:"line",color:"#7fa9c2",width:4,source:"OSM",illustration:"water colour"},{layer:"osm:streets",kind:"road",color:"#6c6e72",filter:qb,source:"OSM",illustration:"street width (class default where OpenStreetMap maps none)"},{layer:"city:driveways",kind:"fill",color:"#9c9890",source:"City",illustration:"paving colour"},{layer:"city:sidewalks",kind:"fill",color:"#cfcbc2",raise:.5,source:"City",illustration:"paving colour and kerb height"},{layer:"osm:sidewalks",kind:"line",color:"#cfcbc2",width:5,source:"OSM",illustration:"sidewalk width"},{layer:"osm:paths",kind:"line",color:"#c9b99a",width:4,source:"OSM",illustration:"path width"},{layer:"city:bridges",kind:"fill",color:"#8d8a84",source:"City",illustration:"deck colour"},{layer:"city:bridges",kind:"outline",color:"#0d4f6b",width:2,source:"City"},{layer:"city:trails",kind:"line",color:"#b9a67f",width:3,source:"City",illustration:"trail width"},{layer:"osm:crossings-line",kind:"line",color:"#e9e5da",width:6,source:"OSM",illustration:"crossing width"},{layer:"city:asphalt-paint",kind:"line",color:"#f4f1e6",width:1,source:"City"},{layer:"massgis:parcels",kind:"lot",color:"#4a5a7a55",width:.6,source:"MassGIS"},{layer:"mbta:bus",kind:"line",color:"#a479c288",width:.8,source:"MBTA"},{layer:"mbta:rail",kind:"line",color:"#6d2f94",width:3,source:"MBTA"},{layer:"mbta:stops",kind:"dot",color:"#6d2f94",radius:2,source:"MBTA"},{layer:"osm:crossings",kind:"dot",color:"#f4f1e6",radius:2,source:"OSM"},{layer:"osm:signals",kind:"dot",color:"#3b3b3b",radius:2.5,source:"OSM"}],building:{walls:["#d9ccb6","#cbb79c","#bba78f","#e2d8c6","#aaa59b","#c08a68","#d3c2a3","#b9b2a4"],roof:"#77706a",edge:"#5e5750",slab:"#efebe0",slabRoof:"#f4f1e8",slabEdge:"#4b4336"},illustrations:["sky and clouds","sunlight and shadows","ground colour","surface colours and textures","street widths","kerb lines and height","paint line width","wall colours","roof edge band","window rhythm","signal posts","tree canopies"],fog:[700,2e3],light:{hemi:1.9,sun:2.2}},ng={geometry:$b,illustrated:Jb};function ig(s){return s=Math.imul(s^2654435769,2246822507),s^=s>>>13,Math.imul(s,3266489909)>>>0}function jb(s){let t=0;for(let e=0,n=s.length-2;e<s.length;n=e,e+=2)t+=s[n]*s[e+1]-s[e]*s[n+1];return t/2}function Qb(s,t,e){let n=1/0,i=-1/0,r=0,o=0,a=0;for(let u of s[5]){let f=u[0];for(let d=0;d<f.length;d+=2){let m=e(f[d]/10,f[d+1]/10);n=Math.min(n,m),i=Math.max(i,m),r+=f[d],o+=f[d+1],a++}}let l=t?t.get(s[0]):void 0,c=n-.3;if(!l)return{base:c,top:i+1.5,height:null};let h=Math.max(e(r/a/10,o/a/10)+l.ft,c+2);return{base:c,top:h,height:l.ft}}function sg(s,t,e,n,i,r={}){let o=[],a=[],l=[],c=[],h=[],u=[],f=[],m=new s.Color,x=i.name==="illustrated",g=0,p=(T,E,S)=>o.push(T,E,-S),v=(T,E)=>{m.set(T);for(let S=0;S<E;S++)a.push(m.r,m.g,m.b)};for(let T of t.b){let E=Qb(T,e,n);l.push(g);let S=1/0,b=1/0,R=-1/0,L=-1/0;for(let G of T[5])for(let B=0;B<G[0].length;B+=2)S=Math.min(S,G[0][B]/10),R=Math.max(R,G[0][B]/10),b=Math.min(b,G[0][B+1]/10),L=Math.max(L,G[0][B+1]/10);c.push({row:T[0],struct:T[1],imageryDate:T[2],imagery:T[3],type:T[4],...E,bbox:[S,b,R,L],rings:T[5]});let O=E.height!==null,V=i.building,k=O?x?V.walls[ig(T[0])%V.walls.length]:V.wall:V.slab,N=O?V.roof:V.slabRoof;for(let G of T[5]){for(let j of G){let ct=x&&O&&E.top-E.base>4?.8:0;for(let mt=0,Q=j.length-2;mt<j.length;Q=mt,mt+=2){let tt=j[Q]/10,U=j[Q+1]/10,F=j[mt]/10,$=j[mt+1]/10,Y=E.top-ct;p(tt,E.base,U),p(F,E.base,$),p(F,Y,$),p(tt,E.base,U),p(F,Y,$),p(tt,Y,U),v(k,6),g+=2,ct&&(p(tt,Y,U),p(F,Y,$),p(F,E.top,$),p(tt,Y,U),p(F,E.top,$),p(tt,E.top,U),v(V.edge,6),g+=2),O||f.push(tt,E.top+.05,-U,F,E.top+.05,-$)}}let B=[],K=[];G.forEach((j,ct)=>{let mt=[];for(let Q=0;Q<j.length;Q+=2)mt.push(new s.Vector2(j[Q]/10,j[Q+1]/10));ct?K.push(mt):B.push(...mt)});let at=B.concat(...K);for(let j of s.ShapeUtils.triangulateShape(B,K)){for(let ct of j)p(at[ct].x,E.top,at[ct].y);v(N,3),g++}if(x&&O&&E.height>=8){let j=G[0],ct=jb(j)>0?1:-1,mt=E.top-E.height+.6,Q=E.top-.8-.2,tt=Math.max(1,Math.round(E.height/10.5));for(let U=0,F=j.length-2;U<j.length;F=U,U+=2){let $=j[F]/10,Y=j[F+1]/10,rt=j[U]/10,dt=j[U+1]/10,xt=Math.hypot(rt-$,dt-Y);if(xt<6||Q-mt<5)continue;let D=ct*(dt-Y)/xt*.2,it=-ct*(rt-$)/xt*.2,Z=[$+D,Y+it],J=[rt+D,dt+it],H=Math.max(1,Math.round(xt/9));h.push(Z[0],mt,-Z[1],J[0],mt,-J[1],J[0],Q,-J[1],Z[0],mt,-Z[1],J[0],Q,-J[1],Z[0],Q,-Z[1]),u.push(0,0,H,0,H,tt,0,0,H,tt,0,tt)}}}}let y=new s.BufferGeometry;y.setAttribute("position",new s.Float32BufferAttribute(o,3)),y.setAttribute("color",new s.Float32BufferAttribute(a,3)),y.computeVertexNormals(),y.computeBoundingSphere();let _=new s.Mesh(y,r.material||new s.MeshLambertMaterial({vertexColors:!0,side:s.DoubleSide}));_.name="structures "+t.tile.join("_"),_.userData={source:"MassGIS",heights:e?"City":null,kind:"structures",starts:l,records:c},x&&(_.userData.illustration="wall colours and roof edge band");let M=null;if(f.length){let T=new s.BufferGeometry;T.setAttribute("position",new s.Float32BufferAttribute(f,3)),M=new s.LineSegments(T,r.edgeMaterial||new s.LineBasicMaterial({color:i.building.slabEdge})),M.name="height not mapped "+t.tile.join("_"),M.userData={source:"MassGIS",kind:"no-height outline"},M.raycast=()=>{}}let w=null;if(h.length){let T=new s.BufferGeometry;T.setAttribute("position",new s.Float32BufferAttribute(h,3)),T.setAttribute("uv",new s.Float32BufferAttribute(u,2)),w=new s.Mesh(T,r.windowMaterial||new s.MeshBasicMaterial({color:3424334})),w.name="window rhythm "+t.tile.join("_"),w.userData={illustration:"window rhythm",kind:"windows"},w.raycast=()=>{}}return{mesh:_,windows:w,outlines:M,starts:l,records:c}}function rg(s,t,e,n,i,r,o){let a=Math.round(1e3/i),l=[],c=[],h=[];for(let d=0;d<=a;d++)for(let m=0;m<=a;m++){let x=t*1e3+m*i,g=e*1e3+d*i;l.push(x,n(x,g),-g),c.push(m/a,d/a)}for(let d=0;d<a;d++)for(let m=0;m<a;m++){let x=d*(a+1)+m,g=x+1,p=x+a+1,v=p+1;h.push(x,g,v,x,v,p)}let u=new s.BufferGeometry;u.setAttribute("position",new s.Float32BufferAttribute(l,3)),u.setAttribute("uv",new s.Float32BufferAttribute(c,2)),u.setIndex(h),u.computeVertexNormals(),u.computeBoundingSphere();let f=new s.Mesh(u,new s.MeshLambertMaterial(r?{map:r}:{color:o.ground}));return f.name="ground "+t+"_"+e,f.userData={source:"USGS",kind:"ground",tile:[t,e]},o.groundIllustration&&(f.userData.illustration="ground and surface colours"),f}function og(s,t,e){let n=t.filter(u=>u.kind==="tree");if(!n.length)return null;let i=new s.Group;i.name="tree canopies",i.userData={illustration:"tree canopies",source:"City"};let r=new s.InstancedMesh(new s.IcosahedronGeometry(1,1),new s.MeshLambertMaterial({color:6258501,flatShading:!0}),n.length),o=new s.InstancedMesh(new s.CylinderGeometry(.5,.7,1,6),new s.MeshLambertMaterial({color:7034435}),n.length),a=new s.Matrix4,l=new s.Quaternion,c=new s.Vector3,h=new s.Vector3;n.forEach((u,f)=>{let d=e(u.x,u.y),m=7+ig(u.id)%5;a.compose(h.set(u.x,d+9+m*.8,-u.y),l,c.set(m,m*.85,m)),r.setMatrixAt(f,a),a.compose(h.set(u.x,d+5,-u.y),l,c.set(1,10,1)),o.setMatrixAt(f,a)});for(let u of[r,o])u.userData={illustration:"tree canopies"},u.raycast=()=>{},i.add(u);return i}function ag(s,t,e){let n=new s.Group;n.name="stations",n.userData={source:"MBTA",approximate:!0};let i=new s.MeshLambertMaterial({color:7155604});for(let r of t){let o=e(r.point[0],r.point[1]),a=new s.Mesh(new s.BoxGeometry(1,14,1),i);a.position.set(r.point[0],o+7,-r.point[1]);let l=new s.Mesh(new s.BoxGeometry(6,3,.6),i);l.position.set(r.point[0],o+14,-r.point[1]);for(let c of[a,l])c.userData={source:"MBTA",kind:"station",station:r,approximate:!0},n.add(c)}return n}function lg(s,t,e){if(!t.length)return null;let n=new s.InstancedMesh(new s.CylinderGeometry(.25,.3,1,6),new s.MeshLambertMaterial({color:4014147}),t.length),i=new s.InstancedMesh(new s.BoxGeometry(1.1,3.2,1.1),new s.MeshLambertMaterial({color:2829615}),t.length),r=new s.Matrix4,o=new s.Quaternion,a=new s.Vector3,l=new s.Vector3;t.forEach(([h,u],f)=>{let d=e(h,u);r.compose(l.set(h,d+7,-u),o,a.set(1,14,1)),n.setMatrixAt(f,r),r.compose(l.set(h,d+12.5,-u),o,a.set(1,1,1)),i.setMatrixAt(f,r)});let c=new s.Group;c.name="signal posts",c.userData={illustration:"signal posts",source:"OSM"};for(let h of[n,i])h.userData={illustration:"signal posts"},h.raycast=()=>{},c.add(h);return c}function cg(s){let t=[];return s.traverseVisible(e=>{e.userData&&e.userData.illustration&&t.push([e.name,e.userData.illustration])}),t}function hg(s,t,e,n){let i=[];if(t.position.length){let r=new s.BufferGeometry;r.setAttribute("position",new s.Float32BufferAttribute(t.position,3)),r.setAttribute("color",new s.Float32BufferAttribute(t.color,4)),r.computeVertexNormals(),r.computeBoundingSphere();let o=new s.Mesh(r,new s.MeshLambertMaterial({vertexColors:!0,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}));o.name="mapped ground "+n.join("_"),o.renderOrder=1,o.userData={kind:"overlay",sources:[...new Set(t.passes.map(a=>a.source))],passes:t.passes},e.name==="illustrated"&&(o.userData.illustration="ground and surface colours"),o.raycast=()=>{},i.push(o)}if(t.kerbs.length){let r=new s.BufferGeometry;r.setAttribute("position",new s.Float32BufferAttribute(t.kerbs,3)),r.computeVertexNormals();let o=new s.Mesh(r,new s.MeshLambertMaterial({color:12170410,side:s.DoubleSide}));o.name="kerbs "+n.join("_"),o.userData={illustration:"kerb height"},o.raycast=()=>{},i.push(o)}return i}var tS=180/Math.PI;function ug(s,t={}){if(!Array.isArray(s))throw new TypeError("paths must be an array");let e=t.nodeTolerance??1,n=t.headingLookahead??30,i=t.uTurnDegrees??150,r=t.sameStreetBias??60,o=t.maxHops??1e4,a=s.length,l=new Array(a),c=new Array(a),h=new Array(a),u=new Array(a),f=new Float64Array(a),d=new Uint8Array(a),m=new Int32Array(a),x=new Int32Array(a),g=1/0,p=1/0,v=-1/0,y=-1/0;for(let Q=0;Q<a;Q++){let tt=Array.isArray(s[Q])?s[Q]:[],U=tt[1];h[Q]=tt[0]==null?"":String(tt[0]),u[Q]=h[Q].trim().toLowerCase(),d[Q]=tt[2]?1:0;let F=U&&typeof U.length=="number"?U.length>>1:0,$=new Float64Array(F*2);for(let xt=0;xt<F*2;xt++){let D=+U[xt];if(!Number.isFinite(D)){F=0;break}$[xt]=D/10}let Y=new Float64Array(Math.max(F,1)),rt=-1,dt=-1;for(let xt=1;xt<F;xt++){let D=Math.hypot($[2*xt]-$[2*xt-2],$[2*xt+1]-$[2*xt-1]);Y[xt]=Y[xt-1]+D,D>0&&(rt<0&&(rt=xt-1),dt=xt-1)}if(l[Q]=F?$:new Float64Array(0),c[Q]=Y,f[Q]=F?Y[F-1]:0,m[Q]=rt,x[Q]=dt,f[Q]>0)for(let xt=0;xt<F;xt++){let D=$[2*xt],it=$[2*xt+1];D<g&&(g=D),D>v&&(v=D),it<p&&(p=it),it>y&&(y=it)}}function _(Q,tt,U){let F=c[Q],$=l[Q].length>>1,Y=0,rt=$-1;if(U>0){for(;Y<rt;){let dt=Y+rt+1>>1;F[dt]<=tt?Y=dt:rt=dt-1}return Y>x[Q]?x[Q]:Y}for(;Y<rt;){let dt=Y+rt>>1;F[dt]>=tt?rt=dt:Y=dt+1}return Y-1<m[Q]?m[Q]:Y-1}function M(Q,tt,U){let F=_(Q,tt,1),$=c[Q],Y=l[Q],rt=(tt-$[F])/($[F+1]-$[F]);return U[0]=Y[2*F]+rt*(Y[2*F+2]-Y[2*F]),U[1]=Y[2*F+1]+rt*(Y[2*F+3]-Y[2*F+1]),U}let w=new Int32Array(2*a).fill(-1),T=new Float64Array(4*a),E=[];{let Q=new Map,tt=[0,0],U=[0,0];for(let F=0;F<a;F++){if(!(f[F]>0))continue;let $=s[F],Y=$[1],rt=l[F].length>>1;for(let dt=0;dt<2;dt++){let xt=$[3+dt],D=l[F][dt?2*rt-2:0],it=l[F][dt?2*rt-1:1],Z=xt==null||xt===""?"p"+Y[dt?2*rt-2:0]+","+Y[dt?2*rt-1:1]:"n"+xt,J=Q.get(Z);if(J===void 0&&(J=E.length,E.push({x:D,y:it,ends:[]}),Q.set(Z,J)),Math.hypot(E[J].x-D,E[J].y-it)>e)continue;E[J].ends.push(2*F+dt),w[2*F+dt]=J;let H=Math.min(n,f[F]);M(F,dt?f[F]:0,tt),M(F,dt?f[F]-H:H,U);let lt=Math.hypot(U[0]-tt[0],U[1]-tt[1])||1;T[4*F+2*dt]=(U[0]-tt[0])/lt,T[4*F+2*dt+1]=(U[1]-tt[1])/lt}}}let S=(Q,tt,U,F)=>-Math.atan2(Q*F-tt*U,Q*U+tt*F)*tS;function b(Q,tt){let U=w[2*Q+tt];if(U<0)return[];let F=-T[4*Q+2*tt],$=-T[4*Q+2*tt+1],Y=[];for(let rt of E[U].ends){if(rt===2*Q+tt)continue;let dt=rt>>1,xt=rt&1,D=S(F,$,T[2*rt],T[2*rt+1]);Math.abs(D)>i||Y.push({i:dt,d:xt?f[dt]:0,dir:xt?-1:1,angle:D})}return Y}function R(Q,tt){let U=null,F=1/0;for(let $ of b(Q,tt)){let Y=Math.abs($.angle);u[Q]&&u[$.i]===u[Q]||(Y+=r),d[$.i]!==d[Q]&&(Y+=5),Y<F&&(F=Y,U=$)}return U}function L(Q){let tt=Q&&Q.i;if(!Number.isInteger(tt)||tt<0||tt>=a)throw new RangeError("bad path index: "+tt);let U=+Q.d;return U>0||(U=0),U>f[tt]&&(U=f[tt]),{i:tt,d:U,dir:Q.dir<0?-1:1}}let O=t.cellSize??200,V=()=>Math.floor((v-g)/O)+1,k=()=>Math.floor((y-p)/O)+1;if(g!==1/0)for(;V()*k()>4e6;)O*=2;let N=g===1/0?0:V(),G=g===1/0?0:k(),B=new Array(N*G);for(let Q=0;Q<a;Q++){if(!(f[Q]>0))continue;let tt=l[Q],U=c[Q];for(let F=m[Q];F<=x[Q];F++){if(U[F+1]===U[F])continue;let $=tt[2*F],Y=tt[2*F+1],rt=tt[2*F+2],dt=tt[2*F+3],xt=Math.floor((Math.min($,rt)-g)/O),D=Math.floor((Math.max($,rt)-g)/O),it=Math.floor((Math.min(Y,dt)-p)/O),Z=Math.floor((Math.max(Y,dt)-p)/O);for(let J=xt;J<=D;J++)for(let H=it;H<=Z;H++){let lt=H*N+J;(B[lt]||(B[lt]=[])).push(Q,F)}}}function K(Q,tt,U={}){if(!N||!Number.isFinite(Q)||!Number.isFinite(tt))return null;let F=U.maxDist??1/0,$=Math.floor((Q-g)/O),Y=Math.floor((tt-p)/O),rt=Math.max(Math.abs($),Math.abs($-N+1),Math.abs(Y),Math.abs(Y-G+1)),dt=1/0,xt=-1,D=0,it=0,Z=(H,lt)=>{if(H<0||lt<0||H>=N||lt>=G)return;let ht=B[lt*N+H];if(ht)for(let yt=0;yt<ht.length;yt+=2){let kt=ht[yt],Nt=ht[yt+1],I=l[kt],A=I[2*Nt],W=I[2*Nt+1],et=I[2*Nt+2]-A,ft=I[2*Nt+3]-W,ot=et*et+ft*ft,It=((Q-A)*et+(tt-W)*ft)/ot;It=It<0?0:It>1?1:It;let vt=Math.hypot(A+It*et-Q,W+It*ft-tt);(vt<dt||vt===dt&&kt<xt)&&(dt=vt,xt=kt,it=Nt,D=c[kt][Nt]+It*(c[kt][Nt+1]-c[kt][Nt]))}};for(let H=0;H<=rt;H++){if(H===0)Z($,Y);else for(let lt=-H;lt<=H;lt++)Z($+lt,Y-H),Z($+lt,Y+H),lt>-H&&lt<H&&(Z($-H,Y+lt),Z($+H,Y+lt));if(dt<=H*O||H*O>F)break}if(xt<0||dt>F)return null;let J=1;if(U.dx!=null||U.dy!=null){let H=l[xt];J=(H[2*it+2]-H[2*it])*(U.dx||0)+(H[2*it+3]-H[2*it+1])*(U.dy||0)<0?-1:1}return{i:xt,d:D,dir:J,dist:dt}}function at(Q){let{i:tt,d:U,dir:F}=L(Q),$=l[tt];if(!(f[tt]>0))return{x:$.length?$[0]:NaN,y:$.length?$[1]:NaN,dx:0,dy:0,name:h[tt]};let Y=_(tt,U,F),rt=c[tt],dt=rt[Y+1]-rt[Y],xt=(U-rt[Y])/dt,D=$[2*Y+2]-$[2*Y],it=$[2*Y+3]-$[2*Y+1];return{x:$[2*Y]+xt*D,y:$[2*Y+1]+xt*it,dx:F*D/dt,dy:F*it/dt,name:h[tt]}}function j(Q,tt){let{i:U,d:F,dir:$}=L(Q);if(tt=+tt,!tt||!(f[U]>0))return{i:U,d:F,dir:$};if(tt<0){let rt=j({i:U,d:F,dir:-$},-tt);return{i:rt.i,d:rt.d,dir:-rt.dir}}let Y=tt;for(let rt=0;;rt++){let dt=$>0?f[U]-F:F;if(Y<=dt)return F+=$*Y,{i:U,d:F<0?0:F>f[U]?f[U]:F,dir:$};Y-=dt,F=$>0?f[U]:0;let xt=rt<o?R(U,$>0?1:0):null;if(!xt)return{i:U,d:F,dir:$};U=xt.i,F=xt.d,$=xt.dir}}function ct(Q,{maxAhead:tt=5280,limit:U=3}={}){let{i:F,d:$,dir:Y}=L(Q),rt=[],dt=new Set;if(!(f[F]>0))return rt;let xt=0;for(let D=0;D<o&&rt.length<U;D++){xt+=Y>0?f[F]-$:$;let it=Y>0?1:0;if(xt>tt||dt.has(2*F+it))break;dt.add(2*F+it);let Z=b(F,it);if(!Z.length)break;Z.length>1&&rt.push(Z.slice().sort((J,H)=>J.angle-H.angle).map(J=>({pos:{i:J.i,d:J.d,dir:J.dir},name:h[J.i],angle:Math.round(J.angle*10)/10+0,major:!!d[J.i],distance:xt}))),{i:F,d:$,dir:Y}=Z.length===1?Z[0]:R(F,it)}return rt}function mt(Q,{maxAhead:tt=600}={}){return ct(Q,{maxAhead:tt,limit:1})[0]??[]}return{nearest:K,sample:at,advance:j,turns:mt,junctions:ct}}var Ws={roads:"road surface widened from OpenStreetMap centerlines to the City sidewalk edges",finish:"asphalt grain and cracks, concrete slab joints, granite kerbs, worn paint and tree pits",centreLines:"yellow on paired City road lines",curbs:"kerbs along City sidewalk edges beside a street",markings:"paint line width",footpaths:"path width",walksFromLines:"sidewalk width from OpenStreetMap lines"},eS=/^(motorway|trunk|primary|secondary)(_link)?$/,fg=s=>s.kind==="line"&&si(s.tags||{})>0&&!/^(proposed|construction|raceway)$/.test(s.tags.highway),ri=s=>typeof s[0]=="number"?[s]:s;function nS(s){let t=s.length;return t>4&&s[0]===s[t-2]&&s[1]===s[t-1]?s.slice(0,t-2):s}function Jd(s,t,e){let n=!1;for(let i=0,r=e.length-2;i<e.length;r=i,i+=2)e[i+1]>t!=e[r+1]>t&&s<(e[r]-e[i])*(t-e[i+1])/(e[r+1]-e[i+1])+e[i]&&(n=!n);return n}function iS(s){let t=s.map(nS).filter(i=>i.length>=6);if(t.length<2)return t.map(i=>[i]);let e=t.map((i,r)=>t.reduce((o,a,l)=>o+(l!==r&&Jd(i[0],i[1],a)?1:0),0)),n=t.filter((i,r)=>e[r]%2===0).map(i=>[i]);return t.forEach((i,r)=>{if(e[r]%2===0)return;let o=n.find(a=>Jd(i[0],i[1],a[0]));o&&o.push(i)}),n}function vu(s,t,e){let n=[];for(let i=0;i<8;i++)n.push(Math.round(s+e*Math.cos(i*Math.PI/4)),Math.round(t+e*Math.sin(i*Math.PI/4)));return[n]}function fo(s,t,e=!0){let n=[],i=t*5;for(let r=2;r<s.length;r+=2){let o=s[r-2],a=s[r-1],l=s[r],c=s[r+1],h=Math.hypot(l-o,c-a);if(h<1)continue;let u=-(c-a)/h*i,f=(l-o)/h*i;n.push([[o+u,a+f,o-u,a-f,l-u,c-f,l+u,c+f].map(Math.round)])}if(e&&t>1.5)for(let r=0;r<s.length;r+=2)n.push(vu(s[r],s[r+1],i));return n}function sS(s){let e=new Map;for(let{line:n,half:i}of s)for(let r=2;r<n.length;r+=2){let o=[n[r-2],n[r-1],n[r],n[r+1],i],a=Math.floor(Math.min(o[0],o[2])/500),l=Math.floor(Math.max(o[0],o[2])/500),c=Math.floor(Math.min(o[1],o[3])/500),h=Math.floor(Math.max(o[1],o[3])/500);for(let u=a;u<=l;u++)for(let f=c;f<=h;f++){let d=ji(u,f),m=e.get(d);m||e.set(d,m=[]),m.push(o)}}return{edge(n,i){let r=1/0,o=Math.floor(n/500),a=Math.floor(i/500);for(let l=o-1;l<=o+1;l++)for(let c=a-1;c<=a+1;c++)for(let[h,u,f,d,m]of e.get(ji(l,c))||[]){let x=f-h,g=d-u,p=Math.max(0,Math.min(1,((n-h)*x+(i-u)*g)/(x*x+g*g||1))),v=h+p*x-n,y=u+p*g-i;r=Math.min(r,Math.sqrt(v*v+y*y)-m)}return r},across(n,i,r,o){let a=Math.floor(n/500),l=Math.floor(i/500);for(let c=a-1;c<=a+1;c++)for(let h=l-1;h<=l+1;h++)for(let[u,f,d,m,x]of e.get(ji(c,h))||[]){let g=d-u,p=m-f,v=g*g+p*p||1,y=Math.max(0,Math.min(1,((n-u)*g+(i-f)*p)/v));if(!(Math.hypot(u+y*g-n,f+y*p-i)>x+50)&&Math.abs((g*r+p*o)/Math.sqrt(v))<.35)return!0}return!1}}}function rS(s,t,e=9){let n=[];for(let i of s){let r=i[0],o=r.length/2,a=null,l=()=>{a&&a.length>=4&&n.push(a),a=null};for(let c=0;c<o;c++){let h=r[2*c],u=r[2*c+1],f=r[(2*c+2)%r.length],d=r[(2*c+3)%r.length];t.edge((h+f)/2,(u+d)/2)<=e*10&&Math.hypot(f-h,d-u)>=3?(a||(a=[h,u]),a.push(f,d)):l()}l()}return n}function oS(s){let t=s.filter(fg).flatMap(o=>ri(o.g).map(a=>({f:o,line:a}))),e=new Map;for(let{line:o}of t)for(let a=0;a<o.length;a+=2){let l=o[a]+","+o[a+1];e.set(l,(e.get(l)||0)+(a===0||a===o.length-2?2:1))}let n=new Map,i=(o,a)=>{let l=o+","+a;return n.has(l)||n.set(l,n.size+1),n.get(l)},r=[];for(let{f:o,line:a}of t){let l=o.tags.name||"",c=eS.test(o.tags.highway)?1:0,h=0;for(let u=2;u<a.length;u+=2){if(!(u===a.length-2)&&e.get(a[u]+","+a[u+1])<2)continue;let d=a.slice(h,u+2);d.length>=4&&r.push([l,d,c,i(d[0],d[1]),i(d[d.length-2],d[d.length-1])]),h=u}}return r}var ji=(s,t)=>(s+32768)*65536+(t+32768);function dg(s,t=300){let e=new Map,n=(i,r,o)=>{let a=ji(i,r),l=e.get(a);l||e.set(a,l=[]),l.push(o)};return s.forEach((i,r)=>{for(let o of i)for(let a=0;a<o.length;a+=2){let l=o[a],c=o[a+1],h=o[(a+2)%o.length],u=o[(a+3)%o.length],f=Math.floor(Math.min(l,h)/t),d=Math.floor(Math.max(l,h)/t),m=Math.floor(Math.min(c,u)/t),x=Math.floor(Math.max(c,u)/t);for(let g=f;g<=d;g++)for(let p=m;p<=x;p++)n(g,p,[l,c,h,u,r])}}),{ray(i,r,o,a,l){let c=i+o*l,h=r+a*l,u=Math.floor(Math.min(i,c)/t),f=Math.floor(Math.max(i,c)/t),d=Math.floor(Math.min(r,h)/t),m=Math.floor(Math.max(r,h)/t),x=1/0;for(let g=u;g<=f;g++)for(let p=d;p<=m;p++)for(let[v,y,_,M]of e.get(ji(g,p))||[]){let w=_-v,T=M-y,E=o*T-a*w;if(Math.abs(E)<1e-9)continue;let S=((v-i)*T-(y-r)*w)/E,b=((v-i)*a-(y-r)*o)/E;S>0&&S<x&&b>=0&&b<=1&&(x=S)}return x<=l?x:1/0},within(i,r){let o=e.get(ji(Math.floor(i/t),Math.floor(r/t)));if(!o)return-1;let a=new Set(o.map(l=>l[4]));for(let l of a){let c=!1;for(let h of s[l])Jd(i,r,h)&&(c=!c);if(c)return l}return-1}}}function aS(s,t,e){let n=t*5,i=n*.45,r=n+120,o=150,a=[];for(let p=0;p<s.length;p+=2){let v=s[p],y=s[p+1];if(p){let _=s[p-2],M=s[p-1],w=Math.hypot(v-_,y-M);if(w<1)continue;let T=Math.ceil(w/o);for(let E=1;E<T;E++)a.push([_+(v-_)*E/T,M+(y-M)*E/T,p])}a.push([v,y,p,!0])}if(a.length<2)return[];let l=p=>{let v=a[Math.max(0,p-1)],y=a[Math.min(a.length-1,p+1)],_=y[0]-v[0],M=y[1]-v[1],w=Math.hypot(_,M)||1;return[_/w,M/w]},c=[],h=[],u=[];for(let p=0;p<a.length;p++){let[v,y]=l(p),_=-y,M=v;u.push([_,M]);let w=e?e.ray(a[p][0],a[p][1],_,M,r):1/0,T=e?e.ray(a[p][0],a[p][1],-_,-M,r):1/0;c.push(w<1/0&&w>=i?Math.max(n,w+6):null),h.push(T<1/0&&T>=i?Math.max(n,T+6):null)}let f=p=>{let v=p.slice();for(let y=0;y<p.length;y++){if(p[y]!=null)continue;let _=null,M=1/0;for(let w=Math.max(0,y-4);w<=Math.min(p.length-1,y+4);w++)p[w]!=null&&Math.abs(w-y)<M&&(M=Math.abs(w-y),_=p[w]);v[y]=_??n}return v.map((y,_)=>[v[Math.max(0,_-1)],y,v[Math.min(v.length-1,_+1)]].sort((M,w)=>M-w)[1])},d=f(c),m=f(h),x=[],g=(p,v)=>{let[y,_]=u[p],M=v>0?d[p]:-m[p];return[Math.round(a[p][0]+y*M),Math.round(a[p][1]+_*M)]};for(let p=1;p<a.length;p++){let v=g(p-1,1),y=g(p-1,-1),_=g(p,-1),M=g(p,1);x.push([[...v,...y,..._,...M]])}if(t>1.5){let v=a.length-1;x.push(vu(a[0][0],a[0][1],Math.max(d[0],m[0]))),x.push(vu(a[v][0],a[v][1],Math.max(d[v],m[v])));for(let y=1;y<v;y++)a[y][3]&&x.push(vu(a[y][0],a[y][1],Math.min(d[y],m[y])))}return x}var pg=/^(bricks|paving_stones|sett|cobblestone|unhewn_cobblestone)$/,lS=/^asphalt$/,cS=/^(dirt|ground|unpaved|gravel|fine_gravel|crushed_stone|compacted|earth|mud|sand|grass|woodchips|pebblestone)$/,hS=/^(paved|asphalt|concrete|paving_stones|bricks|concrete:plates)$/;function Kd(s,t=1){return s?pg.test(s)?2:lS.test(s)?3:cS.test(s)?5:1:t}function uS(s,t,e=dg(s)){let n=s.map(()=>[0,0,0,0,0,0]);for(let i of t){let r=Kd(i.tags&&i.tags.surface,0);if(!(!r||r===1))for(let o of ri(i.g))for(let a=2;a<o.length;a+=2){let l=e.within((o[a-2]+o[a])/2,(o[a-1]+o[a+1])/2);l>=0&&(n[l][r]+=Math.hypot(o[a]-o[a-2],o[a+1]-o[a-1]))}}return n.map(i=>{let r=1,o=0;for(let a of[2,3,5])i[a]>o&&(o=i[a],r=a===5?1:a);return r})}function fS(s){let e=new Map;return s.forEach((n,i)=>{for(let r=2;r<n.length;r+=2){let o=ji(Math.floor((n[r-2]+n[r])/2/200),Math.floor((n[r-1]+n[r+1])/2/200));e.has(o)||e.set(o,[]),e.get(o).push([n[r-2],n[r-1],n[r],n[r+1],i])}}),s.map((n,i)=>{let r=0,o=0;for(let a=2;a<n.length;a+=2){let l=n[a-2],c=n[a-1],h=n[a],u=n[a+1],f=Math.hypot(h-l,u-c);if(f<1)continue;r+=f;let d=(l+h)/2,m=(c+u)/2,x=(h-l)/f,g=(u-c)/f,p=Math.floor(d/200),v=Math.floor(m/200),y=!1;for(let _=p-1;_<=p+1&&!y;_++)for(let M=v-1;M<=v+1&&!y;M++)for(let[w,T,E,S,b]of e.get(ji(_,M))||[]){if(b===i)continue;let R=E-w,L=S-T,O=Math.hypot(R,L);if(O<1||Math.abs((R*x+L*g)/O)<.97)continue;let V=Math.max(0,Math.min(1,((d-w)*R+(m-T)*L)/(O*O))),k=Math.hypot(w+V*R-d,T+V*L-m);if(k>=3&&k<=16){y=!0;break}}y&&(o+=f)}return r>0&&o/r>.6?1:0})}function dS(s,t,e,n=1,i=0){let r=e/2,o=[];for(let[a,l]of[[-1,-1],[1,-1],[1,1],[-1,1]])o.push(Math.round(s+(a*n-l*i)*r),Math.round(t+(a*i+l*n)*r));return[o]}function pS(s,t){let e=[],n=[],i=[],r=[];for(let l of s)for(let c of ri(l.g))(l.p&&l.p.Type)==="ROAD"&&r.push(c);let o=fS(r),a=0;for(let l of s){let c=l.p&&l.p.Type||"ROAD";for(let h of ri(l.g)){let u=h.length===4?Math.hypot(h[2]-h[0],h[3]-h[1])/10:1/0,f=.5,d=0;c==="CROSSWALK"?f=u<=16?1.5:.5:c==="PARKING"?f=.33:(d=o[a++],!d&&t&&u>=8&&u<=40&&t.across((h[0]+h[2])/2,(h[1]+h[3])/2,(h[2]-h[0])/(u*10),(h[3]-h[1])/(u*10))&&(f=1));for(let m of fo(h,f,!1))e.push(m),n.push(d);for(let m of fo(h,c==="CROSSWALK"?4:10,!1))i.push(m)}}return{polys:e,paint:n,pads:i}}function mg(s,t=[]){let e=b=>s[b]||[],n=e("city:sidewalks").length>0,i=b=>b.kind!=="line"&&b.kind!=="point",r=(b,R=()=>!0)=>b.flatMap(L=>e(L).filter(O=>i(O)&&R(O)).flatMap(O=>iS(ri(O.g)))),o=e("osm:streets").filter(fg),a=sS(o.flatMap(b=>ri(b.g).map(R=>({line:R,half:si(b.tags)*5})))),l=n?r(["city:sidewalks"]):e("osm:sidewalks").flatMap(b=>ri(b.g).flatMap(R=>fo(R,5))),c,h=()=>n?c??=dg(l):null,u=o.flatMap(b=>ri(b.g).map(R=>({line:R,w:si(b.tags)}))),f=u.flatMap(b=>fo(b.line,b.w)),d=new Map,m=(b,R,L)=>{let O=[];for(let V of u){V.box||(V.box=mS(V.line));let[k,N,G,B]=V.box,K=b*10,at=R*10,j=L*10;if(!(k>K+j||G<K-j||N>at+j||B<at-j)){d.has(V)||d.set(V,aS(V.line,V.w,h()));for(let ct of d.get(V))O.push(ct)}}return O},x={roads:Ws.roads,markings:Ws.markings,footpaths:Ws.footpaths,finish:Ws.finish,centreLines:Ws.centreLines};n?x.curbs=Ws.curbs:x.walks=Ws.walksFromLines;let g=e("osm:sidewalks").filter(b=>b.kind==="line"),p=()=>n?uS(l,g,h()):g.flatMap(b=>ri(b.g).flatMap(R=>fo(R,5).map(()=>Kd(b.tags.surface==="asphalt"||pg.test(b.tags.surface||"")?b.tags.surface:null)))),v=[],y=[];for(let b of e("osm:paths")){if(b.kind!=="line"||b.tags.highway==="steps")continue;let R=Kd(b.tags.surface,3);for(let L of ri(b.g))for(let O of fo(L,5))v.push(O),y.push(R)}let _=b=>hS.test(b.tags&&b.tags.surface||""),M,w=()=>M??=pS(e("city:asphalt-paint"),a),T=()=>{let b=[],R=h();if(R)for(let L of t){if(L.kind!=="tree")continue;let O=Math.round(L.x*10),V=Math.round(L.y*10),k=R.within(O,V);if(k<0)continue;let[N,G]=gS(l[k][0]);b.push(dS(O,V,40,N,G))}return b},E=(b,R,L)=>{let O;Object.defineProperty(b,R,{enumerable:!0,get:()=>O??=L()})},S={roads:f,fitRoads:m,walks:l,drives:r(["city:driveways"],b=>!(b.p&&b.p.Type==="UNPAVED")),gravel:r(["city:driveways"],b=>!!(b.p&&b.p.Type==="UNPAVED")),parking:[],footpaths:v,pathKinds:y,plazas:r(["osm:parks"],_),lawns:[...r(["osm:parks"],b=>!_(b)),...r(["city:parks-rec","city:open-space","city:cemeteries","city:recreation"])],islands:[],curbs:n?rS(l,a):[],paths:oS(e("osm:streets")),lights:[],water:r(["osm:water","city:ponds","city:mystic-river"]),trees:t.filter(b=>b.kind==="tree").map(b=>[Math.round(b.x*10),Math.round(b.y*10),b.dbh||0]),illustration:x};return E(S,"walkKinds",p),E(S,"markings",()=>w().polys),E(S,"markingPaint",()=>w().paint),E(S,"paintPads",()=>w().pads),E(S,"wells",T),S}function mS(s){let t=1/0,e=1/0,n=-1/0,i=-1/0;for(let r=0;r<s.length;r+=2)t=Math.min(t,s[r]),n=Math.max(n,s[r]),e=Math.min(e,s[r+1]),i=Math.max(i,s[r+1]);return[t,e,n,i]}function gS(s){let t=0,e=1,n=0;for(let i=0;i<s.length;i+=2){let r=s[(i+2)%s.length]-s[i],o=s[(i+3)%s.length]-s[i+1],a=Math.hypot(r,o);a>t&&(t=a,e=r/a,n=o/a)}return[e,n]}var gg="../../";async function Qi(s){let t=await fetch(gg+s);if(!t.ok)throw new Error(s+" "+t.status);if(!s.endsWith(".gz"))return t.json();let e=await new Response(t.body.pipeThrough(new DecompressionStream("gzip"))).text();return JSON.parse(e)}async function xS(s){let t=await fetch(gg+s);if(!t.ok)throw new Error(s+" "+t.status);return t.text()}function yS(s,t){let n=(i,r,o=[0,0])=>(o[0]=(s.surface(i+2,r)-s.surface(i-2,r))/4,o[1]=(s.surface(i,r+2)-s.surface(i,r-2))/4,o);return{enabled:!0,data:{grid:{west:s.west,north:s.north}},elevationAt:(i,r)=>s.surface(i,r),slopeAt:n,normalAt(i,r,o){let[a,l]=n(i,r);return(o||t()).set(-a,1,l).normalize()}}}function xg(s){let t={manifest:null,terrain:null,viewerTerrain:null,layers:{},items:new Map,heights:null,trees:[],stations:[],boundary:null,streets:null,nav:null,tiles:new Map};return t.load=async()=>{t.manifest=await Qi("data/medford/walk/manifest.json");let e=Object.fromEntries(t.manifest.layers.map(n=>[n.key,n]));return t.terrain=Z0(await Qi(e.terrain.path)),t.viewerTerrain=yS(t.terrain,()=>new s.THREE.Vector3),t},t.loadLayers=async e=>{let n=t.manifest,i=new Map,r={},o=null,a=[],l=null,c=[],h=n.osm.layers.map(async f=>{let d=await Qi(f.path);if(f.key==="boundary")return void(o=d.features.flatMap(g=>g.g));r["osm:"+f.key]=d.features;let m=d.features.filter(g=>g.kind==="line"&&(f.key==="water"||f.key==="crossings")),x=d.features.filter(g=>!m.includes(g));Ki(x,i,"osm:"+f.key),Ki(m,i,"osm:"+f.key+"-line")}),u=Object.fromEntries(n.layers.map(f=>[f.key,f]));return h.push(Qi(u["service-shapes"].path).then(f=>{Ki(f.shapes.map(d=>({g:d.line.flat().map(m=>Math.round(m*10)),route:d.route})),i,"mbta:rail"),a=f.stations})),h.push(Qi(u["bus-routes"].path).then(f=>{let d=[];for(let m of f.routes)for(let x of m.patterns)x.typicality==="typical"&&d.push({g:x.line.flat().map(g=>Math.round(g*10)),route:m.name});Ki(d,i,"mbta:bus"),Ki(f.stops.map(m=>({g:m.point.map(x=>Math.round(x*10)),stop:m})),i,"mbta:stops")})),e&&n.city&&(h.push(...n.city.layers.map(async f=>{let d=(await Qi(f.path)).features;r["city:"+f.key]=d,Ki(d,i,"city:"+f.key)})),h.push(xS(n.city.heights.path).then(f=>l=j0(f))),h.push(Qi(n.city.trees.path).then(f=>{c=Q0(f),Ki(c.map(d=>({g:[d.x*10,d.y*10],kind:d.kind,tree:d})),i,"city:trees")}))),await Promise.all(h),Object.assign(t,{layers:r,items:i,boundary:o,stations:a,heights:l,trees:c}),t.streets=mg(r,c),t.nav=t.streets.paths.length?ug(t.streets.paths):null,t},t.walkTile=e=>{if(t.tiles.has(e))return t.tiles.get(e);let n=t.manifest.tiles.find(r=>Ji(...r.tile)===e),i=n?Qi("data/medford/walk/"+n.file):Promise.resolve({tile:e.split("_").map(Number),b:[],p:[]});return t.tiles.set(e,i),i},t.radius=e=>(s.phone()?1400:2e3)*(e==="illustrated"?.75:1),t.level=(e,n)=>n==="geometry"&&e<=(s.phone()?200:320)?3:e<=900?2:1,t.plan=(e,n,i,r)=>{let o=t.radius(i),a=t.terrain.bounds,l=yu(e,n,o).filter(u=>(u.i+1)*1e3>a.west&&u.i*1e3<a.east&&(u.j+1)*1e3>a.south&&u.j*1e3<a.north).map(u=>({...u,level:t.level(u.d,i)})),c=new Set(l.map(u=>u.key)),h=[...r].filter(u=>{let[f,d]=u.split("_").map(Number);return!c.has(u)&&Math.hypot((f+.5)*1e3-e,(d+.5)*1e3-n)>o+900});return{wanted:l,drop:h}},t}function jd(s){let t;do t=s.next();while(!t.done);return t.value}function ep(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=vg(s,0,i,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=SS(s,t,r,e)),s.length>80*e){a=s[0],l=s[1];let h=a,u=l;for(let f=e;f<i;f+=e){let d=s[f],m=s[f+1];d<a&&(a=d),m<l&&(l=m),d>h&&(h=d),m>u&&(u=m)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return Hl(r,o,e,a,l,c,0),o}function vg(s,t,e,n,i){let r;if(i===US(s,t,e,n)>0)for(let o=t;o<e;o+=n)r=yg(o/n|0,s[o],s[o+1],r);else for(let o=e-n;o>=t;o-=n)r=yg(o/n|0,s[o],s[o+1],r);return r&&po(r,r.next)&&(Xl(r),r=r.next),r}function Xs(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(po(e,e.next)||we(e.prev,e,e.next)===0)){if(Xl(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Hl(s,t,e,n,i,r,o){if(!s)return;!o&&r&&CS(s,n,i,r);let a=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?_S(s,n,i,r):vS(s)){t.push(l.i,s.i,c.i),Xl(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=MS(Xs(s),t),Hl(s,t,e,n,i,r,2)):o===2&&bS(s,t,e,n,i,r):Hl(Xs(s),t,e,n,i,r,1);break}}}function vS(s){let t=s.prev,e=s,n=s.next;if(we(t,e,n)>=0)return!1;let i=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(i,r,o),u=Math.min(a,l,c),f=Math.max(i,r,o),d=Math.max(a,l,c),m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=f&&m.y>=u&&m.y<=d&&Gl(i,a,r,l,o,c,m.x,m.y)&&we(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function _S(s,t,e,n){let i=s.prev,r=s,o=s.next;if(we(i,r,o)>=0)return!1;let a=i.x,l=r.x,c=o.x,h=i.y,u=r.y,f=o.y,d=Math.min(a,l,c),m=Math.min(h,u,f),x=Math.max(a,l,c),g=Math.max(h,u,f),p=Qd(d,m,t,e,n),v=Qd(x,g,t,e,n),y=s.prevZ,_=s.nextZ;for(;y&&y.z>=p&&_&&_.z<=v;){if(y.x>=d&&y.x<=x&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&Gl(a,h,l,u,c,f,y.x,y.y)&&we(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=d&&_.x<=x&&_.y>=m&&_.y<=g&&_!==i&&_!==o&&Gl(a,h,l,u,c,f,_.x,_.y)&&we(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=p;){if(y.x>=d&&y.x<=x&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&Gl(a,h,l,u,c,f,y.x,y.y)&&we(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=v;){if(_.x>=d&&_.x<=x&&_.y>=m&&_.y<=g&&_!==i&&_!==o&&Gl(a,h,l,u,c,f,_.x,_.y)&&we(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function MS(s,t){let e=s;do{let n=e.prev,i=e.next.next;!po(n,i)&&Mg(n,e,e.next,i)&&Wl(n,i)&&Wl(i,n)&&(t.push(n.i,e.i,i.i),Xl(e),Xl(e.next),e=s=i),e=e.next}while(e!==s);return Xs(e)}function bS(s,t,e,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&PS(o,a)){let l=bg(o,a);o=Xs(o,o.next),l=Xs(l,l.next),Hl(o,t,e,n,i,r,0),Hl(l,t,e,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function SS(s,t,e,n){let i=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:s.length,c=vg(s,a,l,n,!1);c===c.next&&(c.steiner=!0),i.push(IS(c))}i.sort(wS);for(let r=0;r<i.length;r++)e=TS(i[r],e);return e}function wS(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function TS(s,t){let e=AS(s,t);if(!e)return t;let n=bg(e,s);return Xs(n,n.next),Xs(e,e.next)}function AS(s,t){let e=t,n=s.x,i=s.y,r=-1/0,o;if(po(s,e))return e;do{if(po(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let u=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&_g(i<c?n:r,i,l,c,i<c?r:n,i,e.x,e.y)){let u=Math.abs(i-e.y)/(n-e.x);Wl(e,s)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&ES(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function ES(s,t){return we(s.prev,s,t.prev)<0&&we(t.next,s,s.next)<0}function CS(s,t,e,n){let i=s;do i.z===0&&(i.z=Qd(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,RS(i)}function RS(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,e*=2}while(t>1);return s}function Qd(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function IS(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function _g(s,t,e,n,i,r,o,a){return(i-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(i-o)*(n-a)}function Gl(s,t,e,n,i,r,o,a){return!(s===o&&t===a)&&_g(s,t,e,n,i,r,o,a)}function PS(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!DS(s,t)&&(Wl(s,t)&&Wl(t,s)&&LS(s,t)&&(we(s.prev,s,t.prev)||we(s,t.prev,t))||po(s,t)&&we(s.prev,s,s.next)>0&&we(t.prev,t,t.next)>0)}function we(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function po(s,t){return s.x===t.x&&s.y===t.y}function Mg(s,t,e,n){let i=Mu(we(s,t,e)),r=Mu(we(s,t,n)),o=Mu(we(e,n,s)),a=Mu(we(e,n,t));return!!(i!==r&&o!==a||i===0&&_u(s,e,t)||r===0&&_u(s,n,t)||o===0&&_u(e,s,n)||a===0&&_u(e,t,n))}function _u(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Mu(s){return s>0?1:s<0?-1:0}function DS(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&Mg(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Wl(s,t){return we(s.prev,s,s.next)<0?we(s,t,s.next)>=0&&we(s,s.prev,t)>=0:we(s,t,s.prev)<0||we(s,s.next,t)<0}function LS(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function bg(s,t){let e=tp(s.i,s.x,s.y),n=tp(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function yg(s,t,e,n){let i=tp(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Xl(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function tp(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function US(s,t,e,n){let i=0;for(let r=t,o=e-n;r<e;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var ww=new gt(15592156),Tw=new gt(16762454),Aw=new gt(11051153),Ew=new gt(8682864);var In=512,Sg=In-1,ql=(s,t)=>((t&Sg)*In+(s&Sg))*4,bu=s=>Math.max(0,Math.min(255,Math.round(s)));function FS(s=14091){let t=new Uint8Array(In*In*4),e=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296;for(let r=0;r<t.length;r+=4)t[r]=bu(115+(e()-.5)*112),t[r+1]=e()*256;for(let r=0;r<34e3;++r){let o=e()*In,a=e()*In,l=.67+e()**4*2.6,c=l*(.54+.48*e()),h=48+e()**1.3*195,u=e()-.5;for(let f=Math.floor(a-c);f<=a+c;f++)for(let d=Math.floor(o-l*1.5);d<=o+l*1.5;d++){let m=(f-a)/c,x=(d-o)/l+m*u;if(Math.max(Math.abs(x),Math.abs(m),(Math.abs(x)+Math.abs(m))*.68)>=1)continue;let p=ql(d,f);t[p]=bu(t[p]*.25+h*.75+(m-x)*31)}}function n(r,o,a){let l=r-r%a,c=o-o%a,h=(r-l)/a,u=(o-c)/a;h*=h*(3-2*h),u*=u*(3-2*u);let f=d=>t[ql(l,d)+1]*(1-h)+t[ql(l+a,d)+1]*h;return f(c)*(1-u)+f(c+a)*u-128}for(let r=0;r<In;r++)for(let o=0;o<In;o++)t[ql(o,r)+2]=bu(128+.77*n(o,r,32)+.49*n(o,r,8)+.34*n(o,r,2));function i(r,o,a,l,c,h){let u=a;for(let f=0;f<l;f++){f%7===0&&(a=u+(e()-.5)*1.45);let d=a+(e()-.5)*1.55;r+=Math.cos(d)*.72,o+=Math.sin(d)*.72;let m=c*(.46+.68*Math.sin(Math.PI*f/l));for(let x=Math.floor(o)-1;x<=o+2;x++)for(let g=Math.floor(r)-1;g<=r+2;g++){let p=ql(g,x)+3,v=1/(1+((g-r)**2+(x-o)**2)/(m*m));t[p]=Math.max(t[p],bu(291*v*Math.min(1,(l-f)/11,(f+1)/6)))}h&&e()<.018&&i(r,o,a+(e()<.5?-1:1),27+e()*84,c*.68,!1)}}for(let r=0;r<21;r++)i(e()*In,e()*In,Math.PI*e(),70+e()*195,.31+e()*.64,!0);return t}var oi;function Yl(){return oi||(oi=new Ie(FS(),In,In),oi.wrapS=oi.wrapT=Je,oi.magFilter=pe,oi.minFilter=Oe,oi.generateMipmaps=!0,oi.anisotropy=4,oi.needsUpdate=!0),oi}var Zl=`
uniform sampler2D pvBed;
float pvHash(vec2 p){
  vec3 a = fract(p.xyx*vec3(.1031,.103,.0973));
  a += dot(a,a.yzx+33.33);
  return fract((a.x+a.y)*a.z);
}
// A few dry leaf fragments catch on road edges. The mask is driven by
// the local curb or path shoulder and never applied to the driving line.
vec3 pvDebris(vec3 base,vec2 p,float shoulder,float pixel) {
  if(shoulder<.08 || pixel>.15) return base;
  vec2 uv=p*1.41;
  vec2 id=floor(uv);
  float a=pvHash(id), b=pvHash(id+vec2(31.,52.));
  vec2 v=normalize(vec2(a-.46,max(.036,b-.28)));
  vec2 q=(fract(uv)-.5)+vec2(b-.5,a-.5)*.46;
  q=mat2(v.x,-v.y,v.y,v.x)*q;
  float d=abs(q.x)*.53+abs(q.y);
  float fall=1.-smoothstep(.03,.14,pixel);
  float piece=1.-smoothstep(.051,.088+pixel*.5,d+.023*sin(q.x*55.));
  float cover=smoothstep(.29,.81,a*shoulder+b*.32);
  vec3 leaf=mix(vec3(.089,.042,.019),vec3(.42,.219,.044),b);
  leaf*=q.y<0. ? .67:1.21;
  return mix(base,leaf,piece*cover*fall);
}
vec3 pvPaint(vec3 base,vec2 p){
  vec4 tooth=texture2D(pvBed,p*.073);
  vec4 wear=texture2D(pvBed,p*.014);
  float fade=1.-smoothstep(.06,.68,length(fwidth(p)));
  float chips=smoothstep(.58,.774,tooth.g*.38+tooth.r*.18+tooth.b*.2+wear.b*.24);
  float coat=.857 + .48*(wear.b-.5) + .26*(tooth.r-.46) + .13*(tooth.g-.5);
  float bare=clamp(chips*.98 + wear.a*.57 + smoothstep(.54,.85,wear.b)*.38,0.,.98);
  return mix(base*.875,mix(base*coat,vec3(.121,.113,.109)*(.6+tooth.r),bare),fade);
}
`;var np=new WeakMap;function wg(s){if(np.has(s))return np.get(s);let t=0,e=0;for(let r=0;r<s.length;r+=2){let o=(r+2)%s.length,a=s[o]-s[r],l=s[o+1]-s[r+1],c=a*a+l*l;if(!c)continue;let h=a*a-l*l,u=2*a*l;t+=(h*h-u*u)/c,e+=2*h*u/c}let n=Math.atan2(e,t)/4,i=[Math.cos(n),Math.sin(n)];return np.set(s,i),i}var ip=`
vec3 pvConcrete(vec2 p, vec2 grid) {
  vec2 f = fract(grid);
  vec2 dist = min(f,1.-f)*5.;
  float joint = min(dist.x,dist.y);
  float aa = clamp(length(fwidth(p))*.39,.007,.19);
  float near = 1.-smoothstep(.07,.51,length(fwidth(p)));
  vec4 sand = texture2D(pvBed,p*.109);
  vec4 haze = texture2D(pvBed,p*.019);
  vec4 bloom = texture2D(pvBed,p*.0037);
  float slab = pvHash(floor(grid));
  vec3 tone = mix(vec3(.439,.428,.400),vec3(.604,.555,.474),.16+.73*slab);
  float age = .34*(bloom.b-.5) + .28*(haze.b-.5);
  float broom = texture2D(pvBed,grid*vec2(.016,.39)).g-.5;
  joint += .018*(sand.g-.5) + .008*(haze.g-.5);
  float edge = 1.-smoothstep(.105,.155+aa,joint);
  float cut = 1.-smoothstep(.011,.024+aa,joint);
  float lip = smoothstep(.015,.038+aa,joint)*(1.-smoothstep(.049,.078+aa,joint));
  float cracks = haze.a*smoothstep(.53,.93,bloom.b+slab*.27);
  tone *= 1.+age+.31*(sand.r-.475)+near*(broom*.124 - cracks*.54);
  tone *= 1. + near*(edge*.061 + lip*.126 - cut*.75);
  return tone;
}
vec3 pvClay(vec2 p,vec2 feet) {
  // Running bond. A small dark recess, a lightly rolled lip and slightly
  // rounded corners keep individual pavers readable in grazing light.
  vec2 q=feet*vec2(1.5,3.);
  q.x+=.5*floor(q.y);
  vec2 side=(.5-abs(fract(q)-.5))*vec2(.667,.333);
  float gap = min(side.x,side.y);
  float aa = clamp(length(fwidth(p))*.36,.002,.067);
  vec4 grit = texture2D(pvBed,p*.07);
  float brick=pvHash(floor(q));
  float stain = texture2D(pvBed,p*.0062).b-.5;
  gap -= .008*grit.g + .008*(1.-smoothstep(.0,.031,max(side.x,side.y)));
  float mortar=1.-smoothstep(.001,.013+aa,gap);
  float roll=1.-smoothstep(.003,.035+aa,gap);
  vec3 tone = mix(vec3(.222,.071,.046),vec3(.445,.186,.099),brick);
  tone = mix(tone*(1.+.165*roll),vec3(.106,.074,.059),mortar);
  tone = mix(tone,vec3(.314,.119,.074),smoothstep(.08,.42,length(fwidth(p))));
  return tone*(1.+.39*(grit.r-.47)+.51*stain);
}
vec3 pvGranite(vec3 base,vec2 p,float s,float height) {
  float aa = clamp(fwidth(s)*.48,.006,.36);
  vec4 mineral=texture2D(pvBed,p*.13+vec2(.0,height*.19));
  float edge = abs(fract(s/6.85)-.5)*6.85;
  float joint = 1.-smoothstep(.012,.051+aa,edge + .018*(mineral.g-.5));
  float stain = texture2D(pvBed,p*.029).b;
  float tone = pvHash(vec2(floor(s/6.85+.5),71.));
  float runoff = 1.-smoothstep(.03,.31,height);
  return base * (1.+.72*(mineral.r-.47)+.23*(mineral.g-.5)+.22*(tone-.5)+.24*(stain-.5))
              * (1.-.53*runoff) * (1.-.69*joint*(1.-smoothstep(.1,.42,aa)));
}
vec3 pvIron(vec2 p,vec2 q) {
  float r = length(q), aa = clamp(fwidth(r)*.61,.004,.15);
  vec4 grit = texture2D(pvBed,p*.112);
  float rot = pvHash(floor(p-q*1.38+.01));
  vec2 tile = mat2(.8,-.6,.6,.8)*q*9.;
  vec2 f = abs(fract(tile)-.5);
  float waffle = smoothstep(.225,.36+aa,max(f.x,f.y));
  float band = 1.-smoothstep(.026,.036+aa,abs(r-.59));
  float keyhole = 1.-smoothstep(.037,.049+aa,length(vec2(abs(q.x)-.51,q.y)));
  float fine = 1.-smoothstep(.017,.105,length(fwidth(q)));
  vec3 iron = mix(vec3(.063,.064,.064),vec3(.089,.065,.049),rot);
  iron *= 1.+fine*(.59*waffle-.33+band*.79-keyhole*.81)+.29*(grit.g-.5);
  float seat=1.-smoothstep(.014,.028+aa,abs(r-.726));
  float rim=1.-smoothstep(.018,.025+aa,abs(r-.78));
  iron *= 1.+rim*.77 - seat*.93;
  vec3 seal=mix(vec3(.044,.038,.034),vec3(.090,.083,.078),smoothstep(.88,1.,r))*(.59+grit.r);
  return mix(iron,seal,smoothstep(.827,.864+aa,r+.056*(grit.g-.5)));
}
`;function Tg(s){s.uniforms.pvBed={value:Yl()},s.vertexShader=`varying vec2 pvTag;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
pvTag=uv;`),s.fragmentShader=`varying vec2 pvTag;
`+Zl+ip+s.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      vec3 surface = cameraPosition - vViewPosition * mat3(viewMatrix);
      if(pvTag.y>=2.9 && pvTag.y<=5.1)
        diffuseColor.rgb = pvIron(surface.xz,vec2(pvTag.x,4.-pvTag.y));
      else if(pvTag.y<-.5) diffuseColor.rgb = pvGranite(diffuseColor.rgb,surface.xz,pvTag.x,pvTag.y+1.);
      else if(abs(pvTag.y-1.)<.08) diffuseColor.rgb = pvGranite(diffuseColor.rgb,surface.xz,pvTag.x,surface.y);
      else if(abs(pvTag.y-2.)<.08 || (surface.y>.012 && surface.y<.04)) diffuseColor.rgb = pvPaint(diffuseColor.rgb,surface.xz);
    `)}var Ag=new WeakMap,Gw=2*Math.PI,NS=new gt(16777215);var qs=class{constructor(t){this.f=t,this.pos=[],this.uv=[],this.rgb=[],this.ix=[]}point(t,e,n,i){if(this.pos.push(t,n,-e),this.types&&this.types.push(this.kind||0),this.ink)this.uv.push(0,this.paint?2:0);else if(this.axis){let[r,o]=this.axis;this.uv.push((t*r+e*o)/this.f.w,(e*r-t*o)/this.f.h)}else this.uv.push(t/this.f.w,e/this.f.h);return this.rgb.push(i.r,i.g,i.b),this.pos.length/3-1}quad(t,e,n,i,r,o,a){let l=this.point(...t,r);if(this.point(...e,r),this.point(...n,r),this.point(...i,r),o!==void 0)for(let c=0;c<4;c++)this.uv[(l+c)*2]=c===0||c===3?o:a,this.uv[(l+c)*2+1]=this.relief?-1+this.pos[(l+c)*3+1]:1;this.ix.push(l,l+1,l+2,l,l+2,l+3)}plane(t,e,n=NS,i){let r=Ag.get(t);if(!r){let a=[],l=[];for(let c of t){a.length&&l.push(a.length/2);for(let h of c)a.push(h)}r=ep(a,l,2),Ag.set(t,r)}this.alignSlabs&&(this.axis=i??wg(t[0]));let o=this.pos.length/3;for(let a of t)for(let l=0;l<a.length;l+=2)this.point(a[l]*.1,a[l+1]*.1,e,n);for(let a of r)this.ix.push(o+a)}mount(t,e,n=!1){if(!this.ix.length)return;let i=new qt;i.setAttribute("position",new At(this.pos,3)),i.setAttribute("uv",new At(this.uv,2)),i.setAttribute("color",new At(this.rgb,3)),this.types&&i.setAttribute("pavingType",new At(this.types,1)),i.setIndex(this.ix),i.computeVertexNormals();let r=new fe(i,this.f.mat);r.name=e,r.receiveShadow=!0,r.castShadow=n,t.add(r)}},Eg=new gt(12828082),Cg=new gt(10327950);function Rg(s,t){let e=t[0]/10,n=t[1]/10,i=0,r=0,o=0,a;for(let l=0;l<t.length;l+=2){let c=r,h=o;if(l+2<t.length){let x=t[l+2]/10-e,g=t[l+3]/10-n,p=Math.hypot(x,g)||1;c=-g/p,h=x/p,l===0&&(r=c,o=h)}let u=Math.max(.72,1+c*r+h*o),f=(r+c)*.26/u,d=(o+h)*.26/u,m=s.ink?[[e-f,n-d,-.05],[e-f,n-d,.38],[e-f*.84,n-d*.84,.429],[e+f*.84,n+d*.84,.429],[e+f,n+d,.38],[e+f,n+d,-.05]]:[[e-f,n-d,-.05],[e-f,n-d,.415],[e+f,n+d,.415],[e+f,n+d,-.05]];if(a&&s.ink){let x=i+Math.hypot(e-t[l-2]/10,n-t[l-1]/10);for(let g=0;g<5;g++)s.quad(a[g],m[g],m[g+1],a[g+1],g===0||g===4?Cg:Eg,i,x);i=x}else if(a)for(let x=0;x<3;x++)s.quad(a[x],m[x],m[x+1],a[x+1],x===1?Eg:Cg);a=m,e=t[l+2]/10,n=t[l+3]/10,r=c,o=h}}var Hw=new gt(5266272),Ww=new gt(8950678),Xw=new gt(12041920),qw=new gt(16773838),Yw=new gt(11906722);var $l=`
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
`,Ig=`
varying vec3 ray;
uniform vec3 towardSun, towardMoon, high, low, halo, horizon;
uniform float cloudBias, nightFactor, mist, dusk, veil;
uniform vec2 cloudShift;
uniform bool lite;
${$l}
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
`;var OS=`
float ocHash(float n){ return fract(sin(n*12.9898+4.1414)*43758.5453); }
// Four fixed choices per room, worked out once per window wherever possible.
vec4 ocDice(float seed){ return vec4(ocHash(seed),ocHash(seed+1.7),ocHash(seed+3.1),ocHash(seed+5.3)); }
`,Pg=`
${OS}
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
`;var ze={on:{value:0},sun:{value:new P(.6,.6,.4)},cool:{value:new gt(1,1,1)},warm:{value:new gt(1,1,1)},high:{value:new gt},low:{value:new gt},lite:{value:!1},day:{value:1},glow:{value:0},depth:{value:1}},Dg={springAfterRain:{cool:[.94,.94,1.02],warm:[1.18,1.07,.88],day:1,glow:.3},morning:{cool:[.72,.86,1.12],warm:[1.05,1,.9],day:.95,glow:.2},day:{cool:[.76,.88,1.08],warm:[1.05,1.01,.92],day:1,glow:.15},golden:{cool:[.66,.77,1],warm:[1.12,1,.82],day:.62,glow:.62},blueHourEmber:{cool:[.86,.92,1.1],warm:[1.08,1,.9],day:.16,glow:.95},rain:{cool:[.88,.95,1.1],warm:[1.05,1,.92],day:.05,glow:1}};function Lg(s,t,e,n=0){let i=Dg[s]??Dg.day;ze.cool.value.setRGB(...i.cool),ze.warm.value.setRGB(...i.warm),ze.day.value=i.day+(.05-i.day)*n,ze.glow.value=i.glow+(1-i.glow)*n,ze.depth.value=1-.5*n,ze.lite.value=e,ze.sun.value.copy(t.towardSun.value),ze.high.value.copy(t.high.value),ze.low.value.copy(t.low.value)}var BS=`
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
`;function Ug(s,t="wall"){let e=t==="facade";return t!=="ground"&&(s.userData.architecture=!0),s.defaultAttributeValues={wallBase:[0],wallInfo:[0,0]},s.customProgramCacheKey=()=>"oc-architecture-"+t,s.onBeforeCompile=n=>{Object.assign(n.uniforms,{ocOn:ze.on,ocDepth:ze.depth,ocSun:ze.sun,ocCool:ze.cool,ocWarm:ze.warm}),e&&Object.assign(n.uniforms,{ocHigh:ze.high,ocLow:ze.low,ocLite:ze.lite,ocDay:ze.day,ocGlow:ze.glow}),n.vertexShader=`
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
`:"")+BS+(e?`
      uniform vec3 ocSun, ocHigh, ocLow;
      uniform bool ocLite;
      varying vec3 vRay;
      ${$l}
      ${Pg}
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
    `)},s}var kS=Ug(new Mi({vertexColors:!0,side:on}));kS.userData.shared=!0;var Jl=25,zS=925;function VS(...s){return jd(Fg(...s))}function*Fg(s,t,e){if(!t.enabled)return s;s.attributes.normal||s.computeVertexNormals();let n=Object.keys(s.attributes),{west:i,north:r}=t.data.grid;n.sort((k,N)=>(N==="position")-(k==="position")||(N==="normal")-(k==="normal"));let o=n.map(k=>s.attributes[k].itemSize),a=n.map(k=>{let N=s.attributes[k];return N.normalized?Float32Array.from(N.array,(G,B)=>N.getComponent(Math.floor(B/N.itemSize),B%N.itemSize)):N.array}),l=2+o.reduce((k,N)=>k+N,0),c=s.index?.array,h=c?c.length:s.attributes.position.count,u=l,f=l+1,d=c?new Int32Array(s.attributes.position.count).fill(-1):null,m=[0,0],x=Math.max(1024,2*h),g=0,p=new Uint32Array(3*x),v=0,y=o.map(k=>new Float32Array(k*x)),_=k=>{let N=new k.constructor(2*k.length);return N.set(k),N},M=[-1/0,-1/0],w=[1/0,1/0];if(e){let k=(e[0]-i)/Jl,N=(r-e[1])/Jl,G=zS/Jl;M[0]=Math.floor(k-G),w[0]=Math.ceil(k+G),M[1]=Math.floor(N-G),w[1]=Math.ceil(N+G)}let T=[],E=0;function S(k,N,G,B){let K=[],at=[],j=k.length;for(let ct=0;ct<j;ct++){let mt=k[ct],Q=k[(ct+1)%j],tt=N*mt[0]+G*mt[1]-B,U=N*Q[0]+G*Q[1]-B;if(Math.abs(tt)<1e-7&&(tt=0),Math.abs(U)<1e-7&&(U=0),tt<=0&&K.push(mt),tt>=0&&at.push(mt),tt*U<0){let F=tt/(tt-U),$=T[E++]??=new Float64Array(l+2);for(let Y=0;Y<l;Y++)$[Y]=mt[Y]+(Q[Y]-mt[Y])*F;$[u]=$[f]=-1,K.push($),at.push($)}}return[K,at]}function b(k){let N=k.length;if(!(N<3)){if(g+N>x){x*=2;for(let G=0;G<y.length;G++)y[G]=_(y[G])}v+3*N>p.length&&(p=_(p));for(let G=0;G<N;G++){let B=k[G];if(B[f]>=0)continue;B[f]=g,B[u]>=0&&(d[B[u]]=g);let K=B[2],at=-B[4],j=3*g;t.slopeAt(K,at,m),y[0][j]=K,y[0][j+1]=B[3]+t.elevationAt(K,at),y[0][j+2]=B[4];let ct=B[5]-m[0]*B[6],mt=B[6],Q=B[7]+m[1]*B[6],tt=Math.sqrt(ct*ct+mt*mt+Q*Q)||1;y[1][j]=ct/tt,y[1][j+1]=mt/tt,y[1][j+2]=Q/tt;for(let U=2,F=8;U<o.length;F+=o[U++])for(let $=0;$<o[U];$++)y[U][o[U]*g+$]=B[F+$];g++}for(let G=2;G<N;G++)p[v++]=k[0][f],p[v++]=k[G-1][f],p[v++]=k[G][f]}}function R(k,N,G){let B=1/0,K=-1/0;for(let tt of k)B=Math.min(B,tt[N]),K=Math.max(K,tt[N]);if(K<=M[N]||B>=w[N])return;let at=1-N,j=N,ct=k,mt=Math.floor(B+1e-7);mt<M[N]&&(ct=S(ct,at,j,mt=M[N])[1]);let Q=Math.min(w[N],Math.max(mt+1,Math.ceil(K-1e-7)));for(;mt<Q&&ct.length>2;mt++){if(K<=mt+1+1e-7)return G(ct,mt);let[tt,U]=S(ct,at,j,mt+1),F=E;G(tt,mt),E=F,ct=U}}let L=[0,1,2].map(()=>new Float64Array(l+2));for(let k=0;k<h;k+=3){k&&!(k%384)&&(yield),E=0;let N=L;for(let K=0;K<3;K++){let at=c?c[k+K]:k+K,j=N[K];j[u]=c?at:-1,j[f]=d?d[at]:-1;for(let ct=0,mt=2;ct<o.length;mt+=o[ct++])for(let Q=0;Q<o[ct];Q++)j[mt+Q]=a[ct][at*o[ct]+Q];j[0]=(j[2]-i)/Jl,j[1]=(r+j[4])/Jl}let G=Math.floor(N[0][0]),B=Math.floor(N[0][1]);if(Math.floor(N[1][0])===G&&Math.floor(N[2][0])===G&&Math.floor(N[1][1])===B&&Math.floor(N[2][1])===B){if(G<M[0]||G>=w[0]||B<M[1]||B>=w[1])continue;let K=at=>at[0]-at[1]>=G-B;if(K(N[0])===K(N[1])&&K(N[1])===K(N[2])){b(N);continue}}R(N,0,(K,at)=>R(K,1,(j,ct)=>{let[mt,Q]=S(j,1,-1,at-ct);b(mt),b(Q)}))}let O=new qt;n.forEach((k,N)=>O.setAttribute(k,new se(y[N].slice(0,g*o[N]),o[N])));let V=g<=65535?new Uint16Array(p.subarray(0,v)):p.slice(0,v);return O.setIndex(new se(V,1)),s.dispose(),O}function*GS(s,t){let e=s.geometry.attributes.position;for(let n=0;n<e.count;n++)n&&n%8192===0&&(yield),e.setY(n,e.getY(n)+t.elevationAt(e.getX(n),-e.getZ(n)));e.needsUpdate=!0,s.geometry.computeBoundingSphere()}function*Ng(s,t,e,n){if(t.enabled){for(let i of s.children)yield,i.isInstancedMesh?HS(i,t):i.name==="Street lights"?yield*GS(i,t):i.geometry=yield*Fg(i.geometry,t,[e,n]);for(let i of s.userData.lampHeads||[])i.y+=t.elevationAt(i.x,-i.z)}}function HS(s,t){if(!t.enabled)return;s.updateWorldMatrix(!0,!0);let e=new P,n=new P,i=new Gt;s.traverse(r=>{if(!r.geometry)return;let o=r.matrixWorld;if(i.copy(o).invert(),n.set(0,1,0).applyMatrix3(new Zt().setFromMatrix4(i)),r.isInstancedMesh){let l=r.instanceMatrix.array;for(let c=0;c<r.count;c++){let h=16*c+12;e.fromArray(l,h).applyMatrix4(o);let u=t.elevationAt(e.x,-e.z);l[h]+=n.x*u,l[h+1]+=n.y*u,l[h+2]+=n.z*u}r.instanceMatrix.needsUpdate=!0,r.boundingBox=r.boundingSphere=null;return}if(r.isMesh&&(r.name==="Charles River paths"||/paint|symbols/i.test(r.name))&&o.equals(new Gt)){r.geometry=VS(r.geometry,t);return}let a=r.geometry.attributes.position;for(let l=0;l<a.count;l++){e.fromBufferAttribute(a,l).applyMatrix4(o);let c=t.elevationAt(e.x,-e.z);a.setXYZ(l,a.getX(l)+c*n.x,a.getY(l)+c*n.y,a.getZ(l)+c*n.z)}a.needsUpdate=!0,r.geometry.boundingBox=r.geometry.boundingSphere=null})}var sp=s=>new gt(s),c2=sp(12165784),h2=sp(10985879),u2=sp(7307140);var kg=Math.PI,d2=kg/2;var Og=7809;function ge(){return((Og=Math.imul(1664525,Og)+1013904223>>>0)>>>0)/4294967296}var Bg=s=>s[Math.floor(ge()*s.length)],Hn=(s,t)=>s+ge()*(t-s);function wi(s,t,e,n=4){let i=document.createElement("canvas");i.width=s,i.height=t,e(i.getContext("2d",{willReadFrequently:!0}),s,t);let r=new Pr(i);return r.colorSpace=We,r.wrapS=r.wrapT=Je,r.anisotropy=n,r}function Ys(s,t,e,n){let i=s.getImageData(0,0,t,e),r=i.data;for(let o=0;o<r.length;o+=4){let a=n*(ge()+ge()-1);r[o]+=a,r[o+1]+=a,r[o+2]+=a}s.putImageData(i,0,0)}function ye(s,t,e,n,i,r){s.fillStyle=t,s.fillRect(e,n,i,r)}var WS=s=>"rgb("+[s,s,s]+")";function zg(){let s={},t=(e,n,i,r)=>s[e]={mat:new Mi({map:r,vertexColors:!0,side:on}),w:n,h:i};return t("solid",1,1,null),t("boards",9,8,wi(512,512,(e,n,i)=>{for(let r=0;r<i;r+=32){let o=e.createLinearGradient(0,r,0,r+32);o.addColorStop(0,"#8f8f8c"),o.addColorStop(.1,"#cececa"),o.addColorStop(.35,"#e9e8e6"),o.addColorStop(.95,"#fcfbf9"),o.addColorStop(1,"#fffefa"),ye(e,o,0,r,n,32),ye(e,"#858485",0,r,n,1);for(let a=0;a<65;a++)ye(e,"#7051340c",ge()*n,r+ge()*32,ge()*80,1)}Ys(e,n,i,7)})),t("shingle",10,8,wi(512,512,(e,n,i)=>{ye(e,"#686765",0,0,n,i);for(let r=0;r<512;r+=32)for(let o=r%64?-32:0;o<n;o+=64)ye(e,WS(Hn(167,225)),o,r,63,30),ye(e,"#20202b44",o,r,63,4),ye(e,"#ffffff44",o,r+29,63,1);Ys(e,n,i,35)})),t("brick",8,8,wi(576,576,(e,n,i)=>{ye(e,"#dbc4ac",0,0,n,i);for(let r=0;r<i;r+=16)for(let o=r%32?-24:0;o<n;o+=48)ye(e,`rgb(${Hn(163,202)},${Hn(71,112)},${Hn(52,82)})`,o,r,46,14.4),ye(e,"#451f1f66",o,r,46,1.5);Ys(e,n,i,21)})),t("tan",8,8,wi(384,384,(e,n,i)=>{ye(e,"#c3b5a1",0,0,n,i);for(let r=0;r<i;r+=12)for(let o=r%24?0:-18;o<n;o+=36){let a=Hn(-15,16);ye(e,`rgb(${177+a},${143+a},${105+a})`,o,r,35,10.91),ye(e,"#4129143d",o,r,35,1)}Ys(e,n,i,22)})),t("walk",5,5,wi(384,384,(e,n,i)=>{ye(e,"#c2bbae",0,0,n,i);for(let r=0;r<2400;r++)ye(e,"#47403618",ge()*n,ge()*i,ge()*3,ge()*2);for(let r of[0,2])ye(e,r?"#efe9dc":"#857d72",r,r,n,2),ye(e,r?"#efe9dc":"#857d72",r,r,2,i);Ys(e,n,i,24)})),t("pave",18,18,wi(768,768,(e,n,i)=>{ye(e,"#797b80",0,0,n,i);for(let r=0;r<5e3;r++)ye(e,"#3f41491a",ge()*n,ge()*i,ge()*4,ge()*2);for(let r=0;r<45;r++){e.beginPath();let o=ge()*n,a=ge()*i;e.moveTo(o,a);for(let l=0;l<20;l++)e.lineTo(o+=ge()*8-3,a+=ge()*8-2);e.strokeStyle="#3e343315",e.lineWidth=ge()*2,e.stroke()}Ys(e,n,i,35)},8)),t("grass",9,9,wi(384,384,(e,n,i)=>{ye(e,"#759341",0,0,n,i);for(let r=0;r<26e3;r++)ye(e,Bg(["#afb04b82","#b3bf6c9c","#304f276f","#70542867"]),ge()*n,ge()*i,1+ge()*2,ge()*5+1);Ys(e,n,i,26)})),t("glass",1,1,wi(192,288,(e,n,i)=>{let r=e.createLinearGradient(0,0,12,i);r.addColorStop(0,"#263941"),r.addColorStop(.35,"#466071"),r.addColorStop(.65,"#91a4ad"),r.addColorStop(1,"#3d484b"),ye(e,r,0,0,n,i);for(let o=0;o<85;o++){let a=ge()*n,l=Hn(100,310),c=l-85;e.fillStyle=Bg(["#122b32aa","#28403a86","#3b4a3948"]),e.beginPath(),e.arc(a,l,ge()*c*.43,0,kg*2),e.fill()}for(let o=8;o<i;o+=7)ye(e,"#eee7d529",0,o,n,2);for(let o=2;o<n;o+=5)ye(e,"#d9d4bb0e",o,0,3,i)})),s}function Vg(s){let t=wi(2048,768,(n,i,r)=>{let o=n.createLinearGradient(0,0,0,768);o.addColorStop(0,"#4086c0"),o.addColorStop(.28,"#64a5dd"),o.addColorStop(.6,"#a6d4f2"),o.addColorStop(.82,"#f5f0dc"),o.addColorStop(1,"#eee6d3"),ye(n,o,0,0,i,r);for(let a=0;a<45;a++){let l=ge()*i,c=Hn(170,555),h=Hn(.3,1);for(let u=0;u<52;u++){let f=l+Hn(-140,140)*h,d=c+Hn(-26,25)*h,m=Hn(7,63)*h;for(let x of[0,i,-i]){let g=n.createRadialGradient(f+x,d,0,f+x,d,m);g.addColorStop(0,"#fffef434"),g.addColorStop(.63,"#fffef41e"),g.addColorStop(1,"#fffef400"),ye(n,g,f+x-m,d-m,2*m,2*m)}}}});t.wrapT=nn;let e=new fe(new Gi(840,48,32),new _n({map:t,side:Se,fog:!1,depthWrite:!1}));return e.material.map.repeat.y=2,e.material.map.offset.y=-.85,e.renderOrder=-10,s.add(e),e}var Wn=256,ts=(s,t)=>(t&255)*Wn+(s&255);function Gg(s){let t=new Ie(s,Wn,Wn);return t.wrapS=t.wrapT=Je,t.magFilter=pe,t.minFilter=Oe,t.generateMipmaps=!0,t.anisotropy=4,t.needsUpdate=!0,t}function Hg(s){let t=s?1217:6283,e=Float32Array.from({length:Wn*Wn},()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296-.5));function n(a,l,c){let h=a-a%c,u=l-l%c,f=(a-h)/c,d=(l-u)/c,m=x=>e[ts(h,x)]*(1-f)+e[ts(h+c,x)]*f;return m(u)*(1-d)+m(u+c)*d}let i=new Float32Array(e.length),r=new Uint8Array(e.length*4),o=new Uint8Array(r.length);for(let a=0;a<Wn;a++)for(let l=0;l<Wn;l++){let c=ts(l,a),h=Math.min(l,a,Wn-1-l,Wn-1-a),u=s?Math.exp(-.52*h*h):0,f=n(l,a,2),d=n(l,a,32);i[c]=(s?.085:.17)*(e[c]+f)+.22*d-.4*u;let m=Math.round(255*(.8+.17*d+.09*f+.06*e[c]));r.fill(m,c*4,c*4+3),r[c*4+3]=255}for(let a=0;a<Wn;a++)for(let l=0;l<Wn;l++){let c=(i[ts(l-1,a)]-i[ts(l+1,a)])/2,h=(i[ts(l,a-1)]-i[ts(l,a+1)])/2,u=127.5/Math.sqrt(1+c*c+h*h),f=ts(l,a)*4;o[f]=Math.round(127.5+c*u),o[f+1]=Math.round(127.5+h*u),o[f+2]=Math.round(127.5+u),o[f+3]=255}return{normalMap:Gg(o),roughnessMap:Gg(r)}}var XS;function qS(){let t=new Uint8ClampedArray(1048576),e=19235,n=()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296,i=(a,l)=>4*((a&511)+512*(l&511));for(let a=0;a<t.length;a+=4)t[a]=110+n()*26,t[a+1]=t[a+2]=128,t[a+3]=0;let r=new Float32Array(16384);for(let a of[1,2]){let l=97;for(let c=a===1?4:16;c<=128;c*=2){let h=c/512;for(let u=0;u<c*c;u++)r[u]=n()-.5;for(let u=0;u<512;u++){let f=Math.floor(u*h),d=f*c,m=(f+1)%c*c,x=u*h-f,g=x*x*(3-2*x);for(let p=0;p<512;p++){let v=Math.floor(p*h),y=(v+1)%c,_=p*h-v,M=_*_*(3-2*_),w=r[d+v]*(1-M)+r[d+y]*M,T=r[m+v]*(1-M)+r[m+y]*M;t[i(p,u)+a]+=(w+g*(T-w))*l}}l*=.79}}for(let a=0;a<39e3;a++){let l=n()*512,c=n()*512,h=i(l,c),u=2+Math.floor(n()*9),f=(t[h+2]-128)*.04+(n()-.5)*3.9,d=Math.cos(f),m=Math.sin(f),x=46+n()*145,g=n()<.032;for(let p=0;p<u;p++){let v=p/u,y=i(l+d*p+m*v*v,c+m*p-d*v*v);t[y]=x*(.58+v*1.12),g&&(t[y+3]=195*v+60)}}let o=new Ie(new Uint8Array(t.buffer),512,512);return o.wrapS=o.wrapT=Je,o.minFilter=Oe,o.magFilter=pe,o.anisotropy=4,o.generateMipmaps=o.needsUpdate=!0,o}function YS(s){return s.uniforms.turfTile={value:XS??=qS()},`
    uniform sampler2D turfTile;
    vec3 turf(vec2 p, vec3 base) {
      // A long, soft cut with broken edges, patches of pale thatch,
      // pockets of dark green regrowth and dry fine clippings.
      vec2 bias = mat2(.93,.37,-.37,.93) * p;
      vec4 soil = texture2D(turfTile,p/118.);
      vec4 clump = texture2D(turfTile,bias/32.);
      vec4 blade = texture2D(turfTile,p/8.5);
      float health = soil.g*.58+clump.g*.35+soil.b*.28+blade.b*.27-.24;
      float dry = smoothstep(.55,.74,health+.048*clump.r);
      float mowing = sin(.63*bias.y+(soil.b-.5)*.53);
      float t = .89+.053*mowing+.41*(soil.b-.5)+.67*(blade.g-.5)+.57*(clump.b-.5)
                 +1.07*(blade.r-.5)+.44*(clump.r-.5);
      vec3 tone = mix(vec3(.122,.219,.061),vec3(.295,.247,.104),dry);
      tone += vec3(.274,.202,.058)*blade.a;
      return mix(base,tone,.79)*max(.13,t);
    }
  `}function Wg(s){s.vertexShader=`varying vec2 parkPosition;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
parkPosition=position.xz;`),s.fragmentShader=YS(s)+`varying vec2 parkPosition;
`+s.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb=turf(parkPosition,diffuseColor.rgb);`)}function ZS(s,t,e){e=e||{};var n=s|0;if(n<16)throw new RangeError("size must be at least 16");t=t>>>0||1;var i=e.tileMetres||2,r=e.joint===!1?0:2*Math.max(1,Math.round(n*(e.jointMetres||.008)/i/2)),o=e.chips!==!1&&r>0,a=e.stains!==!1,l=e.base||[168,165,158];function c(Z,J,H){var lt=Z*374761393+J*668265263+H*2246822519+t*3266489917>>>0;return lt=Math.imul(lt^lt>>>15,2246822519)>>>0,lt=Math.imul(lt^lt>>>13,3266489917)>>>0,((lt^lt>>>16)>>>0)/4294967296}var h=t;function u(){h=h+1831565813>>>0;var Z=h;return Z=Math.imul(Z^Z>>>15,Z|1),Z^=Z+Math.imul(Z^Z>>>7,Z|61),((Z^Z>>>14)>>>0)/4294967296}var f={};function d(Z,J){var H=Z+":"+J,lt=f[H];if(!lt){lt=new Float32Array(Z*Z);for(var ht=0;ht<Z;ht++)for(var yt=0;yt<Z;yt++)lt[ht*Z+yt]=c(yt,ht,J);f[H]=lt}return lt}function m(Z,J,H,lt){var ht=d(H,lt),yt=Z/n*H,kt=J/n*H,Nt=Math.floor(yt),I=Math.floor(kt),A=yt-Nt,W=kt-I;A=A*A*(3-2*A),W=W*W*(3-2*W);var et=(Nt+1)%H,ft=(I+1)%H;Nt%=H,I%=H;var ot=ht[I*H+Nt],It=ht[I*H+et],vt=ht[ft*H+Nt],Ut=ht[ft*H+et],Dt=ot+(It-ot)*A;return Dt+(vt+(Ut-vt)*A-Dt)*W}function x(Z,J){var H=Math.abs(Z-J)%n;return Math.min(H,n-H)}var g=[];if(a)for(var p=4+Math.floor(u()*5),v=0;v<p;v++)g.push({x:u()*n,y:u()*n,r:n*(.04+u()*.14),k:5+u()*14,warm:u()<.4});var y=[];if(o)for(var _=Math.max(4,Math.round(n/40)),M=0;M<_;M++)y.push({axis:u()<.5?0:1,at:u()*n,len:n*(.008+u()*.022),depth:r/2+1+u()*n*.009,side:u()<.5?-1:1});var w=n*n/70,T=new Uint8ClampedArray(n*n*4),E=0;for(M=0;M<y.length;M++)E=Math.max(E,y[M].depth);for(var S=0;S<n;S++)for(var b=0;b<n;b++){var R=(m(b,S,3,1)-.5)*18+(m(b,S,12,2)-.5)*10+(m(b,S,48,3)-.5)*6,L=(c(b,S,7)-.5)*14,O=l[0]+R+L,V=l[1]+R+L,k=l[2]+R+L,N=c(b,S,11);for(N<w/(n*n)*.5?(O-=38,V-=38,k-=36):N>1-w/(n*n)*.5&&(O+=26,V+=26,k+=24),v=0;v<g.length;v++){var G=g[v],B=x(b,G.x),K=x(S,G.y),at=G.r*1.4;if(!(B>at||K>at)){var j=Math.sqrt(B*B+K*K)/G.r;if(j<1.4){var ct=j+(m(b,S,24,20+v)-.5)*.6;if(ct<1){var mt=G.k*(1-ct*ct);O-=mt*(G.warm?.8:1),V-=mt*(G.warm?.95:1),k-=mt*(G.warm?1.2:1)}}}}var Q=Math.min(b+.5,n-b-.5),tt=Math.min(S+.5,n-S-.5);if(r>0){var U=Math.min(Q,tt);U<r/2?(O-=62,V-=62,k-=58):U<r/2+1.5?(O-=18,V-=18,k-=17):U<r/2+3&&(O+=6,V+=6,k+=6)}if(o&&Math.min(Q,tt)>=r/2&&Math.min(Q,tt)<E+1)for(M=0;M<y.length;M++){var F=y[M],$=F.axis===0?S:b,Y=F.axis===0?b:S,rt=x($,F.at);if(!(rt>F.len/2)){var dt=Y+.5<=n/2?Y+.5:Y+.5-n;if(!(dt*F.side<=0)){var xt=rt/(F.len/2),D=F.depth*(1-xt*xt)*(.75+.25*c(b,S,31));if(Math.abs(dt)<D){O-=30,V-=30,k-=27;break}}}}var it=(S*n+b)*4;T[it]=O,T[it+1]=V,T[it+2]=k,T[it+3]=255}return T}function Xg(s,t){t=t||{};var e=t.size||512,n;if(typeof document<"u"&&document.createElement)n=document.createElement("canvas"),n.width=e,n.height=e;else if(typeof OffscreenCanvas<"u")n=new OffscreenCanvas(e,e);else throw new Error("sidewalk needs a DOM canvas or OffscreenCanvas");var i=n.getContext("2d"),r=i.createImageData(e,e);r.data.set(ZS(e,t.seed==null?1:t.seed,t)),i.putImageData(r,0,0);var o=new s.CanvasTexture(n);return o.wrapS=o.wrapT=s.RepeatWrapping,s.SRGBColorSpace!==void 0&&(o.colorSpace=s.SRGBColorSpace),t.anisotropy&&(o.anisotropy=t.anisotropy),o.userData=o.userData||{},o.userData.metresPerRepeat=t.tileMetres||2,o.needsUpdate=!0,o}var wu={concrete:1,brick:2,asphalt:3,earth:4,loose:5};function $S(s){s.uniforms.pvBed={value:Yl()},s.fragmentShader=Zl+s.fragmentShader.replace("#include <color_fragment>",`
    #include <color_fragment>
    {
      vec2 pointFt=(cameraPosition-vViewPosition*mat3(viewMatrix)).xz;
      vec4 grit=texture2D(pvBed,pointFt*.089);
      vec4 mottle=texture2D(pvBed,pointFt*.0157);
      vec4 age=texture2D(pvBed,pointFt*.0023);
      vec4 crack=texture2D(pvBed,pointFt*.0061);
      float pixel=length(fwidth(pointFt));
      float nearFt=1.-smoothstep(.06,.46,pixel);
      vec2 shade=texture2D(aoMap,vAoMapUv).rg;
      float gutter=clamp((shade.r-shade.g)*1.45,0.,1.);
      vec3 binder=mix(vec3(.082,.09,.102),vec3(.196,.18,.166),clamp(age.b*1.32+mottle.b*.38-.35,0.,1.));
      binder*=1.+.74*(grit.r-.46)+.21*(grit.g-.5)+.32*(mottle.r-.46);
      // Sealed cracks: wide, soft tar bands at the larger scale, fine fissures close by.
      float seam=smoothstep(.15,.81,mottle.a)*smoothstep(.16,.69,age.b);
      float tar=smoothstep(.22,.7,crack.a)*(1.-smoothstep(.5,2.4,pixel));
      binder=mix(binder,vec3(.033,.032,.03)*(.68+grit.r),max(seam*nearFt*.85,tar*.62));
      binder=mix(binder,vec3(.195,.136,.083)*(.68+grit.r),gutter*mottle.b*.58);
      binder*=1.-.46*gutter*gutter;
      // Far away the grain averages to the same tone the far ground is painted in.
      diffuseColor.rgb=mix(diffuseColor.rgb,pvDebris(binder,pointFt,gutter,pixel),1.-smoothstep(195.,510.,length(vViewPosition)));
      diffuseColor.rgb*=1.-.42*(1.-shade.r);
    }
  `)}function JS(s){s.uniforms.pvBed={value:Yl()},s.vertexShader=`attribute float pavingType; varying float pvKind;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
pvKind=pavingType;`),s.fragmentShader=`varying float pvKind;
`+Zl+ip+s.fragmentShader.replace("#include <color_fragment>",`
    #include <color_fragment>
    {
      vec2 p=(cameraPosition-vViewPosition*mat3(viewMatrix)).xz;
      float pixel=length(fwidth(p));
      vec4 grit=texture2D(pvBed,p*.092);
      vec4 dust=texture2D(pvBed,p*.017);
      vec3 c;
      if(pvKind>4.5){
        vec4 pebble=texture2D(pvBed,p*.31);
        c=mix(vec3(.30,.27,.22),vec3(.52,.47,.39),pebble.r)*(.78+.4*dust.b)*(1.-.35*pebble.a);
      }else if(pvKind>3.5){
        vec3 earth=mix(vec3(.061,.032,.017),vec3(.18,.108,.052),dust.b);
        c=pvDebris(earth*(.24+grit.r+grit.g*.64),p,1.,pixel);
      }else if(pvKind>2.5){
        vec3 asphalt=mix(vec3(.083,.084,.085),vec3(.196,.179,.157),dust.b);
        c=asphalt*(.42+grit.r+grit.g*.24)*(1.-.56*dust.a);
      }else if(pvKind>1.5){
        c=pvClay(p,vMapUv*5.);
      }else{
        c=pvConcrete(p,vMapUv);
      }
      vec2 shade=texture2D(aoMap,vAoMapUv).rg;
      diffuseColor.rgb=c*(1.-.42*(1.-shade.r));
    }
  `)}function Su(s,t,...e){let n=s.onBeforeCompile;return s.onBeforeCompile=(i,r)=>{n&&n.call(s,i,r);for(let o of e)o(i)},s.customProgramCacheKey=()=>"medford-ground-"+t,s.userData.shared=!0,s}function qg(s,{pixels:t=1024,anisotropy:e=4}={}){let n=zg(),i=document.createElement("canvas");i.width=i.height=t;let r=new s.CanvasTexture(i);r.channel=1,r.anisotropy=2;let o=i.getContext("2d");o.fillStyle="#fff",o.fillRect(0,0,t,t);let a=(p,v)=>{let y=new s.MeshStandardMaterial({map:p,side:s.DoubleSide,vertexColors:!0,...Hg(v)});for(let _ of[y.normalMap,y.roughnessMap])_.anisotropy=2;return y.aoMap=r,y.aoMapIntensity=.85,y},l=Su(a(n.pave.mat.map,!1),"pave",$S),c=Su(a(Xg(s,{size:256,anisotropy:e}),!0),"walk",JS),h=Su(n.grass.mat.clone(),"grass",Wg);h.aoMap=r;let u=Su(n.solid.mat.clone(),"curb",Tg),f={pave:{...n.pave,mat:l},walk:{...n.walk,mat:c},grass:{...n.grass,mat:h},curb:{...n.solid,mat:u}};for(let p of Object.values(f))p.mat.map&&(p.mat.map.anisotropy=Math.min(8,e));let d=640,m=t/d;function*x(p,v,y,_,M){let w=Math.round(_*m)/m,T=Math.round(M*m)/m;for(let E of p.children){if(E.material.aoMap!==r)continue;let S=E.geometry.attributes.position,b=new s.BufferAttribute(new Float32Array(2*S.count),2);for(let R=0;R<S.count;R++)R&&R%16384===0&&(yield),b.setXY(R,.5+(S.getX(R)-w)/d,.5+(-S.getZ(R)-T)/d);E.geometry.setAttribute("uv1",b)}return()=>g(v,y,w,T)}function g(p,v,y,_){let M=o;M.resetTransform(),M.fillStyle="#fff",M.fillRect(0,0,t,t),M.save(),M.beginPath(),M.rect(3,3,t-6,t-6),M.clip(),M.setTransform(m,0,0,-m,t/2-y*m,t/2+_*m),M.lineJoin=M.lineCap="round";let w=(S,b,R,L="0,0,0")=>{M.lineWidth=b,M.strokeStyle="rgba("+L+","+R+")",M.stroke(S)},T=new Path2D;for(let S of p){T.moveTo(S[0]/10,S[1]/10);for(let b=2;b<S.length;b+=2)T.lineTo(S[b]/10,S[b+1]/10);T.closePath()}for(let[S,b]of[[15,.07],[10,.1],[6.4,.16],[3.6,.24],[1.7,.42]])w(T,S,b);let E=new Path2D;for(let S of v){E.moveTo(S[0]/10,S[1]/10);for(let b=2;b<S.length;b+=2)E.lineTo(S[b]/10,S[b+1]/10)}for(let[S,b]of[[3,.08],[1.9,.14],[1.12,.35]])w(E,S,b);M.globalCompositeOperation="multiply";for(let[S,b]of[[4.2,.21],[2.8,.45],[1.75,.94]])w(E,S,b,"255,0,255");M.restore(),M.globalCompositeOperation="source-over",r.needsUpdate=!0}return{mats:f,prepare:x,field:r}}function Yg(s,t){let e=s;for(let n=0;n<t.length&&e.length;n++){let[i,r]=t[n],[o,a]=t[(n+1)%t.length],l=h=>(o-i)*(h[1]-r)-(a-r)*(h[0]-i),c=e;e=[];for(let h=0;h<c.length;h++){let u=c[h],f=c[(h+1)%c.length],d=l(u),m=l(f);if(d>=0&&e.push(u),d>=0!=m>=0){let x=d/(d-m);e.push([u[0]+x*(f[0]-u[0]),u[1]+x*(f[1]-u[1])])}}}return e.length>=3?e:[]}function Zg(s){let t=0;for(let e=0,n=s.length-1;e<s.length;n=e++)t+=s[n][0]*s[e][1]-s[e][0]*s[n][1];return t/2}function $g(s,t,e){let n=!1;for(let i=0,r=e.length-1;i<e.length;r=i++){let[o,a]=e[i],[l,c]=e[r];a>t!=c>t&&s<(l-o)*(t-a)/(c-a)+o&&(n=!n)}return n}var Jg=s=>{let t=[];for(let e=0;e<s.length;e+=2)t.push([s[e]/10,s[e+1]/10]);return t.length>1&&t[0][0]===t[t.length-1][0]&&t[0][1]===t[t.length-1][1]&&t.pop(),t};function KS(s){let t=s.map(Jg).filter(i=>i.length>=3);if(t.length<2)return t.map(i=>[i]);let e=t.map((i,r)=>t.reduce((o,a,l)=>o+(l!==r&&$g(i[0][0],i[0][1],a)?1:0),0)),n=t.map((i,r)=>e[r]%2?null:[i]).filter(Boolean);return t.forEach((i,r)=>{if(e[r]%2===0)return;let o=n.find(a=>$g(i[0][0],i[0][1],a[0]));o&&o.push(i)}),n}function Eu(s,t,e){let n=[];for(let i=0;i<8;i++)n.push([s+e*Math.cos(i*Math.PI/4),t+e*Math.sin(i*Math.PI/4)]);return n}function Tu(s,t){let e=Jg(s),n=[],i=t/2;for(let r=1;r<e.length;r++){let[o,a]=e[r-1],[l,c]=e[r],h=Math.hypot(l-o,c-a);if(h<1e-6)continue;let u=-(c-a)/h*i,f=(l-o)/h*i;n.push([[[o+u,a+f],[o-u,a-f],[l-u,c-f],[l+u,c+f]]]),r<e.length-1&&t>1.5&&n.push([Eu(l,c,i)])}return n}var Au=s=>typeof s[0]=="number"?[s]:s;function jS(s,t,e){let n=s.width||1;switch(s.kind){case"fill":return KS(Au(t.g));case"outline":return Au(t.g).flatMap(i=>Tu([...i,i[0],i[1]],n));case"line":return Au(t.g).flatMap(i=>Tu(i,n));case"road":return Au(t.g).flatMap(i=>Tu(i,si(t.tags)));case"dot":return[[Eu(t.g[0]/10,t.g[1]/10,s.radius)]];case"ring":return[[Eu(t.g[0]/10,t.g[1]/10,s.radius+n/2),Eu(t.g[0]/10,t.g[1]/10,Math.max(.1,s.radius-n/2)).reverse()]];case"lot":{let i=[],r=[e[0]*1e3*10,e[1]*1e3*10],o=[r[0]+1e3*10,r[1]+1e3*10];for(let a of t[3])for(let l of a)for(let c=0,h=l.length-2;c<l.length;h=c,c+=2){let u=l[h],f=l[h+1],d=l[c],m=l[c+1];u===d&&(u<=r[0]||u>=o[0])||f===m&&(f<=r[1]||f>=o[1])||i.push(...Tu([u,f,d,m],n))}return i}}return[]}function Kg(s,t,e,n,i,r,o,a){let l=r.step,c=s*1e3,h=t*1e3,u=Math.round(1e3/l),f=[],d=[],m=[],x=[],g=new Map;for(let p of e||[])g.has(p.layer)||g.set(p.layer,[]),g.get(p.layer).push(p.f);return i.passes.forEach((p,v)=>{let y=p.layer==="massgis:parcels"?n||[]:g.get(p.layer)||[];if(p.filter&&(y=y.filter(p.filter)),!y.length)return;let _=a(p.color),M=.04+v*.004+(p.raise||0),w=0;for(let T of y)for(let E of jS(p,T,[s,t])){let S=1/0,b=1/0,R=-1/0,L=-1/0;for(let[G,B]of E[0])S=Math.min(S,G),R=Math.max(R,G),b=Math.min(b,B),L=Math.max(L,B);let O=Math.max(0,Math.floor((S-c)/l)),V=Math.min(u-1,Math.floor((R-c)/l)),k=Math.max(0,Math.floor((b-h)/l)),N=Math.min(u-1,Math.floor((L-h)/l));for(let G=O;G<=V;G++)for(let B=k;B<=N;B++){let K=c+G*l,at=h+B*l,j=K+l,ct=at+l;for(let mt of[[[K,at],[j,at],[j,ct]],[[K,at],[j,ct],[K,ct]]]){let Q=Yg(E[0],mt);if(!Q.length||Math.abs(Zg(Q))<1e-4)continue;let tt=E.slice(1).map(F=>Yg(F,mt)).filter(F=>F.length&&Math.abs(Zg(F))>1e-4),U=Q.concat(...tt);for(let F of o(Q.map($=>({x:$[0],y:$[1]})),tt.map($=>$.map(Y=>({x:Y[0],y:Y[1]}))))){for(let $ of F){let[Y,rt]=U[$];f.push(Y,r.surface(Y,rt)+M,-rt),d.push(..._)}w++}}}if(p.raise)for(let G of E)for(let B=0;B<G.length;B++){let[K,at]=G[B],[j,ct]=G[(B+1)%G.length],mt=(K+j)/2,Q=(at+ct)/2;if(mt<c||mt>=c+1e3||Q<h||Q>=h+1e3)continue;let tt=Math.hypot(j-K,ct-at),U=Math.max(1,Math.ceil(tt/20));for(let F=0;F<U;F++){let $=F/U,Y=(F+1)/U,rt=[K+(j-K)*$,at+(ct-at)*$],dt=[K+(j-K)*Y,at+(ct-at)*Y],xt=r.surface(rt[0],rt[1]),D=r.surface(dt[0],dt[1]);m.push(rt[0],xt,-rt[1],dt[0],D,-dt[1],dt[0],D+M,-dt[1],rt[0],xt,-rt[1],dt[0],D+M,-dt[1],rt[0],xt+M,-rt[1])}}}x.push({layer:p.layer,n:y.length,triangles:w,source:p.source,illustration:p.illustration})}),{position:f,color:d,passes:x,kerbs:m}}function Cu(s,t,e){s.beginPath();for(let n of t){s.moveTo(n[0],n[1]);for(let i=2;i<n.length;i+=2)s.lineTo(n[i],n[i+1]);e&&s.closePath()}}var Ru=s=>typeof s[0]=="number"?[s]:s;function jg(s,t,e,n,i,r,o){let a=t/1e3,l=10/a;s.setTransform(a/10,0,0,-a/10,-e*1e3*a,(n+1)*1e3*a),s.fillStyle=o.ground,s.fillRect(e*1e3*10,n*1e3*10,1e3*10,1e3*10);let c=[{layer:"ground",n:1,source:o.groundSource||"USGS",illustration:o.groundIllustration}],h=new Map;for(let d of i||[])h.has(d.layer)||h.set(d.layer,[]),h.get(d.layer).push(d.f);let u=[e*1e3*10,n*1e3*10],f=[(e+1)*1e3*10,(n+1)*1e3*10];for(let d of o.passes){let m=d.layer==="massgis:parcels"?r||[]:h.get(d.layer)||[];if(d.filter&&(m=m.filter(d.filter)),!!m.length){if(s.fillStyle=s.strokeStyle=d.color,s.lineWidth=Math.max((d.width||1)*10,l),s.lineCap=s.lineJoin="round",s.setLineDash&&s.setLineDash(d.dash?d.dash.map(x=>x*10):[]),d.kind==="fill")for(let x of m)Cu(s,Ru(x.g),!0),s.fill("evenodd");else if(d.kind==="outline")for(let x of m)Cu(s,Ru(x.g),!0),s.stroke();else if(d.kind==="line")Cu(s,m.flatMap(x=>Ru(x.g)),!1),s.stroke();else if(d.kind==="road"){let x=[...m].sort((g,p)=>si(p.tags)-si(g.tags));for(let g of x)s.lineWidth=Math.max(si(g.tags)*10,l),Cu(s,Ru(g.g),!1),s.stroke()}else if(d.kind==="lot"){s.beginPath();for(let x of m)for(let g of x[3])for(let p of g)for(let v=0,y=p.length-2;v<p.length;y=v,v+=2){let _=p[y],M=p[y+1],w=p[v],T=p[v+1];_===w&&(_<=u[0]||_>=f[0])||M===T&&(M<=u[1]||M>=f[1])||(s.moveTo(_,M),s.lineTo(w,T))}s.stroke()}else if(d.kind==="dot"||d.kind==="ring"){let x=Math.max(d.radius*10,l);s.beginPath();for(let g of m)s.moveTo(g.g[0]+x,g.g[1]),s.arc(g.g[0],g.g[1],x,0,Math.PI*2);d.kind==="dot"?s.fill():s.stroke()}c.push({layer:d.layer,n:m.length,source:d.source,illustration:d.illustration})}}return s.setLineDash&&s.setLineDash([]),c}var QS=155,tw=.6,Qg=new WeakMap;function rp(s,t,e,n,i){if(!s.length)return;let r=Qg.get(s);r||(r=new Float32Array(4*s.length),s.forEach((c,h)=>{let u=Array.isArray(c[0])?c[0]:c,f=1/0,d=-1/0,m=1/0,x=-1/0;for(let g=0;g<u.length;g+=2)f=Math.min(f,u[g]),d=Math.max(d,u[g]),m=Math.min(m,u[g+1]),x=Math.max(x,u[g+1]);r.set([f,d,m,x],4*h)}),Qg.set(s,r));let o=t*10,a=e*10,l=n*n*100;for(let c=0;c<s.length;c++){let h=4*c,u=Math.max(0,r[h]-o,o-r[h+1]),f=Math.max(0,r[h+2]-a,a-r[h+3]);u*u+f*f<=l&&i(s[c],c)}}function tx(s){let{THREE:t,data:e}=s,n=s.renderer.capabilities.getMaxAnisotropy(),i=null,r=null,o=null,a=null,l=(()=>{let M=new t.Color;return w=>(M.set(w.slice(0,7)),[M.r,M.g,M.b,w.length>7?parseInt(w.slice(7,9),16)/255:1])})(),c=M=>M.map(w=>new t.Vector2(w.x,w.y)),h=(M,w)=>t.ShapeUtils.triangulateShape(c(M),w.map(c)),u={1:[256,128],2:[1024,512],3:[256,128]};function f(M){let w=s.style(),T=w.name==="illustrated",E=u[M.level][s.phone()?1:0],S=document.createElement("canvas");S.width=S.height=E;let b=M.level===3?{...w,passes:[]}:w,R=jg(S.getContext("2d"),E,M.i,M.j,M.items,M.data.p,b),L=new t.CanvasTexture(S);L.colorSpace=t.SRGBColorSpace,L.anisotropy=n,L.minFilter=t.LinearMipmapLinearFilter;let O=new t.Group,V=T?(N,G)=>e.terrain.height(N,G)-tw:e.terrain.height,k=rg(t,M.i,M.j,V,e.terrain.step,L,w);if(k.userData.painted=R,k.userData.parcels=M.data.p,k.receiveShadow=!0,O.add(k),d.set(M.key,M.data.b.map(N=>{let G=N[5].flat(1),B=1/0,K=1/0,at=-1/0,j=-1/0;for(let ct of G)for(let mt=0;mt<ct.length;mt+=2)B=Math.min(B,ct[mt]/10),at=Math.max(at,ct[mt]/10),K=Math.min(K,ct[mt+1]/10),j=Math.max(j,ct[mt+1]/10);return[[B,K,at,j],G]})),m.set(M.key,M.data.p.filter(N=>x.has(N[0])&&N[2]!=="WATER").flatMap(N=>N[3])),O.userData.dispose=()=>{d.delete(M.key),m.delete(M.key)},M.level===3){let N=Kg(M.i,M.j,M.items,M.data.p,w,e.terrain,h,l);for(let G of hg(t,N,w,[M.i,M.j]))O.add(G);k.userData.painted=N.passes}return O}let d=new Map,m=new Map,x=new Set;fetch("../../data/medford/walk/ground/parcel-ground.json").then(M=>M.ok?M.json():{paved:[]}).then(M=>x=new Set(M.paved)).catch(()=>{});function g(M,w,T){let E=[];for(let S of d.values())for(let[b,R]of S)b[0]<M+T&&b[2]>M-T&&b[1]<w+T&&b[3]>w-T&&E.push(...R);return E}function p(){return i||(i=qg(t,{pixels:s.phone()?512:1024,anisotropy:Math.min(8,n)}),i)}function*v(M,w){let T=e.streets,E=p(),S=E.mats,b=s.phone()?420:640,R=new qs(S.grass),L=new qs(S.pave),O=new qs(S.walk),V=new qs(S.curb);O.alignSlabs=!0,O.types=[],V.ink=!0,V.relief=!0;let k=new t.Color(16777215),N=new t.Color(5341075),G=[new t.Color(15657433),new t.Color(15909438)],B=0,K=function*(Y,rt,dt,xt=k,D=null,it=0){let Z=[];rp(Y,M,w,b,(J,H)=>Z.push(H));for(let J of Z)rt.kind=D?D[J]:it,rt.plane(Y[J],dt,typeof xt=="function"?xt(J):xt),++B%300===0&&(yield)},at=b+160,j=-.27;R.quad([M-at,w-at,j],[M+at,w-at,j],[M+at,w+at,j],[M-at,w+at,j],k),yield*K([...m.values()].flat(),L,.3),yield*K(T.lawns,R,.31),yield*K(T.water,V,-.13,N),yield;let ct=T.fitRoads?T.fitRoads(M,w,b):T.roads;yield,yield*K(ct,L,0),yield*K(T.paintPads||[],L,0),yield*K(T.drives,L,.33),yield*K(T.gravel||[],O,.335,k,null,wu.loose),yield*K(T.plazas||[],O,.36,k,null,wu.concrete),yield*K(T.footpaths,O,.365,k,T.pathKinds),yield*K(T.walks,O,.39,k,T.walkKinds);let mt=new t.Color(7958369);rp(T.walks,M,w,Math.min(b,300),Y=>{let rt=Y[0];for(let dt=0;dt<rt.length;dt+=2){let xt=(dt+2)%rt.length,D=rt[dt]/10,it=rt[dt+1]/10,Z=rt[xt]/10,J=rt[xt+1]/10,H=Math.hypot(Z-D,J-it);if(H<.3)continue;let lt=.069*(it-J)/H,ht=.069*(Z-D)/H;V.quad([D-lt,it-ht,.354],[Z-lt,J-ht,.354],[Z+lt,J+ht,.354],[D+lt,it+ht,.354],mt)}}),yield,yield*K(T.wells||[],O,.395,k,null,wu.earth),O.kind=0,V.paint=!0;let Q=T.markingPaint;yield*K(T.markings,V,.025,Q?Y=>G[Q[Y]]:G[0]),V.paint=!1;let tt=[];rp(T.curbs,M,w,b,Y=>tt.push(Y));for(let Y=0;Y<tt.length;Y++)Rg(V,tt[Y]),Y%64===63&&(yield);let U=new t.Group;U.name="street section",R.mount(U,"Lawns and parks"),L.mount(U,"Roads and driveways"),O.mount(U,"Sidewalks and paths"),V.mount(U,"Kerbs, paint and water");let F={"Lawns and parks":"lawn texture on mapped parks and open space, and a lawn under unmapped ground","Roads and driveways":"asphalt texture; "+T.illustration.roads,"Sidewalks and paths":"paving texture"+(T.illustration.walks?"; "+T.illustration.walks:"")+"; "+T.illustration.footpaths+(T.illustration.finish?"; "+T.illustration.finish:""),"Kerbs, paint and water":(T.illustration.curbs?T.illustration.curbs+" and kerb height; ":"")+T.illustration.markings+(T.illustration.centreLines?"; centre line colour "+T.illustration.centreLines:"")+"; water colour"};for(let Y of U.children)Y.userData={illustration:F[Y.name],kind:"street section"},Y.raycast=()=>{};yield,yield*Ng(U,e.viewerTerrain,M,w);let $=yield*E.prepare(U,g(M,w,330),tt,M,w);return U.userData.publish=$,U}function y(){r&&(s.world.remove(r.group),r.group.traverse(M=>M.geometry&&M.geometry.dispose()),r=null),o=null}function _(){if(s.state.mode!=="illustrated"||!e.streets||!s.ready())return;let M=s.camera.position.x,w=-s.camera.position.z;if(!o&&(!r||Math.hypot(M-r.x,w-r.y)>QS)&&(o={x:M,y:w,it:v(M,w),t0:performance.now(),work:0}),!o)return;let T=performance.now()+(s.phone()?4:6),E=performance.now();for(;performance.now()<T;){let S=o.it.next();if(!S.done)continue;let b=r;r={x:o.x,y:o.y,group:S.value},s.world.add(S.value),S.value.userData.publish&&S.value.userData.publish(),b&&(s.world.remove(b.group),b.group.traverse(R=>R.geometry&&R.geometry.dispose())),o.work+=performance.now()-E,a={x:o.x,y:o.y,wallMs:Math.round(performance.now()-o.t0),workMs:Math.round(o.work),meshes:S.value.children.length,triangles:S.value.children.reduce((R,L)=>R+(L.geometry.index?L.geometry.index.count:L.geometry.attributes.position.count)/3,0)},s.emit("block",a),o=null;return}o.work+=performance.now()-E}return{tile:f,frame:_,mode:y,streets:y,stats:()=>({block:a,building:!!o}),settled:()=>s.state.mode!=="illustrated"||!!r&&!o}}function ex(s){let{THREE:t,data:e}=s,n=(()=>{let a=document.createElement("canvas");a.width=a.height=64;let l=a.getContext("2d");l.fillStyle="#2f3a48",l.fillRect(18,12,28,34),l.fillStyle="#56657a",l.fillRect(20,14,24,13);let c=new t.CanvasTexture(a);return c.wrapS=c.wrapT=t.RepeatWrapping,c.colorSpace=t.SRGBColorSpace,c.anisotropy=s.renderer.capabilities.getMaxAnisotropy(),c})(),i={material:new t.MeshLambertMaterial({vertexColors:!0,side:t.DoubleSide}),edgeMaterial:new t.LineBasicMaterial({color:4932406}),windowMaterial:new t.MeshBasicMaterial({map:n,alphaTest:.5,side:t.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})};for(let a of Object.values(i))a.userData.shared=!0;let r=new Map;function o(a){if(!a.data.b.length)return null;let l=sg(t,a.data,e.heights,e.terrain.surface,s.style(),i);l.mesh.castShadow=l.mesh.receiveShadow=!0;let c=new t.Group;return c.add(...[l.mesh,l.windows,l.outlines].filter(Boolean)),c.userData.records=l.records,r.set(a.key,l.records),c.userData.dispose=()=>r.delete(a.key),c}return{tile:o,near(a,l,c=60){let h=[];for(let u of yu(a,l,c))r.has(u.key)&&h.push(...r.get(u.key));return h},count:()=>[...r.values()].reduce((a,l)=>a+l.length,0)}}var ai;function ew(){if(ai)return ai;let s=512,t=s*s,e=new Float32Array(t),n=new Float32Array(t),i=new Uint8Array(t*4),r=74325;for(let o=0;o<4;o++){e.fill(0);let a=.56;for(let l=8;l<=s;l*=2){for(let h=0;h<l*l;h++)r=Math.imul(1664525,r)+1013904223>>>0,n[h]=r/4294967296-.5;let c=l/s;for(let h=0;h<s;h++){let u=Math.floor(h*c),f=(u+1)%l,d=h*c-u,m=d*d*(3-2*d);for(let x=0;x<s;x++){let g=Math.floor(x*c),p=(g+1)%l,v=x*c-g,y=v*v*(3-2*v),_=(1-y)*n[u*l+g]+y*n[u*l+p],M=(1-y)*n[f*l+g]+y*n[f*l+p];e[h*s+x]+=a*(_+m*(M-_))}}a*=o===3?.77:.55}for(let l=0;l<t;l++)i[4*l+o]=Math.max(0,Math.min(255,Math.round((e[l]+.5)*255)))}return ai=new Ie(i,s,s),ai.wrapS=ai.wrapT=Je,ai.magFilter=pe,ai.minFilter=Oe,ai.generateMipmaps=!0,ai.needsUpdate=!0,ai}var nw=`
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
}`;function nx(s){let t={field:{value:ew()},towardSun:{value:s},high:{value:new gt},low:{value:new gt},humidity:{value:0},coverage:{value:0},warmth:{value:0},lite:{value:!1}},e=new Ne({name:"Charles River daylight",side:Se,depthWrite:!1,uniforms:t,vertexShader:`
      varying vec3 ray;
      void main() {
        ray = position;
        gl_Position = (projectionMatrix * modelViewMatrix * vec4(position, 1.)).xyww;
      }`,fragmentShader:nw}),n={day:[4360646,14937586,.035,.085,.02],morning:[5083343,16772052,.24,.1,-.016],autumn:[2648489,13754860,.08,0,-.021],springAfterRain:[6397139,14805489,.06,.66,.065],golden:[5271468,16764576,.91,.14,-.008]};function i(r,o=!1){if(!Object.hasOwn(n,r))return!1;let[a,l,c,h,u]=n[r];return t.high.value.setHex(a),t.low.value.setHex(l),t.warmth.value=c,t.humidity.value=h,t.coverage.value=u,t.lite.value=o,!0}return i("day"),{material:e,set:i}}var mo={springAfterRain:{offset:[205,150,90],sun:16774116,strength:2.3,sky:15134970,ground:13159613,fill:1.8,haze:14871278,density:.00115,foliage:15660768,high:10338275,low:15659242,halo:16773850,mist:.8,mobile:{background:13229035,strength:1.55,fill:1.95}},blueHourEmber:{offset:[-330,36,55],sun:16757628,strength:.52,sky:7177398,ground:4342350,fill:1.36,haze:6056845,density:.00139,foliage:12108750,high:1979493,low:13012084,halo:16760200,mist:.55,mobile:{background:4871544,strength:.36,fill:1.48}},rain:{offset:[-248,70,130],sun:8887756,strength:.63,sky:9545700,ground:9668006,fill:.91,haze:7370395,foliage:6450838,high:1058124,low:9406368,halo:5515297},autumn:{offset:[101,148,222],sun:16771272,strength:3,sky:13033210,ground:13745583,fill:1.44,haze:12372952,density:.00148,foliage:16773851,high:1271203,low:13031910,halo:16768684,mobile:{background:11258853,strength:1.85,fill:1.62}},morning:{offset:[251,120,78],sun:16768681,strength:3.22,sky:14019327,ground:14800069,fill:1.46,haze:15196116,foliage:15591662,high:5344192,low:16772302,halo:16767895},day:{offset:[119,218,145],sun:16773596,strength:2.52,sky:16186367,ground:15391432,fill:1.63,haze:15198428,foliage:16777215},golden:{offset:[-250,87,125],sun:16759927,strength:3.9,sky:12703487,ground:15582899,fill:1.18,haze:15716798,foliage:15055256,high:5270439,low:16761764,halo:16756051}};function op(s){return s==null?"springAfterRain":s==="live"||s==="time"||Object.hasOwn(mo,s)?s:"day"}function iw(s){return new Ne({uniforms:{autumn:{value:!1},clouds:{value:s},cloudBias:{value:0},cloudShift:{value:new ut},nightFactor:{value:0},towardSun:{value:new P},dusk:{value:0},lite:{value:!1},mist:{value:0},high:{value:new gt},low:{value:new gt},halo:{value:new gt}},side:Se,depthWrite:!1,vertexShader:`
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
      ${$l}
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
      }`})}function ix(s,t,e,n,i){let r=i?.clone(),o=e.material;e.renderOrder=10,o.depthWrite=!1,o.onBeforeCompile=y=>{y.vertexShader=y.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
 gl_Position = gl_Position.xyww;`)};let a=iw(o.map),l=a.uniforms,c=new P,h={value:0},u=new Ne({uniforms:{...l,towardMoon:{value:c},horizon:{value:n.color},veil:h},vertexShader:a.vertexShader,fragmentShader:Ig,side:Se,depthWrite:!1}),f=new gt,d=mo.day,m=!1,x,g=o,p="day";function v(){if(m&&e.visible&&(g===o||g===a)&&(x??=nx(l.towardSun.value),x.set(p,l.lite.value))){e.material=x.material;return}e.material=g}return{windowSky:l,skyVertex:a.vertexShader,corridor(y){m=y,v()},drift(y,_){return e.material!==u||l.cloudBias.value===-.5||!(y[0]||y[1])?!1:(l.cloudShift.value.x+=y[0]*_/800,l.cloudShift.value.y+=y[1]*_/800,!0)},set(y,_,M=!1,w){let T=y==="live"||y==="time",E=T&&!_?w:null,S=E?.name??(_||T?"day":op(y));d=mo[S],E&&(d={...d,...E.palette,offset:E.offset});let b=M?d.mobile:void 0;b?i?.setHex(b.background):i?.copy(r),s.castShadow=!_&&!b&&d.strength>0,s.color.setHex(d.sun),s.intensity=_?1.65:b?.strength??d.strength,t.color.setHex(d.sky),t.groundColor.setHex(d.ground),t.intensity=b?.fill??d.fill,n.color.setHex(d.haze),e.visible=!_,g=E?E.dome??u:d===mo.day?o:a,p=S,l.autumn.value=d===mo.autumn,l.cloudBias.value=E?.cloudBias??0,l.nightFactor.value=E?.nightFactor??0,g===u&&(E.moon&&c.fromArray(E.moon).normalize(),h.value=E.foggy?1:.6*oo.smoothstep(E.cloudBias,.15,.48)),E||l.cloudShift.value.set(0,0),l.lite.value=M,l.dusk.value=S==="rain"?1:0,l.mist.value=d.mist??0,l.towardSun.value.fromArray(d.offset).normalize();for(let L of["high","low","halo"])l[L].value.setHex(d[L]??(L==="high"?8829154:d.haze));E&&S!=="rain"&&(s.intensity*=1-.78*oo.smoothstep(l.cloudBias.value,.08,.47));let R=l.nightFactor.value;return R&&(l.high.value.lerp(f.setHex(1054260),R),l.low.value.lerp(f.setHex(4806011),R),n.color.lerp(f.setHex(3752805),R),t.color.lerp(f.setHex(6781872),R),t.groundColor.lerp(f.setHex(4735575),R),s.intensity*=1-.86*R,t.intensity=oo.lerp(t.intensity,1.05,R)),Lg(S,l,M,R),v(),s.castShadow},setFog(y,_){n.density=y?0:d.density??(_?.00194:.0037)},tintTrees(y){for(let _ of y.children){_.material.color.setHex(d.foliage);let M=_.material.userData?.autumn;M&&(M.value=d===mo.autumn),l.nightFactor.value&&_.material.color.lerp(f.setHex(4277622),l.nightFactor.value),_.material.userData?.crownSun?.fromArray(d.offset).normalize();let w=_.material.userData?.crownDim;w&&(w.value=Math.max(l.nightFactor.value,.6*l.dusk.value))}},aim(y,_){s.target.position.set(y,10,-_),s.position.fromArray(d.offset).add(s.target.position)}}}function sx(s){let{THREE:t,scene:e,renderer:n,camera:i}=s;n.shadowMap.enabled=!0,n.shadowMap.type=t.PCFSoftShadowMap,n.shadowMap.autoUpdate=!1;let r=new t.DirectionalLight,o=new t.HemisphereLight;e.add(r,r.target,o);let a=new t.Color("#cfe6ee"),l=new t.FogExp2("#e7e8dc",.0037),c=Vg(e);c.scale.setScalar(1.32),c.userData.illustration="sky and clouds";let h=ix(r,o,c,l,a);r.shadow.mapSize.setScalar(s.phone()?1024:2048),Object.assign(r.shadow.camera,{left:-165,right:165,bottom:-155,top:155,near:1,far:650}),r.shadow.camera.updateProjectionMatrix(),r.shadow.normalBias=.08,r.shadow.bias=-46e-5;let u=op(new URLSearchParams(location.search).get("light")),f=[1/0,1/0],d=!1,m=!0;s.on("tile",()=>m=!0),s.on("block",()=>m=!0);function x(){let p=s.style();p.name==="illustrated"?(d=h.set(u,!1,s.phone()),h.setFog(!1,!1),e.background=a,e.fog=l):(h.set("day",!0,s.phone()),d=!1,r.castShadow=!1,r.color.set(16777215),o.color.set(16777215),o.groundColor.set(9077104),r.intensity=p.light.sun,o.intensity=p.light.hemi,r.position.set(-.45,1,.35).multiplyScalar(500),r.target.position.set(0,0,0),e.background=new t.Color(p.background),e.fog=new t.Fog(p.background,s.phone()?p.fog[0]*.75:p.fog[0],s.phone()?1400:p.fog[1])),c.visible=p.name==="illustrated",m=!0}function g(){if(c.position.copy(i.position),!d)return;let p=i.position.x,v=-i.position.z;if(!m&&Math.hypot(p-f[0],v-f[1])<25)return;h.aim(p,v);let y=s.data.terrain.surface(p,v);r.position.y+=y,r.target.position.y+=y,r.target.updateMatrixWorld(),n.shadowMap.needsUpdate=!0,f=[p,v],m=!1}return{mode:x,frame:g,render:()=>n.render(e,i),stats:()=>({look:u,shadows:d})}}function rx(s){let{THREE:t,data:e}=s;return{tile(n){if(s.state.mode!=="illustrated")return null;let i=n.items.filter(o=>o.layer==="city:trees").map(o=>o.f.tree).filter(o=>Ji(...$i(o.x,o.y))===n.key),r=og(t,i,e.terrain.surface);return r&&r.traverse(o=>o.castShadow=!0),r}}}function ax(s){let{camera:t,state:e}=s,n=new Set,i={f:0,s:0,t:0},r=0,o=null,a=null,l=s.renderer.domElement;addEventListener("keydown",g=>{g.target.closest&&g.target.closest("input, select, textarea, button")||(n.add(g.code),(g.code.startsWith("Arrow")||g.code==="Space")&&g.preventDefault(),(g.code==="KeyW"||g.code==="KeyS"||g.code.startsWith("Arrow"))&&m(!1))}),addEventListener("keyup",g=>n.delete(g.code)),addEventListener("blur",()=>n.clear()),l.addEventListener("pointerdown",g=>{l.setPointerCapture(g.pointerId),o={x:g.clientX,y:g.clientY,sx:g.clientX,sy:g.clientY,moved:!1}}),l.addEventListener("pointermove",g=>{if(!o)return;let p=g.clientX-o.x,v=g.clientY-o.y;o.x=g.clientX,o.y=g.clientY,Math.hypot(g.clientX-o.sx,g.clientY-o.sy)>6&&(o.moved=!0),t.rotation.y+=p*.004,r=Math.max(-1.2,Math.min(1.2,r+v*.004)),t.rotation.x=r,c()}),l.addEventListener("pointerup",g=>{o&&!o.moved&&s.emit("pick",{x:g.clientX,y:g.clientY}),o=null}),l.addEventListener("pointercancel",()=>o=null);for(let g of document.querySelectorAll("[data-pad]")){let[p,v]=g.dataset.pad.split(":"),y=M=>{M.preventDefault(),i[p]=Number(v),p==="f"&&m(!1)},_=()=>i[p]=0;g.addEventListener("pointerdown",y),g.addEventListener("pointerup",_),g.addEventListener("pointerleave",_),g.addEventListener("pointercancel",_)}function c(){e.heading=(-t.rotation.y*180/Math.PI%360+360)%360,s.save()}function h(g,p){t.position.set(g,s.data.terrain.surface(g,p)+5.5,-p),e.x=g,e.y=p,s.save()}function u(g,p,v){t.rotation.y=-v*Math.PI/180,r=0,t.rotation.x=0,e.heading=v,a=null,h(g,p)}let f=(g,p)=>s.get("buildings").near(g,p,60),d=(g,p)=>!!uo(g,p,0,f(g,p));function m(g){let p=s.data.nav;if(!g||!p){a&&s.emit("walking",!1),a=null;return}let v=e.heading*Math.PI/180,y=p.nearest(e.x,e.y,{dx:Math.sin(v),dy:Math.cos(v)});y&&(a={pos:y},s.emit("walking",!0))}function x(g){let p=n.has("ShiftLeft")||n.has("ShiftRight")?4:1,v=(n.has("KeyW")||n.has("ArrowUp")?1:0)-(n.has("KeyS")||n.has("ArrowDown")?1:0)+i.f,y=(n.has("KeyD")?1:0)-(n.has("KeyA")?1:0)+i.s,_=(n.has("ArrowLeft")||n.has("KeyQ")?1:0)-(n.has("ArrowRight")||n.has("KeyE")?1:0)+i.t;if(_&&(t.rotation.y+=_*g*1.4,c()),a&&s.data.nav){let M=s.data.nav;a.pos=M.advance(a.pos,7*p*g);let w=M.sample(a.pos);if(Number.isFinite(w.x)){if(w.dx||w.dy){let T=Math.atan2(w.dx,w.dy),E=e.heading*Math.PI/180,S=Math.atan2(Math.sin(T-E),Math.cos(T-E));t.rotation.y=-(E+S*Math.min(1,g*3)),c()}h(w.x,w.y),s.emit("moved")}}else if(v||y){let M=7*p*g,w=t.rotation.y,T=-Math.sin(w),E=-Math.cos(w),S=(T*v-E*y)*M,b=-(E*v+T*y)*M,R=t.position.x,L=-t.position.z,[O,V]=tg(R,L,S,b,1,f(R,L));h(O,V),s.emit("moved")}t.position.y=s.data.terrain.surface(t.position.x,-t.position.z)+5.5}return{goTo:u,frame:x,inside:d,walking:()=>!!a,setWalking:m}}function lx(s){let{THREE:t,data:e}=s,n=null;return s.on("layers",()=>{n&&s.world.remove(n),n=null}),{tile(i){if(s.state.mode!=="illustrated")return null;let r=i.items.filter(a=>a.layer==="osm:signals").map(a=>[a.f.g[0]/10,a.f.g[1]/10]).filter(([a,l])=>Ji(...$i(a,l))===i.key),o=lg(t,r,e.terrain.surface);return o&&o.traverse(a=>a.castShadow=!0),o},frame(){n||!s.ready()||!e.stations.length||(n=ag(t,e.stations,e.terrain.surface),s.world.add(n))}}}var cx="../map/",Te=s=>document.querySelector(s),Pn=s=>String(s).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]);function hx(s){let{THREE:t,camera:e,state:n,data:i}=s,r=new t.Raycaster;function o(){let v=i.manifest,y=Te("#place");y.innerHTML='<option value="">Go to a place\u2026</option>'+v.places.map(M=>`<option value="${M.key}">${Pn(M.name)}</option>`).join(""),y.addEventListener("change",()=>{let M=v.places.find(w=>w.key===y.value);M&&s.get("movement").goTo(M.point[0]/10,M.point[1]/10,0),y.value="",y.blur()}),Te("#mode").addEventListener("click",()=>s.setMode(n.mode==="geometry"?"illustrated":"geometry")),Te("#city").addEventListener("change",M=>s.setCity(M.target.checked));let _=Te("#walk");_&&_.addEventListener("click",()=>{let M=s.get("movement");M.setWalking(!M.walking()),_.blur()}),s.on("walking",M=>_&&_.setAttribute("aria-pressed",String(M))),Te("#info").addEventListener("click",M=>{M.target.matches(".close")&&(Te("#info").hidden=!0)}),s.on("pick",({x:M,y:w})=>m(M,w))}function a(){let v=s.style();document.body.dataset.mode=v.name,Te("#mode").setAttribute("aria-pressed",String(v.name==="geometry")),Te("#mode").textContent=v.name==="geometry"?"Geometry only: on":"Geometry only: off";let y=Te("#illustration");y.hidden=v.name!=="illustrated",y.textContent="Illustrated: the sky, light, surfaces, street widths, kerbs, wall colours, windows, posts and trees are illustration, not records. The legend lists each one. Turn on Geometry only to see the records alone.",c()}function l(){let v=i.manifest,y=n.city&&v.city;Te("#credits").innerHTML=`<span>Map data <a href="${v.osm.copyright_url}">${v.osm.attribution}</a>, ODbL, extract ${v.osm.extract_timestamp.slice(0,10)}</span><span>Structures and parcels: MassGIS</span><span>Terrain: USGS 3DEP</span><span>Transit: MBTA feed, approximate</span>`+(y?`<span class="notice">${v.city.notice}. Credit: ${v.city.credit}</span>`:`<span>City of Medford layers ${v.city?"off":"not in this build"}</span>`),Te("#city").checked=!!y,Te("#city").disabled=!v.city,Te("#city-label").title=v.city?v.city.notice:"This build has no City of Medford layer (--no-city)."}function c(){let v=s.style(),y=new Map;for(let M of v.passes)M.source==="City"&&!(n.city&&i.manifest.city)||(y.has(M.source)||y.set(M.source,[]),y.get(M.source).push(`<i style="background:${M.color}"></i>${M.layer.split(":")[1]}${M.illustration?" *":""}`));let _=[`<li><b>${$d.MassGIS}</b><span><i style="background:${v.building.wall||v.building.walls[0]}"></i>structure: a box to its City height<i style="background:${v.building.slab};border:2px solid ${v.building.slabEdge}"></i>structure with no height mapped: a pale 1.5 ft marker with a dark outline. It is not a low building; its height is unknown.</span></li>`];n.city&&i.manifest.city&&_.push(`<li><b>Bridges</b><span><i style="background:${v.name==="geometry"?"#0d4f6b88":"#8d8a84"};border:2px solid #0d4f6b"></i>City bridge outline, drawn on the ground with a dark blue edge. The deck height is not mapped.</span></li>`),v.name==="illustrated"&&_.push("<li><b>Street section *</b><span>Near you: asphalt on OpenStreetMap street centerlines widened to their mapped width or a class default, City sidewalk and driveway outlines raised as paving, City paint lines, and stone kerbs where a City sidewalk edge faces a street. Medford maps no road edges or kerb lines, so both are drawn as illustration.</span></li>");for(let[M,w]of y)_.push(`<li><b>${$d[M]}</b><span>${w.join("")}</span></li>`);Te("#legend-list").innerHTML=_.join("")+(v.name==="illustrated"?`<li class="note">* illustration: ${v.illustrations.join(", ")}.</li>`:"")}let h=0;function u(v){if(v-h<500)return;h=v;let y=s.get("buildings").count(),_=Vl(s.W.frameTimes.slice(-240)),M=s.W.loading;Te("#status").textContent=`${y.toLocaleString()} of ${i.manifest.counts.buildings.toLocaleString()} structures in view range`+(M>0?` \xB7 loading ${M} tiles`:"")+(_.median?` \xB7 ${_.median} ms a frame`:"")}function f(v){let y=i.manifest,_=v.height!==null?`${v.height.toFixed(1)} ft<br><small>Basis: ${Pn(y.city.heights.basis)}. Unit not stated by the City; read as feet.</small>`:`Height not recorded. Drawn as a ${1.5.toFixed(1)} ft marker. No height is invented.`;Te("#info").innerHTML=`<h2>Structure ${Pn(v.struct)}</h2><dl>
      <dt>Snapshot and row</dt><dd>${Pn(y.snapshot)}, row ${v.row}</dd>
      <dt>Outline</dt><dd>${Pn(v.type)}, traced from ${Pn(v.imagery||"imagery not stated")} (${Pn(v.imageryDate||"no year")})</dd>
      <dt>Height</dt><dd>${_}</dd></dl>
      <p class="links"><a href="${cx}#struct=${encodeURIComponent(v.struct)}">Open in the parcel map</a></p>
      <p class="small">Outline: MassGIS Building Structures. The imagery year is when the picture was taken, not when the building was built.</p>`,Te("#info").hidden=!1}function d(v,y,_){let w=K0({p:_.userData.parcels||[]},v*10,y*10).map(T=>`<li><b>${Pn(T[0])}</b>${T[1]?" \xB7 "+Pn(T[1]):""}${T[2]?" \xB7 "+Pn(T[2]):""} <a href="${cx}#lot=${encodeURIComponent(T[0])}">Open in the parcel map</a></li>`);Te("#info").innerHTML=`<h2>Ground</h2><dl><dt>Point</dt><dd>${v.toFixed(1)} ft east, ${y.toFixed(1)} ft north of the Medford origin;
      ground ${i.terrain.surface(v,y).toFixed(1)} ft NAVD88 (USGS 3DEP)</dd>
      <dt>Parcel LOC_ID</dt><dd>${w.length?`<ul>${w.join("")}</ul>`:"No MassGIS parcel here (street, water or outside the town)."}</dd></dl>
      <p class="small">Parcel lines are for planning, not legal or surveyed boundaries.</p>`,Te("#info").hidden=!1}function m(v,y){let _=s.renderer.domElement,M=_.getBoundingClientRect();r.setFromCamera(new t.Vector2((v-M.left)/M.width*2-1,-((y-M.top)/M.height)*2+1),e);let w=r.intersectObjects(s.world.children,!0)[0];if(!w)return Te("#info").hidden=!0;let T=w.object.userData;if(T.kind==="structures"){let E=0,S=T.starts.length-1;for(;E<S;){let b=E+S+1>>1;T.starts[b]<=w.faceIndex?E=b:S=b-1}s.W.selected=T.records[E],f(T.records[E])}else T.kind==="ground"?(s.W.selected={ground:[w.point.x,-w.point.z]},d(w.point.x,-w.point.z,w.object)):T.kind==="station"&&(Te("#info").innerHTML=`<h2>${Pn(T.station.name)} station</h2><p>MBTA schedule feed station point, approximate. Routes: ${Pn(T.station.routes.join(", "))}.</p>`,Te("#info").hidden=!1)}let x="",g=null;function p(){let v=Te("#overview");if(!v||!i.boundary||v.offsetWidth===0)return;let y=e.position.x,_=-e.position.z,M=Math.round(y/4)+","+Math.round(_/4)+","+Math.round(n.heading/3)+","+v.offsetWidth;if(M===x)return;x=M;let w=v.offsetWidth*Math.min(devicePixelRatio,2);v.width!==w&&(v.width=v.height=w);let T=v.getContext("2d");if(!g){let j=1/0,ct=1/0,mt=-1/0,Q=-1/0;for(let tt of i.boundary)for(let U=0;U<tt.length;U+=2)j=Math.min(j,tt[U]),mt=Math.max(mt,tt[U]),ct=Math.min(ct,tt[U+1]),Q=Math.max(Q,tt[U+1]);g=[j/10,ct/10,mt/10,Q/10]}let[E,S,b,R]=g,L=w*.06,O=(w-2*L)/Math.max(b-E,R-S),V=L+(w-2*L-(b-E)*O)/2,k=L+(w-2*L-(R-S)*O)/2,N=(j,ct)=>[V+(j-E)*O,w-k-(ct-S)*O];T.clearRect(0,0,w,w),T.beginPath();for(let j of i.boundary){for(let ct=0;ct<j.length;ct+=2)T[ct?"lineTo":"moveTo"](...N(j[ct]/10,j[ct+1]/10));T.closePath()}T.fillStyle="#f3efe3",T.fill("evenodd"),T.lineWidth=w/120,T.strokeStyle="#c8571a",T.stroke(),T.fillStyle="#263752";for(let j of i.manifest.places){let[ct,mt]=N(j.point[0]/10,j.point[1]/10);T.fillRect(ct-w/140,mt-w/140,w/70,w/70)}let[G,B]=N(y,_),K=n.heading*Math.PI/180,at=w/9;T.beginPath(),T.moveTo(G,B),T.arc(G,B,at,K-Math.PI/2-.5,K-Math.PI/2+.5),T.closePath(),T.fillStyle="#176e7b66",T.fill(),T.beginPath(),T.arc(G,B,w/40,0,Math.PI*2),T.fillStyle="#176e7b",T.fill(),T.lineWidth=w/100,T.strokeStyle="#fff",T.stroke()}return{wire:o,mode:a,credits:l,legend:c,pick:m,frame(v,y){p(),u(y)}}}var Kl=s=>document.querySelector(s),cp=()=>Math.min(innerWidth,innerHeight)<640||matchMedia("(pointer: coarse)").matches,Qt={state:null,workTimes:[],buildTimes:[],frameTimes:[],tiles:new Map,ready:!1,loading:-1};window.medfordWalk=Qt;var jl=new zl({canvas:Kl("#scene"),antialias:!cp(),powerPreference:"high-performance"});jl.setPixelRatio(Math.min(devicePixelRatio,cp()?1.5:2));var Du=new Ts,Zs=new Ce(70,1,.5,4200);Zs.rotation.order="YXZ";var Ql=new An;Ql.name="world";Du.add(Ql);var Iu=new Map,le={},ux=0,ee={THREE:bn,renderer:jl,scene:Du,camera:Zs,world:Ql,W:Qt,phone:cp,state:null,style:()=>ng[ee.state.mode],ready:()=>Qt.ready,on(s,t){Iu.has(s)||Iu.set(s,[]),Iu.get(s).push(t)},emit(s,t){for(let e of Iu.get(s)||[])e(t)},get:s=>le[s],save(){clearTimeout(ux),ux=setTimeout(()=>history.replaceState(null,"",location.pathname+$0(ee.state)),150)},setMode:mx,setCity:gx},Ti=ee.data=xg(ee);function fx(s){s.traverse(t=>{t.userData.dispose&&t.userData.dispose(),t.geometry&&t.geometry.dispose();let e=Array.isArray(t.material)?t.material:t.material?[t.material]:[];for(let n of e)n.userData.shared||(n.map&&n.map.dispose(),n.dispose())})}function dx(s){let t=Qt.tiles.get(s);t&&(Ql.remove(t.group),fx(t.group),Qt.tiles.delete(s),ee.emit("untile",s))}function px(){for(let s of[...Qt.tiles.keys()])dx(s)}async function sw(s){let t=ee.state.mode,e=await Ti.walkTile(s.key);if(ee.state.mode!==t||!Qt.ready)return;let n=performance.now(),i={...s,data:e,items:Ti.items.get(s.key)||[]},r=Qt.tiles.get(s.key),o=r?r.group:new An;o.name="tile "+s.key;let a=r?r.parts:{};for(let[l,c]of Object.entries(le))!c.tile||r&&l!=="ground"||(a[l]&&(o.remove(a[l]),fx(a[l])),a[l]=c.tile(i)||null,a[l]&&o.add(a[l]));r||Ql.add(o),Qt.tiles.set(s.key,{group:o,parts:a,level:s.level,data:e}),Qt.buildTimes.push({key:s.key,level:s.level,ms:+(performance.now()-n).toFixed(1)}),ee.emit("tile",s.key)}var ap=!1;async function rw(){if(ap||!Qt.ready)return;let s=Zs.position.x,t=-Zs.position.z,{wanted:e,drop:n}=Ti.plan(s,t,ee.state.mode,Qt.tiles.keys());for(let r of n)dx(r);let i=e.find(r=>!Qt.tiles.has(r.key)||Qt.tiles.get(r.key).level!==r.level&&(r.level>Qt.tiles.get(r.key).level||r.d>500));if(Qt.loading=e.filter(r=>!Qt.tiles.has(r.key)).length,!!i){ap=!0;try{await sw(i)}finally{ap=!1}}}function mx(s){if(ee.state.mode!==s){ee.state.mode=s,px();for(let t of Object.values(le))t.mode&&t.mode();ee.save()}}async function gx(s){ee.state.city=s&&!!Ti.manifest.city,px(),Qt.ready=!1,Qt.loading=-1,await Ti.loadLayers(ee.state.city),ee.emit("layers");for(let t of Object.values(le))t.streets&&t.streets();Qt.ready=!0,le.ui.credits(),le.ui.legend(),ee.save()}var lp=performance.now();function xx(s){let t=Math.min(.1,(s-lp)/1e3);Qt.ready&&Qt.frameTimes.push(s-lp),Qt.frameTimes.length>2e3&&Qt.frameTimes.splice(0,1e3),lp=s;for(let e of Object.values(le))e.frame&&e.frame(t,s);rw(),le.light.render(),Qt.ready&&Qt.workTimes.push(performance.now()-s),Qt.workTimes.length>2e3&&Qt.workTimes.splice(0,1e3),requestAnimationFrame(xx)}function Pu(){let s=document.documentElement.style;s.setProperty("--bar",Kl(".bar").offsetHeight+"px"),s.setProperty("--foot",Kl(".foot").offsetHeight+"px"),jl.setSize(innerWidth,innerHeight,!1),Zs.aspect=innerWidth/innerHeight,Zs.updateProjectionMatrix()}addEventListener("resize",Pu);window.ResizeObserver&&new ResizeObserver(()=>Pu()).observe(document.querySelector(".foot"));Qt.stats=()=>({mode:ee.state.mode,city:ee.state.city,tiles:Qt.tiles.size,loading:Qt.loading,structures:le.buildings.count(),settled:Qt.ready&&Qt.loading===0&&le.ground.settled(),block:le.ground.stats().block,light:le.light.stats(),illustrations:cg(Du),frame:Vl(Qt.frameTimes.slice(-300)),work:Vl(Qt.workTimes.slice(-300)),calls:jl.info.render.calls,triangles:jl.info.render.triangles});Object.assign(Qt,{setMode:mx,setCity:gx,camera:Zs,scene:Du,ctx:ee,modules:le,goTo:(s,t,e)=>le.movement.goTo(s,t,e),pick:(s,t)=>le.ui.pick(s,t),inside:(s,t)=>le.movement.inside(s,t),nearbyStructures:(s,t)=>le.buildings.near(s,t,60)});async function ow(){Pu(),await Ti.load();let s=Ti.manifest;Qt.manifest=s,Qt.ground=Ti.terrain,ee.state=Qt.state=Zd(location.search,location.hash,s.places,s.start),s.city||(ee.state.city=!1),le.movement=ax(ee),le.ground=tx(ee),le.buildings=ex(ee),le.green=rx(ee),le.life=lx(ee),le.ui=hx(ee),le.light=sx(ee),le.ui.wire(),addEventListener("hashchange",()=>{let t=Zd(location.search,location.hash,s.places,s.start);(Math.hypot(t.x-ee.state.x,t.y-ee.state.y)>1||Math.abs(t.heading-ee.state.heading)>1)&&le.movement.goTo(t.x,t.y,t.heading)}),le.movement.goTo(ee.state.x,ee.state.y,ee.state.heading);for(let t of Object.values(le))t.mode&&t.mode();le.ui.credits(),requestAnimationFrame(xx),await Ti.loadLayers(ee.state.city),ee.emit("layers"),Qt.ready=!0,le.ui.credits(),le.ui.legend(),Pu(),Kl("#loading").hidden=!0}ow().catch(s=>{Kl("#loading").textContent="The walk could not load: "+s.message,console.error(s)});})();
