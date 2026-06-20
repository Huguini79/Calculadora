import { Component } from '@angular/core'
import { signal } from '@angular/core'

const operation = signal('');

@Component
({
    selector: `buttons-panel`,
    templateUrl: `./buttons_panel.html`,
    styleUrl: `./app.css`,
})

export class ButtonsPanel {
    resultContent = '';
    resultContentSaved = '';
    resultFloatConverted = 0;
    total = 0;
    totalConverted = '';
    firstTime = true;

    addOne()
    {
        this.resultContent += '1';
    }

    addTwo()
    {
        this.resultContent += '2';
    }

    addThree()
    {
        this.resultContent += '3';
    }

    addFour()
    {
        this.resultContent += '4';
    }

    addFive()
    {
        this.resultContent += '5';
    }

    addSix()
    {
        this.resultContent += '6';
    }

    addSeven()
    {
        this.resultContent += '7';
    }

    addEight()
    {
        this.resultContent += '8';
    }

    addNine()
    {
        this.resultContent += '9';
    }

    addZero()
    {
        this.resultContent += '0';
    }

    appendSum()
    {
        if (this.firstTime)
        {
            this.resultContentSaved = this.resultContent;
            this.resultFloatConverted = parseFloat(this.resultContentSaved);
            this.total = this.resultFloatConverted;
            this.resultContent = '';
            this.firstTime = false;
            operation.set('+');

        } else
        {
            this.resultContentSaved = this.resultContent;
            this.resultFloatConverted = parseFloat(this.resultContentSaved);
            this.total += this.resultFloatConverted;
            this.totalConverted = this.total.toString();
            console.log(this.totalConverted);
            this.resultContent = '';
            operation.set('+');
        }

        console.log(operation());
    }

    appendMinus()
    {
        if (this.firstTime)
        {
            this.resultContentSaved = this.resultContent;
            this.resultFloatConverted = parseFloat(this.resultContentSaved);
            this.total = this.resultFloatConverted;
            this.resultContent = '';
            this.firstTime = false;
            operation.set('-');

        } else
        {
            this.resultContentSaved = this.resultContent;
            this.resultFloatConverted = parseFloat(this.resultContentSaved);
            this.total -= this.resultFloatConverted;
            this.totalConverted = this.total.toString();
            console.log(this.totalConverted);
            this.resultContent = '';
            operation.set('-');
        }

        console.log(operation());
    }

    appendMult()
    {
        if (this.firstTime)
        {
            this.resultContentSaved = this.resultContent;
            this.resultFloatConverted = parseFloat(this.resultContentSaved);
            this.total = this.resultFloatConverted;
            this.resultContent = '';
            this.firstTime = false;
            operation.set('*');

        } else
        {
            this.resultContentSaved = this.resultContent;
            this.resultFloatConverted = parseFloat(this.resultContentSaved);
            this.total *= this.resultFloatConverted;
            this.totalConverted = this.total.toString();
            console.log(this.totalConverted);
            this.resultContent = '';
            operation.set('*');
        }

        console.log(operation());
    }

    appendDiv()
    {
        if (this.firstTime)
        {
            this.resultContentSaved = this.resultContent;
            this.resultFloatConverted = parseFloat(this.resultContentSaved);
            this.total = this.resultFloatConverted;
            this.resultContent = '';
            this.firstTime = false;
            operation.set('/');

        } else
        {
            this.resultContentSaved = this.resultContent;
            this.resultFloatConverted = parseFloat(this.resultContentSaved);
            this.total /= this.resultFloatConverted;
            this.totalConverted = this.total.toString();
            console.log(this.totalConverted);
            this.resultContent = '';
            operation.set('/');
        }

        console.log(operation());
    }

    Equals()
    {
        if (operation() == '+')
        {
            this.resultFloatConverted = parseFloat(this.resultContent);
            this.total += this.resultFloatConverted;
            this.totalConverted = this.total.toString();
            this.resultContent = this.totalConverted;

        } else if (operation() == '-')
        {
            this.resultFloatConverted = parseFloat(this.resultContent);
            this.total -= this.resultFloatConverted;
            this.totalConverted = this.total.toString();
            this.resultContent = this.totalConverted;

        } else if (operation() == '*')
        {
            this.resultFloatConverted = parseFloat(this.resultContent);
            this.total *= this.resultFloatConverted;
            this.totalConverted = this.total.toString();
            this.resultContent = this.totalConverted;

        } else if (operation() == '/')
        {
            this.resultFloatConverted = parseFloat(this.resultContent);
            this.total /= this.resultFloatConverted;
            this.totalConverted = this.total.toString();
            this.resultContent = this.totalConverted;

        } else
        {
            this.resultContent = 'ERROR';
        }

        this.firstTime = true;
    }
}