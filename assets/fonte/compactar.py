# PNG de 256 cores. Fundo escuro com difusão de erro; áreas claras pela cor mais próxima, para o texto ficar liso.
# Cores da marca entram fixas na paleta. Pixel semitransparente (canto do banner) usa 16 níveis de alfa.
import sys,os,warnings
import numpy as np
from PIL import Image
warnings.filterwarnings('ignore')
h=lambda s:tuple(int(s[i:i+2],16) for i in (0,2,4))
def rampa(a,b,n): return [tuple(int(round(x+(y-x)*k/(n-1))) for x,y in zip(h(a),h(b))) for k in range(n)]
FIXAS=rampa('6366f1','8b5cf6',14)+rampa('4f46e5','7c3aed',10)+[h(x) for x in 'a78bfa f7f7f8 ffffff 34d399 1f7f62 5eead4 3aa99f ff3b30 0ea5e9 0b7bb0 d97706 a35a08 e0a33a a5782c 0a7cff b4bcc9 e6e9ef 6b5aa3 8571c9 ff8a80'.split()]
def paleta(a,n):
    a=a.reshape(-1,3).astype(int);k=(a[:,0]<<16)|(a[:,1]<<8)|a[:,2]
    u,c=np.unique(k,return_counts=True);s=np.repeat(u,np.ceil(c**.5).astype(int));L=2000
    s=np.concatenate([s,np.repeat(s[-1:],(-len(s))%L)])
    im=Image.fromarray(np.stack([s>>16,(s>>8)&255,s&255],1).astype('uint8').reshape(-1,L,3))
    q=im.quantize(n-len(FIXAS),method=Image.Quantize.MEDIANCUT,kmeans=4).getpalette()[:(n-len(FIXAS))*3]
    q+=[0]*((n-len(FIXAS))*3-len(q));return [c for f in FIXAS for c in f]+q
def faz(f,o):
    a=np.asarray(Image.open(f).convert('RGBA'));al=a[...,3];rgb=a[...,:3].copy();rgb[al<255]=(15,15,26)
    tem=(al<255).any();n=238 if tem else 256
    P=paleta(rgb,n);p=Image.new('P',(1,1));p.putpalette(P+P[-3:]*(256-n));im=Image.fromarray(rgb)
    d=np.asarray(im.quantize(palette=p,dither=Image.Dither.FLOYDSTEINBERG));s=np.asarray(im.quantize(palette=p,dither=Image.Dither.NONE))
    idx=np.where(rgb.max(2)<110,d,s).copy();ex={}
    if tem:
        idx[idx>=n]=n-1;m=(al>0)&(al<255);cor=np.average(a[m][:,:3],axis=0,weights=a[m][:,3]).astype(int)
        P+=[int(c) for c in cor]*17;idx[m]=n+np.clip(al.astype(int)*16//255,1,16)[m];idx[al==0]=n
        ex['transparency']=bytes([255]*n+[0]+[k*255//16 for k in range(1,17)])
    r=Image.fromarray(idx.astype('uint8'),'P');r.putpalette(P);r.save(o,optimize=True,**ex)
    e=np.asarray(Image.open(o).convert('RGB')).astype(int)-rgb;e=e[al==255]
    print(o,r.size,os.path.getsize(f)//1024,'->',os.path.getsize(o)//1024,'KB rms',round(float((e**2).mean()**.5),2))
for f in sys.argv[2:]: faz(f,os.path.join(sys.argv[1],os.path.basename(f)))
