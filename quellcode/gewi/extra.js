// Alte Links auf ein Kapitel des früheren Themas (z. B. #himmel) gehen dorthin weiter.
if(["gewi","bereiche","quellen","himmel","kontinente","meere","erde","mensch"].includes(location.hash.slice(1).split(":")[0])) location.replace("erde-und-mensch/" + location.hash);
