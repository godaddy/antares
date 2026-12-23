import{a as e,n as t,r as n}from"./rolldown-runtime-sJBDdmOt.js";import{t as r}from"./react-DlPsW1c0.js";import{t as i}from"./jsx-runtime-MKhVqBIO.js";import{i as a,n as o,o as s,r as c}from"./Collection-CyCFO2OP.js";import{n as l,s as u,t as d,u as f,v as p,y as m}from"./useHover-CLfUarqM.js";import{d as h,n as g,t as _,u as v}from"./mergeProps-BxkWpBk2.js";import{n as y,t as b}from"./filterDOMProps-DwRTg1GL.js";import{a as ee,i as te,n as ne,o as re}from"./useFocusable-BGEpZRXV.js";import{n as ie,t as ae}from"./useObjectRef-DHlL64qM.js";import{n as oe,t as se}from"./useDescription-Bc94J5KS.js";import{a as ce,f as le,i as ue,n as de,p as fe,t as pe}from"./CollectionBuilder-DrQxPjA7.js";import{r as me,t as he}from"./I18nProvider-Ph8JK_Xg.js";import{n as ge,t as _e}from"./useLocalizedStringFormatter-Boe--rrV.js";import{n as ve,r as ye,t as be}from"./Button-FIUQSdsM.js";import{n as xe,t as Se}from"./useField-Cl4ZFqjv.js";import{n as Ce,t as we}from"./useFocusWithin-CAFKIFhH.js";import{c as Te,s as Ee}from"./useSelectableList-I_Gypboq.js";import{n as De,t as Oe}from"./useFocusRing-By-48la5.js";import{i as ke,n as Ae,r as je,t as Me}from"./useGridListItem-IRbFwceY.js";import{n as Ne,r as Pe,t as Fe}from"./useListState-DOWw7Xh-.js";import{a as Ie,i as Le,l as x,n as Re,r as ze,s as Be,t as S,u as Ve}from"./utils-Bz7dCGOe.js";import{n as He,r as Ue}from"./Autocomplete-Bkiga2XA.js";import{r as We,t as Ge}from"./Label-KHg8rooO.js";import{n as Ke,r as qe}from"./Text-CeWz5lvX.js";import{a as Je,n as C}from"./ListBox-JWU-nRN6.js";import{a as Ye,i as Xe,n as Ze,r as Qe}from"./SelectionIndicator-gYzrItBG.js";import{n as $e,r as et}from"./dist-Cj04XUDl.js";import{n as tt,r as w,t as T}from"./src-Dh5nGlFT.js";import{r as nt,t as rt}from"./src-BUnoxAQS.js";import{r as it,t as E}from"./render-props-C2rV4dBC.js";import{i as D,n as O,r as k}from"./src-CHhpjbQH.js";import{a as at,t as A}from"./button-BtS-q_Jg.js";import{n as ot,r as j,t as M}from"./src-PaCBtQ_q.js";import{n as st,t as N}from"./src-DH8eFCFB.js";import{i as ct,t as lt}from"./src-Ch8UPXCA.js";import{i as ut,r as dt,s as ft,t as pt}from"./src-CzcVnFXu.js";function mt(e,t,n){let{direction:r}=he(),i=e.keyboardDelegate||new Ee({collection:t.collection,ref:n,orientation:`horizontal`,direction:r,disabledKeys:t.disabledKeys,disabledBehavior:t.selectionManager.disabledBehavior}),{labelProps:a,fieldProps:o,descriptionProps:s,errorMessageProps:c}=Se({...e,labelElementType:`span`}),{gridProps:l}=je({...e,...o,keyboardDelegate:i,shouldFocusWrap:!0,linkBehavior:`override`,keyboardNavigationBehavior:`tab`},t,n),[u,d]=(0,P.useState)(!1),{focusWithinProps:f}=we({onFocusWithinChange:d}),p=b(e),m=(0,P.useRef)(t.collection.size);return(0,P.useEffect)(()=>{n.current&&m.current>0&&t.collection.size===0&&u&&n.current.focus(),m.current=t.collection.size},[t.collection.size,u,n]),ht.set(t,{onRemove:e.onRemove}),{gridProps:_(l,p,{role:t.collection.size?`grid`:`group`,"aria-atomic":!1,"aria-relevant":`additions`,"aria-live":u?`polite`:`off`,...f,...o}),labelProps:a,descriptionProps:s,errorMessageProps:c}}var P,ht;function gt(){return(gt=t((()=>{ke(),y(),Te(),g(),xe(),Ce(),me(),P=r(),ht=new WeakMap})))()}var _t;function vt(){return(vt=t((()=>{_t={},_t={removeButtonLabel:`إزالة`,removeDescription:`اضغط على مفتاح DELETE لإزالة علامة.`}})))()}var yt;function bt(){return(bt=t((()=>{yt={},yt={removeButtonLabel:`Премахване`,removeDescription:`Натиснете Delete, за да премахнете маркера.`}})))()}var xt;function St(){return(St=t((()=>{xt={},xt={removeButtonLabel:`Odebrat`,removeDescription:`Stisknutím klávesy Delete odeberete značku.`}})))()}var Ct;function wt(){return(wt=t((()=>{Ct={},Ct={removeButtonLabel:`Fjern`,removeDescription:`Tryk på Slet for at fjerne tag.`}})))()}var Tt;function Et(){return(Et=t((()=>{Tt={},Tt={removeButtonLabel:`Entfernen`,removeDescription:`Auf „Löschen“ drücken, um das Tag zu entfernen.`}})))()}var Dt;function Ot(){return(Ot=t((()=>{Dt={},Dt={removeButtonLabel:`Κατάργηση`,removeDescription:`Πατήστε Διαγραφή για να καταργήσετε την ετικέτα.`}})))()}var kt;function At(){return(At=t((()=>{kt={},kt={removeDescription:`Press Delete to remove tag.`,removeButtonLabel:`Remove`}})))()}var jt;function Mt(){return(Mt=t((()=>{jt={},jt={removeButtonLabel:`Quitar`,removeDescription:`Pulse Eliminar para quitar la etiqueta.`}})))()}var Nt;function Pt(){return(Pt=t((()=>{Nt={},Nt={removeButtonLabel:`Eemalda`,removeDescription:`Sildi eemaldamiseks vajutage kustutusklahvi Delete.`}})))()}var Ft;function It(){return(It=t((()=>{Ft={},Ft={removeButtonLabel:`Poista`,removeDescription:`Poista tunniste painamalla Poista-painiketta.`}})))()}var Lt;function Rt(){return(Rt=t((()=>{Lt={},Lt={removeButtonLabel:`Supprimer`,removeDescription:`Appuyez sur Supprimer pour supprimer l’étiquette.`}})))()}var zt;function Bt(){return(Bt=t((()=>{zt={},zt={removeButtonLabel:`הסר`,removeDescription:`לחץ על מחק כדי להסיר תג.`}})))()}var Vt;function Ht(){return(Ht=t((()=>{Vt={},Vt={removeButtonLabel:`Ukloni`,removeDescription:`Pritisnite Delete za uklanjanje oznake.`}})))()}var Ut;function Wt(){return(Wt=t((()=>{Ut={},Ut={removeButtonLabel:`Eltávolítás`,removeDescription:`Nyomja meg a Delete billentyűt a címke eltávolításához.`}})))()}var Gt;function Kt(){return(Kt=t((()=>{Gt={},Gt={removeButtonLabel:`Rimuovi`,removeDescription:`Premi Elimina per rimuovere il tag.`}})))()}var qt;function Jt(){return(Jt=t((()=>{qt={},qt={removeButtonLabel:`削除`,removeDescription:`タグを削除するには、Delete キーを押します。`}})))()}var Yt;function Xt(){return(Xt=t((()=>{Yt={},Yt={removeButtonLabel:`제거`,removeDescription:`태그를 제거하려면 Delete 키를 누르십시오.`}})))()}var Zt;function Qt(){return(Qt=t((()=>{Zt={},Zt={removeButtonLabel:`Pašalinti`,removeDescription:`Norėdami pašalinti žymą, paspauskite „Delete“ klavišą.`}})))()}var $t;function en(){return(en=t((()=>{$t={},$t={removeButtonLabel:`Noņemt`,removeDescription:`Nospiediet Delete [Dzēst], lai noņemtu tagu.`}})))()}var tn;function nn(){return(nn=t((()=>{tn={},tn={removeButtonLabel:`Fjern`,removeDescription:`Trykk på Slett for å fjerne taggen.`}})))()}var rn;function an(){return(an=t((()=>{rn={},rn={removeButtonLabel:`Verwijderen`,removeDescription:`Druk op Verwijderen om de tag te verwijderen.`}})))()}var on;function sn(){return(sn=t((()=>{on={},on={removeButtonLabel:`Usuń`,removeDescription:`Naciśnij Usuń, aby usunąć znacznik.`}})))()}var cn;function ln(){return(ln=t((()=>{cn={},cn={removeButtonLabel:`Remover`,removeDescription:`Pressione Delete para remover a tag.`}})))()}var un;function dn(){return(dn=t((()=>{un={},un={removeButtonLabel:`Eliminar`,removeDescription:`Prima Delete para eliminar a tag.`}})))()}var fn;function pn(){return(pn=t((()=>{fn={},fn={removeButtonLabel:`Îndepărtaţi`,removeDescription:`Apăsați pe Delete (Ștergere) pentru a elimina eticheta.`}})))()}var mn;function hn(){return(hn=t((()=>{mn={},mn={removeButtonLabel:`Удалить`,removeDescription:`Нажмите DELETE, чтобы удалить тег.`}})))()}var gn;function _n(){return(_n=t((()=>{gn={},gn={removeButtonLabel:`Odstrániť`,removeDescription:`Ak chcete odstrániť značku, stlačte kláves Delete.`}})))()}var vn;function yn(){return(yn=t((()=>{vn={},vn={removeButtonLabel:`Odstrani`,removeDescription:`Pritisnite Delete, da odstranite oznako.`}})))()}var bn;function xn(){return(xn=t((()=>{bn={},bn={removeButtonLabel:`Ukloni`,removeDescription:`Pritisnite Obriši da biste uklonili oznaku.`}})))()}var Sn;function Cn(){return(Cn=t((()=>{Sn={},Sn={removeButtonLabel:`Ta bort`,removeDescription:`Tryck på Radera för att ta bort taggen.`}})))()}var wn;function Tn(){return(Tn=t((()=>{wn={},wn={removeButtonLabel:`Kaldır`,removeDescription:`Etiketi kaldırmak için Sil tuşuna basın.`}})))()}var En;function Dn(){return(Dn=t((()=>{En={},En={removeButtonLabel:`Вилучити`,removeDescription:`Натисніть Delete, щоб вилучити тег.`}})))()}var On;function kn(){return(kn=t((()=>{On={},On={removeButtonLabel:`删除`,removeDescription:`按下“删除”以删除标记。`}})))()}var An;function jn(){return(jn=t((()=>{An={},An={removeButtonLabel:`移除`,removeDescription:`按 Delete 鍵以移除標記。`}})))()}var Mn;function Nn(){return(Nn=t((()=>{vt(),bt(),St(),wt(),Et(),Ot(),At(),Mt(),Pt(),It(),Rt(),Bt(),Ht(),Wt(),Kt(),Jt(),Xt(),Qt(),en(),nn(),an(),sn(),ln(),dn(),pn(),hn(),_n(),yn(),xn(),Cn(),Tn(),Dn(),kn(),jn(),Mn={},Mn={"ar-AE":_t,"bg-BG":yt,"cs-CZ":xt,"da-DK":Ct,"de-DE":Tt,"el-GR":Dt,"en-US":kt,"es-ES":jt,"et-EE":Nt,"fi-FI":Ft,"fr-FR":Lt,"he-IL":zt,"hr-HR":Vt,"hu-HU":Ut,"it-IT":Gt,"ja-JP":qt,"ko-KR":Yt,"lt-LT":Zt,"lv-LV":$t,"nb-NO":tn,"nl-NL":rn,"pl-PL":on,"pt-BR":cn,"pt-PT":un,"ro-RO":fn,"ru-RU":mn,"sk-SK":gn,"sl-SI":vn,"sr-SP":bn,"sv-SE":Sn,"tr-TR":wn,"uk-UA":En,"zh-CN":On,"zh-TW":An}})))()}function Pn(e){return e&&e.__esModule?e.default:e}function Fn(e,t,n){let{item:r}=e,i=_e(Pn(Mn),`@react-aria/tag`),a=v(),{onRemove:o}=ht.get(t)||{},{rowProps:s,gridCellProps:c,...l}=Me({node:r},t,n),{descriptionProps:d,...f}=l,m=t.disabledKeys.has(r.key)||r.props.isDisabled,{keyboardProps:h}=ee({isDisabled:m,shortcuts:{Delete:()=>{t.selectionManager.isSelected(r.key)?o?.(new Set(t.selectionManager.selectedKeys)):o?.(new Set([r.key]))},Backspace:()=>{t.selectionManager.isSelected(r.key)?o?.(new Set(t.selectionManager.selectedKeys)):o?.(new Set([r.key]))}},allowRepeats:!0}),g=u();g===`virtual`&&typeof window<`u`&&`ontouchstart`in window&&(g=`pointer`);let y=o&&(g===`keyboard`||g===`virtual`)?i.format(`removeDescription`):``,te=se(y),re=r.key===t.selectionManager.focusedKey,ie=t.selectionManager.focusedKey!=null,ae=-1;m||!re&&ie||(ae=0);let oe=b(r.props),ce=p(r.props),{focusableProps:le}=ne({...r.props,isDisabled:m},n);return{removeButtonProps:{"aria-label":i.format(`removeButtonLabel`),"aria-labelledby":`${a} ${s.id}`,isDisabled:m,id:a,onPress:()=>o?o(new Set([r.key])):null},rowProps:_(le,s,oe,ce,{tabIndex:ae,...o?h:{},"aria-describedby":te[`aria-describedby`]}),gridCellProps:_(c,{"aria-errormessage":e[`aria-errormessage`],"aria-label":e[`aria-label`]}),...f,allowsRemoving:!!o}}function In(){return(In=t((()=>{y(),gt(),Nn(),g(),oe(),te(),Ae(),h(),f(),re(),ge(),m()})))()}function Ln({props:e,forwardedRef:t,collection:n}){let r=(0,F.useRef)(null),{id:i,...a}=e;[a,r]=Re(a,r,He);let{filter:o,shouldUseVirtualFocus:s,...c}=a,[l,u]=Le(!e[`aria-label`]&&!e[`aria-labelledby`]),d=Fe({...c,children:void 0,collection:n}),f=Ne(d,o),p=b(a,{global:!0}),m=Object.fromEntries(Object.entries(p).map(([e,t])=>[e,e===`id`?t:void 0])),{gridProps:h,labelProps:g,descriptionProps:_,errorMessageProps:v}=mt({...c,...m,label:u},f,r);return F.createElement(Be.div,{render:e.render,...p,id:i,ref:t,slot:e.slot||void 0,className:e.className??`react-aria-TagGroup`,style:e.style},F.createElement(S,{values:[[Ge,{...g,elementType:`span`,ref:l}],[Bn,{...h,ref:r}],[C,f],[Ke,{slots:{description:_,errorMessage:v}}]]},e.children))}function Rn({props:e,forwardedRef:t}){let n=(0,F.useContext)(C),{CollectionRoot:r}=(0,F.useContext)(o),[i,a]=Re({},t,Bn),{focusProps:s,isFocused:l,isFocusVisible:u}=Oe(),d={isEmpty:n.collection.size===0,isFocused:l,isFocusVisible:u,state:n},f=ze({...e,children:void 0,defaultClassName:`react-aria-TagList`,values:d}),p=c(n.selectionManager.focusedKey),m=b(e,{global:!0});return F.createElement(Be.div,{..._(m,f,i,s),ref:a,"data-empty":n.collection.size===0||void 0,"data-focused":l||void 0,"data-focus-visible":u||void 0},F.createElement(Xe,null,n.collection.size===0&&e.renderEmptyState?e.renderEmptyState(d):F.createElement(r,{collection:n.collection,persistedKeys:p})))}var F,zn,Bn,Vn,Hn,Un;function Wn(){return(Wn=t((()=>{ye(),Ve(),s(),We(),Je(),Ue(),Qe(),Ye(),qe(),gt(),In(),ce(),y(),fe(),Pe(),g(),F=e(r(),1),De(),l(),ie(),zn=(0,F.createContext)(null),Bn=(0,F.createContext)(null),Vn=(0,F.forwardRef)(function(e,t){return[e,t]=Re(e,t,zn),F.createElement(C.Provider,{value:null},F.createElement(de,{content:e.children},n=>F.createElement(Ln,{props:e,forwardedRef:t,collection:n})))}),Hn=(0,F.forwardRef)(function(e,t){return(0,F.useContext)(C)?F.createElement(Rn,{props:e,forwardedRef:t}):F.createElement(ue,e)}),Un=pe(le,(e,t,n)=>{let r=(0,F.useContext)(C),i=ae(t),{focusProps:s,isFocusVisible:c}=Oe({within:!1}),{rowProps:l,gridCellProps:u,removeButtonProps:f,...p}=Fn({item:n},r,i),{hoverProps:m,isHovered:h}=d({isDisabled:!p.allowsSelection&&!p.hasAction,onHoverStart:n.props.onHoverStart,onHoverChange:n.props.onHoverChange,onHoverEnd:n.props.onHoverEnd}),g=ze({...e,id:void 0,children:n.rendered,defaultClassName:`react-aria-Tag`,values:{...p,isFocusVisible:c,isHovered:h,selectionMode:r.selectionManager.selectionMode,selectionBehavior:r.selectionManager.selectionBehavior}});(0,F.useEffect)(()=>{n.textValue},[n.textValue]);let v=b(e,{global:!0});return delete v.id,delete v.onClick,F.createElement(Be.div,{ref:i,..._(v,g,l,s,m),"data-selected":p.isSelected||void 0,"data-disabled":p.isDisabled||void 0,"data-hovered":h||void 0,"data-focused":p.isFocused||void 0,"data-focus-visible":c||void 0,"data-pressed":p.isPressed||void 0,"data-allows-removing":p.allowsRemoving||void 0,"data-selection-mode":r.selectionManager.selectionMode===`none`?void 0:r.selectionManager.selectionMode},F.createElement(`div`,{...u,style:{display:`contents`}},F.createElement(S,{values:[[be,{slots:{remove:f}}],[o,a],[Ze,{isSelected:p.isSelected}]]},g.children)))})})))()}var Gn,Kn,qn,Jn,Yn,Xn,Zn,Qn,$n,er,I;function tr(){return(tr=t((()=>{Gn=`_group_rt7im_1`,Kn=`_label_rt7im_10`,qn=`_description_rt7im_18`,Jn=`_errorMessage_rt7im_27`,Yn=`_list_rt7im_36`,Xn=`_chip_rt7im_40`,Zn=`_chipButton_rt7im_109`,Qn=`_text_rt7im_147`,$n=`_icon_rt7im_157`,er=`_remove_rt7im_202`,I={group:Gn,label:Kn,description:qn,errorMessage:Jn,list:Yn,chip:Xn,chipButton:Zn,text:Qn,icon:$n,remove:er}})))()}function nr({children:e}){let t=x(ot)??{},n=x(k,`description`)??{},r=x(k,`errorMessage`)??{};return(0,R.jsx)(S,{values:[[ot,{...t,className:E(t.className,I.label)}],[k,{slots:{description:{...n,className:E(n.className,I.description)},errorMessage:{...r,className:E(r.className,I.errorMessage)}}}]],children:e})}function rr({children:e}){let t={...x(be,`remove`),variant:null,size:null,className:I.remove,children:(0,R.jsx)(T,{"aria-hidden":!0,icon:`x`})};return(0,R.jsx)(S,{values:[[be,{slots:{remove:t}}],[tt,{"aria-hidden":!0,className:I.icon}],[k,{className:$e(I.text,nt(`inherit`))}]],children:typeof e==`string`||typeof e==`number`?(0,R.jsx)(O,{children:e}):e})}var L,R,z,B,V,H,ir;function U(){return(U=t((()=>{L=r(),w(),j(),st(),D(),it(),ye(),Ve(),Wn(),tr(),et(),rt(),R=i(),z=(0,L.createContext)({size:`md`}),B=(0,L.forwardRef)(function({size:e=`md`,className:t,children:n,...r},i){return(0,R.jsx)(z.Provider,{value:{size:e},children:(0,R.jsx)(Vn,{...r,ref:i,className:E(t,I.group),children:(0,R.jsx)(nr,{children:n})})})}),V=(0,L.forwardRef)(function({className:e,...t},n){return(0,R.jsx)(N,{wrap:`wrap`,gap:`sm`,alignItems:`center`,...t,ref:n,as:Hn,className:E(e,I.list)})}),H=(0,L.forwardRef)(function({className:e,children:t,textValue:n,...r},i){let{size:a}=(0,L.useContext)(z),o=n??(typeof t==`string`||typeof t==`number`?String(t):void 0);return(0,R.jsx)(N,{display:`inline-flex`,alignItems:`center`,...r,ref:i,as:Un,"data-size":a,textValue:o,className:E(e,I.chip),children:Ie(t,function(e){return(0,R.jsx)(rr,{children:e})})})}),ir=(0,L.forwardRef)(function(e,t){let{size:n,className:r,children:i,...a}=e,{size:o}=(0,L.useContext)(z),s=n??o;return(0,R.jsx)(N,{...a,display:`inline-flex`,alignItems:`center`,as:ve,"data-size":s,ref:t,className:E(r,I.chip,I.chipButton),children:Ie(i,function(e){return(0,R.jsx)(S,{values:[[tt,{"aria-hidden":!0,className:I.icon}],[k,{className:$e(I.text,nt(`inherit`))}]],children:typeof e==`string`||typeof e==`number`?(0,R.jsx)(O,{children:e}):e})})})})})))()}function ar(){return(0,W.jsxs)(B,{children:[(0,W.jsx)(M,{children:`Location`}),(0,W.jsxs)(V,{children:[(0,W.jsx)(H,{id:`austin`,children:`Austin`}),(0,W.jsx)(H,{id:`chicago`,children:`Chicago`}),(0,W.jsx)(H,{id:`denver`,children:`Denver`})]})]})}var W;function or(){return(or=t((()=>{U(),j(),W=i()})))()}function sr(){return(0,G.jsxs)(B,{defaultSelectedKeys:[`home`],selectionMode:`multiple`,children:[(0,G.jsx)(M,{children:`Amenities`}),(0,G.jsxs)(V,{children:[(0,G.jsx)(H,{id:`home`,textValue:`Home`,children:({isSelected:e})=>(0,G.jsxs)(G.Fragment,{children:[(0,G.jsx)(T,{icon:`home`}),(0,G.jsx)(O,{children:`Home`}),e?(0,G.jsx)(T,{icon:`checkmark`}):null]})}),(0,G.jsx)(H,{id:`star`,textValue:`Featured`,children:({isSelected:e})=>(0,G.jsxs)(G.Fragment,{children:[(0,G.jsx)(T,{icon:`star`}),(0,G.jsx)(O,{children:`Featured`}),e?(0,G.jsx)(T,{icon:`checkmark`}):null]})}),(0,G.jsx)(H,{id:`wifi`,textValue:`Wifi`,children:({isSelected:e})=>(0,G.jsxs)(G.Fragment,{children:[(0,G.jsx)(O,{children:`Wifi`}),e?(0,G.jsx)(T,{icon:`checkmark`}):null]})})]})]})}var G;function cr(){return(cr=t((()=>{U(),w(),j(),D(),G=i()})))()}function lr(){let[e,t]=(0,ur.useState)([{id:`austin`,name:`Austin`,icon:`map-pin`},{id:`active`,name:`Active`}]);return(0,K.jsxs)(B,{onRemove:function(e){t(t=>t.filter(t=>!e.has(t.id)))},children:[(0,K.jsx)(M,{children:`Applied filters`}),(0,K.jsx)(V,{items:e,renderEmptyState:()=>`No filters applied`,children:e=>(0,K.jsxs)(H,{id:e.id,textValue:e.name,children:[`icon`in e&&e.icon?(0,K.jsx)(T,{icon:e.icon}):null,(0,K.jsx)(O,{children:e.name}),(0,K.jsx)(A,{slot:`remove`})]})})]})}var ur,K;function dr(){return(dr=t((()=>{ur=r(),at(),U(),w(),j(),D(),K=i()})))()}function fr(){let[e,t]=(0,pr.useState)(new Set([`austin`]));return(0,q.jsxs)(q.Fragment,{children:[(0,q.jsxs)(B,{selectionMode:`multiple`,selectedKeys:e,onSelectionChange:function(e){t(e===`all`?new Set(mr.map(e=>e.id)):new Set([...e].map(String)))},children:[(0,q.jsx)(M,{children:`Filters`}),(0,q.jsx)(V,{children:mr.map(e=>(0,q.jsx)(H,{id:e.id,children:e.name},e.id))})]}),(0,q.jsxs)(O,{children:[`Selected: `,e.size===0?`(none)`:Array.from(e).join(`, `)]})]})}var pr,q,mr;function hr(){return(hr=t((()=>{pr=r(),U(),j(),D(),q=i(),mr=[{id:`austin`,name:`Austin`},{id:`active`,name:`Active`},{id:`featured`,name:`Featured`}]})))()}function gr(){return(0,J.jsx)(N,{direction:`column`,gap:`md`,alignItems:`start`,children:_r.map(e=>(0,J.jsxs)(B,{size:e,children:[(0,J.jsxs)(M,{children:[`Topics (`,e,`)`]}),(0,J.jsxs)(V,{children:[(0,J.jsx)(H,{id:`design`,children:`Design`}),(0,J.jsx)(H,{id:`development`,children:`Development`}),(0,J.jsx)(H,{id:`research`,children:`Research`})]})]},e))})}var J,_r;function vr(){return(vr=t((()=>{U(),st(),j(),J=i(),_r=[`sm`,`md`,`lg`]})))()}function yr(){return(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsxs)(B,{selectionMode:`multiple`,disabledKeys:[`a`,`b`],defaultSelectedKeys:[`a`],children:[(0,Y.jsx)(M,{children:`Unavailable options`}),(0,Y.jsxs)(V,{children:[(0,Y.jsx)(H,{id:`a`,children:`Disabled option`}),(0,Y.jsxs)(H,{id:`b`,textValue:`Also unavailable`,children:[(0,Y.jsx)(T,{icon:`star`}),(0,Y.jsx)(O,{children:`Also unavailable`})]})]})]}),(0,Y.jsxs)(B,{selectionMode:`multiple`,disabledKeys:[`off`],defaultSelectedKeys:[`on`],children:[(0,Y.jsx)(M,{children:`Mixed availability`}),(0,Y.jsxs)(V,{children:[(0,Y.jsx)(H,{id:`on`,children:`Enabled`}),(0,Y.jsx)(H,{id:`off`,children:`Disabled option`})]})]})]})}var Y;function br(){return(br=t((()=>{U(),w(),j(),D(),Y=i()})))()}function xr(){return(0,X.jsxs)(B,{children:[(0,X.jsx)(M,{children:`Filters`}),(0,X.jsxs)(V,{children:[(0,X.jsx)(H,{id:`category`,children:`Category`}),(0,X.jsx)(H,{id:`long`,children:`Discounted price up to $20,000`}),(0,X.jsx)(H,{id:`status`,children:`Active`})]})]})}var X;function Sr(){return(Sr=t((()=>{U(),j(),X=i()})))()}function Cr(){let[e,t]=(0,wr.useState)(new Set);return(0,Z.jsxs)(N,{direction:`column`,gap:`sm`,alignItems:`start`,children:[(0,Z.jsxs)(B,{"aria-label":`Categories`,onRemove:function(e){t(t=>new Set([...t].filter(t=>!e.has(t.id))))},children:[(0,Z.jsx)(V,{items:e,renderEmptyState:()=>`No categories yet`,children:e=>(0,Z.jsxs)(H,{id:e.id,textValue:e.name,children:[e.name,(0,Z.jsx)(A,{slot:`remove`})]})}),(0,Z.jsx)(O,{slot:`description`,children:`Add a category to get started.`})]}),(0,Z.jsx)(A,{onPress:function(){t(e=>new Set(e).add(Tr))},children:`Add category`})]})}var wr,Z,Tr;function Er(){return(Er=t((()=>{wr=r(),at(),U(),st(),D(),Z=i(),Tr={id:`news`,name:`News`}})))()}function Dr(){let[e,t]=(0,Or.useState)(!1);return(0,Q.jsxs)(ut,{isOpen:e,onOpenChange:t,children:[(0,Q.jsxs)(ir,{children:[(0,Q.jsx)(O,{children:`Location`}),(0,Q.jsx)(T,{icon:`chevron-down`,flip:e?`vertical`:void 0})]}),(0,Q.jsx)(lt,{"aria-label":`Menu`,children:(0,Q.jsxs)(pt,{"aria-label":`Location`,children:[(0,Q.jsx)(dt,{id:`austin`,children:`Austin`}),(0,Q.jsx)(dt,{id:`chicago`,children:`Chicago`}),(0,Q.jsx)(dt,{id:`denver`,children:`Denver`})]})})]})}var Or,Q;function kr(){return(kr=t((()=>{Or=r(),U(),w(),ft(),ct(),D(),Q=i()})))()}function Ar({groupLabel:e,description:t,errorMessage:n,size:r,selectionMode:i,disallowEmptySelection:a,empty:o,children:s,textValue:c,isChipDisabled:l,href:u,removable:d,showError:f}){return(0,$.jsxs)(B,{size:r,selectionMode:i===`none`?void 0:i,disallowEmptySelection:a,onRemove:d?function(){}:void 0,children:[(0,$.jsx)(M,{children:e}),(0,$.jsx)(V,{items:o?[]:[{id:`playground`,name:s}],renderEmptyState:()=>`No chips`,children:e=>(0,$.jsxs)(H,{id:e.id,textValue:c||e.name,isDisabled:l,href:u||void 0,children:[(0,$.jsx)(O,{children:e.name}),d?(0,$.jsx)(A,{slot:`remove`}):null]})}),f?(0,$.jsx)(O,{slot:`errorMessage`,children:n}):t?(0,$.jsx)(O,{slot:`description`,children:t}):null]})}var $;function jr(){return(jr=t((()=>{at(),U(),j(),D(),$=i()})))()}var Mr=n({ChipButtonProps:()=>Ir,ChipGroupProps:()=>Lr,ChipListProps:()=>Rr,ControlledSelection:()=>Hr,Default:()=>zr,Disabled:()=>Wr,EmptyState:()=>Kr,MenuFilterTrigger:()=>qr,Playground:()=>Jr,Props:()=>Fr,RemovableChips:()=>Vr,Sizes:()=>Ur,ToggleChips:()=>Br,Truncation:()=>Gr,__namedExportsOrder:()=>Yr,default:()=>Pr}),Nr,Pr,Fr,Ir,Lr,Rr,zr,Br,Vr,Hr,Ur,Wr,Gr,Kr,qr,Jr,Yr;function Xr(){return(Xr=t((()=>{or(),cr(),dr(),hr(),vr(),br(),Sr(),Er(),kr(),Nr=i(),jr(),Pr={title:`components/Chip`},Fr={tags:[`!dev`],argTypes:{onPress:{name:`onPress`,description:`Handler that is called when the press is released over the target.`,type:{name:`other`,value:`(e: PressEvent) => void`,required:!1},table:{type:{summary:`(e: PressEvent) => void`},defaultValue:{summary:null},category:`Events`}},onPressStart:{name:`onPressStart`,description:`Handler that is called when a press interaction starts.`,type:{name:`other`,value:`(e: PressEvent) => void`,required:!1},table:{type:{summary:`(e: PressEvent) => void`},defaultValue:{summary:null},category:`Events`}},onPressEnd:{name:`onPressEnd`,description:`Handler that is called when a press interaction ends, either
over the target or when the pointer leaves the target.`,type:{name:`other`,value:`(e: PressEvent) => void`,required:!1},table:{type:{summary:`(e: PressEvent) => void`},defaultValue:{summary:null},category:`Events`}},onPressChange:{name:`onPressChange`,description:`Handler that is called when the press state changes.`,type:{name:`other`,value:`(isPressed: boolean) => void`,required:!1},table:{type:{summary:`(isPressed: boolean) => void`},defaultValue:{summary:null},category:`Events`}},onPressUp:{name:`onPressUp`,description:`Handler that is called when a press is released over the target, regardless of
whether it started on the target or not.`,type:{name:`other`,value:`(e: PressEvent) => void`,required:!1},table:{type:{summary:`(e: PressEvent) => void`},defaultValue:{summary:null},category:`Events`}},onHoverStart:{name:`onHoverStart`,description:`Handler that is called when a hover interaction starts.`,type:{name:`other`,value:`(e: HoverEvent) => void`,required:!1},table:{type:{summary:`(e: HoverEvent) => void`},defaultValue:{summary:null},category:`Events`}},onHoverEnd:{name:`onHoverEnd`,description:`Handler that is called when a hover interaction ends.`,type:{name:`other`,value:`(e: HoverEvent) => void`,required:!1},table:{type:{summary:`(e: HoverEvent) => void`},defaultValue:{summary:null},category:`Events`}},onHoverChange:{name:`onHoverChange`,description:`Handler that is called when the hover state changes.`,type:{name:`other`,value:`(isHovering: boolean) => void`,required:!1},table:{type:{summary:`(isHovering: boolean) => void`},defaultValue:{summary:null},category:`Events`}},onAction:{name:`onAction`,description:"Handler that is called when a user performs an action on the item. The exact user event depends\non the collection's `selectionBehavior` prop and the interaction modality.",type:{name:`other`,value:`() => void`,required:!1},table:{type:{summary:`() => void`},defaultValue:{summary:null},category:`Events`}},onFocus:{name:`onFocus`,description:`Handler that is called when the element receives focus.`,type:{name:`other`,value:`(e: FocusEvent<Target>) => void`,required:!1},table:{type:{summary:`(e: FocusEvent<Target>) => void`},defaultValue:{summary:null},category:`Events`}},onBlur:{name:`onBlur`,description:`Handler that is called when the element loses focus.`,type:{name:`other`,value:`(e: FocusEvent<Target>) => void`,required:!1},table:{type:{summary:`(e: FocusEvent<Target>) => void`},defaultValue:{summary:null},category:`Events`}},onFocusChange:{name:`onFocusChange`,description:`Handler that is called when the element's focus status changes.`,type:{name:`other`,value:`(isFocused: boolean) => void`,required:!1},table:{type:{summary:`(isFocused: boolean) => void`},defaultValue:{summary:null},category:`Events`}},onClick:{name:`onClick`,description:"**Not recommended – use `onPress` instead.** `onClick` is an alias for `onPress`\nprovided for compatibility with other libraries. `onPress` provides\nadditional event details for non-mouse interactions.",type:{name:`other`,value:`(e: MouseEvent<FocusableElement>) => void`,required:!1},table:{type:{summary:`(e: MouseEvent<FocusableElement>) => void`},defaultValue:{summary:null},category:`Events`}},onDoubleClick:{name:`onDoubleClick`,description:null,type:{name:`other`,value:`MouseEventHandler<T> | undefined`,required:!1},table:{type:{summary:`MouseEventHandler<T> | undefined`},defaultValue:{summary:null},category:`Events`}},display:{name:`display`,description:`The display property for the flex container.`,type:{name:`other`,value:`'flex' | 'inline-flex'`,required:!1},table:{type:{summary:`'flex' | 'inline-flex'`},defaultValue:{summary:`'flex'`},category:`Layout`}},justifyContent:{name:`justifyContent`,description:`The distribution of space around children along the main axis in flex or inline axis in grid`,type:{name:`other`,value:`| 'normal'
    | 'start'
    | 'end'
    | 'center'
    | 'stretch'
    | 'space-around'
    | 'space-between'
    | 'space-evenly'
    | (string & {})`,required:!1},table:{type:{summary:`| 'normal'
    | 'start'
    | 'end'
    | 'center'
    | 'stretch'
    | 'space-around'
    | 'space-between'
    | 'space-evenly'
    | (string & {})`},defaultValue:{summary:null},category:`Layout`}},alignContent:{name:`alignContent`,description:`The distribution of space around children along the cross axis in flex or block axis in grid`,type:{name:`other`,value:`| 'normal'
    | 'start'
    | 'end'
    | 'center'
    | 'stretch'
    | 'space-around'
    | 'space-between'
    | 'space-evenly'
    | 'baseline'
    | (string & {})`,required:!1},table:{type:{summary:`| 'normal'
    | 'start'
    | 'end'
    | 'center'
    | 'stretch'
    | 'space-around'
    | 'space-between'
    | 'space-evenly'
    | 'baseline'
    | (string & {})`},defaultValue:{summary:null},category:`Layout`}},justifyItems:{name:`justifyItems`,description:`Defines the default justify-self for all children in a grid container.`,type:{name:`other`,value:`'normal' | 'start' | 'end' | 'center' | 'stretch' | 'legacy' | (string & {})`,required:!1},table:{type:{summary:`'normal' | 'start' | 'end' | 'center' | 'stretch' | 'legacy' | (string & {})`},defaultValue:{summary:null},category:`Layout`}},alignItems:{name:`alignItems`,description:`Sets the align-self property for each child.`,type:{name:`other`,value:`'normal' | 'start' | 'end' | 'center' | 'stretch' | 'baseline' | (string & {})`,required:!1},table:{type:{summary:`'normal' | 'start' | 'end' | 'center' | 'stretch' | 'baseline' | (string & {})`},defaultValue:{summary:null},category:`Layout`}},gap:{name:`gap`,description:`The gap between children.`,type:{name:`other`,value:`Spacing | Spacing[]`,required:!1},table:{type:{summary:`Spacing | Spacing[]`},defaultValue:{summary:null},category:`Layout`}},columnGap:{name:`columnGap`,description:`The gap between columns.`,type:{name:`other`,value:`Spacing`,required:!1},table:{type:{summary:`Spacing`},defaultValue:{summary:null},category:`Layout`}},rowGap:{name:`rowGap`,description:`The gap between rows.`,type:{name:`other`,value:`Spacing`,required:!1},table:{type:{summary:`Spacing`},defaultValue:{summary:null},category:`Layout`}},padding:{name:`padding`,description:`Padding on all sides. Accepts single value or array.`,type:{name:`other`,value:`Spacing | Spacing[]`,required:!1},table:{type:{summary:`Spacing | Spacing[]`},defaultValue:{summary:null},category:`Layout`}},inlinePadding:{name:`inlinePadding`,description:`Padding on inline (horizontal) direction.`,type:{name:`other`,value:`Spacing | Spacing[]`,required:!1},table:{type:{summary:`Spacing | Spacing[]`},defaultValue:{summary:null},category:`Layout`}},inlinePaddingStart:{name:`inlinePaddingStart`,description:`Padding on inline start (left in LTR).`,type:{name:`other`,value:`Spacing`,required:!1},table:{type:{summary:`Spacing`},defaultValue:{summary:null},category:`Layout`}},inlinePaddingEnd:{name:`inlinePaddingEnd`,description:`Padding on inline end (right in LTR).`,type:{name:`other`,value:`Spacing`,required:!1},table:{type:{summary:`Spacing`},defaultValue:{summary:null},category:`Layout`}},blockPadding:{name:`blockPadding`,description:`Padding on block (vertical) direction.`,type:{name:`other`,value:`Spacing | Spacing[]`,required:!1},table:{type:{summary:`Spacing | Spacing[]`},defaultValue:{summary:null},category:`Layout`}},blockPaddingStart:{name:`blockPaddingStart`,description:`Padding on block start (top).`,type:{name:`other`,value:`Spacing`,required:!1},table:{type:{summary:`Spacing`},defaultValue:{summary:null},category:`Layout`}},blockPaddingEnd:{name:`blockPaddingEnd`,description:`Padding on block end (bottom).`,type:{name:`other`,value:`Spacing`,required:!1},table:{type:{summary:`Spacing`},defaultValue:{summary:null},category:`Layout`}},alignSelf:{name:`alignSelf`,description:`In Flex/Grid layout. Cross-axis alignment within flex/grid container.`,type:{name:`other`,value:`| 'auto'
    | 'normal'
    | 'start'
    | 'end'
    | 'center'
    | 'flex-start'
    | 'flex-end'
    | 'self-start'
    | 'self-end'
    | 'stretch'
    | (string & {})`,required:!1},table:{type:{summary:`| 'auto'
    | 'normal'
    | 'start'
    | 'end'
    | 'center'
    | 'flex-start'
    | 'flex-end'
    | 'self-start'
    | 'self-end'
    | 'stretch'
    | (string & {})`},defaultValue:{summary:null},category:`Layout`}},justifySelf:{name:`justifySelf`,description:`In Flex/Grid layout. Main-axis alignment within flex/grid container.`,type:{name:`other`,value:`| 'auto'
    | 'normal'
    | 'start'
    | 'end'
    | 'flex-start'
    | 'flex-end'
    | 'self-start'
    | 'self-end'
    | 'center'
    | 'left'
    | 'right'
    | 'stretch'
    | (string & {})`,required:!1},table:{type:{summary:`| 'auto'
    | 'normal'
    | 'start'
    | 'end'
    | 'flex-start'
    | 'flex-end'
    | 'self-start'
    | 'self-end'
    | 'center'
    | 'left'
    | 'right'
    | 'stretch'
    | (string & {})`},defaultValue:{summary:null},category:`Layout`}},order:{name:`order`,description:`In Flex/Grid layout. Layout order within flex/grid container.`,type:{name:`other`,value:`number | string`,required:!1},table:{type:{summary:`number | string`},defaultValue:{summary:null},category:`Layout`}},flex:{name:`flex`,description:`In Flex/Grid layout. Flex shorthand for grow, shrink, and basis.`,type:{name:`other`,value:`number | string`,required:!1},table:{type:{summary:`number | string`},defaultValue:{summary:null},category:`Layout`}},flexGrow:{name:`flexGrow`,description:`In Flex/Grid layout. How much the item will grow relative to siblings.`,type:{name:`other`,value:`number | string`,required:!1},table:{type:{summary:`number | string`},defaultValue:{summary:null},category:`Layout`}},flexShrink:{name:`flexShrink`,description:`In Flex/Grid layout. How much the item will shrink relative to siblings.`,type:{name:`other`,value:`number | string`,required:!1},table:{type:{summary:`number | string`},defaultValue:{summary:null},category:`Layout`}},flexBasis:{name:`flexBasis`,description:`In Flex/Grid layout. Initial main size before growing/shrinking.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Layout`}},gridArea:{name:`gridArea`,description:`In Flex/Grid layout. Named grid area for placement.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Layout`}},gridColumnStart:{name:`gridColumnStart`,description:`In Flex/Grid layout. Grid column start line.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Layout`}},gridColumnEnd:{name:`gridColumnEnd`,description:`In Flex/Grid layout. Grid column end line.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Layout`}},gridRowStart:{name:`gridRowStart`,description:`In Flex/Grid layout. Grid row start line.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Layout`}},gridRowEnd:{name:`gridRowEnd`,description:`In Flex/Grid layout. Grid row end line.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Layout`}},direction:{name:`direction`,description:`The direction in which to layout children.`,type:{name:`other`,value:`'row' | 'column' | 'row-reverse' | 'column-reverse'`,required:!1},table:{type:{summary:`'row' | 'column' | 'row-reverse' | 'column-reverse'`},defaultValue:{summary:`'row'`},category:`Layout`}},wrap:{name:`wrap`,description:`Whether to wrap items onto multiple lines.`,type:{name:`other`,value:`'nowrap' | 'wrap' | 'wrap-reverse'`,required:!1},table:{type:{summary:`'nowrap' | 'wrap' | 'wrap-reverse'`},defaultValue:{summary:null},category:`Layout`}},className:{name:`className`,description:`The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the
element. A function may be provided to compute the class based on component state.`,type:{name:`other`,value:`ClassNameOrFunction<TagRenderProps>`,required:!1},table:{type:{summary:`ClassNameOrFunction<TagRenderProps>`},defaultValue:{summary:`'react-aria-Tag'`}}},id:{name:`id`,description:`A unique id for the tag.`,type:{name:`other`,value:`Key`,required:!1},table:{type:{summary:`Key`},defaultValue:{summary:null}}},textValue:{name:`textValue`,description:`A string representation of the tags's contents, used for accessibility.
Required if children is not a plain text string.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null}}},isDisabled:{name:`isDisabled`,description:`Whether the tag is disabled.`,type:{name:`other`,value:`boolean`,required:!1},table:{type:{summary:`boolean`},defaultValue:{summary:null}}},children:{name:`children`,description:`The children of the component. A function may be provided to alter the children based on
component state.`,type:{name:`other`,value:`ChildrenOrFunction<T>`,required:!1},table:{type:{summary:`ChildrenOrFunction<T>`},defaultValue:{summary:null}}},style:{name:`style`,description:`The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the
element. A function may be provided to compute the style based on component state.`,type:{name:`other`,value:`StyleOrFunction<T>`,required:!1},table:{type:{summary:`StyleOrFunction<T>`},defaultValue:{summary:null}}},render:{name:`render`,description:`Overrides the default DOM element with a custom render function.
This allows rendering existing components with built-in styles and behaviors
such as router links, animation libraries, and pre-styled components.

Requirements:

- You must render the expected element type (e.g. if \`<button>\` is expected, you cannot render an
  \`<a>\`).
- Only a single root DOM element can be rendered (no fragments).
- You must pass through props and ref to the underlying DOM element, merging with your own prop
  as appropriate.`,type:{name:`other`,value:`DOMRenderFunction<E, T>`,required:!1},table:{type:{summary:`DOMRenderFunction<E, T>`},defaultValue:{summary:null}}},href:{name:`href`,description:`A URL to link to. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/a#href).`,type:{name:`other`,value:`Href`,required:!1},table:{type:{summary:`Href`},defaultValue:{summary:null}}},hrefLang:{name:`hrefLang`,description:`Hints at the human language of the linked URL.
See[MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/a#hreflang).`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null}}},target:{name:`target`,description:`The target window for the link. See
[MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/a#target).`,type:{name:`other`,value:`HTMLAttributeAnchorTarget`,required:!1},table:{type:{summary:`HTMLAttributeAnchorTarget`},defaultValue:{summary:null}}},rel:{name:`rel`,description:`The relationship between the linked resource and the current page. See
[MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Attributes/rel).`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null}}},download:{name:`download`,description:`Causes the browser to download the linked URL. A string may be provided to suggest a file name.
See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/a#download).`,type:{name:`other`,value:`boolean | string`,required:!1},table:{type:{summary:`boolean | string`},defaultValue:{summary:null}}},ping:{name:`ping`,description:`A space-separated list of URLs to ping when the link is followed. See
[MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/a#ping).`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null}}},referrerPolicy:{name:`referrerPolicy`,description:`How much of the referrer to send when following the link. See
[MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/a#referrerpolicy).`,type:{name:`other`,value:`HTMLAttributeReferrerPolicy`,required:!1},table:{type:{summary:`HTMLAttributeReferrerPolicy`},defaultValue:{summary:null}}},routerOptions:{name:`routerOptions`,description:`Options for the configured client side router.`,type:{name:`other`,value:`RouterOptions`,required:!1},table:{type:{summary:`RouterOptions`},defaultValue:{summary:null}}},dir:{name:`dir`,description:null,type:{name:`other`,value:`string | undefined`,required:!1},table:{type:{summary:`string | undefined`},defaultValue:{summary:null}}},lang:{name:`lang`,description:null,type:{name:`other`,value:`string | undefined`,required:!1},table:{type:{summary:`string | undefined`},defaultValue:{summary:null}}},hidden:{name:`hidden`,description:null,type:{name:`other`,value:`boolean | undefined`,required:!1},table:{type:{summary:`boolean | undefined`},defaultValue:{summary:null}}},inert:{name:`inert`,description:null,type:{name:`other`,value:`boolean | undefined`,required:!1},table:{type:{summary:`boolean | undefined`},defaultValue:{summary:null}}},suppressHydrationWarning:{name:`suppressHydrationWarning`,description:`A React-only flag that suppresses the warning React normally logs when an element's
server-rendered content doesn't match the client render during hydration. See [React
docs](https://react.dev/reference/react-dom/client/hydrateRoot#suppressing-unavoidable-hydration-mismatch-errors).`,type:{name:`other`,value:`boolean | undefined`,required:!1},table:{type:{summary:`boolean | undefined`},defaultValue:{summary:null}}},elevation:{name:`elevation`,description:`Elevation levels for visual depth.`,type:{name:`other`,value:`Elevation`,required:!1},table:{type:{summary:`Elevation`},defaultValue:{summary:null}}},rounding:{name:`rounding`,description:`Rounding values for border radius.`,type:{name:`other`,value:`Rounding`,required:!1},table:{type:{summary:`Rounding`},defaultValue:{summary:null}}},slot:{name:`slot`,description:`A slot name for the component. Slots allow the component to receive props from a parent
component. An explicit \`null\` value indicates that the local props completely override all
props received from a parent.`,type:{name:`other`,value:`string | null`,required:!1},table:{type:{summary:`string | null`},defaultValue:{summary:null}}}}},Ir={tags:[`!dev`],argTypes:{onPress:{name:`onPress`,description:`Handler that is called when the press is released over the target.`,type:{name:`other`,value:`(e: PressEvent) => void`,required:!1},table:{type:{summary:`(e: PressEvent) => void`},defaultValue:{summary:null},category:`Events`}},onPressStart:{name:`onPressStart`,description:`Handler that is called when a press interaction starts.`,type:{name:`other`,value:`(e: PressEvent) => void`,required:!1},table:{type:{summary:`(e: PressEvent) => void`},defaultValue:{summary:null},category:`Events`}},onPressEnd:{name:`onPressEnd`,description:`Handler that is called when a press interaction ends, either
over the target or when the pointer leaves the target.`,type:{name:`other`,value:`(e: PressEvent) => void`,required:!1},table:{type:{summary:`(e: PressEvent) => void`},defaultValue:{summary:null},category:`Events`}},onPressChange:{name:`onPressChange`,description:`Handler that is called when the press state changes.`,type:{name:`other`,value:`(isPressed: boolean) => void`,required:!1},table:{type:{summary:`(isPressed: boolean) => void`},defaultValue:{summary:null},category:`Events`}},onPressUp:{name:`onPressUp`,description:`Handler that is called when a press is released over the target, regardless of
whether it started on the target or not.`,type:{name:`other`,value:`(e: PressEvent) => void`,required:!1},table:{type:{summary:`(e: PressEvent) => void`},defaultValue:{summary:null},category:`Events`}},onHoverStart:{name:`onHoverStart`,description:`Handler that is called when a hover interaction starts.`,type:{name:`other`,value:`(e: HoverEvent) => void`,required:!1},table:{type:{summary:`(e: HoverEvent) => void`},defaultValue:{summary:null},category:`Events`}},onHoverEnd:{name:`onHoverEnd`,description:`Handler that is called when a hover interaction ends.`,type:{name:`other`,value:`(e: HoverEvent) => void`,required:!1},table:{type:{summary:`(e: HoverEvent) => void`},defaultValue:{summary:null},category:`Events`}},onHoverChange:{name:`onHoverChange`,description:`Handler that is called when the hover state changes.`,type:{name:`other`,value:`(isHovering: boolean) => void`,required:!1},table:{type:{summary:`(isHovering: boolean) => void`},defaultValue:{summary:null},category:`Events`}},onClick:{name:`onClick`,description:"**Not recommended – use `onPress` instead.** `onClick` is an alias for `onPress`\nprovided for compatibility with other libraries. `onPress` provides\nadditional event details for non-mouse interactions.",type:{name:`other`,value:`(e: MouseEvent<FocusableElement>) => void`,required:!1},table:{type:{summary:`(e: MouseEvent<FocusableElement>) => void`},defaultValue:{summary:null},category:`Events`}},onFocus:{name:`onFocus`,description:`Handler that is called when the element receives focus.`,type:{name:`other`,value:`(e: FocusEvent<Target>) => void`,required:!1},table:{type:{summary:`(e: FocusEvent<Target>) => void`},defaultValue:{summary:null},category:`Events`}},onBlur:{name:`onBlur`,description:`Handler that is called when the element loses focus.`,type:{name:`other`,value:`(e: FocusEvent<Target>) => void`,required:!1},table:{type:{summary:`(e: FocusEvent<Target>) => void`},defaultValue:{summary:null},category:`Events`}},onFocusChange:{name:`onFocusChange`,description:`Handler that is called when the element's focus status changes.`,type:{name:`other`,value:`(isFocused: boolean) => void`,required:!1},table:{type:{summary:`(isFocused: boolean) => void`},defaultValue:{summary:null},category:`Events`}},onKeyDown:{name:`onKeyDown`,description:`Handler that is called when a key is pressed.`,type:{name:`other`,value:`(e: KeyboardEvent) => void`,required:!1},table:{type:{summary:`(e: KeyboardEvent) => void`},defaultValue:{summary:null},category:`Events`}},onKeyUp:{name:`onKeyUp`,description:`Handler that is called when a key is released.`,type:{name:`other`,value:`(e: KeyboardEvent) => void`,required:!1},table:{type:{summary:`(e: KeyboardEvent) => void`},defaultValue:{summary:null},category:`Events`}},onDoubleClick:{name:`onDoubleClick`,description:null,type:{name:`other`,value:`MouseEventHandler<T> | undefined`,required:!1},table:{type:{summary:`MouseEventHandler<T> | undefined`},defaultValue:{summary:null},category:`Events`}},display:{name:`display`,description:`The display property for the flex container.`,type:{name:`other`,value:`'flex' | 'inline-flex'`,required:!1},table:{type:{summary:`'flex' | 'inline-flex'`},defaultValue:{summary:`'flex'`},category:`Layout`}},justifyContent:{name:`justifyContent`,description:`The distribution of space around children along the main axis in flex or inline axis in grid`,type:{name:`other`,value:`| 'normal'
    | 'start'
    | 'end'
    | 'center'
    | 'stretch'
    | 'space-around'
    | 'space-between'
    | 'space-evenly'
    | (string & {})`,required:!1},table:{type:{summary:`| 'normal'
    | 'start'
    | 'end'
    | 'center'
    | 'stretch'
    | 'space-around'
    | 'space-between'
    | 'space-evenly'
    | (string & {})`},defaultValue:{summary:null},category:`Layout`}},alignContent:{name:`alignContent`,description:`The distribution of space around children along the cross axis in flex or block axis in grid`,type:{name:`other`,value:`| 'normal'
    | 'start'
    | 'end'
    | 'center'
    | 'stretch'
    | 'space-around'
    | 'space-between'
    | 'space-evenly'
    | 'baseline'
    | (string & {})`,required:!1},table:{type:{summary:`| 'normal'
    | 'start'
    | 'end'
    | 'center'
    | 'stretch'
    | 'space-around'
    | 'space-between'
    | 'space-evenly'
    | 'baseline'
    | (string & {})`},defaultValue:{summary:null},category:`Layout`}},justifyItems:{name:`justifyItems`,description:`Defines the default justify-self for all children in a grid container.`,type:{name:`other`,value:`'normal' | 'start' | 'end' | 'center' | 'stretch' | 'legacy' | (string & {})`,required:!1},table:{type:{summary:`'normal' | 'start' | 'end' | 'center' | 'stretch' | 'legacy' | (string & {})`},defaultValue:{summary:null},category:`Layout`}},alignItems:{name:`alignItems`,description:`Sets the align-self property for each child.`,type:{name:`other`,value:`'normal' | 'start' | 'end' | 'center' | 'stretch' | 'baseline' | (string & {})`,required:!1},table:{type:{summary:`'normal' | 'start' | 'end' | 'center' | 'stretch' | 'baseline' | (string & {})`},defaultValue:{summary:null},category:`Layout`}},gap:{name:`gap`,description:`The gap between children.`,type:{name:`other`,value:`Spacing | Spacing[]`,required:!1},table:{type:{summary:`Spacing | Spacing[]`},defaultValue:{summary:null},category:`Layout`}},columnGap:{name:`columnGap`,description:`The gap between columns.`,type:{name:`other`,value:`Spacing`,required:!1},table:{type:{summary:`Spacing`},defaultValue:{summary:null},category:`Layout`}},rowGap:{name:`rowGap`,description:`The gap between rows.`,type:{name:`other`,value:`Spacing`,required:!1},table:{type:{summary:`Spacing`},defaultValue:{summary:null},category:`Layout`}},padding:{name:`padding`,description:`Padding on all sides. Accepts single value or array.`,type:{name:`other`,value:`Spacing | Spacing[]`,required:!1},table:{type:{summary:`Spacing | Spacing[]`},defaultValue:{summary:null},category:`Layout`}},inlinePadding:{name:`inlinePadding`,description:`Padding on inline (horizontal) direction.`,type:{name:`other`,value:`Spacing | Spacing[]`,required:!1},table:{type:{summary:`Spacing | Spacing[]`},defaultValue:{summary:null},category:`Layout`}},inlinePaddingStart:{name:`inlinePaddingStart`,description:`Padding on inline start (left in LTR).`,type:{name:`other`,value:`Spacing`,required:!1},table:{type:{summary:`Spacing`},defaultValue:{summary:null},category:`Layout`}},inlinePaddingEnd:{name:`inlinePaddingEnd`,description:`Padding on inline end (right in LTR).`,type:{name:`other`,value:`Spacing`,required:!1},table:{type:{summary:`Spacing`},defaultValue:{summary:null},category:`Layout`}},blockPadding:{name:`blockPadding`,description:`Padding on block (vertical) direction.`,type:{name:`other`,value:`Spacing | Spacing[]`,required:!1},table:{type:{summary:`Spacing | Spacing[]`},defaultValue:{summary:null},category:`Layout`}},blockPaddingStart:{name:`blockPaddingStart`,description:`Padding on block start (top).`,type:{name:`other`,value:`Spacing`,required:!1},table:{type:{summary:`Spacing`},defaultValue:{summary:null},category:`Layout`}},blockPaddingEnd:{name:`blockPaddingEnd`,description:`Padding on block end (bottom).`,type:{name:`other`,value:`Spacing`,required:!1},table:{type:{summary:`Spacing`},defaultValue:{summary:null},category:`Layout`}},alignSelf:{name:`alignSelf`,description:`In Flex/Grid layout. Cross-axis alignment within flex/grid container.`,type:{name:`other`,value:`| 'auto'
    | 'normal'
    | 'start'
    | 'end'
    | 'center'
    | 'flex-start'
    | 'flex-end'
    | 'self-start'
    | 'self-end'
    | 'stretch'
    | (string & {})`,required:!1},table:{type:{summary:`| 'auto'
    | 'normal'
    | 'start'
    | 'end'
    | 'center'
    | 'flex-start'
    | 'flex-end'
    | 'self-start'
    | 'self-end'
    | 'stretch'
    | (string & {})`},defaultValue:{summary:null},category:`Layout`}},justifySelf:{name:`justifySelf`,description:`In Flex/Grid layout. Main-axis alignment within flex/grid container.`,type:{name:`other`,value:`| 'auto'
    | 'normal'
    | 'start'
    | 'end'
    | 'flex-start'
    | 'flex-end'
    | 'self-start'
    | 'self-end'
    | 'center'
    | 'left'
    | 'right'
    | 'stretch'
    | (string & {})`,required:!1},table:{type:{summary:`| 'auto'
    | 'normal'
    | 'start'
    | 'end'
    | 'flex-start'
    | 'flex-end'
    | 'self-start'
    | 'self-end'
    | 'center'
    | 'left'
    | 'right'
    | 'stretch'
    | (string & {})`},defaultValue:{summary:null},category:`Layout`}},order:{name:`order`,description:`In Flex/Grid layout. Layout order within flex/grid container.`,type:{name:`other`,value:`number | string`,required:!1},table:{type:{summary:`number | string`},defaultValue:{summary:null},category:`Layout`}},flex:{name:`flex`,description:`In Flex/Grid layout. Flex shorthand for grow, shrink, and basis.`,type:{name:`other`,value:`number | string`,required:!1},table:{type:{summary:`number | string`},defaultValue:{summary:null},category:`Layout`}},flexGrow:{name:`flexGrow`,description:`In Flex/Grid layout. How much the item will grow relative to siblings.`,type:{name:`other`,value:`number | string`,required:!1},table:{type:{summary:`number | string`},defaultValue:{summary:null},category:`Layout`}},flexShrink:{name:`flexShrink`,description:`In Flex/Grid layout. How much the item will shrink relative to siblings.`,type:{name:`other`,value:`number | string`,required:!1},table:{type:{summary:`number | string`},defaultValue:{summary:null},category:`Layout`}},flexBasis:{name:`flexBasis`,description:`In Flex/Grid layout. Initial main size before growing/shrinking.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Layout`}},gridArea:{name:`gridArea`,description:`In Flex/Grid layout. Named grid area for placement.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Layout`}},gridColumnStart:{name:`gridColumnStart`,description:`In Flex/Grid layout. Grid column start line.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Layout`}},gridColumnEnd:{name:`gridColumnEnd`,description:`In Flex/Grid layout. Grid column end line.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Layout`}},gridRowStart:{name:`gridRowStart`,description:`In Flex/Grid layout. Grid row start line.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Layout`}},gridRowEnd:{name:`gridRowEnd`,description:`In Flex/Grid layout. Grid row end line.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Layout`}},direction:{name:`direction`,description:`The direction in which to layout children.`,type:{name:`other`,value:`'row' | 'column' | 'row-reverse' | 'column-reverse'`,required:!1},table:{type:{summary:`'row' | 'column' | 'row-reverse' | 'column-reverse'`},defaultValue:{summary:`'row'`},category:`Layout`}},wrap:{name:`wrap`,description:`Whether to wrap items onto multiple lines.`,type:{name:`other`,value:`'nowrap' | 'wrap' | 'wrap-reverse'`,required:!1},table:{type:{summary:`'nowrap' | 'wrap' | 'wrap-reverse'`},defaultValue:{summary:null},category:`Layout`}},"aria-disabled":{name:`aria-disabled`,description:`Indicates whether the element is disabled to users of assistive technology.`,type:{name:`other`,value:`boolean | 'true' | 'false'`,required:!1},table:{type:{summary:`boolean | 'true' | 'false'`},defaultValue:{summary:null},category:`Aria`}},"aria-expanded":{name:`aria-expanded`,description:`Indicates whether the element, or another grouping element it controls, is currently expanded
or collapsed.`,type:{name:`other`,value:`boolean | 'true' | 'false'`,required:!1},table:{type:{summary:`boolean | 'true' | 'false'`},defaultValue:{summary:null},category:`Aria`}},"aria-haspopup":{name:`aria-haspopup`,description:`Indicates the availability and type of interactive popup element, such as menu or dialog, that
can be triggered by an element.`,type:{name:`other`,value:`boolean | 'menu' | 'listbox' | 'tree' | 'grid' | 'dialog' | 'true' | 'false'`,required:!1},table:{type:{summary:`boolean | 'menu' | 'listbox' | 'tree' | 'grid' | 'dialog' | 'true' | 'false'`},defaultValue:{summary:null},category:`Aria`}},"aria-controls":{name:`aria-controls`,description:`Identifies the element (or elements) whose contents or presence are controlled by the current
element.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Aria`}},"aria-pressed":{name:`aria-pressed`,description:`Indicates the current "pressed" state of toggle buttons.`,type:{name:`other`,value:`boolean | 'true' | 'false' | 'mixed'`,required:!1},table:{type:{summary:`boolean | 'true' | 'false' | 'mixed'`},defaultValue:{summary:null},category:`Aria`}},"aria-current":{name:`aria-current`,description:`Indicates whether this element represents the current item within a container or set of related
elements.`,type:{name:`other`,value:`boolean | 'true' | 'false' | 'page' | 'step' | 'location' | 'date' | 'time'`,required:!1},table:{type:{summary:`boolean | 'true' | 'false' | 'page' | 'step' | 'location' | 'date' | 'time'`},defaultValue:{summary:null},category:`Aria`}},"aria-label":{name:`aria-label`,description:`Defines a string value that labels the current element.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Aria`}},"aria-labelledby":{name:`aria-labelledby`,description:`Identifies the element (or elements) that labels the current element.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Aria`}},"aria-describedby":{name:`aria-describedby`,description:`Identifies the element (or elements) that describes the object.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Aria`}},"aria-details":{name:`aria-details`,description:`Identifies the element (or elements) that provide a detailed, extended description for the
object.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Aria`}},size:{name:`size`,description:`Visual size.`,type:{name:`other`,value:`'sm' | 'md' | 'lg'`,required:!1},table:{type:{summary:`'sm' | 'md' | 'lg'`},defaultValue:{summary:`'md'`}}},className:{name:`className`,description:`The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the
element. A function may be provided to compute the class based on component state.`,type:{name:`other`,value:`ClassNameOrFunction<ButtonRenderProps>`,required:!1},table:{type:{summary:`ClassNameOrFunction<ButtonRenderProps>`},defaultValue:{summary:`'react-aria-Button'`}}},isPending:{name:`isPending`,description:`Whether the button is in a pending state. This disables press and hover events
while retaining focusability, and announces the pending state to screen readers.`,type:{name:`other`,value:`boolean`,required:!1},table:{type:{summary:`boolean`},defaultValue:{summary:null}}},isDisabled:{name:`isDisabled`,description:`Whether the button is disabled.`,type:{name:`other`,value:`boolean`,required:!1},table:{type:{summary:`boolean`},defaultValue:{summary:null}}},autoFocus:{name:`autoFocus`,description:`Whether the element should receive focus on render.`,type:{name:`other`,value:`boolean`,required:!1},table:{type:{summary:`boolean`},defaultValue:{summary:null}}},type:{name:`type`,description:`The behavior of the button when used in an HTML form.`,type:{name:`other`,value:`'button' | 'submit' | 'reset'`,required:!1},table:{type:{summary:`'button' | 'submit' | 'reset'`},defaultValue:{summary:`'button'`}}},preventFocusOnPress:{name:`preventFocusOnPress`,description:`Whether to prevent focus from moving to the button when pressing it.

Caution, this can make the button inaccessible and should only be used when alternative
keyboard interaction is provided, such as ComboBox's MenuTrigger or a NumberField's
increment/decrement control.`,type:{name:`other`,value:`boolean`,required:!1},table:{type:{summary:`boolean`},defaultValue:{summary:null}}},form:{name:`form`,description:"The `<form>` element to associate the button with.\nThe value of this attribute must be the id of a `<form>` in the same document.\nSee [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/button#form).",type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null}}},formAction:{name:`formAction`,description:`The URL that processes the information submitted by the button.
Overrides the action attribute of the button's form owner.`,type:{name:`other`,value:`ButtonHTMLAttributes<HTMLButtonElement>['formAction']`,required:!1},table:{type:{summary:`ButtonHTMLAttributes<HTMLButtonElement>['formAction']`},defaultValue:{summary:null}}},formEncType:{name:`formEncType`,description:`Indicates how to encode the form data that is submitted.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null}}},formMethod:{name:`formMethod`,description:`Indicates the HTTP method used to submit the form.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null}}},formNoValidate:{name:`formNoValidate`,description:`Indicates that the form is not to be validated when it is submitted.`,type:{name:`other`,value:`boolean`,required:!1},table:{type:{summary:`boolean`},defaultValue:{summary:null}}},formTarget:{name:`formTarget`,description:`Overrides the target attribute of the button's form owner.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null}}},name:{name:`name`,description:`Submitted as a pair with the button's value as part of the form data.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null}}},value:{name:`value`,description:`The value associated with the button's name when it's submitted with the form data.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null}}},excludeFromTabOrder:{name:`excludeFromTabOrder`,description:`Whether to exclude the element from the sequential tab order. If true,
the element will not be focusable via the keyboard by tabbing. This should
be avoided except in rare scenarios where an alternative means of accessing
the element or its functionality via the keyboard is available.`,type:{name:`other`,value:`boolean`,required:!1},table:{type:{summary:`boolean`},defaultValue:{summary:null}}},id:{name:`id`,description:`The element's unique identifier. See
[MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/id).`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null}}},slot:{name:`slot`,description:`A slot name for the component. Slots allow the component to receive props from a parent
component. An explicit \`null\` value indicates that the local props completely override all
props received from a parent.`,type:{name:`other`,value:`string | null`,required:!1},table:{type:{summary:`string | null`},defaultValue:{summary:null}}},children:{name:`children`,description:`The children of the component. A function may be provided to alter the children based on
component state.`,type:{name:`other`,value:`ChildrenOrFunction<T>`,required:!1},table:{type:{summary:`ChildrenOrFunction<T>`},defaultValue:{summary:null}}},style:{name:`style`,description:`The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the
element. A function may be provided to compute the style based on component state.`,type:{name:`other`,value:`StyleOrFunction<T>`,required:!1},table:{type:{summary:`StyleOrFunction<T>`},defaultValue:{summary:null}}},render:{name:`render`,description:`Overrides the default DOM element with a custom render function.
This allows rendering existing components with built-in styles and behaviors
such as router links, animation libraries, and pre-styled components.

Requirements:

- You must render the expected element type (e.g. if \`<button>\` is expected, you cannot render an
  \`<a>\`).
- Only a single root DOM element can be rendered (no fragments).
- You must pass through props and ref to the underlying DOM element, merging with your own prop
  as appropriate.`,type:{name:`other`,value:`DOMRenderFunction<E, T>`,required:!1},table:{type:{summary:`DOMRenderFunction<E, T>`},defaultValue:{summary:null}}},dir:{name:`dir`,description:null,type:{name:`other`,value:`string | undefined`,required:!1},table:{type:{summary:`string | undefined`},defaultValue:{summary:null}}},lang:{name:`lang`,description:null,type:{name:`other`,value:`string | undefined`,required:!1},table:{type:{summary:`string | undefined`},defaultValue:{summary:null}}},hidden:{name:`hidden`,description:null,type:{name:`other`,value:`boolean | undefined`,required:!1},table:{type:{summary:`boolean | undefined`},defaultValue:{summary:null}}},inert:{name:`inert`,description:null,type:{name:`other`,value:`boolean | undefined`,required:!1},table:{type:{summary:`boolean | undefined`},defaultValue:{summary:null}}},suppressHydrationWarning:{name:`suppressHydrationWarning`,description:`A React-only flag that suppresses the warning React normally logs when an element's
server-rendered content doesn't match the client render during hydration. See [React
docs](https://react.dev/reference/react-dom/client/hydrateRoot#suppressing-unavoidable-hydration-mismatch-errors).`,type:{name:`other`,value:`boolean | undefined`,required:!1},table:{type:{summary:`boolean | undefined`},defaultValue:{summary:null}}},elevation:{name:`elevation`,description:`Elevation levels for visual depth.`,type:{name:`other`,value:`Elevation`,required:!1},table:{type:{summary:`Elevation`},defaultValue:{summary:null}}},rounding:{name:`rounding`,description:`Rounding values for border radius.`,type:{name:`other`,value:`Rounding`,required:!1},table:{type:{summary:`Rounding`},defaultValue:{summary:null}}}}},Lr={tags:[`!dev`],argTypes:{onRemove:{name:`onRemove`,description:`Handler that is called when a user deletes a tag.`,type:{name:`other`,value:`(keys: Set<Key>) => void`,required:!1},table:{type:{summary:`(keys: Set<Key>) => void`},defaultValue:{summary:null},category:`Events`}},onSelectionChange:{name:`onSelectionChange`,description:`Handler that is called when the selection changes.`,type:{name:`other`,value:`(keys: Selection) => void`,required:!1},table:{type:{summary:`(keys: Selection) => void`},defaultValue:{summary:null},category:`Events`}},onAction:{name:`onAction`,description:"Handler that is called when a user performs an action on an item. The exact user event depends\non the collection's `selectionBehavior` prop and the interaction modality.",type:{name:`other`,value:`(key: Key) => void`,required:!1},table:{type:{summary:`(key: Key) => void`},defaultValue:{summary:null},category:`Events`}},onClick:{name:`onClick`,description:null,type:{name:`other`,value:`MouseEventHandler<T> | undefined`,required:!1},table:{type:{summary:`MouseEventHandler<T> | undefined`},defaultValue:{summary:null},category:`Events`}},onDoubleClick:{name:`onDoubleClick`,description:null,type:{name:`other`,value:`MouseEventHandler<T> | undefined`,required:!1},table:{type:{summary:`MouseEventHandler<T> | undefined`},defaultValue:{summary:null},category:`Events`}},"aria-label":{name:`aria-label`,description:`Defines a string value that labels the current element.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Aria`}},"aria-labelledby":{name:`aria-labelledby`,description:`Identifies the element (or elements) that labels the current element.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Aria`}},"aria-describedby":{name:`aria-describedby`,description:`Identifies the element (or elements) that describes the object.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Aria`}},"aria-details":{name:`aria-details`,description:`Identifies the element (or elements) that provide a detailed, extended description for the
object.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Aria`}},size:{name:`size`,description:`Shared visual size.`,type:{name:`other`,value:`'sm' | 'md' | 'lg'`,required:!1},table:{type:{summary:`'sm' | 'md' | 'lg'`},defaultValue:{summary:`'md'`}}},className:{name:`className`,description:`The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the
element.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:`'react-aria-TagGroup'`}}},selectionBehavior:{name:`selectionBehavior`,description:`How multiple selection should behave in the collection.`,type:{name:`other`,value:`'toggle' | 'replace'`,required:!1},table:{type:{summary:`'toggle' | 'replace'`},defaultValue:{summary:`'toggle'`}}},shouldSelectOnPressUp:{name:`shouldSelectOnPressUp`,description:`Whether selection should occur on press up instead of press down.`,type:{name:`other`,value:`boolean`,required:!1},table:{type:{summary:`boolean`},defaultValue:{summary:null}}},escapeKeyBehavior:{name:`escapeKeyBehavior`,description:`Whether pressing the escape key should clear selection in the TagGroup or not.

Most experiences should not modify this option as it eliminates a keyboard user's ability to
easily clear selection. Only use if the escape key is being handled externally or should not
trigger selection clearing contextually.`,type:{name:`other`,value:`'clearSelection' | 'none'`,required:!1},table:{type:{summary:`'clearSelection' | 'none'`},defaultValue:{summary:`'clearSelection'`}}},disabledKeys:{name:`disabledKeys`,description:`The item keys that are disabled. These items cannot be selected, focused, or otherwise
interacted with.`,type:{name:`other`,value:`Iterable<Key>`,required:!1},table:{type:{summary:`Iterable<Key>`},defaultValue:{summary:null}}},selectionMode:{name:`selectionMode`,description:`The type of selection that is allowed in the collection.`,type:{name:`other`,value:`'none' | 'single' | 'multiple'`,required:!1},table:{type:{summary:`'none' | 'single' | 'multiple'`},defaultValue:{summary:null}}},disallowEmptySelection:{name:`disallowEmptySelection`,description:`Whether the collection allows empty selection.`,type:{name:`other`,value:`boolean`,required:!1},table:{type:{summary:`boolean`},defaultValue:{summary:null}}},selectedKeys:{name:`selectedKeys`,description:`The currently selected keys in the collection (controlled).`,type:{name:`other`,value:`'all' | Iterable<Key>`,required:!1},table:{type:{summary:`'all' | Iterable<Key>`},defaultValue:{summary:null}}},defaultSelectedKeys:{name:`defaultSelectedKeys`,description:`The initial selected keys in the collection (uncontrolled).`,type:{name:`other`,value:`'all' | Iterable<Key>`,required:!1},table:{type:{summary:`'all' | Iterable<Key>`},defaultValue:{summary:null}}},id:{name:`id`,description:`The element's unique identifier. See
[MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/id).`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null}}},children:{name:`children`,description:`The children of the component.`,type:{name:`other`,value:`ReactNode`,required:!1},table:{type:{summary:`ReactNode`},defaultValue:{summary:null}}},style:{name:`style`,description:`The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the
element.`,type:{name:`other`,value:`CSSProperties`,required:!1},table:{type:{summary:`CSSProperties`},defaultValue:{summary:null}}},slot:{name:`slot`,description:`A slot name for the component. Slots allow the component to receive props from a parent
component. An explicit \`null\` value indicates that the local props completely override all
props received from a parent.`,type:{name:`other`,value:`string | null`,required:!1},table:{type:{summary:`string | null`},defaultValue:{summary:null}}},render:{name:`render`,description:`Overrides the default DOM element with a custom render function.
This allows rendering existing components with built-in styles and behaviors
such as router links, animation libraries, and pre-styled components.

Requirements:

- You must render the expected element type (e.g. if \`<button>\` is expected, you cannot render an
  \`<a>\`).
- Only a single root DOM element can be rendered (no fragments).
- You must pass through props and ref to the underlying DOM element, merging with your own prop
  as appropriate.`,type:{name:`other`,value:`DOMRenderFunction<E, T>`,required:!1},table:{type:{summary:`DOMRenderFunction<E, T>`},defaultValue:{summary:null}}},dir:{name:`dir`,description:null,type:{name:`other`,value:`string | undefined`,required:!1},table:{type:{summary:`string | undefined`},defaultValue:{summary:null}}},lang:{name:`lang`,description:null,type:{name:`other`,value:`string | undefined`,required:!1},table:{type:{summary:`string | undefined`},defaultValue:{summary:null}}},hidden:{name:`hidden`,description:null,type:{name:`other`,value:`boolean | undefined`,required:!1},table:{type:{summary:`boolean | undefined`},defaultValue:{summary:null}}},inert:{name:`inert`,description:null,type:{name:`other`,value:`boolean | undefined`,required:!1},table:{type:{summary:`boolean | undefined`},defaultValue:{summary:null}}},suppressHydrationWarning:{name:`suppressHydrationWarning`,description:`A React-only flag that suppresses the warning React normally logs when an element's
server-rendered content doesn't match the client render during hydration. See [React
docs](https://react.dev/reference/react-dom/client/hydrateRoot#suppressing-unavoidable-hydration-mismatch-errors).`,type:{name:`other`,value:`boolean | undefined`,required:!1},table:{type:{summary:`boolean | undefined`},defaultValue:{summary:null}}}}},Rr={tags:[`!dev`],argTypes:{onClick:{name:`onClick`,description:null,type:{name:`other`,value:`MouseEventHandler<T> | undefined`,required:!1},table:{type:{summary:`MouseEventHandler<T> | undefined`},defaultValue:{summary:null},category:`Events`}},onDoubleClick:{name:`onDoubleClick`,description:null,type:{name:`other`,value:`MouseEventHandler<T> | undefined`,required:!1},table:{type:{summary:`MouseEventHandler<T> | undefined`},defaultValue:{summary:null},category:`Events`}},display:{name:`display`,description:`The display property for the flex container.`,type:{name:`other`,value:`'flex' | 'inline-flex'`,required:!1},table:{type:{summary:`'flex' | 'inline-flex'`},defaultValue:{summary:`'flex'`},category:`Layout`}},justifyContent:{name:`justifyContent`,description:`The distribution of space around children along the main axis in flex or inline axis in grid`,type:{name:`other`,value:`| 'normal'
    | 'start'
    | 'end'
    | 'center'
    | 'stretch'
    | 'space-around'
    | 'space-between'
    | 'space-evenly'
    | (string & {})`,required:!1},table:{type:{summary:`| 'normal'
    | 'start'
    | 'end'
    | 'center'
    | 'stretch'
    | 'space-around'
    | 'space-between'
    | 'space-evenly'
    | (string & {})`},defaultValue:{summary:null},category:`Layout`}},alignContent:{name:`alignContent`,description:`The distribution of space around children along the cross axis in flex or block axis in grid`,type:{name:`other`,value:`| 'normal'
    | 'start'
    | 'end'
    | 'center'
    | 'stretch'
    | 'space-around'
    | 'space-between'
    | 'space-evenly'
    | 'baseline'
    | (string & {})`,required:!1},table:{type:{summary:`| 'normal'
    | 'start'
    | 'end'
    | 'center'
    | 'stretch'
    | 'space-around'
    | 'space-between'
    | 'space-evenly'
    | 'baseline'
    | (string & {})`},defaultValue:{summary:null},category:`Layout`}},justifyItems:{name:`justifyItems`,description:`Defines the default justify-self for all children in a grid container.`,type:{name:`other`,value:`'normal' | 'start' | 'end' | 'center' | 'stretch' | 'legacy' | (string & {})`,required:!1},table:{type:{summary:`'normal' | 'start' | 'end' | 'center' | 'stretch' | 'legacy' | (string & {})`},defaultValue:{summary:null},category:`Layout`}},alignItems:{name:`alignItems`,description:`Sets the align-self property for each child.`,type:{name:`other`,value:`'normal' | 'start' | 'end' | 'center' | 'stretch' | 'baseline' | (string & {})`,required:!1},table:{type:{summary:`'normal' | 'start' | 'end' | 'center' | 'stretch' | 'baseline' | (string & {})`},defaultValue:{summary:null},category:`Layout`}},gap:{name:`gap`,description:`The gap between children.`,type:{name:`other`,value:`Spacing | Spacing[]`,required:!1},table:{type:{summary:`Spacing | Spacing[]`},defaultValue:{summary:null},category:`Layout`}},columnGap:{name:`columnGap`,description:`The gap between columns.`,type:{name:`other`,value:`Spacing`,required:!1},table:{type:{summary:`Spacing`},defaultValue:{summary:null},category:`Layout`}},rowGap:{name:`rowGap`,description:`The gap between rows.`,type:{name:`other`,value:`Spacing`,required:!1},table:{type:{summary:`Spacing`},defaultValue:{summary:null},category:`Layout`}},padding:{name:`padding`,description:`Padding on all sides. Accepts single value or array.`,type:{name:`other`,value:`Spacing | Spacing[]`,required:!1},table:{type:{summary:`Spacing | Spacing[]`},defaultValue:{summary:null},category:`Layout`}},inlinePadding:{name:`inlinePadding`,description:`Padding on inline (horizontal) direction.`,type:{name:`other`,value:`Spacing | Spacing[]`,required:!1},table:{type:{summary:`Spacing | Spacing[]`},defaultValue:{summary:null},category:`Layout`}},inlinePaddingStart:{name:`inlinePaddingStart`,description:`Padding on inline start (left in LTR).`,type:{name:`other`,value:`Spacing`,required:!1},table:{type:{summary:`Spacing`},defaultValue:{summary:null},category:`Layout`}},inlinePaddingEnd:{name:`inlinePaddingEnd`,description:`Padding on inline end (right in LTR).`,type:{name:`other`,value:`Spacing`,required:!1},table:{type:{summary:`Spacing`},defaultValue:{summary:null},category:`Layout`}},blockPadding:{name:`blockPadding`,description:`Padding on block (vertical) direction.`,type:{name:`other`,value:`Spacing | Spacing[]`,required:!1},table:{type:{summary:`Spacing | Spacing[]`},defaultValue:{summary:null},category:`Layout`}},blockPaddingStart:{name:`blockPaddingStart`,description:`Padding on block start (top).`,type:{name:`other`,value:`Spacing`,required:!1},table:{type:{summary:`Spacing`},defaultValue:{summary:null},category:`Layout`}},blockPaddingEnd:{name:`blockPaddingEnd`,description:`Padding on block end (bottom).`,type:{name:`other`,value:`Spacing`,required:!1},table:{type:{summary:`Spacing`},defaultValue:{summary:null},category:`Layout`}},alignSelf:{name:`alignSelf`,description:`In Flex/Grid layout. Cross-axis alignment within flex/grid container.`,type:{name:`other`,value:`| 'auto'
    | 'normal'
    | 'start'
    | 'end'
    | 'center'
    | 'flex-start'
    | 'flex-end'
    | 'self-start'
    | 'self-end'
    | 'stretch'
    | (string & {})`,required:!1},table:{type:{summary:`| 'auto'
    | 'normal'
    | 'start'
    | 'end'
    | 'center'
    | 'flex-start'
    | 'flex-end'
    | 'self-start'
    | 'self-end'
    | 'stretch'
    | (string & {})`},defaultValue:{summary:null},category:`Layout`}},justifySelf:{name:`justifySelf`,description:`In Flex/Grid layout. Main-axis alignment within flex/grid container.`,type:{name:`other`,value:`| 'auto'
    | 'normal'
    | 'start'
    | 'end'
    | 'flex-start'
    | 'flex-end'
    | 'self-start'
    | 'self-end'
    | 'center'
    | 'left'
    | 'right'
    | 'stretch'
    | (string & {})`,required:!1},table:{type:{summary:`| 'auto'
    | 'normal'
    | 'start'
    | 'end'
    | 'flex-start'
    | 'flex-end'
    | 'self-start'
    | 'self-end'
    | 'center'
    | 'left'
    | 'right'
    | 'stretch'
    | (string & {})`},defaultValue:{summary:null},category:`Layout`}},order:{name:`order`,description:`In Flex/Grid layout. Layout order within flex/grid container.`,type:{name:`other`,value:`number | string`,required:!1},table:{type:{summary:`number | string`},defaultValue:{summary:null},category:`Layout`}},flex:{name:`flex`,description:`In Flex/Grid layout. Flex shorthand for grow, shrink, and basis.`,type:{name:`other`,value:`number | string`,required:!1},table:{type:{summary:`number | string`},defaultValue:{summary:null},category:`Layout`}},flexGrow:{name:`flexGrow`,description:`In Flex/Grid layout. How much the item will grow relative to siblings.`,type:{name:`other`,value:`number | string`,required:!1},table:{type:{summary:`number | string`},defaultValue:{summary:null},category:`Layout`}},flexShrink:{name:`flexShrink`,description:`In Flex/Grid layout. How much the item will shrink relative to siblings.`,type:{name:`other`,value:`number | string`,required:!1},table:{type:{summary:`number | string`},defaultValue:{summary:null},category:`Layout`}},flexBasis:{name:`flexBasis`,description:`In Flex/Grid layout. Initial main size before growing/shrinking.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Layout`}},gridArea:{name:`gridArea`,description:`In Flex/Grid layout. Named grid area for placement.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Layout`}},gridColumnStart:{name:`gridColumnStart`,description:`In Flex/Grid layout. Grid column start line.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Layout`}},gridColumnEnd:{name:`gridColumnEnd`,description:`In Flex/Grid layout. Grid column end line.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Layout`}},gridRowStart:{name:`gridRowStart`,description:`In Flex/Grid layout. Grid row start line.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Layout`}},gridRowEnd:{name:`gridRowEnd`,description:`In Flex/Grid layout. Grid row end line.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Layout`}},direction:{name:`direction`,description:`The direction in which to layout children.`,type:{name:`other`,value:`'row' | 'column' | 'row-reverse' | 'column-reverse'`,required:!1},table:{type:{summary:`'row' | 'column' | 'row-reverse' | 'column-reverse'`},defaultValue:{summary:`'row'`},category:`Layout`}},wrap:{name:`wrap`,description:`Whether to wrap items onto multiple lines.`,type:{name:`other`,value:`'nowrap' | 'wrap' | 'wrap-reverse'`,required:!1},table:{type:{summary:`'nowrap' | 'wrap' | 'wrap-reverse'`},defaultValue:{summary:null},category:`Layout`}},className:{name:`className`,description:`The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the
element. A function may be provided to compute the class based on component state.`,type:{name:`other`,value:`ClassNameOrFunction<TagListRenderProps>`,required:!1},table:{type:{summary:`ClassNameOrFunction<TagListRenderProps>`},defaultValue:{summary:`'react-aria-TagList'`}}},renderEmptyState:{name:`renderEmptyState`,description:`Provides content to display when there are no items in the tag list.`,type:{name:`other`,value:`(props: TagListRenderProps) => ReactNode`,required:!1},table:{type:{summary:`(props: TagListRenderProps) => ReactNode`},defaultValue:{summary:null}}},children:{name:`children`,description:`The contents of the collection.`,type:{name:`other`,value:`ReactNode | ((item: T) => ReactNode)`,required:!1},table:{type:{summary:`ReactNode | ((item: T) => ReactNode)`},defaultValue:{summary:null}}},dependencies:{name:`dependencies`,description:`Values that should invalidate the item cache when using dynamic collections.`,type:{name:`other`,value:`ReadonlyArray<any>`,required:!1},table:{type:{summary:`ReadonlyArray<any>`},defaultValue:{summary:null}}},items:{name:`items`,description:`Item objects in the collection.`,type:{name:`other`,value:`Iterable<T>`,required:!1},table:{type:{summary:`Iterable<T>`},defaultValue:{summary:null}}},style:{name:`style`,description:`The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the
element. A function may be provided to compute the style based on component state.`,type:{name:`other`,value:`StyleOrFunction<T>`,required:!1},table:{type:{summary:`StyleOrFunction<T>`},defaultValue:{summary:null}}},render:{name:`render`,description:`Overrides the default DOM element with a custom render function.
This allows rendering existing components with built-in styles and behaviors
such as router links, animation libraries, and pre-styled components.

Requirements:

- You must render the expected element type (e.g. if \`<button>\` is expected, you cannot render an
  \`<a>\`).
- Only a single root DOM element can be rendered (no fragments).
- You must pass through props and ref to the underlying DOM element, merging with your own prop
  as appropriate.`,type:{name:`other`,value:`DOMRenderFunction<E, T>`,required:!1},table:{type:{summary:`DOMRenderFunction<E, T>`},defaultValue:{summary:null}}},dir:{name:`dir`,description:null,type:{name:`other`,value:`string | undefined`,required:!1},table:{type:{summary:`string | undefined`},defaultValue:{summary:null}}},lang:{name:`lang`,description:null,type:{name:`other`,value:`string | undefined`,required:!1},table:{type:{summary:`string | undefined`},defaultValue:{summary:null}}},hidden:{name:`hidden`,description:null,type:{name:`other`,value:`boolean | undefined`,required:!1},table:{type:{summary:`boolean | undefined`},defaultValue:{summary:null}}},inert:{name:`inert`,description:null,type:{name:`other`,value:`boolean | undefined`,required:!1},table:{type:{summary:`boolean | undefined`},defaultValue:{summary:null}}},suppressHydrationWarning:{name:`suppressHydrationWarning`,description:`A React-only flag that suppresses the warning React normally logs when an element's
server-rendered content doesn't match the client render during hydration. See [React
docs](https://react.dev/reference/react-dom/client/hydrateRoot#suppressing-unavoidable-hydration-mismatch-errors).`,type:{name:`other`,value:`boolean | undefined`,required:!1},table:{type:{summary:`boolean | undefined`},defaultValue:{summary:null}}},elevation:{name:`elevation`,description:`Elevation levels for visual depth.`,type:{name:`other`,value:`Elevation`,required:!1},table:{type:{summary:`Elevation`},defaultValue:{summary:null}}},rounding:{name:`rounding`,description:`Rounding values for border radius.`,type:{name:`other`,value:`Rounding`,required:!1},table:{type:{summary:`Rounding`},defaultValue:{summary:null}}},slot:{name:`slot`,description:`A slot name for the component. Slots allow the component to receive props from a parent
component. An explicit \`null\` value indicates that the local props completely override all
props received from a parent.`,type:{name:`other`,value:`string | null`,required:!1},table:{type:{summary:`string | null`},defaultValue:{summary:null}}}}},zr={render:ar,parameters:{docs:{source:{code:`import { Chip, ChipGroup, ChipList, Label } from '@godaddy/antares';

export function DefaultExample() {
  return (
    <ChipGroup>
      <Label>Location</Label>
      <ChipList>
        <Chip id="austin">Austin</Chip>
        <Chip id="chicago">Chicago</Chip>
        <Chip id="denver">Denver</Chip>
      </ChipList>
    </ChipGroup>
  );
}`,language:`tsx`}}}},Br={render:sr,parameters:{docs:{source:{code:`import { Chip, ChipGroup, ChipList, Icon, Label, Text } from '@godaddy/antares';

export function ToggleChipsExample() {
  return (
    <ChipGroup defaultSelectedKeys={['home']} selectionMode="multiple">
      <Label>Amenities</Label>
      <ChipList>
        <Chip id="home" textValue="Home">
          {({ isSelected }) => (
            <>
              <Icon icon="home" />
              <Text>Home</Text>
              {isSelected ? <Icon icon="checkmark" /> : null}
            </>
          )}
        </Chip>
        <Chip id="star" textValue="Featured">
          {({ isSelected }) => (
            <>
              <Icon icon="star" />
              <Text>Featured</Text>
              {isSelected ? <Icon icon="checkmark" /> : null}
            </>
          )}
        </Chip>
        <Chip id="wifi" textValue="Wifi">
          {({ isSelected }) => (
            <>
              <Text>Wifi</Text>
              {isSelected ? <Icon icon="checkmark" /> : null}
            </>
          )}
        </Chip>
      </ChipList>
    </ChipGroup>
  );
}`,language:`tsx`}}}},Vr={render:lr,parameters:{docs:{source:{code:`import { useState } from 'react';
import { Button, Chip, ChipGroup, ChipList, Icon, Label, Text } from '@godaddy/antares';

export function RemovableChipsExample() {
  const [filters, setFilters] = useState([
    { id: 'austin', name: 'Austin', icon: 'map-pin' as const },
    { id: 'active', name: 'Active' }
  ]);

  return (
    <ChipGroup
      onRemove={function handleRemove(keys) {
        setFilters((current) => current.filter((item) => !keys.has(item.id)));
      }}
    >
      <Label>Applied filters</Label>
      <ChipList items={filters} renderEmptyState={() => 'No filters applied'}>
        {(item) => (
          <Chip id={item.id} textValue={item.name}>
            {'icon' in item && item.icon ? <Icon icon={item.icon} /> : null}
            <Text>{item.name}</Text>
            <Button slot="remove" />
          </Chip>
        )}
      </ChipList>
    </ChipGroup>
  );
}`,language:`tsx`}}}},Hr={render:fr,parameters:{docs:{source:{code:`import { useState } from 'react';
import { Chip, ChipGroup, ChipList, Label, Text } from '@godaddy/antares';

const options = [
  { id: 'austin', name: 'Austin' },
  { id: 'active', name: 'Active' },
  { id: 'featured', name: 'Featured' }
];

export function ControlledSelectionExample() {
  const [selectedKeys, setSelectedKeys] = useState<Set<string>>(new Set(['austin']));

  return (
    <>
      <ChipGroup
        selectionMode="multiple"
        selectedKeys={selectedKeys}
        onSelectionChange={function handleSelectionChange(keys) {
          setSelectedKeys(
            keys === 'all' ? new Set(options.map((option) => option.id)) : new Set([...keys].map(String))
          );
        }}
      >
        <Label>Filters</Label>
        <ChipList>
          {options.map((option) => (
            <Chip key={option.id} id={option.id}>
              {option.name}
            </Chip>
          ))}
        </ChipList>
      </ChipGroup>
      <Text>Selected: {selectedKeys.size === 0 ? '(none)' : Array.from(selectedKeys).join(', ')}</Text>
    </>
  );
}`,language:`tsx`}}}},Ur={render:gr,parameters:{docs:{source:{code:`import { Chip, ChipGroup, ChipList, Flex, Label } from '@godaddy/antares';

const sizes = ['sm', 'md', 'lg'] as const;

export function SizesExample() {
  return (
    <Flex direction="column" gap="md" alignItems="start">
      {sizes.map((size) => (
        <ChipGroup key={size} size={size}>
          <Label>Topics ({size})</Label>
          <ChipList>
            <Chip id="design">Design</Chip>
            <Chip id="development">Development</Chip>
            <Chip id="research">Research</Chip>
          </ChipList>
        </ChipGroup>
      ))}
    </Flex>
  );
}`,language:`tsx`}}}},Wr={render:yr,parameters:{docs:{source:{code:`import { Chip, ChipGroup, ChipList, Icon, Label, Text } from '@godaddy/antares';

export function DisabledExample() {
  return (
    <>
      <ChipGroup selectionMode="multiple" disabledKeys={['a', 'b']} defaultSelectedKeys={['a']}>
        <Label>Unavailable options</Label>
        <ChipList>
          <Chip id="a">Disabled option</Chip>
          <Chip id="b" textValue="Also unavailable">
            <Icon icon="star" />
            <Text>Also unavailable</Text>
          </Chip>
        </ChipList>
      </ChipGroup>
      <ChipGroup selectionMode="multiple" disabledKeys={['off']} defaultSelectedKeys={['on']}>
        <Label>Mixed availability</Label>
        <ChipList>
          <Chip id="on">Enabled</Chip>
          <Chip id="off">Disabled option</Chip>
        </ChipList>
      </ChipGroup>
    </>
  );
}`,language:`tsx`}}}},Gr={render:xr,parameters:{docs:{source:{code:`import { Chip, ChipGroup, ChipList, Label } from '@godaddy/antares';

export function TruncationExample() {
  return (
    <ChipGroup>
      <Label>Filters</Label>
      <ChipList>
        <Chip id="category">Category</Chip>
        <Chip id="long">Discounted price up to $20,000</Chip>
        <Chip id="status">Active</Chip>
      </ChipList>
    </ChipGroup>
  );
}`,language:`tsx`}}}},Kr={render:Cr,parameters:{docs:{source:{code:`import { useState } from 'react';
import { Button, Chip, ChipGroup, ChipList, Flex, Text } from '@godaddy/antares';

const newsCategory = { id: 'news', name: 'News' };

export function EmptyStateExample() {
  const [categories, setCategories] = useState<Set<typeof newsCategory>>(new Set());

  return (
    <Flex direction="column" gap="sm" alignItems="start">
      <ChipGroup
        aria-label="Categories"
        onRemove={function handleRemove(keys) {
          setCategories((current) => new Set([...current].filter((category) => !keys.has(category.id))));
        }}
      >
        <ChipList items={categories} renderEmptyState={() => 'No categories yet'}>
          {(category) => (
            <Chip id={category.id} textValue={category.name}>
              {category.name}
              <Button slot="remove" />
            </Chip>
          )}
        </ChipList>
        <Text slot="description">Add a category to get started.</Text>
      </ChipGroup>
      <Button
        onPress={function addCategory() {
          setCategories((current) => new Set(current).add(newsCategory));
        }}
      >
        Add category
      </Button>
    </Flex>
  );
}`,language:`tsx`}}}},qr={render:Dr,parameters:{docs:{source:{code:`import { useState } from 'react';
import { ChipButton, Icon, Menu, MenuItem, MenuTrigger, Popover, Text } from '@godaddy/antares';

export function MenuFilterTriggerExample() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <MenuTrigger isOpen={isOpen} onOpenChange={setIsOpen}>
      <ChipButton>
        <Text>Location</Text>
        <Icon icon="chevron-down" flip={isOpen ? 'vertical' : undefined} />
      </ChipButton>
      <Popover aria-label="Menu">
        <Menu aria-label="Location">
          <MenuItem id="austin">Austin</MenuItem>
          <MenuItem id="chicago">Chicago</MenuItem>
          <MenuItem id="denver">Denver</MenuItem>
        </Menu>
      </Popover>
    </MenuTrigger>
  );
}`,language:`tsx`}}}},Jr={args:{groupLabel:`Categories`,description:`Choose at least one.`,errorMessage:`Select at least one category.`,size:`md`,selectionMode:`multiple`,disallowEmptySelection:!1,empty:!1,children:`Austin`,textValue:``,isChipDisabled:!1,href:``,removable:!1,showError:!1},argTypes:{groupLabel:{control:`text`,description:`Visible Label for the ChipGroup`},description:{control:`text`,description:`Help text shown when showError is false`},errorMessage:{control:`text`,description:`Validation message shown when showError is true`},size:{control:`radio`,options:[`sm`,`md`,`lg`],description:`Visual size shared by every Chip in the group`},selectionMode:{control:`radio`,options:[`none`,`single`,`multiple`],description:`Whether chips can be selected`},disallowEmptySelection:{control:`boolean`,description:`Whether selection can be cleared to empty`},empty:{control:`boolean`,description:`Whether the ChipList has no items`},children:{control:`text`,description:`Visible text for the playground Chip`},textValue:{control:`text`,description:`Accessible textValue for the Chip when composed`},isChipDisabled:{control:`boolean`,description:`Whether the playground Chip is disabled`},href:{control:`text`,description:`Optional link href for the Chip`},removable:{control:`boolean`,description:`Whether onRemove is enabled and a remove button is shown`},showError:{control:`boolean`,description:`Whether to render the errorMessage slot instead of description`}},render:e=>(0,Nr.jsx)(Ar,{...e})},Yr=[`Props`,`ChipButtonProps`,`ChipGroupProps`,`ChipListProps`,`Default`,`ToggleChips`,`RemovableChips`,`ControlledSelection`,`Sizes`,`Disabled`,`Truncation`,`EmptyState`,`MenuFilterTrigger`,`Playground`]})))()}export{zr as a,qr as c,Ur as d,Br as f,Xr as h,Hr as i,Fr as l,Mr as m,Lr as n,Wr as o,Gr as p,Rr as r,Kr as s,Ir as t,Vr as u};