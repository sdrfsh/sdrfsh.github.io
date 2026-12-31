const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/stage-D4x8cNKA.js","assets/three.module-DC_dB3QK.js","assets/shots-CsbuX0R3.js","assets/props-SmdbDr8r.js"])))=>i.map(i=>d[i]);
import{A as e,B as t,C as n,I as r,L as i,S as a,b as o,j as s,k as c,l,r as u,t as d,z as f}from"./index-B0wKnJCv.js";import{$ as p,At as m,B as h,C as g,Ct as _,Et as v,F as y,M as b,Mt as ee,Nt as x,Pt as S,Q as C,Rt as w,St as T,T as E,W as te,Z as D,_t as ne,b as re,bt as O,c as ie,d as ae,dt as oe,et as se,f as ce,ft as le,j as ue,jt as de,m as fe,n as k,r as A,s as j,ut as pe,x as me}from"./three.module-DC_dB3QK.js";import{o as he,r as M,t as N}from"./shots-CsbuX0R3.js";var P=`/assets/arm-l-CAmllvfs.webp`,ge=`/assets/arm-r-BEdM3uwn.webp`,_e=`/assets/bag-inside-Bx8tChWv.webp`,ve=`/assets/bag-mouth-CD6Pn99h.png`,ye=`/assets/bag-XPn9-oVe.webp`,be=`/assets/body-6CcOHIxQ.webp`,xe=`/assets/cheek-CgTnDkqE.webp`,Se=`/assets/face-B-cgt7BV.webp`,Ce=`/assets/lift-l--JNx7hRP.webp`,we=`/assets/lift-r-DoJIYnp3.webp`,Te=`/assets/plate-Bmcif8h6.webp`,F=`/assets/reach-a-BEThcPHg.webp`,Ee=`/assets/reach-b-DBr0g-cF.webp`,De=new j,I=new x,Oe=class extends ue{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type=`LineSegmentsGeometry`,this.setIndex([0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5]),this.setAttribute(`position`,new g([-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],3)),this.setAttribute(`uv`,new g([-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],2))}applyMatrix4(e){let t=this.attributes.instanceStart,n=this.attributes.instanceEnd;return t!==void 0&&(t.applyMatrix4(e),n.applyMatrix4(e),t.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let n=this.attributes.instanceStart;if(n!==void 0&&n.count===t.length/6)n.data.array=t,n.data.needsUpdate=!0;else{let e=new b(t,6,1);this.setAttribute(`instanceStart`,new y(e,3,0)),this.setAttribute(`instanceEnd`,new y(e,3,3))}return this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let n=this.attributes.instanceColorStart;if(n!==void 0&&n.count===t.length/6)n.data.array=t,n.data.needsUpdate=!0;else{let e=new b(t,6,1);this.setAttribute(`instanceColorStart`,new y(e,3,0)),this.setAttribute(`instanceColorEnd`,new y(e,3,3))}return this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new w(e.geometry)),this}fromLineSegments(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new j);let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;e!==void 0&&t!==void 0&&(this.boundingBox.setFromBufferAttribute(e),De.setFromBufferAttribute(t),this.boundingBox.union(De))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new v),this.boundingBox===null&&this.computeBoundingBox();let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(e!==void 0&&t!==void 0){let n=this.boundingSphere.center;this.boundingBox.getCenter(n);let r=0;for(let i=0,a=e.count;i<a;i++)I.fromBufferAttribute(e,i),r=Math.max(r,n.distanceToSquared(I)),I.fromBufferAttribute(t,i),r=Math.max(r,n.distanceToSquared(I));this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error(`THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.`,this)}}toJSON(){}};A.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new ee},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}},k.line={uniforms:de.merge([A.common,A.fog,A.line]),vertexShader:`
		#include <common>
		#include <color_pars_vertex>
		#include <fog_pars_vertex>
		#include <logdepthbuf_pars_vertex>
		#include <clipping_planes_pars_vertex>

		uniform float linewidth;
		uniform vec2 resolution;

		attribute vec3 instanceStart;
		attribute vec3 instanceEnd;

		attribute vec3 instanceColorStart;
		attribute vec3 instanceColorEnd;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#ifdef USE_DASH

			uniform float dashScale;
			attribute float instanceDistanceStart;
			attribute float instanceDistanceEnd;
			varying float vLineDistance;

		#endif

		float trimSegmentAlpha( const in vec4 start, const in vec4 end ) {

			// compute the interpolation factor needed to trim the segment so it terminates
			// between the camera plane and the near plane

			// conservative estimate of the near plane
			float a = projectionMatrix[ 2 ][ 2 ]; // 3nd entry in 3th column
			float b = projectionMatrix[ 3 ][ 2 ]; // 3nd entry in 4th column

			// we need different nearEstimate formula for reversed and default depth buffer
			// a is positive with a reversed depth buffer so it can be used for controlling the code flow
			float nearEstimate = ( a > 0.0 ) ? ( - b / ( a + 1.0 ) ) : ( - 0.5 * b / a );

			return ( nearEstimate - start.z ) / ( end.z - start.z );

		}

		void main() {

			#ifdef USE_COLOR

				vColor.xyz = ( position.y < 0.5 ) ? instanceColorStart : instanceColorEnd;

			#endif

			float aspect = resolution.x / resolution.y;

			// camera space
			vec4 start = modelViewMatrix * vec4( instanceStart, 1.0 );
			vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );

			#ifdef USE_DASH

				float lineDistanceStart = dashScale * instanceDistanceStart;
				float lineDistanceEnd = dashScale * instanceDistanceEnd;

			#endif

			#ifdef WORLD_UNITS

				worldStart = start.xyz;
				worldEnd = end.xyz;

			#else

				vUv = uv;

			#endif

			// special case for perspective projection, and segments that terminate either in, or behind, the camera plane
			// clearly the gpu firmware has a way of addressing this issue when projecting into ndc space
			// but we need to perform ndc-space calculations in the shader, so we must address this issue directly
			// perhaps there is a more elegant solution -- WestLangley

			bool perspective = ( projectionMatrix[ 2 ][ 3 ] == - 1.0 ); // 4th entry in the 3rd column

			if ( perspective ) {

				if ( start.z < 0.0 && end.z >= 0.0 ) {

					float alpha = trimSegmentAlpha( start, end );
					end.xyz = mix( start.xyz, end.xyz, alpha );

					#ifdef USE_DASH

						lineDistanceEnd = mix( lineDistanceStart, lineDistanceEnd, alpha );

					#endif

				} else if ( end.z < 0.0 && start.z >= 0.0 ) {

					float alpha = trimSegmentAlpha( end, start );
					start.xyz = mix( end.xyz, start.xyz, alpha );

					#ifdef USE_DASH

						lineDistanceStart = mix( lineDistanceEnd, lineDistanceStart, alpha );

					#endif

				}

			}

			#ifdef USE_DASH

				vLineDistance = ( position.y < 0.5 ) ? lineDistanceStart : lineDistanceEnd;
				vUv = uv;

			#endif

			// clip space
			vec4 clipStart = projectionMatrix * start;
			vec4 clipEnd = projectionMatrix * end;

			// ndc space
			vec3 ndcStart = clipStart.xyz / clipStart.w;
			vec3 ndcEnd = clipEnd.xyz / clipEnd.w;

			// direction
			vec2 dir = ndcEnd.xy - ndcStart.xy;

			// account for clip-space aspect ratio
			dir.x *= aspect;
			dir = normalize( dir );

			#ifdef WORLD_UNITS

				vec3 worldDir = normalize( end.xyz - start.xyz );
				vec3 tmpFwd = perspective ? normalize( mix( start.xyz, end.xyz, 0.5 ) ) : vec3( 0.0, 0.0, - 1.0 );
				vec3 worldUp = normalize( cross( worldDir, tmpFwd ) );
				vec3 worldFwd = cross( worldDir, worldUp );
				worldPos = position.y < 0.5 ? start: end;

				// height offset
				float hw = linewidth * 0.5;
				worldPos.xyz += position.x < 0.0 ? hw * worldUp : - hw * worldUp;

				// don't extend the line if we're rendering dashes because we
				// won't be rendering the endcaps
				#ifndef USE_DASH

					// cap extension
					worldPos.xyz += position.y < 0.5 ? - hw * worldDir : hw * worldDir;

					// add width to the box
					worldPos.xyz += worldFwd * hw;

					// endcaps
					if ( position.y > 1.0 || position.y < 0.0 ) {

						worldPos.xyz -= worldFwd * 2.0 * hw;

					}

				#endif

				// project the worldpos
				vec4 clip = projectionMatrix * worldPos;

				// shift the depth of the projected points so the line
				// segments overlap neatly
				vec3 clipPose = ( position.y < 0.5 ) ? ndcStart : ndcEnd;

				// only shift the depth of vertices in front of the camera (#35137)
				if ( clip.w > 0.0 ) clip.z = clipPose.z * clip.w;

			#else

				vec2 offset = vec2( dir.y, - dir.x );
				// undo aspect ratio adjustment
				dir.x /= aspect;
				offset.x /= aspect;

				// sign flip
				if ( position.x < 0.0 ) offset *= - 1.0;

				// endcaps
				if ( position.y < 0.0 ) {

					offset += - dir;

				} else if ( position.y > 1.0 ) {

					offset += dir;

				}

				// adjust for linewidth
				offset *= linewidth;

				// adjust for clip-space to screen-space conversion // maybe resolution should be based on viewport ...
				offset /= resolution.y;

				// select end
				vec4 clip = ( position.y < 0.5 ) ? clipStart : clipEnd;

				// back to clip space
				offset *= clip.w;

				clip.xy += offset;

			#endif

			gl_Position = clip;

			vec4 mvPosition = ( position.y < 0.5 ) ? start : end; // this is an approximation

			#include <logdepthbuf_vertex>
			#include <clipping_planes_vertex>
			#include <fog_vertex>

		}
		`,fragmentShader:`
		uniform vec3 diffuse;
		uniform float opacity;
		uniform float linewidth;

		#ifdef USE_DASH

			uniform float dashOffset;
			uniform float dashSize;
			uniform float gapSize;

		#endif

		varying float vLineDistance;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#include <common>
		#include <color_pars_fragment>
		#include <fog_pars_fragment>
		#include <logdepthbuf_pars_fragment>
		#include <clipping_planes_pars_fragment>

		vec2 closestLineToLine(vec3 p1, vec3 p2, vec3 p3, vec3 p4) {

			float mua;
			float mub;

			vec3 p13 = p1 - p3;
			vec3 p43 = p4 - p3;

			vec3 p21 = p2 - p1;

			float d1343 = dot( p13, p43 );
			float d4321 = dot( p43, p21 );
			float d1321 = dot( p13, p21 );
			float d4343 = dot( p43, p43 );
			float d2121 = dot( p21, p21 );

			float denom = d2121 * d4343 - d4321 * d4321;

			float numer = d1343 * d4321 - d1321 * d4343;

			mua = numer / denom;
			mua = clamp( mua, 0.0, 1.0 );
			mub = ( d1343 + d4321 * ( mua ) ) / d4343;
			mub = clamp( mub, 0.0, 1.0 );

			return vec2( mua, mub );

		}

		void main() {

			float alpha = opacity;
			vec4 diffuseColor = vec4( diffuse, alpha );

			#include <clipping_planes_fragment>

			#ifdef USE_DASH

				if ( vUv.y < - 1.0 || vUv.y > 1.0 ) discard; // discard endcaps

				if ( mod( vLineDistance + dashOffset, dashSize + gapSize ) > dashSize ) discard; // todo - FIX

			#endif

			#ifdef WORLD_UNITS

				float len;

				if ( isOrthographic ) {

					// View rays are parallel to the z axis so the distance reduces to camera-space XY
					vec2 lineDir = worldEnd.xy - worldStart.xy;
					float t = clamp( dot( worldPos.xy - worldStart.xy, lineDir ) / dot( lineDir, lineDir ), 0.0, 1.0 );
					len = length( worldStart.xy + lineDir * t - worldPos.xy );

				} else {

					// Find the closest points on the view ray and the line segment
					vec3 rayEnd = normalize( worldPos.xyz ) * 1e5;
					vec3 lineDir = worldEnd - worldStart;
					vec2 params = closestLineToLine( worldStart, worldEnd, vec3( 0.0, 0.0, 0.0 ), rayEnd );

					vec3 p1 = worldStart + lineDir * params.x;
					vec3 p2 = rayEnd * params.y;
					vec3 delta = p1 - p2;
					len = length( delta );

				}

				float norm = len / linewidth;

				#ifndef USE_DASH

					#ifdef USE_ALPHA_TO_COVERAGE

						float dnorm = fwidth( norm );
						alpha = 1.0 - smoothstep( 0.5 - dnorm, 0.5 + dnorm, norm );

					#else

						if ( norm > 0.5 ) {

							discard;

						}

					#endif

				#endif

			#else

				#ifdef USE_ALPHA_TO_COVERAGE

					// artifacts appear on some hardware if a derivative is taken within a conditional
					float a = vUv.x;
					float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
					float len2 = a * a + b * b;
					float dlen = fwidth( len2 );

					if ( abs( vUv.y ) > 1.0 ) {

						alpha = 1.0 - smoothstep( 1.0 - dlen, 1.0 + dlen, len2 );

					}

				#else

					if ( abs( vUv.y ) > 1.0 ) {

						float a = vUv.x;
						float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
						float len2 = a * a + b * b;

						if ( len2 > 1.0 ) discard;

					}

				#endif

			#endif

			#include <logdepthbuf_fragment>
			#include <color_fragment>

			gl_FragColor = vec4( diffuseColor.rgb, alpha );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>
			#include <fog_fragment>
			#include <premultiplied_alpha_fragment>

		}
		`};var ke=class extends T{constructor(e){super({type:`LineMaterial`,uniforms:de.clone(k.line.uniforms),vertexShader:k.line.vertexShader,fragmentShader:k.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(e)}get color(){return this.uniforms.diffuse.value}set color(e){this.uniforms.diffuse.value=e}get worldUnits(){return`WORLD_UNITS`in this.defines}set worldUnits(e){e===!0!==this.worldUnits&&(this.needsUpdate=!0),e===!0?this.defines.WORLD_UNITS=``:delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(e){this.uniforms.linewidth&&(this.uniforms.linewidth.value=e)}get dashed(){return`USE_DASH`in this.defines}set dashed(e){e===!0!==this.dashed&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH=``:delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(e){this.uniforms.dashScale.value=e}get dashSize(){return this.uniforms.dashSize.value}set dashSize(e){this.uniforms.dashSize.value=e}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(e){this.uniforms.dashOffset.value=e}get gapSize(){return this.uniforms.gapSize.value}set gapSize(e){this.uniforms.gapSize.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}get resolution(){return this.uniforms.resolution.value}set resolution(e){this.uniforms.resolution.value.copy(e)}get alphaToCoverage(){return`USE_ALPHA_TO_COVERAGE`in this.defines}set alphaToCoverage(e){this.defines&&(e===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),e===!0?this.defines.USE_ALPHA_TO_COVERAGE=``:delete this.defines.USE_ALPHA_TO_COVERAGE)}},L=new S,Ae=new x,je=new x,R=new S,z=new S,B=new S,Me=new x,V=new C,H=new h,Ne=new x,Pe=new j,U=new v,W=new S,G,K;function Fe(e,t,n){return W.set(0,0,-t,1).applyMatrix4(e.projectionMatrix),W.multiplyScalar(1/W.w),W.x=K/n.width,W.y=K/n.height,W.applyMatrix4(e.projectionMatrixInverse),W.multiplyScalar(1/W.w),Math.abs(Math.max(W.x,W.y))}function Ie(e,t){let n=e.matrixWorld,r=e.geometry,i=r.attributes.instanceStart,a=r.attributes.instanceEnd,o=Math.min(r.instanceCount,i.count);for(let r=0,s=o;r<s;r++){H.start.fromBufferAttribute(i,r),H.end.fromBufferAttribute(a,r),H.applyMatrix4(n);let o=new x,s=new x;G.distanceSqToSegment(H.start,H.end,s,o),s.distanceTo(o)<K*.5&&t.push({point:s,pointOnLine:o,distance:G.origin.distanceTo(s),object:e,face:null,faceIndex:r,uv:null,uv1:null})}}function Le(e,t,n){let r=t.projectionMatrix,i=e.material.resolution,a=e.matrixWorld,o=e.geometry,s=o.attributes.instanceStart,c=o.attributes.instanceEnd,l=Math.min(o.instanceCount,s.count),u=-t.near;G.at(1,B),B.w=1,B.applyMatrix4(t.matrixWorldInverse),B.applyMatrix4(r),B.multiplyScalar(1/B.w),B.x*=i.x/2,B.y*=i.y/2,B.z=0,Me.copy(B),V.multiplyMatrices(t.matrixWorldInverse,a);for(let t=0,o=l;t<o;t++){if(R.fromBufferAttribute(s,t),z.fromBufferAttribute(c,t),R.w=1,z.w=1,R.applyMatrix4(V),z.applyMatrix4(V),R.z>u&&z.z>u)continue;if(R.z>u){let e=R.z-z.z,t=(R.z-u)/e;R.lerp(z,t)}else if(z.z>u){let e=z.z-R.z,t=(z.z-u)/e;z.lerp(R,t)}R.applyMatrix4(r),z.applyMatrix4(r),R.multiplyScalar(1/R.w),z.multiplyScalar(1/z.w),R.x*=i.x/2,R.y*=i.y/2,z.x*=i.x/2,z.y*=i.y/2,H.start.copy(R),H.start.z=0,H.end.copy(z),H.end.z=0;let o=H.closestPointToPointParameter(Me,!0);H.at(o,Ne);let l=D.lerp(R.z,z.z,o),d=l>=-1&&l<=1,f=Me.distanceTo(Ne)<K*.5;if(d&&f){H.start.fromBufferAttribute(s,t),H.end.fromBufferAttribute(c,t),H.start.applyMatrix4(a),H.end.applyMatrix4(a);let r=new x,i=new x;G.distanceSqToSegment(H.start,H.end,i,r),n.push({point:i,pointOnLine:r,distance:G.origin.distanceTo(i),object:e,face:null,faceIndex:t,uv:null,uv1:null})}}}var Re=class extends p{constructor(e=new Oe,t=new ke({color:Math.random()*16777215})){super(e,t),this.isLineSegments2=!0,this.type=`LineSegments2`}computeLineDistances(){let e=this.geometry,t=e.attributes.instanceStart,n=e.attributes.instanceEnd,r=new Float32Array(2*t.count);for(let e=0,i=0,a=t.count;e<a;e++,i+=2)Ae.fromBufferAttribute(t,e),je.fromBufferAttribute(n,e),r[i]=i===0?0:r[i-1],r[i+1]=r[i]+Ae.distanceTo(je);let i=e.attributes.instanceDistanceStart;if(i!==void 0&&i.count===t.count)i.data.array=r,i.data.needsUpdate=!0;else{let t=new b(r,2,1);e.setAttribute(`instanceDistanceStart`,new y(t,1,0)),e.setAttribute(`instanceDistanceEnd`,new y(t,1,1))}return this}raycast(e,t){let n=this.material.worldUnits,r=e.camera;if(r===null&&!n&&console.error(`LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.`),n===!1&&(this.material.resolution.x===0||this.material.resolution.y===0))return;let i=e.params.Line2===void 0?0:e.params.Line2.threshold||0;G=e.ray;let a=this.matrixWorld,o=this.geometry,s=this.material;K=s.linewidth+i,o.boundingSphere===null&&o.computeBoundingSphere(),U.copy(o.boundingSphere).applyMatrix4(a);let c;if(c=n?K*.5:Fe(r,Math.max(r.near,U.distanceToPoint(G.origin)),s.resolution),U.radius+=c,G.intersectsSphere(U)===!1)return;o.boundingBox===null&&o.computeBoundingBox(),Pe.copy(o.boundingBox).applyMatrix4(a);let l;l=n?K*.5:Fe(r,Math.max(r.near,Pe.distanceToPoint(G.origin)),s.resolution),Pe.expandByScalar(l),G.intersectsBox(Pe)!==!1&&(n?Ie(this,t):Le(this,r,t))}onBeforeRender(e){let t=this.material.uniforms;t&&t.resolution&&(e.getViewport(L),this.material.uniforms.resolution.value.set(L.z,L.w))}},ze=Object.assign({"../assets/puppet/arm-l.webp":P,"../assets/puppet/arm-r.webp":ge,"../assets/puppet/bag-inside.webp":_e,"../assets/puppet/bag-mouth.png":ve,"../assets/puppet/bag.webp":ye,"../assets/puppet/body.webp":be,"../assets/puppet/cheek.webp":xe,"../assets/puppet/face.webp":Se,"../assets/puppet/lift-l.webp":Ce,"../assets/puppet/lift-r.webp":we,"../assets/puppet/plate.webp":Te,"../assets/puppet/reach-a.webp":F,"../assets/puppet/reach-b.webp":Ee}),Be={plate:[0,0,1920,1080],body:[438,19,1025,1048],"arm-l":[478,876,609,181],"arm-r":[1076,849,387,175],"lift-l":[569,834,475,214],"lift-r":[1262,820,213,174],bag:[20,591,596,489],cheek:[937,442,320,638],"reach-a":[0,240,903,563],"reach-b":[0,544,1269,536],face:[954,294,178,243],"bag-inside":[0,0,1920,1080]},Ve=12,q=e=>e>=J[0]&&e<J[1],J=[4.5,6.5],He=e=>Math.min(1,Math.max(0,e)),Ue=(e,t,n)=>He((e-t)/(n-t)),Y=(e,t,n)=>(e=Ue(e,t,n),e*e*e*(e*(6*e-15)+10)),We=(e,t,n)=>Ue(e,t,n)**2,Ge=(e,t,n,r=1.4)=>(e=Ue(e,t,n)-1,1+(r+1)*e**3+r*e*e),X=(e,t,n)=>e+(t-e)*n,Ke=Math.PI/180,Z=(e,t,n=Y)=>{let r=t[0].slice(1);for(let i=1;i<t.length;i++){let a=n(e,t[i-1][0],t[i][0]);a>0&&(r=r.map((e,n)=>X(t[i-1][n+1],t[i][n+1],a)))}return r},qe=(e,t)=>Math.max(0,...t.map(t=>e<t||e>t+.28?0:e<t+.07?Y(e,t,t+.07):1-Y(e,t+.1,t+.28))),Je=`
uniform vec4 box; uniform vec4 boneA, boneB; uniform vec4 pivA, pivB; uniform vec4 rampA, rampB; varying vec2 v, q;
vec2 hang(vec2 p, vec2 s, vec4 bone, vec4 piv, vec4 ramp) {
  float w = ramp.x == 0. && ramp.y == 0. ? 1. : clamp((dot(s, ramp.xy) - ramp.z) / (ramp.w - ramp.z), 0., 1.); w = w * w * (3. - 2. * w);
  float c = cos(bone.x), n = sin(bone.x); vec2 d = (p - piv.xy) * bone.y;
  return mix(p, piv.xy + vec2(c * d.x - n * d.y, n * d.x + c * d.y) + bone.zw, w); }
uniform float side;
void main() { v = uv; q = box.xy + vec2(uv.x, 1. - uv.y) * box.zw; if (side > 0.) q.x = mix(-side, box.z, uv.x);
  vec2 p = hang(hang(q, q, boneA, pivA, rampA), q, boneB, pivB, rampB);
  gl_Position = projectionMatrix * vec4(p.x, -p.y, 0., 1.); }`,Ye=`
precision highp float; varying vec2 v, q; uniform sampler2D map, mask; uniform vec4 box; uniform float lids, eyes, side, masked; uniform vec2 gaze; uniform vec3 glow;
vec2 lid(vec2 p, vec4 e, vec4 b) { float x = (p.x - e.x) / e.y; if (abs(x) >= 1.) return p;
  float U = e.z + b.x * x + b.y * x * x, L = e.w + b.x * x - (e.w - e.z - b.y) * x * x, D = max(L - U, 0.) * lids, T = U - b.z - b.w;
  if (p.y > U + D) { vec2 c = (p - vec2(e.x + 4., mix(e.z, e.w, .45))) / vec2(e.y * .62, 11.); return p - gaze * smoothstep(1.15, .35, length(c)); }
  if (p.y <= T) return p;
  if (p.y > U + D - b.z) p.y -= D; else p.y = T + (p.y - T) * b.w / (b.w + D); return p; }
void main() { vec2 p = q; if (eyes > .5) p = lid(lid(p, vec4(972., 36., 347., 365.), vec4(3., 4., 9., 4.)), vec4(1089., 21., 354., 371.), vec4(-1., 2., 6., 3.));
  float far = max(0., 8. - q.x); if (side > 0. && far > 0.) { float free = mix(215., 50., smoothstep(590., 650., p.y)); p.x = 8. + free * (1. - exp(-far / free)); } // the seat goes on to the left of the picture
  vec4 c = texture2D(map, vec2((p.x - box.x) / box.z, 1. - (p.y - box.y) / box.w));
  if (masked > .5) c *= 1. - texture2D(mask, vec2(q.x / ${M}., 1. - q.y / ${N}.)).r;
  vec2 d = (q - vec2(1010., 560.)) / vec2(330., 330.); c.rgb += c.a * glow * exp(-dot(d, d));
  if (side > 0.) c.rgb *= 1. - .42 * smoothstep(0., 420., far);
  gl_FragColor = c; }`,Xe=`#0e0a0b`,Ze=(e,t,n)=>{let r=Object.assign(document.createElement(`canvas`),{width:e,height:t});n(r.getContext(`2d`),e,t);let i=new ae(r);return i.colorSpace=O,i.anisotropy=4,i},Q=e=>new se({toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:2,...e}),Qe=(e,t,...n)=>Ze(e,t,r=>{let i=r.createLinearGradient(0,0,e,t*.6);n.forEach((e,t)=>i.addColorStop(t/(n.length-1),e)),r.fillStyle=i,r.fillRect(0,0,e,t)});async function $(){let e=new m,t=async(t,n=`webp`)=>{let r=await e.loadAsync(ze[`../assets/puppet/${t}.${n}`]);return Object.assign(r,{colorSpace:``,generateMipmaps:!1,minFilter:te,premultiplyAlpha:!0})},n=Object.keys(Be),[r,...i]=await Promise.all([t(`bag-mouth`,`png`),...n.map(e=>t(e))]),a=()=>new S(0,1,0,0),o={};n.forEach((e,t)=>{let[n,s,c,l]=Be[e],u={map:{value:i[t]},mask:{value:r},box:{value:new S(n,s,c,l)},boneA:{value:a()},boneB:{value:a()},pivA:{value:new S},pivB:{value:new S},rampA:{value:new S},rampB:{value:new S},lids:{value:0},eyes:{value:+(e===`body`||e===`face`)},gaze:{value:new ee},side:{value:e===`plate`?900:0},glow:{value:new fe(0,0,0)},masked:{value:0}},d=new p(new le(1,1,Math.ceil(c/24),Math.ceil(l/24)),new T({uniforms:u,vertexShader:Je,fragmentShader:Ye,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0,side:2,blending:5,blendSrc:201,blendDst:205}));d.frustumCulled=!1,o[e]={mesh:d,u}});let s=(e,t,{angle:n=0,size:r=1,x:i=0,y:a=0,at:s=[0,0],ramp:c=[0,0,0,1]})=>{let l=o[e].u;l[`bone`+t].value.set(n*Ke,r,i,a),l[`piv`+t].value.set(s[0],s[1],0,0),l[`ramp`+t].value.set(...c)},c=[],l=(e,t=3.6,n=28)=>{let r=new ke({color:Xe,linewidth:t,toneMapped:!1});return r.userData.width=t,c.push(r),new Re(new Oe().fromEdgesGeometry(new re(e,n)),r)},u=(e,t,n)=>{let r=new E;return r.add(new p(e,t),l(e,n)),r},d=(e,t,n,r,i)=>{let a=new _;a.moveTo(-e/2+r,-t/2).lineTo(e/2-r,-t/2).quadraticCurveTo(e/2,-t/2,e/2,-t/2+r).lineTo(e/2,t/2-r).quadraticCurveTo(e/2,t/2,e/2-r,t/2).lineTo(-e/2+r,t/2).quadraticCurveTo(-e/2,t/2,-e/2,t/2-r).lineTo(-e/2,-t/2+r).quadraticCurveTo(-e/2,-t/2,-e/2+r,-t/2);let o=new me(a,{depth:n,bevelEnabled:!1,curveSegments:5});return o.rotateX(Math.PI/2).translate(0,i,0),o},[f,h]=[30.4,21.2],g=(e,t,n)=>{let r=e.attributes.position,i=e.attributes.uv;for(let e=0;e<r.count;e++)i.setXY(e,r.getX(e)/t+.5,.5-r.getZ(e)/n);return e},v=Q({map:Qe(256,180,`#8b7a6f`,`#77675e`,`#63554e`)}),y=Q({color:`#e2cbb0`}),b=new E,C=u(g(d(f,h,.75,.9,0),f,h),[v,y]),w=new ce(.62,20).rotateX(Math.PI/2);for(let[e,t]of[[-12.4,8],[12.4,8],[-12.4,-8.4],[12.4,-8.4]]){let n=new p(w,new se({color:`#3a3230`,toneMapped:!1}));n.position.set(e,-.78,t),n.scale.x=1.7,C.add(n)}let D=new p(new le(f-2.4,9.6).rotateX(-Math.PI/2),new se({toneMapped:!1,map:Ze(512,180,(e,t,n)=>{e.fillStyle=`#3b3433`,e.fillRect(0,0,t,n),e.fillStyle=`#1a1617`;for(let t=0;t<5;t++)for(let n=0;n<14;n++)e.fillRect(6+n*36,6+t*35,31,29)})}));D.position.set(0,.03,2.6),C.add(D);let O=new E,ae=Q({map:Qe(256,180,`#a08d80`,`#917d70`,`#7b685d`)}),ue=g(d(f,h,.5,.9,.55),f,h).translate(0,0,-h/2);O.add(u(ue,[ae,y],4)),O.position.set(0,.02,h/2);let de=new E().add(C),k=new E().add(O);b.add(de,k);let[A,j,he]=[15.5,22,2.6],P=new E,ge=e=>Ze(512,726,(t,n,r)=>{let i=t.createLinearGradient(0,0,n,r);i.addColorStop(0,`#9c4637`),i.addColorStop(1,`#7c3027`),t.fillStyle=i,t.fillRect(0,0,n,r),t.strokeStyle=`rgba(255,226,180,.55)`,t.lineWidth=5,t.strokeRect(34,34,n-68,r-68),e&&(t.fillStyle=`#ffe9c9`,t.textAlign=`center`,t.font=`700 82px Inter, system-ui, sans-serif`,[`AI for`,`Medicine`].forEach((e,r)=>t.fillText(e,n/2,175+r*92)))}),_e=(e,t,n,r)=>{let i=new ie(e,t,n),a=Q({color:`#8c3a2f`}),o=Q({color:`#6d2a22`});return u(i,[o,o,o,o,r==null?a:Q({map:ge(r)}),Q({color:`#e9cfa9`})],3.8)},ve=[Q({color:`#f6dcb2`}),Q({color:`#f3d3a4`})],ye=()=>{let e=new _;e.moveTo(0,0).bezierCurveTo(.3,-1.6,1.8,-2,4.2,-1.6).bezierCurveTo(8,-1,11,-1.15,A-.7,-1.15).lineTo(A-.7,0).lineTo(0,0);let t=new me(e,{depth:j-.9,bevelEnabled:!1,curveSegments:10});return t.rotateX(-Math.PI/2).translate(0,-(j-.9)/2,0),t.scale(1,1,-1),t.computeVertexNormals(),t},be=(e,t)=>{let n=new E,r=_e(A,j,.34,t);r.position.set(e*A/2,0,0);let i=ye(),a=new E;return a.add(new p(i,Object.assign([...ve].map(e=>(e.side=2,e)))),l(i,2.6,40)),a.scale.x=e,a.position.set(0,0,-.17),n.add(r,a),n.position.x=e*he/2,n},[xe,Se]=[be(-1,!1),be(1,!0)];P.add(xe,Se,_e(he,j,.34));let Ce=e=>new ne(...e),we=e=>new x(...e),Te={held:{p:[9.668,-14.876,-113.74],q:[-.2035,.2331,.06,.949]},closed:{p:[.408,-23.538,-122.078],q:[-.0067,.247,-.0074,.969]},book:{p:[6.657,-25.509,-100.304],q:[.3939,.0301,-.0704,.916],a:[.2,.555]},flat:{p:[14.313,-22.845,-123.747],q:[.5675,.6169,.3963,.3746]}},F=Object.fromEntries(Object.entries(Te).map(([e,t])=>[e,{p:we(t.p),q:Ce(t.q)}])),Ee=(e,t,n,r,i=r)=>(e.position.lerpVectors(t.p,n.p,r),e.quaternion.slerpQuaternions(t.q,n.q,i)),De=new pe(0,M,0,-N,-1,1),I=new oe(2*Math.atan(N/2/2400)/Ke,M/N,10,400);I.updateMatrixWorld();let L=new x,Ae=(e,t,n,r)=>(e.updateMatrixWorld(!0),L.set(t,n,r).applyMatrix4(e.matrixWorld),[M/2+2400*L.x/-L.z,N/2-2400*L.y/-L.z]),je=[[-f/2+2,-.4,2],[f/2-1.5,-.4,-4]];b.position.copy(F.held.p),b.quaternion.copy(F.held.q);let R=je.map(e=>Ae(b,...e)),z=()=>{let[e,t]=je.map(e=>Ae(b,...e));return Math.atan2(t[1]-e[1],t[0]-e[0])/Ke},B=z(),Me=[6.6,.4,0],V=(e,t)=>()=>(de.visible=e,k.visible=t,b),[H,Ne,Pe,U]=[V(!0,!0),V(!0,!1),V(!1,!0),()=>P],W=(e,t,n,r)=>{for(let i of[`body`,`face`])s(i,`A`,{x:e,y:t,angle:n,size:r,at:$,ramp:[0,-1,-760,-548]})},G=(e,t,n)=>{for(let r of[`body`,`face`])s(r,`B`,{x:e,y:t,angle:n,at:[900,1010],ramp:[0,-1,-985,-640]})},K=(e,t,n)=>{for(let r of[`body`,`face`])o[r].u.lids.value=e,o[r].u.gaze.value.set(t,n)},Fe=[530,975],Ie=[1425,935],Le=(e,t=0,n=0)=>s(`arm-l`,`A`,{angle:e,x:t,y:n,at:Fe,ramp:[1,0,560,740]}),Ve=(e,t=0,n=0)=>s(`arm-r`,`A`,{angle:e,x:t,y:n,at:Ie,ramp:[-1,0,-1400,-1290]}),q={x:112.3,y:69.8,angle:-4.1,size:.882},He=[-13,-2],$=[985,520],$e=e=>Z(e,[[2.45,6,44,3,1.05],[3.2,0,4,-.6,1],[3.7,0,0,0,1],[3.8,0,0,0,1],[4.5,-26,12,-5.5,1.01]]);function et(e,t){let n=e/1.15%1,r=e<2.4?X(-2.6,2.6,n<.82?n/.82:1-(n-.82)/.18):0;W(...$e(e));let[i,a]=Z(e,[[2.6,5,.5],[3.4,0,0],[3.95,0,0],[4.6,-26,-2.6]]);G(i,0,a);let o=Z(e,[[2.42,r],[2.6,0],[3.6,0],[3.78,-5]])[0];K(Math.max(X(.6,0,Y(e,2.42,2.62)),X(.6,1,qe(e,[1.3]))*+(qe(e,[1.3])>0),qe(e,[2.44,3.62])),o+t.x*(e<2.4?0:1),e>3.7?1.5*Y(e,3.7,3.9):0);let c=We(e,2.66,2.98),l=Y(e,2.5,2.62)-Y(e,2.62,2.72),[u,d,f,p]=$e(Math.min(e,2.66)),[m,h]=[q.x-$[0],q.y-$[1]],[g,_]=[Math.cos(f*Ke)*p,Math.sin(f*Ke)*p];s(`cheek`,`A`,{angle:q.angle+f,size:q.size*p,x:$[0]+g*m-_*h+u+He[0],y:$[1]+_*m+g*h+d+He[1]-3*l}),s(`cheek`,`B`,{angle:-104*c,x:150*c,y:4*c,at:[1205,935]});let v=e>=2.93;Le(Z(e,[[2.7,0],[3,-11],[3.42,-1.5],[3.55,-2.4],[3.95,-2.4],[4.5,3]])[0],Z(e,[[2.7,-30],[3.4,0],[4,0],[4.5,-60]])[0],Z(e,[[4,0],[4.5,8]])[0]),Ve(v?Z(e,[[2.9,30],[3.36,-3],[3.5,1],[3.6,0],[4,0],[4.5,7]])[0]:0,Z(e,[[2.9,-46],[3.36,0],[4.05,0],[4.5,-36]])[0],0);let y=Y(e,2.6,3.12);return xe.rotation.y=-X(Te.book.a[0],Math.PI/2,y),Se.rotation.y=X(Te.book.a[1],Math.PI/2,y),Ee(P,F.book,F.flat,Y(e,2.72,3.42),Y(e,2.7,3.34)),P.position.y+=Math.sin(Math.PI*Ue(e,2.6,3.4))*1.5+.25*Math.sin(Math.PI*2*e/5)*(e<2.4?.3:0),[`plate`,`body`,...v?[]:[`cheek`],`face`,...e<3.02?[`arm-l`,U]:[U,`arm-l`],...v?[`arm-r`]:[]]}function tt(e){let t=e-4.5,[n,r,i]=Z(t,[[0,-150,-120,-8],[.42,6,16,1],[.62,0,4,0],[.8,0,4,0],[1.12,24,46,4],[1.24,22,42,4],[2.05,-40,-150,-9]]),[a,o,c]=Z(t,[[.04,-170,110,5],[.5,8,-4,0],[.7,0,0,0],[1.2,0,0,0],[1.5,26,10,1.6],[2,30,12,1.8]]);s(`reach-a`,`A`,{x:n,y:r,angle:i,at:[380,380],ramp:[1,0,-260,420]}),s(`reach-b`,`A`,{x:a,y:o,angle:c,at:[860,860],ramp:[1,0,-260,640]});let l=Y(t,1.2,2.1);return b.position.set(X(-3.2,-5.4,l),X(-9.5,5.4,l),-118),b.rotation.set(1.28,0,.2,`ZXY`),O.rotation.x=0,[`bag-inside`,H,`bag-rim`,`reach-a`,`reach-b`]}function nt(e,t){let n=e-6.5,[r,i,a]=Z(n,[[0,-20,16,-4.5],[.75,0,-4,.6],[1,0,0,0],[1.3,0,0,0],[2,2,12,.8],[2.6,2,6,.5],[3.3,2,2,0],[4.1,4,14,1.2]]);W(r,i,a,1);let[c,l]=Z(n,[[0,-24,-2.4],[.8,2,.2],[1.05,0,0]]);G(c,0,l),K(Math.max(t.blink??0,qe(e,[7.72,10.3]))||Z(n,[[1.3,0],[2,.3],[3.4,.1],[4,.22]])[0],(n<3.9?Z(n,[[.6,-4],[.9,0],[3.2,0],[3.6,3]])[0]:3)+t.x*Y(n,4.6,5),0);let u={p:F.held.p.clone().add(new x(-7.5,-9,0)),q:F.held.q.clone().premultiply(new ne().setFromAxisAngle(new x(0,0,1),.36))},d={p:F.closed.p.clone().add(new x(...Me)),q:F.closed.q.clone().premultiply(new ne().setFromAxisAngle(new x(0,1,0),-.1))},f=Ge(n,0,.85,1.1),p=Y(n,1.35,2.15);p<=0?(b.position.lerpVectors(u.p,F.held.p,f),b.quaternion.slerpQuaternions(u.q,F.held.q,f)):(Ee(b,F.held,d,p,Y(n,1.35,2.05)),b.position.y+=Math.sin(Math.PI*p)*1.4),O.rotation.x=Z(n,[[2.7,0],[3.6,1.99],[3.85,1.92]])[0];let m=je.map(e=>Ae(b,...e)),h=z()-B,g=Y(n,2.2,2.5),_=n>=2.36,v=1-.5*Y(n,1.85,2.15);s(`lift-l`,`A`,{angle:h*.8+6*g,x:m[0][0]-R[0][0]-70*g,y:(m[0][1]-R[0][1])*v-34*g,at:R[0],ramp:[1,0,600,770]}),s(`lift-r`,`A`,{angle:h*.5-10*g,x:m[1][0]-R[1][0]-60*g,y:m[1][1]-R[1][1]-26*g,at:R[1]}),Le(...Z(n,[[2.36,-4,-118,6],[2.72,-6,-50,-4],[3.5,-7,-30,-6],[3.95,1.4,-14,4],[4.12,0,-14,2]])),Ve(...Z(n,[[2.36,6,104,4],[2.7,4,40,-2],[3.3,32,20,-30],[3.6,30,20,-20],[4.05,0,10,4]]));let y=.05*Y(n,3,3.8);for(let e of[`body`,`face`,`arm-l`,`arm-r`])o[e].u.glow.value.setRGB(y*.8,y*1.1,y*1.6);return _?[`plate`,`body`,Ne,`arm-r`,`arm-l`,Pe,`bag`]:n<1.9?[`plate`,`body`,H,`lift-l`,`lift-r`,`bag`]:[`plate`,`body`,`lift-l`,`lift-r`,H,`bag`]}let rt=[];return{draw(e,t,n,r,i={x:0,y:0}){for(let e of[`body`,`face`,`arm-l`,`arm-r`])o[e].u.glow.value.setRGB(0,0,0);rt=t<J[0]?et(t,i):t<J[1]?tt(t):nt(t,i);let[a,s,l,u]=n;Object.assign(De,{left:a,right:a+l,top:-s,bottom:-s-u}).updateProjectionMatrix(),I.setViewOffset(M,N,a,s,l,u);for(let e of c)e.linewidth=Math.max(1.2,e.userData.width*r.w/l);for(let t of rt)if(typeof t==`string`){let n=t===`bag-rim`,r=o[n?`bag-inside`:t];r.u.masked.value=+!!n,e.render(r.mesh,De)}else e.clearDepth(),e.render(t(),I)}}}var $e={class:`stage`},et={key:0,class:`note`},tt={key:1,class:`bar`},nt=[`max`,`value`],rt=2.3,it=u({__name:`PuppetView`,setup(u){let p=r(null),m=r(0),h=r(!0),g=r(!1),_=r(!1),v=r({}),[y,b,ee,x,S,C]=[null,null,0,0,0,!1],w=!1,T=3,E=0,te=[0,0];function D(){w=!0,h.value=!0,m.value=m.value<J[0]?Math.max(m.value,2.3499999999999996):0,m.value===0&&(w=!1,S=0)}function ne(){!h.value&&m.value>=12&&(m.value=0,w=!0),h.value=!h.value}function re(e){h.value=!1,m.value=+e.target.value}function O(e){h.value&&(!w&&m.value<rt?(S+=e,m.value=(m.value+e)%rt,S>7&&(w=!0)):m.value<12&&(m.value=Math.min(12,m.value+e))),T-=e,T<-.3&&(T=3+Math.random()*3);let t=-T;E=m.value>=12&&t>0&&t<.28?t<.07?t/.07:t<.1?1:1-(t-.1)/.18:0,y.film.shot=q(m.value)?`bag-close`:`book-down`}function ie(e){let t=p.value.getBoundingClientRect();te[0]=(e.clientX-t.left)/t.width*2-1,te[1]=(e.clientY-t.top)/t.height*2-1}function ae(e){if(C)return;let t=Math.min(.05,x?(e-x)/1e3:.016);x=e,O(t);let[n,r,i]=y.spot(230,800);v.value={left:`${n}px`,top:`${r}px`,width:`${400*i}px`,height:`${430*i}px`},ee=requestAnimationFrame(ae)}return e(async()=>{try{let[{createFilm:e},{makePuppet:t}]=await Promise.all([d(()=>import(`./stage-D4x8cNKA.js`),__vite__mapDeps([0,1,2,3])),d(()=>import(`./puppet-CvH5Rtci.js`),[])]);b=await t();let n=matchMedia(`(prefers-reduced-motion: reduce)`).matches;if(n&&(h.value=!1),y=await e({host:p.value,stops:l,state:()=>({p:.12,pages:l.map(()=>0),active:0,act:null,held:n,calm:n,look:te,time:{h:305,m:60},sky:he(0)}),puppet:(e,t,n,r)=>b.draw(e,m.value,t,n,{x:r[0]*3,y:0,blink:E})}),C)return y.dispose();g.value=!0,new URLSearchParams(location.search).get(`film`)===`test`?window.__puppet={film:y,set:e=>(h.value=!1,m.value=e,O(0)),pass:O,get t(){return m.value},start:D}:ee=requestAnimationFrame(ae)}catch(e){console.error(e),_.value=!0}}),c(()=>(C=!0,cancelAnimationFrame(ee),y?.dispose())),(e,r)=>(s(),n(`main`,{class:`proof`,onPointermove:ie},[r[1]||=o(`h1`,{class:`sr`},`Test of the movable figure`,-1),o(`div`,$e,[o(`div`,{ref_key:`host`,ref:p,class:`host`},null,512),g.value&&!i(q)(m.value)?(s(),n(`button`,{key:0,class:`bag`,style:f(v.value),type:`button`,"aria-label":`The bag: take the laptop out`,onClick:D},null,4)):a(``,!0)]),g.value?a(``,!0):(s(),n(`p`,et,t(_.value?`The test could not start on this device.`:`Loading`),1)),g.value?(s(),n(`div`,tt,[o(`button`,{type:`button`,onClick:ne},t(h.value&&m.value<i(12)?`Pause`:`Play`),1),o(`input`,{type:`range`,min:`0`,max:i(12),step:`0.01`,value:m.value,"aria-label":`Moment of the film`,onInput:re},null,40,nt),o(`output`,null,t(m.value.toFixed(1))+` s`,1),r[0]||=o(`span`,{class:`tip`},`Click the bag`,-1)])):a(``,!0)],32))}},[[`__scopeId`,`data-v-383636cf`]]);export{it as default,$ as i,Ve as n,q as r,J as t};