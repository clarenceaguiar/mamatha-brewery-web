using MamathaMetricsApi.Models;
using MamathaMetricsApi.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace MamathaMetricsApi.Controllers;

//[Authorize(Roles = "Admin")]
[ApiController]
[Route("api/[controller]")]
public class FornecedoresController : ControllerBase
{

    private readonly FornecedoresService _fornecedoresService;
    public FornecedoresController(FornecedoresService fornecedoresService)
    {
        _fornecedoresService = fornecedoresService;
    }
    [Authorize(Roles = "Admin, Operacao")]
    [HttpGet]
    public async Task<List<FornecedorDto>> Get() =>
        await _fornecedoresService.GetAsync();
    [Authorize(Roles = "Admin, Operacao")]
    [HttpGet("{id:length(24)}")]
    public async Task<ActionResult<FornecedorDto>> Get(string id)
    {
        var fornecedor = await _fornecedoresService.GetAsync(id);
        if (fornecedor == null)
        {
            return NotFound();
        }
        return fornecedor;
    }
    [Authorize(Roles = "Admin, Operacao")]
    [HttpPost]
    public async Task<IActionResult> Post(FornecedorDto newFornecedor)
    {
        await _fornecedoresService.CreateAsync(newFornecedor);
        return CreatedAtAction(nameof(Get), new { id = newFornecedor.Id }, newFornecedor);
    }
    [Authorize(Roles = "Admin, Operacao")]
    [HttpPut("{id:length(24)}")]
    public async Task<IActionResult> Update(string id, FornecedorDto updatedFornecedor)
    {
        var fornecedor = await _fornecedoresService.GetAsync(id);
        if (fornecedor == null)
            return NotFound();
        updatedFornecedor.Id = fornecedor.Id;
        await _fornecedoresService.UpdateAsync(id, updatedFornecedor);
        return NoContent();
    }
    [Authorize(Roles = "Admin, Operacao")]
    [HttpDelete("{id:length(24)}")]
    public async Task<IActionResult> Delete(string id)
    {
        var fornecedor = await _fornecedoresService.GetAsync(id);
        if (fornecedor == null)
            return NotFound();
        await _fornecedoresService.RemoveAsync(id);
        return NoContent();
    }

}