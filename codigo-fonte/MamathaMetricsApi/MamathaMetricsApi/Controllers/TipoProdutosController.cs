using MamathaMetricsApi.Models;
using MamathaMetricsApi.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace MamathaMetricsApi.Controllers;

//[Authorize(Roles = "Admin")]
[ApiController]
[Route("api/[controller]")]
public class TipoProdutosController : ControllerBase
{

    private readonly TipoProdutosService _tipoprodutosService;
    public TipoProdutosController(TipoProdutosService tipoprodutosService)
    {
        _tipoprodutosService = tipoprodutosService;
    }
    [Authorize(Roles = "Admin, Operacao")]
    [HttpGet]
    public async Task<List<TipoProdutoDto>> Get() =>
        await _tipoprodutosService.GetAsync();
    [Authorize(Roles = "Admin, Operacao")]
    [HttpGet("{id:length(24)}")]
    public async Task<ActionResult<TipoProdutoDto>> Get(string id)
    {
        var tipoproduto = await _tipoprodutosService.GetAsync(id);
        if (tipoproduto == null)
        {
            return NotFound();
        }
        return tipoproduto;
    }
    [Authorize(Roles = "Admin, Operacao")]
    [HttpPost]
    public async Task<IActionResult> Post(TipoProdutoDto newTipoProduto)
    {
        await _tipoprodutosService.CreateAsync(newTipoProduto);
        return CreatedAtAction(nameof(Get), new { id = newTipoProduto.Id }, newTipoProduto);
    }
    [Authorize(Roles = "Admin, Operacao")]
    [HttpPut("{id:length(24)}")]
    public async Task<IActionResult> Update(string id, TipoProdutoDto updatedTipoProduto)
    {
        var tipoproduto = await _tipoprodutosService.GetAsync(id);
        if (tipoproduto == null)
            return NotFound();
        updatedTipoProduto.Id = tipoproduto.Id;
        await _tipoprodutosService.UpdateAsync(id, updatedTipoProduto);
        return NoContent();
    }
    [Authorize(Roles = "Admin, Operacao")]
    [HttpDelete("{id:length(24)}")]
    public async Task<IActionResult> Delete(string id)
    {
        var tipoproduto = await _tipoprodutosService.GetAsync(id);
        if (tipoproduto == null)
            return NotFound();
        await _tipoprodutosService.RemoveAsync(id);
        return NoContent();
    }

}