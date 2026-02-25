const fsPromises = require('fs').promises;
const path = require('path');

const fsOps = async () =>{
  try{
    const dataRead = await fsPromises.readFile(path.join(__dirname,'files','firstFile.txt'),'utf-8');
    console.log('Data Read:',dataRead);
    await fsPromises.unlink(path.join(__dirname,'files','firstFile.txt'));
    await fsPromises.writeFile(path.join(__dirname,'files','newFile.txt'),`${dataRead}\nAppended Text`);
    await fsPromises.appendFile(path.join(__dirname, 'files', 'newFile.txt'), '\nAppended Again');
    await fsPromises.rename(path.join(__dirname,'files','newFile.txt'),path.join(__dirname,'files','renamedFile.txt'));   
    
    const newData = await fsPromises.readFile(path.join(__dirname,'files','renamedFile.txt'),'utf-8');
    console.log('New Data:',newData);
  }catch(err){
    console.error("Error:", err);
  }
}

fsOps();